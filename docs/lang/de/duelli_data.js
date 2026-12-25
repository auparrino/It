/*
 * Duelos de Weg C1: dos formas que compiten.  Solo los datos: la lógica
 * (sesión, pista, lados) está en el núcleo, docs/js/duelli.js, que lee
 * window.DUELLI_DATA.
 *
 * Intercalar funciona cuando las categorías se parecen entre sí (Brunmair &
 * Richter 2019, g = 0,42, y más cuanto más parecidas); pedir que expliques
 * por qué suma (Bisra et al. 2018, g = 0,55).  Cada oración trae la pista
 * que decide («cue», un pedazo de la oración): después de elegir la forma,
 * «¿qué te lo dijo?».  Cada duelo se abre cuando las dos formas ya se
 * enseñaron («week», según docs/lang/de/data/course.json).
 *
 * Los ocho primeros duelos del alemán para hispanohablantes: nicht/kein (semana 4),
 * haben/sein en el Perfekt (12), dem/den con las preposiciones de dos casos
 * (14), weil/denn (18), seit/vor (20), als/wenn (21), dass/das (24, con el
 * relativo) y wurde/würde (27, con la pasiva).  Los que siguen van sobre todo
 * a los casos: qué caso piden la función, el verbo o la preposición, el género
 * en dativo, el adjetivo, el relativo y el genitivo.  Cada semana sin duelo
 * propio tiene el suyo desde la 4.2 (1 a 3, 8 a 11, 38 y 49 a 52).
 */
(function (root) {
  "use strict";

  // s: la oración con ___; a: la forma correcta; b: la que compite;
  // cue: lo que decide (un pedazo de la oración); why: la regla en una línea;
  // k: el lado del duelo (0 = la primera forma del título, 1 = la segunda).
  // Los ítems nuevos van al final: el repaso guarda las tarjetas por índice.
  // no: palabras que también podrían pasar por pista (no se ofrecen como error).
  function item(s, a, b, cue, why, no, k) {
    var x = { s: s, a: a, b: b, cue: cue, why: why, k: k };
    if (no) x.no = no;
    return x;
  }
  function A(s, a, b, cue, why, no) { return item(s, a, b, cue, why, no, 0); }
  function B(s, a, b, cue, why, no) { return item(s, a, b, cue, why, no, 1); }

  var DUELLI = [
    // Semana 1: vos o usted.  Solo saludos y las dos fórmulas de la lección;
    // decide a quién se le habla (Frau/Herr + apellido, o el nombre solo),
    // no el saludo: *Guten Tag* y *Hallo* aparecen de los dos lados.
    { id: "dirihnen", week: 1, title: "dir o Ihnen", sub: "«¿cómo andás?» o «¿cómo está?»: ¿a quién le hablás, a alguien de vos (dir) o de usted (Ihnen)?", items: [
      A("Hallo, Lukas! Wie geht's ___?", "dir", "Ihnen", "Lukas", "Le hablás a *Lukas*, por el nombre solo: es de *du*, y la pregunta lleva *dir*.", ["Hallo"]),
      B("Guten Tag, Frau Weber! Wie geht es ___?", "Ihnen", "dir", "Frau Weber", "*Frau* + apellido es trato de *Sie*: la pregunta lleva *Ihnen*, con mayúscula.", ["Guten", "Tag"]),
      A("Guten Morgen, Anna! Wie geht es ___?", "dir", "Ihnen", "Anna", "*Guten Morgen* sirve para todos; lo que decide es el nombre solo, *Anna*: *du* → *dir*."),
      B("Hallo, Herr Müller! Wie geht es ___?", "Ihnen", "dir", "Herr Müller", "*Hallo* suena informal, pero *Herr* + apellido manda: *Sie* → *Ihnen*.", ["Hallo"]),
      A("Danke, gut, Max. Und ___?", "dir", "Ihnen", "Max", "Le devolvés la pregunta a *Max*, un amigo: *Und dir?* (¿y vos?)."),
      B("Sehr gut, danke, Herr Klein. Und ___?", "Ihnen", "dir", "Herr Klein", "Le devolvés la pregunta a *Herr Klein*: *Und Ihnen?* (¿y usted?)."),
      A("Guten Abend, Mama! Wie geht's ___?", "dir", "Ihnen", "Mama", "En la familia, siempre *du*: *Wie geht's dir?* El *Guten Abend* no lo vuelve formal.", ["Guten", "Abend"]),
      B("Guten Abend, Frau Klein! Wie geht es ___?", "Ihnen", "dir", "Frau Klein", "*Frau Klein*, con el apellido: *Sie* → *Ihnen*.", ["Guten", "Abend"]),
      A("Und ___, Paul? Auch gut?", "dir", "Ihnen", "Paul", "*Paul*, por el nombre: *du* → *dir*. «¿Y vos, Paul?»"),
      B("Und ___, Herr Weber? Auch gut?", "Ihnen", "dir", "Herr Weber", "*Herr Weber*: *Sie* → *Ihnen*. «¿Y usted, señor Weber?»"),
      A("Es geht, Lisa. Und ___?", "dir", "Ihnen", "Lisa", "*Es geht* (más o menos) se lo podés decir a cualquiera; *Lisa*, por el nombre, es de *du*: *dir*."),
      B("Es geht, Frau Müller. Und ___?", "Ihnen", "dir", "Frau Müller", "*Frau Müller*: trato de *Sie*, y entonces *Ihnen*."),
      A("Guten Tag, Tim! Wie geht es ___?", "dir", "Ihnen", "Tim", "*Guten Tag* es neutro; el nombre solo, *Tim*, dice que es de *du*: *dir*.", ["Guten", "Tag"]),
      B("Guten Morgen, Herr Schmidt! Wie geht es ___?", "Ihnen", "dir", "Herr Schmidt", "*Herr Schmidt*, con el apellido: *Ihnen*. El *Guten Morgen* iría igual con un amigo."),
      A("Wie geht es ___? – Sehr gut, Papa!", "dir", "Ihnen", "Papa", "El que contesta dice *Papa*: pregunta el padre, y en la familia es *du* → *dir*."),
      B("Wie geht es ___, Frau Weber? – Danke, sehr gut!", "Ihnen", "dir", "Frau Weber", "Le preguntás a *Frau Weber*: *Wie geht es Ihnen?*"),
      A("Nicht so gut, Lukas. Und ___?", "dir", "Ihnen", "Lukas", "Hablás con *Lukas*, por el nombre: *Und dir?*"),
      B("Nicht so gut, Frau Schmidt. Und ___?", "Ihnen", "dir", "Frau Schmidt", "Hablás con *Frau Schmidt*: *Und Ihnen?*"),
      A("Wie geht es ___, Anna? – Gut, danke. Tschüss, bis morgen!", "dir", "Ihnen", "Anna", "*Anna*, por el nombre, y se despiden con *Tschüss*: es de *du*, *dir*.", ["Tschüss"]),
      B("Wie geht es ___, Herr Müller? – Gut, danke. Auf Wiedersehen!", "Ihnen", "dir", "Herr Müller", "*Herr Müller*, y se despiden con *Auf Wiedersehen*: es de *Sie*, *Ihnen*.", ["Auf", "Wiedersehen"])
    ] },

    // Semana 2: *sie* es ella y ellos, y *Sie* es usted: lo que los separa es
    // el verbo.  Los cuatro de la lección: kommen, wohnen, heißen, sein.
    { id: "kommtkommen", week: 2, title: "kommt o kommen", sub: "con sie o Sie: ¿es ella (kommt, ist), o son ellos o usted (kommen, sind)?", items: [
      A("Das ist Anna. Sie ___ aus Köln.", "kommt", "kommen", "Anna", "*Sie* es *Anna*, una sola: ella → *kommt*, con *-t*.", ["ist"]),
      B("Das sind Anna und Paul. Sie ___ aus Köln.", "kommen", "kommt", "Anna und Paul", "*Sie* son *Anna und Paul*: ellos → *kommen*, con *-en*.", ["sind"]),
      A("Wo ist Lisa? – Sie ___ hier.", "ist", "sind", "Lisa", "*Sie* es *Lisa*: ella está → *ist*."),
      B("Frau Weber, ___ Sie aus Wien?", "kommen", "kommt", "Frau Weber", "Le hablás a *Frau Weber*: es *Sie* (usted), y el verbo va como con ellos: *kommen*.", ["Sie"]),
      A("Julia ist Lehrerin. Sie ___ in Berlin.", "wohnt", "wohnen", "Julia", "*Sie* es *Julia*: ella vive → *wohnt*.", ["ist", "Lehrerin"]),
      B("Guten Tag, Herr Klein! Wo ___ Sie?", "wohnen", "wohnt", "Herr Klein", "Le hablás a *Herr Klein* de usted: *Wo wohnen Sie?* El verbo de *Sie* termina en *-en*.", ["Sie"]),
      A("Wer ist Frau Klein? – Sie ___ Lehrerin.", "ist", "sind", "Frau Klein", "Acá no le hablás a *Frau Klein*: hablás **de** ella. Ella es → *ist*.", ["Lehrerin"]),
      B("Wer sind Tim und Max? – Sie ___ Studenten.", "sind", "ist", "Tim und Max", "*Sie* son *Tim und Max*: ellos son → *sind*.", ["Studenten"]),
      A("Das ist die Lehrerin. Sie ___ Weber.", "heißt", "heißen", "die Lehrerin", "*Sie* es *die Lehrerin*, una sola: ella se llama → *heißt*.", ["ist"]),
      B("Entschuldigung, wie ___ Sie?", "heißen", "heißt", "Sie", "*Sie* con mayúscula en el medio de la oración es «usted»: *heißen*. «¿Cómo se llama ella?» sería *Wie heißt sie?*, con minúscula."),
      A("Marta kommt aus Spanien. Sie ___ in München.", "wohnt", "wohnen", "Marta", "*Sie* es *Marta*: ella vive → *wohnt*.", ["kommt"]),
      B("Paul und Lisa sind Freunde. Sie ___ in Hamburg.", "wohnen", "wohnt", "Paul und Lisa", "*Sie* son los dos, *Paul und Lisa*: ellos viven → *wohnen*.", ["sind", "Freunde"]),
      A("Die Freundin ist sehr nett. Sie ___ Marta.", "heißt", "heißen", "Die Freundin", "*Sie* es *die Freundin*: ella se llama → *heißt*.", ["ist"]),
      B("Das sind Freunde aus Chile. Sie ___ in Rosario.", "wohnen", "wohnt", "Freunde", "*Freunde* son varios: ellos viven → *wohnen*.", ["sind"]),
      A("Woher ___ sie? – Anna? Aus Chile.", "kommt", "kommen", "Anna", "Preguntan por *Anna*: ella → *kommt*. El *sie* solo no alcanza para saberlo."),
      B("Woher ___ sie? – Tim und Anna? Aus Chile.", "kommen", "kommt", "Tim und Anna", "Preguntan por dos, *Tim und Anna*: ellos → *kommen*."),
      A("Ist das Frau Weber? – Ja, sie ___ hier.", "ist", "sind", "Frau Weber", "Hablan **de** *Frau Weber*, y *sie* va con minúscula: ella está → *ist*."),
      B("Guten Abend, Frau Weber! ___ Sie Lehrerin?", "Sind", "Ist", "Frau Weber", "Le hablás **a** *Frau Weber*: *Sie* (usted) → *Sind Sie…?*", ["Sie"]),
      A("Das ist Sofia. ___ sie in Köln? – Nein, in Bonn.", "Wohnt", "Wohnen", "Sofia", "*sie*, con minúscula, es *Sofia*: *Wohnt sie…?*", ["ist"]),
      B("Wo sind Anna und Max? – Sie ___ in Wien.", "sind", "ist", "Anna und Max", "*Sie* son *Anna und Max*: ellos están → *sind*.")
    ] },

    // Semana 3: el pronombre sigue al artículo alemán, no al género nuestro.
    // Casi todos los sustantivos cambian de género al traducirlos.
    { id: "ersie", week: 3, title: "er o sie", sub: "una cosa también es «él» o «ella»: ¿la palabra es der (er) o die (sie)?", items: [
      A("Wo ist der Schlüssel? – ___ ist hier.", "Er", "Sie", "der Schlüssel", "*der Schlüssel* → *er*. «La llave» es femenina para nosotros; en alemán, masculina."),
      B("Wo ist die Tasche? – ___ ist hier.", "Sie", "Er", "die Tasche", "*die Tasche* → *sie*, aunque pienses en «el bolso»."),
      A("Das ist der Mond. ___ ist sehr schön.", "Er", "Sie", "der Mond", "*der Mond* → *er*: la luna es masculina en alemán."),
      B("Das ist die Sonne. ___ ist sehr schön.", "Sie", "Er", "die Sonne", "*die Sonne* → *sie*: el sol es femenino en alemán."),
      A("Das ist ein Stuhl. ___ ist neu.", "Er", "Sie", "ein Stuhl", "*ein*, sin *-e*, nunca es femenino: *der Stuhl* → *er*, aunque sea «la silla»."),
      B("Das ist eine Wohnung. ___ ist neu.", "Sie", "Er", "eine Wohnung", "*eine* es de las palabras con *die*: *die Wohnung* → *sie*. Y *-ung* siempre es femenino."),
      A("Der Tisch ist schön. Ist ___ neu?", "er", "sie", "Der Tisch", "*der Tisch* → *er*, aunque digamos «la mesa».", ["ist"]),
      B("Die Zeitung ist hier. Ist ___ neu?", "sie", "er", "Die Zeitung", "*die Zeitung* → *sie*, aunque digamos «el diario».", ["ist"]),
      A("Wo ist der Handschuh? – ___ ist hier, und die Tasche auch.", "Er", "Sie", "der Handschuh", "Preguntan por *der Handschuh* → *er*. *die Tasche* aparece después y no cambia nada.", ["ist"]),
      B("Wo ist die Lampe? – ___ ist hier, und der Stuhl auch.", "Sie", "Er", "die Lampe", "Preguntan por *die Lampe* → *sie*. *der Stuhl* aparece después y no cambia nada.", ["ist"]),
      A("Das ist der Hausschlüssel. ___ ist neu.", "Er", "Sie", "der Hausschlüssel", "Manda la última parte: *das Haus* + *der Schlüssel* = *der Hausschlüssel* → *er*."),
      B("Das ist die Haustür. ___ ist neu.", "Sie", "Er", "die Haustür", "Manda la última parte: *das Haus* + *die Tür* = *die Haustür* → *sie*."),
      A("Der Lehrer ist nett. Wie heißt ___?", "er", "sie", "Der Lehrer", "*der Lehrer* → *er*: con personas, igual que en castellano."),
      B("Die Lehrerin ist nett. Wie heißt ___?", "sie", "er", "Die Lehrerin", "*die Lehrerin* → *sie*. La terminación *-in* es de mujeres."),
      A("Wie heißt der Buchstabe? – ___ heißt Eszett.", "Er", "Sie", "der Buchstabe", "*der Buchstabe* → *er*. Termina en *-e* y es «la letra», pero es masculino: manda el artículo."),
      B("Wie heißt die Straße? – ___ heißt Goethestraße.", "Sie", "Er", "die Straße", "*die Straße* → *sie*, como «la calle»."),
      A("Ist der Tee gut? – Ja, ___ ist sehr gut.", "er", "sie", "der Tee", "*der Tee* → *er*.", ["ist"]),
      B("Ist die Musik gut? – Ja, ___ ist sehr gut.", "sie", "er", "die Musik", "*die Musik* → *sie*.", ["ist"]),
      A("Wie ist der Abend? – ___ ist sehr schön.", "Er", "Sie", "der Abend", "*der Abend* → *er*, aunque para nosotros sea «la noche» o «la tarde»."),
      B("Wie ist die Stadt? – ___ ist sehr schön.", "Sie", "Er", "die Stadt", "*die Stadt* → *sie*, como «la ciudad».")
    ] },

    // Semana 4: «kein niega sustantivos con ein o sin artículo; nicht, todo
    // lo demás».  Solo presente, haben, sein y möchte; nada de posesivos ni
    // de es gibt (llegan en la 10).
    { id: "nichtkein", week: 4, title: "nicht o kein", sub: "¿negás un sustantivo con ein (o sin artículo) o todo lo demás?", items: [
      A("Ich wohne ___ in Berlin.", "nicht", "kein", "in Berlin", "Negás un lugar (*in Berlin*), no un sustantivo que iría con *ein*: *nicht*."),
      B("Ich habe ___ Auto.", "kein", "nicht", "Auto", "*Ich habe ein Auto* → *kein Auto*: el sustantivo que va con *ein* se niega con *kein*, no con *nicht*."),
      A("Das Hotel ist ___ teuer.", "nicht", "kein", "teuer", "*teuer* es un adjetivo, no un sustantivo: se niega con *nicht*."),
      B("Wir haben ___ Zeit.", "keine", "nicht", "Zeit", "*Zeit* va sin artículo (*Wir haben Zeit*): sustantivo sin artículo → *kein*; femenino, *keine*."),
      A("Ich komme ___ aus Spanien.", "nicht", "kein", "aus Spanien", "Negás de dónde venís (*aus Spanien*), no un sustantivo con *ein*: *nicht*."),
      B("Mein Vater möchte ___ Kaffee.", "keinen", "nicht", "Kaffee", "*Kaffee* sin artículo → *kein*; es *der Kaffee* y está en acusativo: *keinen*, como *einen*."),
      A("Mein Bruder arbeitet heute ___.", "nicht", "kein", "arbeitet", "Negás la acción entera (*arbeitet*), no un sustantivo: *nicht*, al final."),
      B("Das ist ___ Problem.", "kein", "nicht", "Problem", "*Das ist ein Problem* → *Das ist kein Problem*: «no es ningún problema» se dice con *kein*."),
      A("Das ist ___ der Bus nach Köln.", "nicht", "kein", "der Bus", "Con artículo determinado (*der Bus*) no va *kein*: se niega con *nicht*. *kein* reemplaza solo a *ein* o a la nada."),
      B("Ich habe heute ___ Hunger.", "keinen", "nicht", "Hunger", "*Hunger haben* va sin artículo → *kein*; *der Hunger*, en acusativo: *keinen*. «Nicht Hunger» no se dice."),
      A("Mein Bruder trinkt den Kaffee ___.", "nicht", "kein", "den Kaffee", "*den Kaffee* lleva artículo determinado: ese café en particular no lo toma → *nicht*, al final.", ["trinkt"]),
      B("Sie hat ___ Kinder.", "keine", "nicht", "Kinder", "*Kinder*, plural sin artículo (*Sie hat Kinder*) → *kein*; en plural, *keine*."),
      A("Meine Eltern verstehen das ___.", "nicht", "kein", "das", "*das* (eso) es un pronombre, no un sustantivo con *ein*: negás el verbo con *nicht*, al final.", ["verstehen"]),
      B("Ich brauche ___ Tasche.", "keine", "nicht", "Tasche", "*eine Tasche* → *keine Tasche*: el sustantivo con *ein* se niega con *kein*, con la misma terminación."),
      A("Anna ist ___ hier.", "nicht", "kein", "hier", "*hier* (acá) es un adverbio, no un sustantivo: *nicht*."),
      B("Max hat ___ Bruder.", "keinen", "nicht", "Bruder", "*einen Bruder* → *keinen Bruder*: *kein* toma las terminaciones de *ein* (masculino, acusativo: *-en*)."),
      A("Der Film ist ___ gut.", "nicht", "kein", "gut", "*gut* es un adjetivo después de *ist*: se niega con *nicht*."),
      B("Wir trinken ___ Bier.", "kein", "nicht", "Bier", "*Bier* sin artículo (*Wir trinken Bier*) → *kein Bier*. «Nicht Bier» solo sirve para corregir: *nicht Bier, sondern Wein*."),
      A("Ich kenne den Mann dort ___.", "nicht", "kein", "den Mann", "*den Mann* lleva artículo determinado: no conocés a ese hombre → *nicht*, al final.", ["kenne"]),
      B("Heute brauchst du ___ Jacke.", "keine", "nicht", "Jacke", "*eine Jacke* → *keine Jacke* (no te hace falta ninguna campera): sustantivo con *ein* → *kein*.")
    ] },

    // Semana 8: el prefijo solo al final, o el verbo entero porque hay un
    // modal.  Sin *mitkommen* del lado del modal: *Willst du mit?* se dice.
    { id: "ananrufen", week: 8, title: "an o anrufen", sub: "al final: ¿el prefijo solo (ya está el resto del verbo) o el verbo entero (hay un modal)?", items: [
      A("Ich kaufe am Samstag ___.", "ein", "einkaufen", "kaufe", "*kaufe* ya está en la posición 2: al final falta solo su prefijo, *ein*."),
      B("Ich muss am Samstag ___.", "einkaufen", "ein", "muss", "*muss* es un modal: el separable va entero al final, *einkaufen*."),
      A("Paul steht jeden Tag um sechs Uhr ___.", "auf", "aufstehen", "steht", "*steht … auf*: el verbo ya está conjugado y al final va el prefijo solo."),
      B("Anna steht früh auf, aber Paul will nicht ___.", "aufstehen", "auf", "will", "En la segunda oración el verbo conjugado es *will*, un modal: el otro va entero, *aufstehen*."),
      A("Wann fängt der Film ___?", "an", "anfangen", "fängt", "*fängt … an*: *anfangen* se partió, y al final queda *an*."),
      B("Wann kann der Kurs ___?", "anfangen", "an", "kann", "Con *kann*, el verbo no se parte: *anfangen*, entero, al final."),
      A("Rufst du Anna heute Abend ___?", "an", "anrufen", "Rufst", "*Rufst … an*: la primera parte abre la pregunta y el prefijo la cierra."),
      B("Kannst du Anna heute Abend ___?", "anrufen", "an", "Kannst", "*Kannst* es el verbo conjugado: *anrufen* va entero al final."),
      A("Ich muss arbeiten, aber Paul sieht ___.", "fern", "fernsehen", "sieht", "El *muss* es de la primera oración. En la de Paul está *sieht*: le falta solo *fern*."),
      B("Am Abend möchten wir ___.", "fernsehen", "fern", "möchten", "*möchten* funciona como un modal: *fernsehen* va entero al final."),
      A("Ich hole dich um halb acht ___.", "ab", "abholen", "hole", "*hole … ab*: te paso a buscar. El prefijo cierra la oración."),
      B("Ich soll Lisa um halb acht ___.", "abholen", "ab", "soll", "Con *soll*, el separable vuelve a juntarse: *abholen*."),
      A("Wir gehen ins Kino. Kommst du ___?", "mit", "mitkommen", "Kommst", "*Kommst … mit?*: la segunda oración ya tiene su verbo, falta el prefijo."),
      B("Ich möchte alle Freunde ___.", "einladen", "ein", "möchte", "*möchte* está conjugado: *einladen* va entero, al final."),
      A("Lisa lädt uns zum Essen ___.", "ein", "einladen", "lädt", "*lädt … ein*: es *einladen* partido (con la *a* que pasa a *ä*)."),
      B("Am Sonntag muss ich nicht früh ___.", "aufstehen", "auf", "muss", "*muss* → infinitivo entero al final: *aufstehen*."),
      A("Am Sonntag stehe ich spät ___.", "auf", "aufstehen", "stehe", "*stehe … auf*: el verbo ya está, falta el prefijo."),
      B("Müsst ihr heute noch ___?", "einkaufen", "ein", "Müsst", "*Müsst* es el modal: *einkaufen*, entero, al final."),
      A("Kauft ihr heute noch ___?", "ein", "einkaufen", "Kauft", "*Kauft … ein?*: el verbo abre la pregunta y el prefijo la cierra."),
      B("Du darfst mich morgen ___.", "anrufen", "an", "darfst", "*darfst* es un modal: *anrufen* no se parte.")
    ] },

    // Semana 9: la orden a uno (du) o a varios (ihr).  Con tuteo de los dos
    // lados; el usted (Gehen Sie) se distingue solo.
    { id: "kommkommt", week: 9, title: "komm o kommt", sub: "la orden, ¿es para uno (du: komm) o para varios (ihr: kommt)?", items: [
      A("Paul, ___ bitte schnell!", "komm", "kommt", "Paul", "Le hablás a uno, *Paul*: *du kommst* sin *du* ni *-st* → *komm!*"),
      B("Kinder, ___ bitte schnell!", "kommt", "komm", "Kinder", "*Kinder* son varios: la forma de *ihr*, sin *ihr* → *kommt!*"),
      A("Max, ___ nicht so schnell!", "fahr", "fahrt", "Max", "A *Max* solo: *du fährst* → *fahr!* La *ä* se va en el imperativo."),
      B("Julia und Tim, ___ nicht so schnell!", "fahrt", "fahr", "Julia und Tim", "Les hablás a dos: *ihr fahrt* → *fahrt!*"),
      A("Lisa, ___ die U-Bahn!", "nimm", "nehmt", "Lisa", "A *Lisa* sola: *du nimmst* → *nimm!* El cambio *e → i* se queda."),
      B("Anna und Max, ___ den Bus!", "nehmt", "nimm", "Anna und Max", "A dos: *ihr nehmt* → *nehmt!* Con *ihr* la vocal no cambia."),
      A("Du bist zu laut. ___ bitte leise!", "Sei", "Seid", "Du", "*Du*, uno solo: el imperativo de *sein* es *sei!*", ["bist"]),
      B("Ihr seid zu laut. ___ bitte leise!", "Seid", "Sei", "Ihr", "*Ihr*, varios: *seid!*, igual que *ihr seid*."),
      A("___ den Text und schreib eine E-Mail!", "Lies", "Lest", "schreib", "La otra orden es *schreib*, sin *-t*: es para uno. *du liest* → *lies!*"),
      B("___ den Text und schreibt eine E-Mail!", "Lest", "Lies", "schreibt", "La otra orden es *schreibt*, con *-t*: es para varios. *ihr lest* → *lest!*"),
      A("Du musst zum Bahnhof? ___ hier aus!", "Steig", "Steigt", "Du", "Le hablás a uno (*Du*): *du steigst aus* → *steig aus!*", ["musst"]),
      B("Ihr müsst zum Bahnhof? ___ hier aus!", "Steigt", "Steig", "Ihr", "Les hablás a varios (*Ihr*): *ihr steigt aus* → *steigt aus!*", ["müsst"]),
      A("Tim, ___ mich bitte heute Abend an!", "ruf", "ruft", "Tim", "A *Tim* solo: *du rufst an* → *ruf … an!*"),
      B("Tim und Lisa, ___ mich bitte heute Abend an!", "ruft", "ruf", "Tim und Lisa", "A los dos: *ihr ruft an* → *ruft … an!*"),
      A("Mama, ___ bitte an der Ecke!", "warte", "wartet", "Mama", "A *Mama* sola: *warte!* Con raíz en *-t*, el imperativo de *du* lleva *-e*."),
      B("Kinder, ___ bitte an der Ecke!", "wartet", "warte", "Kinder", "A varios: *ihr wartet* → *wartet!*"),
      A("___ geradeaus und nimm dann die Straße links!", "Geh", "Geht", "nimm", "La otra orden es *nimm*, para uno: *geh!*"),
      B("___ geradeaus und nehmt dann die Straße links!", "Geht", "Geh", "nehmt", "La otra orden es *nehmt*, para varios: *geht!*"),
      A("___ doch mit, Papa! Der Film fängt an.", "Komm", "Kommt", "Papa", "Le hablás a *Papa*, uno solo: *komm mit!*"),
      B("___ doch mit, Kinder! Der Film fängt an.", "Kommt", "Komm", "Kinder", "*Kinder*, varios: *kommt mit!*")
    ] },

    // Semana 10: nuestro «su».  El dueño está siempre dicho; la terminación
    // es la misma en las dos opciones, para que decida solo el dueño.
    { id: "seinihr", week: 10, title: "sein o ihr", sub: "«su»: ¿el dueño es él o algo neutro (sein), o es ella o son varios (ihr)?", items: [
      A("Paul hat eine Wohnung. ___ Wohnung ist klein.", "Seine", "Ihre", "Paul", "El dueño es *Paul*, él: *sein*. La *-e* la pone *die Wohnung*."),
      B("Anna hat ein Sofa. ___ Sofa ist alt.", "Ihr", "Sein", "Anna", "La dueña es *Anna*, ella: *ihr*. Que *das Sofa* sea neutro no cambia de quién es."),
      A("Mein Vater hat ein Auto. ___ Auto ist sehr alt.", "Sein", "Ihr", "Mein Vater", "El auto es de él (*mein Vater*): *sein Auto*."),
      B("Meine Mutter hat einen Balkon. ___ Balkon ist sehr schön.", "Ihr", "Sein", "Meine Mutter", "El balcón es de ella (*meine Mutter*): *ihr Balkon*, aunque *Balkon* sea masculino."),
      A("Tim hat eine Schwester. ___ Schwester heißt Julia.", "Seine", "Ihre", "Tim", "Es la hermana de *Tim*, de él: *seine Schwester*. No mires si la hermana es mujer, mirá de quién es."),
      B("Anna hat einen Bruder. ___ Bruder heißt Max.", "Ihr", "Sein", "Anna", "Es el hermano de *Anna*, de ella: *ihr Bruder*. No mires si el hermano es varón, mirá de quién es."),
      A("Das ist Herr Klein, und das ist ___ Frau.", "seine", "ihre", "Herr Klein", "La mujer de él (*Herr Klein*): *seine Frau*.", ["das"]),
      B("Das ist Frau Weber, und das ist ___ Mann.", "ihr", "sein", "Frau Weber", "El marido de ella (*Frau Weber*): *ihr Mann*.", ["das"]),
      A("Das Kind hat ein Zimmer. ___ Zimmer ist hell.", "Sein", "Ihr", "Das Kind", "*das Kind* es neutro: lo de *es* también es *sein*."),
      B("Die Kinder haben ein Zimmer. ___ Zimmer ist hell.", "Ihr", "Sein", "Die Kinder", "*Die Kinder* son varios, ellos: *ihr Zimmer*. Uno solo, *das Kind*, sería *sein*.", ["haben"]),
      A("Max wohnt in Köln. ___ Küche ist sehr dunkel.", "Seine", "Ihre", "Max", "La cocina de *Max*, de él: *seine Küche*."),
      B("Lisa wohnt in Wien. ___ Miete ist sehr hoch.", "Ihre", "Seine", "Lisa", "El alquiler de *Lisa*, de ella: *ihre Miete*."),
      A("Lukas ist müde. ___ Bett ist neu, aber zu klein.", "Sein", "Ihr", "Lukas", "La cama de *Lukas*, de él: *sein Bett*."),
      B("Julia ist müde. ___ Bett ist neu, aber zu klein.", "Ihr", "Sein", "Julia", "La cama de *Julia*, de ella: *ihr Bett*."),
      A("Mein Bruder ist nicht da. Ich habe ___ Handy.", "sein", "ihr", "Mein Bruder", "El celular de él (*mein Bruder*): *sein Handy*."),
      B("Meine Schwester ist nicht da. Ich habe ___ Handy.", "ihr", "sein", "Meine Schwester", "El celular de ella (*meine Schwester*): *ihr Handy*."),
      A("Der Vermieter wohnt hier. Das ist ___ Balkon.", "sein", "ihr", "Der Vermieter", "El balcón del dueño, de él: *sein Balkon*."),
      B("Meine Eltern wohnen hier. Das ist ___ Schlafzimmer.", "ihr", "sein", "Meine Eltern", "El dormitorio de los dos (*meine Eltern*), de ellos: *ihr Schlafzimmer*.", ["wohnen"]),
      A("Herr Weber hat eine Katze und einen Hund. Ich finde ___ Hund schön.", "seinen", "ihren", "Herr Weber", "El perro de *Herr Weber*, de él: *sein*; en acusativo masculino, *seinen Hund*."),
      B("Paul und Lisa haben eine Katze und einen Hund. Ich finde ___ Hund schön.", "ihren", "seinen", "Paul und Lisa", "El perro de los dos, de ellos: *ihr*; en acusativo masculino, *ihren Hund*.", ["haben"])
    ] },

    // Semana 11: el verbo en segundo lugar, con el Perfekt.  *Gestern ich
    // habe* es el error de siempre; und y aber no cuentan como posición 1.
    { id: "ichhabe", week: 11, title: "ich habe o habe ich", sub: "¿ya hay algo en la posición 1 (gestern, dann: habe ich) o no, porque und y aber no cuentan (ich habe)?", items: [
      A("___ gestern Pizza gegessen.", "Ich habe", "Habe ich", "gestern", "Adelante no hay nada: *gestern* va después. El sujeto ocupa la posición 1: *Ich habe*."),
      B("Gestern ___ Pizza gegessen.", "habe ich", "ich habe", "Gestern", "*Gestern* ocupa la posición 1: el verbo va enseguida y el sujeto, detrás. *Gestern ich habe* no se dice."),
      A("Paul hat gekocht, und ___ geputzt.", "ich habe", "habe ich", "und", "*und* une y no cuenta como posición: después empieza todo de nuevo, sujeto y verbo."),
      B("Paul hat geputzt, und dann ___ gegessen.", "haben wir", "wir haben", "dann", "*und* no cuenta, pero *dann* sí: ocupa la posición 1 y el verbo va enseguida."),
      A("Lisa hat getanzt, aber ___ nicht getanzt.", "wir haben", "haben wir", "aber", "*aber* no ocupa la posición 1: *wir haben*."),
      B("Zuerst ___ eingekauft und dann gekocht.", "habe ich", "ich habe", "Zuerst", "*Zuerst* ocupa la posición 1: *habe ich*.", ["dann"]),
      A("___ am Samstag Fußball gespielt.", "Wir haben", "Haben wir", "am Samstag", "*am Samstag* va en el medio, así que la posición 1 es para el sujeto: *Wir haben*."),
      B("Am Samstag ___ Fußball gespielt.", "haben wir", "wir haben", "Am Samstag", "*Am Samstag* son dos palabras, pero una sola pieza: ocupa la posición 1 y sigue el verbo."),
      A("Ich habe Anna gesucht, aber ___ geschlafen.", "sie hat", "hat sie", "aber", "*aber* no cuenta como posición: *sie hat*."),
      B("Am Abend ___ lange ferngesehen.", "hat sie", "sie hat", "Am Abend", "*Am Abend* ocupa la posición 1: primero *hat* y después *sie*."),
      A("Max hat eine Stunde gewartet, und ___ gearbeitet.", "Paul hat", "hat Paul", "und", "Después de *und* arranca otra oración: sujeto en la posición 1 y verbo en la 2."),
      B("Letzte Woche ___ einen Ausflug gemacht.", "hat Paul", "Paul hat", "Letzte Woche", "*Letzte Woche* ocupa la posición 1: *hat* va antes que *Paul*."),
      A("___ den Film schon gesehen.", "Ich habe", "Habe ich", "den Film", "*den Film* está después del verbo, en su lugar de siempre: el sujeto abre la oración."),
      B("Den Film ___ schon gesehen.", "habe ich", "ich habe", "Den Film", "Si lo que abre es el objeto (*Den Film*), el sujeto también pasa detrás del verbo."),
      A("Gestern habe ich gekocht, und ___ aufgeräumt.", "ihr habt", "habt ihr", "und", "*Gestern* mandaba en la primera oración. Después de *und* empieza otra, con su sujeto adelante."),
      B("Um acht Uhr ___ Brot gekauft und gefrühstückt.", "haben wir", "wir haben", "Um acht Uhr", "La hora entera (*Um acht Uhr*) es una sola pieza en la posición 1: sigue *haben*."),
      A("Er hat viel geschrieben, aber ___ nichts verstanden.", "ich habe", "habe ich", "aber", "*aber* no mueve nada: *ich habe*."),
      B("Danach ___ Paul angerufen.", "habe ich", "ich habe", "Danach", "*Danach* (después de eso) es un adverbio y ocupa la posición 1: *habe ich*."),
      A("___ heute zwei Stunden gelernt.", "Wir haben", "Haben wir", "heute", "*heute* va después del verbo: la posición 1 es del sujeto. Con *Haben wir* sería una pregunta."),
      B("Heute ___ zwei Stunden gelernt.", "haben wir", "wir haben", "Heute", "*Heute* abre la oración: el verbo sigue segundo y *wir* pasa detrás.")
    ] },

    // Semana 12: movimiento de un lugar a otro o cambio de estado → sein
    // (y sein, bleiben, passieren); casi todo lo demás → haben.
    { id: "habensein", week: 12, title: "haben o sein", sub: "en el Perfekt: ¿te movés o cambiás de estado, o hacés otra cosa?", items: [
      A("Paul ___ mich gestern am Bahnhof abgeholt.", "hat", "ist", "abgeholt", "*abholen* (ir a buscar) tiene movimiento, pero también objeto (*mich*): *haben*. *sein* es para el que solo se traslada.", ["mich", "Bahnhof"]),
      B("Ich ___ gestern nach Berlin gefahren.", "bin", "habe", "gefahren", "*fahren nach* = ir de un lugar a otro: Perfekt con *sein*.", ["nach", "Berlin"]),
      A("Wir ___ den ganzen Tag gearbeitet.", "haben", "sind", "gearbeitet", "*arbeiten* es una actividad, sin movimiento ni cambio: *haben*."),
      B("Wir ___ um sechs Uhr aufgestanden.", "sind", "haben", "aufgestanden", "*aufstehen* es un cambio de estado (de acostado a levantado): *sein*."),
      A("Was ___ du aus Wien mitgebracht?", "hast", "bist", "mitgebracht", "*mitbringen* (traer) lleva objeto (*was*): *haben*, aunque vengas de viaje.", ["Was"]),
      B("___ du schon in Wien gewesen?", "Bist", "Hast", "gewesen", "*sein* hace su propio Perfekt con *sein*: *ich bin gewesen*, como *bleiben* y *passieren*."),
      A("Mein Opa ___ lange geschlafen.", "hat", "ist", "geschlafen", "Dormir no te lleva a ningún lado: *haben*. Pero *einschlafen* (dormirse) es un cambio: *ist eingeschlafen*."),
      B("Er ___ am Sonntag zu Hause geblieben.", "ist", "hat", "geblieben", "*bleiben* (quedarse) va con *sein*, aunque no haya movimiento: es uno de los tres que hay que memorizar."),
      A("Wir ___ am Samstag bis zwei Uhr getanzt.", "haben", "sind", "getanzt", "Bailar mueve el cuerpo, pero no te lleva de un lugar a otro: *haben*."),
      B("Sie ___ mit dem Zug gekommen.", "ist", "hat", "gekommen", "*kommen* = llegar de un lugar a otro: *sein*.", ["Zug"]),
      A("Ihr ___ viel gelernt.", "habt", "seid", "gelernt", "*lernen* es una actividad, sin movimiento ni cambio: *haben*."),
      B("Was ___ gestern im Büro passiert?", "ist", "hat", "passiert", "*passieren* (pasar, ocurrir) va siempre con *sein*: *Was ist passiert?*"),
      A("Ich ___ am Sonntag meine Oma in Köln besucht.", "habe", "bin", "besucht", "*besuchen* lleva objeto (*meine Oma*): *haben*, aunque hayas viajado. El viaje sería *Ich bin nach Köln gefahren*.", ["meine", "Oma"]),
      B("Ihr ___ sehr spät eingeschlafen.", "seid", "habt", "eingeschlafen", "*einschlafen* = pasar de despierto a dormido, un cambio de estado: *sein*."),
      A("Wir ___ am Samstag Fußball gespielt.", "haben", "sind", "gespielt", "*spielen* es una actividad: *haben*."),
      B("Ich ___ bis ans andere Ufer geschwommen.", "bin", "habe", "geschwommen", "*schwimmen* hasta un lugar es ir de un lado a otro: *sein*.", ["bis"]),
      A("Was ___ ihr am Wochenende gemacht?", "habt", "seid", "gemacht", "*machen* (hacer) va con *haben*: no dice que te muevas ni que cambies."),
      B("Mein Sohn ___ groß geworden.", "ist", "hat", "geworden", "*werden* (ponerse, volverse) es el cambio de estado por excelencia: *sein*.", ["groß"]),
      A("Ich ___ zwei Stunden gewartet.", "habe", "bin", "gewartet", "Esperar es quedarte quieto haciendo algo: *haben*."),
      B("Wir ___ den ganzen Tag in den Bergen gewandert.", "sind", "haben", "gewandert", "*wandern* (caminar por la montaña) es desplazarse: *sein*. Compará: *Wir haben den ganzen Tag gearbeitet*.")
    ] },

    // Semana 14: las preposiciones de dos casos.  Solo masculinos, para que
    // compitan dem y den, y sin in/an (que se contraen en im/am).
    { id: "wowohin", week: 14, title: "dem o den", sub: "¿dónde está? (wo?, dativo) o ¿adónde va? (wohin?, acusativo)", items: [
      A("Das Buch liegt auf ___ Tisch.", "dem", "den", "liegt", "*liegen* = estar acostado, quieto en un lugar (*wo?*): dativo, *auf dem Tisch*."),
      B("Ich lege das Buch auf ___ Tisch.", "den", "dem", "lege", "*legen* = poner acostado: el libro va hacia la mesa (*wohin?*), acusativo, *auf den Tisch*."),
      A("Die Flasche steht neben ___ Kühlschrank.", "dem", "den", "steht", "*stehen* = estar parado en un lugar, sin moverse (*wo?*): dativo."),
      B("Er stellt die Flasche neben ___ Kühlschrank.", "den", "dem", "stellt", "*stellen* = poner parado: la botella va hacia ahí (*wohin?*), acusativo."),
      A("Die Katze sitzt unter ___ Tisch.", "dem", "den", "sitzt", "*sitzen* = estar sentado: un lugar (*wo?*), dativo."),
      B("Ich setze das Kind auf ___ Stuhl.", "den", "dem", "setze", "*setzen* = sentar a alguien: lo llevás a la silla (*wohin?*), acusativo."),
      A("Das Bild hängt über ___ Schreibtisch.", "dem", "den", "Das Bild hängt", "*hängen* sin objeto (el cuadro cuelga) es estar en un lugar (*wo?*): dativo."),
      B("Er hängt das Bild über ___ Schreibtisch.", "den", "dem", "hängt das Bild", "*hängen* con objeto (él cuelga el cuadro) es una acción hacia un lugar (*wohin?*): acusativo."),
      A("Der Hund schläft auf ___ Teppich.", "dem", "den", "schläft", "Dormir pasa en un lugar, el perro no va a ningún lado (*wo?*): dativo."),
      B("Sie legt den Brief neben ___ Computer.", "den", "dem", "legt", "*legen* = dejar algo acostado en un lugar: hay movimiento (*wohin?*), acusativo."),
      A("Wir warten vor ___ Bahnhof.", "dem", "den", "warten", "Esperar es quedarse en un lugar (*wo?*): dativo, *vor dem Bahnhof* (delante de la estación)."),
      B("Stell das Fahrrad hinter ___ Baum!", "den", "dem", "Stell", "*Stell!* (imperativo de *stellen*) = poné: la bici va hacia atrás del árbol (*wohin?*), acusativo."),
      A("Das Fahrrad steht hinter ___ Baum.", "dem", "den", "steht", "*stehen*: la bici ya está ahí, quieta (*wo?*): dativo."),
      B("Wir stellen das Sofa neben ___ Schrank.", "den", "dem", "stellen", "*stellen* = poner: el sillón va hacia al lado del ropero (*wohin?*), acusativo."),
      A("Mein Auto steht vor ___ Supermarkt.", "dem", "den", "steht", "*stehen*: el auto está estacionado ahí (*wo?*): dativo."),
      B("Leg die Zeitung auf ___ Stuhl!", "den", "dem", "Leg", "*Leg!* (imperativo de *legen*) = dejá: el diario va hacia la silla (*wohin?*), acusativo."),
      A("Der Schlüssel liegt neben ___ Laptop.", "dem", "den", "liegt", "*liegen*: la llave está ahí, quieta (*wo?*): dativo."),
      B("Ich stelle die Tasche hinter ___ Sessel.", "den", "dem", "stelle", "*stellen* = poner: la cartera va hacia atrás del sillón (*wohin?*), acusativo."),
      A("Die Kinder spielen auf ___ Spielplatz.", "dem", "den", "spielen", "Jugar pasa adentro de un lugar, sin ir hacia él (*wo?*): dativo."),
      B("Wir gehen jetzt auf ___ Spielplatz.", "den", "dem", "gehen", "*gehen auf* = ir hacia la plaza: dirección, destino (*wohin?*), acusativo.")
    ] },

    // Semana 18: weil manda el verbo conjugado al final; denn no mueve nada
    // (y nunca abre la oración).
    { id: "weildenn", week: 18, title: "weil o denn", sub: "¿el verbo se va al final o queda en segundo lugar?", items: [
      A("Ich bleibe zu Hause, ___ ich krank bin.", "weil", "denn", "krank bin", "El verbo conjugado (*bin*) está al final: eso pide *weil*. Con *denn* sería *denn ich bin krank*."),
      B("Ich bleibe zu Hause, ___ ich bin krank.", "denn", "weil", "bin krank", "*bin* va enseguida del sujeto, en segundo lugar, no al final: eso es *denn*, que no mueve el verbo."),
      A("Sie lernt Deutsch, ___ sie in Wien arbeiten möchte.", "weil", "denn", "arbeiten möchte", "*möchte* cierra la oración, detrás del infinitivo: verbo al final, *weil*."),
      B("Sie lernt Deutsch, ___ sie möchte in Wien arbeiten.", "denn", "weil", "möchte in Wien", "*möchte* está en segundo lugar y el infinitivo al final, como en una oración normal: *denn*.", ["arbeiten"]),
      A("Wir nehmen ein Taxi, ___ der Bus nicht kommt.", "weil", "denn", "nicht kommt", "*kommt* está al final, después de *nicht*: subordinada con *weil*."),
      B("Wir nehmen ein Taxi, ___ der Bus kommt nicht.", "denn", "weil", "kommt nicht", "*kommt* en segundo lugar, con *nicht* detrás: orden normal, *denn*."),
      A("Er ist müde, ___ er früh aufgestanden ist.", "weil", "denn", "aufgestanden ist", "En el Perfekt, *ist* se va detrás del participio, al final: *weil*."),
      B("Mein Bruder ist müde, ___ er ist früh aufgestanden.", "denn", "weil", "ist früh", "*ist* en segundo lugar y el participio al final: el Perfekt de siempre, sin tocar. Eso es *denn*.", ["aufgestanden"]),
      A("Ich rufe dich an, ___ ich eine Frage habe.", "weil", "denn", "Frage habe", "*habe* está al final, después del objeto: *weil*."),
      B("Ich rufe dich an, ___ ich habe eine Frage.", "denn", "weil", "habe eine Frage", "*habe* va en segundo lugar, antes del objeto: *denn* no mueve el verbo."),
      A("___ es regnet, bleiben wir heute drinnen.", "Weil", "Denn", "regnet", "*denn* nunca abre la oración; además *regnet* está al final de su parte: *weil*. Y después, verbo con verbo: *regnet, bleiben*.", ["bleiben"]),
      B("Er trinkt keinen Kaffee, ___ er kann dann nicht schlafen.", "denn", "weil", "kann dann", "*kann* va en segundo lugar y el infinitivo al final: orden normal, *denn*.", ["schlafen"]),
      A("Ich kann nicht kommen, ___ ich arbeiten muss.", "weil", "denn", "arbeiten muss", "El modal (*muss*) se va al final, detrás del infinitivo: *weil*."),
      B("Ich kann nicht kommen, ___ ich muss arbeiten.", "denn", "weil", "muss arbeiten", "El modal (*muss*) en segundo lugar y el infinitivo al final: *denn*."),
      A("Wir gehen früh schlafen, ___ wir morgen früh aufstehen.", "weil", "denn", "aufstehen", "El separable queda entero (*aufstehen*) al final: el verbo se fue al final, *weil*."),
      B("Wir gehen früh schlafen, ___ morgen stehen wir früh auf.", "denn", "weil", "stehen wir", "Después de *denn* va una oración normal: *morgen* en el lugar 1, *stehen* en el 2 y *auf* al final."),
      A("Er trinkt keinen Kaffee, ___ er dann nicht schlafen kann.", "weil", "denn", "schlafen kann", "El modal (*kann*) cierra la oración: *weil*."),
      B("Sie fährt mit dem Rad, ___ das ist billiger.", "denn", "weil", "ist billiger", "*ist* va en segundo lugar, antes de *billiger*: *denn*. Con *weil*: *weil das billiger ist*."),
      A("Sie fährt mit dem Rad, ___ das billiger ist.", "weil", "denn", "billiger ist", "*ist* está al final: *weil*. Con *denn*: *denn das ist billiger*."),
      B("Ich esse heute nichts, ___ ich habe keinen Hunger.", "denn", "weil", "habe keinen", "*habe* va en segundo lugar, antes de *keinen Hunger*: orden normal, *denn*.")
    ] },

    // Semana 20: seit + presente para lo que sigue («hace … que»); vor + pasado
    // para lo que ya pasó («hace … llegué»).
    { id: "seitvor", week: 20, title: "seit o vor", sub: "«hace tres años que…» (y sigue) o «hace tres años» (y ya pasó)", items: [
      A("Ich wohne ___ drei Jahren in Berlin.", "seit", "vor", "wohne", "Seguís viviendo ahí (presente, *wohne*): *seit* = hace tres años que vivo (desde hace). *vor* va con algo que ya terminó."),
      B("Ich bin ___ drei Jahren nach Berlin gekommen.", "vor", "seit", "gekommen", "*bin gekommen*: algo que pasó una vez y terminó → *vor* = hace tres años (llegué).", ["bin", "nach"]),
      A("Wir kennen uns ___ zehn Jahren.", "seit", "vor", "kennen", "*kennen* en presente: se conocen desde hace diez años y sigue: *seit*."),
      B("Wir haben uns ___ zehn Jahren kennengelernt.", "vor", "seit", "kennengelernt", "*kennenlernen* (conocerse) pasó un día y terminó: *vor* = hace diez años.", ["haben"]),
      A("Sie lernt ___ einem Monat Deutsch.", "seit", "vor", "lernt", "*lernt* en presente: empezó hace un mes y sigue estudiando: *seit*. En castellano, «hace un mes que estudia»."),
      B("Sie hat ___ einem Monat mit dem Kurs angefangen.", "vor", "seit", "angefangen", "*hat angefangen*: el comienzo es un momento que ya pasó → *vor*.", ["hat"]),
      A("Ich warte schon ___ einer Stunde hier.", "seit", "vor", "warte schon", "*warte schon* (presente): todavía estás esperando → *seit*. El alemán no usa pasado acá."),
      B("Er hat mich ___ einer Stunde angerufen.", "vor", "seit", "angerufen", "*hat angerufen*: la llamada ya pasó y terminó → *vor*.", ["hat"]),
      A("Er arbeitet ___ zwei Wochen in einer Bäckerei.", "seit", "vor", "arbeitet", "*arbeitet* (presente): sigue trabajando ahí → *seit*."),
      B("___ zwei Wochen war ich in Hamburg.", "Vor", "Seit", "war", "*war* (pasado): ya no estás en Hamburgo → *vor* = hace dos semanas."),
      A("___ einer Woche regnet es jeden Tag.", "Seit", "Vor", "regnet", "*regnet* (presente): sigue lloviendo → *seit*.", ["jeden", "Tag"]),
      B("Der Zug ist ___ fünf Minuten abgefahren.", "vor", "seit", "abgefahren", "*ist abgefahren*: el tren ya salió, es un momento del pasado → *vor*.", ["ist"]),
      A("Ich habe ___ drei Tagen Kopfschmerzen.", "seit", "vor", "habe", "*habe* (presente): te sigue doliendo → *seit* = hace tres días que me duele."),
      B("Ich war ___ drei Tagen beim Arzt.", "vor", "seit", "war", "*war* (pasado): la visita al médico ya pasó → *vor*."),
      A("Wir sind ___ fünf Stunden unterwegs.", "seit", "vor", "unterwegs", "*sind unterwegs* = estamos en viaje, todavía: *seit*.", ["sind"]),
      B("___ einer Woche hat es den ganzen Tag geregnet.", "Vor", "Seit", "geregnet", "*hat geregnet*: fue un día del pasado y terminó → *vor*.", ["hat"]),
      A("Ich spiele ___ acht Jahren Gitarre.", "seit", "vor", "spiele", "*spiele* (presente): seguís tocando → *seit*."),
      B("Meine Eltern haben ___ 30 Jahren geheiratet.", "vor", "seit", "geheiratet", "*haben geheiratet*: el casamiento fue un día → *vor*. Para lo que sigue: *Sie sind seit 30 Jahren verheiratet*.", ["haben"]),
      A("Die Kinder schlafen ___ einer halben Stunde.", "seit", "vor", "schlafen", "*schlafen* (presente): siguen durmiendo → *seit*."),
      B("Ich habe ___ einer halben Stunde gegessen.", "vor", "seit", "gegessen", "*habe gegessen*: la comida ya terminó → *vor* = hace media hora.", ["habe"])
    ] },

    // Semana 21: als para una vez o un período cerrado del pasado; wenn para
    // cada vez que (pasado) y para cuando/si en presente y futuro.
    { id: "alswenn", week: 21, title: "als o wenn", sub: "¿una vez en el pasado, o cada vez / si / cuando ahora o después?", items: [
      A("___ ich klein war, wohnte ich in Córdoba.", "Als", "Wenn", "klein war", "La infancia es un período del pasado que pasó una sola vez: *als*.", ["wohnte"]),
      B("___ ich Zeit habe, gehe ich ins Kino.", "Wenn", "Als", "Zeit habe", "Presente (*habe*): cuando o siempre que tengo tiempo → *wenn*. *als* es solo para el pasado.", ["gehe"]),
      A("___ ich 2019 nach Berlin kam, sprach ich kein Deutsch.", "Als", "Wenn", "2019", "Un año concreto, una sola llegada: *als*.", ["kam", "sprach"]),
      B("Immer ___ es regnete, blieben wir zu Hause.", "wenn", "als", "Immer", "*Immer* = cada vez: en el pasado, lo que se repite va con *wenn*."),
      A("___ wir letzten Sommer in Rom waren, war es sehr heiß.", "Als", "Wenn", "letzten Sommer", "*letzten Sommer*: un viaje, una vez, en el pasado → *als*.", ["waren", "war"]),
      B("Jedes Mal, ___ ich sie besuchte, kochte sie Pasta.", "wenn", "als", "Jedes Mal", "*Jedes Mal* = cada vez que: lo repetido, aunque sea pasado, va con *wenn*."),
      A("___ mein Vater jung war, gab es kein Internet.", "Als", "Wenn", "jung war", "La juventud de tu papá es un período cerrado del pasado: *als*.", ["gab"]),
      B("___ du morgen kommst, bring bitte Brot mit.", "Wenn", "Als", "morgen", "*morgen*: futuro → *wenn* (cuando). *als* nunca mira hacia adelante.", ["kommst", "bring"]),
      A("___ das Telefon gestern Abend klingelte, war ich unter der Dusche.", "Als", "Wenn", "gestern Abend", "*gestern Abend*: pasó una vez → *als*.", ["klingelte", "war"]),
      B("Früher gingen wir jedes Mal an den Fluss, ___ wir in Rosario waren.", "wenn", "als", "jedes Mal", "*jedes Mal* = cada vez que estábamos en Rosario: se repite → *wenn*. Con *als* sería una sola estadía.", ["Früher"]),
      A("___ ich zum ersten Mal Schnee sah, war ich zehn.", "Als", "Wenn", "zum ersten Mal", "*zum ersten Mal*: la primera vez es una sola → *als*.", ["sah", "war", "zehn"]),
      B("Jedes Jahr, ___ ich Geburtstag hatte, backte meine Oma einen Kuchen.", "wenn", "als", "Jedes Jahr", "*Jedes Jahr*: pasaba en cada cumpleaños → *wenn*, aunque sea pasado. *als* sería un solo cumpleaños."),
      A("Wir haben uns kennengelernt, ___ wir an der Uni waren.", "als", "wenn", "an der Uni", "Los años de la facu son un período cerrado del pasado: *als*.", ["waren", "kennengelernt"]),
      B("___ es morgen schön ist, fahren wir ans Meer.", "Wenn", "Als", "morgen", "*morgen*: futuro y condición (si mañana está lindo) → *wenn*.", ["fahren", "ist"]),
      A("___ der Film am Samstag zu Ende war, gingen wir essen.", "Als", "Wenn", "am Samstag", "*am Samstag*: un día concreto, una vez → *als*.", ["war", "gingen"]),
      B("Ich trinke immer Tee, ___ ich müde bin.", "wenn", "als", "trinke immer", "Presente y costumbre (*trinke immer*): *wenn*.", ["bin"]),
      A("Letzte Woche, ___ ich krank war, hat mir mein Bruder geholfen.", "als", "wenn", "Letzte Woche", "*Letzte Woche*: una vez, en el pasado → *als*.", ["war"]),
      B("Jeden Sommer, ___ die Schule zu Ende war, fuhren wir nach Mar del Plata.", "wenn", "als", "Jeden Sommer", "*Jeden Sommer* = cada verano: se repite → *wenn*."),
      A("Sie war sehr glücklich, ___ sie gestern den Job bekam.", "als", "wenn", "gestern", "*gestern*: pasó una vez → *als*.", ["war", "bekam"]),
      B("___ du willst, können wir heute Abend zusammen kochen.", "Wenn", "Als", "du willst", "*du willst* (presente): «si querés», una condición → *wenn*. *als* no sirve nunca para «si»." , ["können", "heute"])
    ] },

    // Semana 24: dass (conjunción, «que», verbo al final) o das (artículo,
    // pronombre o relativo de un sustantivo neutro).
    { id: "dassdas", week: 24, title: "dass o das", sub: "¿conjunción «que» o artículo / relativo de un sustantivo neutro?", items: [
      A("Ich glaube, ___ er heute kommt.", "dass", "das", "glaube", "Después de *glaube* + coma viene lo que creés, con el verbo al final: conjunción *dass*. No hay ningún sustantivo neutro al que remita."),
      B("Das ist das Buch, ___ ich gerade lese.", "das", "dass", "Buch", "*das Buch* es neutro y lo que sigue habla de él: relativo *das* (= «que», «el cual»), con una sola *s*."),
      A("Sie sagt, ___ sie keine Zeit hat.", "dass", "das", "sagt", "*sagt* + lo que dice: conjunción *dass*."),
      B("Das Kind, ___ dort spielt, ist mein Sohn.", "das", "dass", "Kind", "*das Kind* (neutro) y la relativa habla de él: *das*. Probá con «el cual»: si va, es *das*."),
      A("Ich hoffe, ___ das Wetter morgen gut ist.", "dass", "das", "hoffe", "*hoffe* + lo que esperás: *dass*. El *das* que sigue es el artículo de *das Wetter*."),
      B("___ Auto vor dem Haus gehört meinem Vater.", "Das", "Dass", "Auto", "*Auto* es neutro: el artículo es *das*. *dass* nunca va delante de un sustantivo."),
      A("Weißt du, ___ Anna schwanger ist?", "dass", "das", "Weißt du", "*Weißt du* + lo que sabés: conjunción *dass*, verbo al final."),
      B("Wo ist das Hotel, ___ du gebucht hast?", "das", "dass", "Hotel", "*das Hotel* (neutro): la relativa dice cuál, *das*."),
      A("Es ist wichtig, ___ du jeden Tag übst.", "dass", "das", "wichtig", "*Es ist wichtig* + qué es importante: *dass*, como nuestro «es importante que…»."),
      B("Ich kenne ein Restaurant, ___ sehr gut ist.", "das", "dass", "Restaurant", "*ein Restaurant* (neutro) y la relativa lo describe: *das*, aunque el artículo sea *ein*."),
      A("Ich finde es gut, ___ ihr kommt.", "dass", "das", "finde es gut", "*finde es gut* + lo que te parece bien: *dass*."),
      B("Siehst du ___ Haus da drüben?", "das", "dass", "Haus", "*Haus* es neutro: artículo *das* (acusativo, igual que el nominativo)."),
      A("Er hat gesagt, ___ das Restaurant geschlossen ist.", "dass", "das", "gesagt", "*hat gesagt* + lo que dijo: *dass*. El segundo *das* es el artículo de *Restaurant*."),
      B("Das Fahrrad, ___ ich gekauft habe, war billig.", "das", "dass", "Fahrrad", "*das Fahrrad* (neutro) es el objeto de la relativa: *das* (en neutro, acusativo = nominativo)."),
      A("Schade, ___ du nicht mitkommst.", "dass", "das", "Schade", "*Schade* = qué lástima + lo que da lástima: *dass*."),
      B("Das ist ein Problem, ___ wir lösen müssen.", "das", "dass", "Problem", "*ein Problem* (neutro) es lo que hay que resolver: relativo *das*."),
      A("Ich weiß, ___ das schwer ist.", "dass", "das", "weiß", "*weiß* + lo que sabés: *dass*. Si podés decir «que», es *dass*; si podés decir «el cual» o «eso», es *das*."),
      B("Gib mir bitte ___ Salz.", "das", "dass", "Salz", "*Salz* es neutro: artículo *das*. Delante de un sustantivo nunca va *dass*."),
      A("Wir freuen uns, ___ ihr da seid.", "dass", "das", "freuen uns", "*freuen uns* + de qué: conjunción *dass*, verbo (*seid*) al final."),
      B("Das Zimmer, ___ wir gemietet haben, ist sehr klein.", "das", "dass", "Zimmer", "*das Zimmer* (neutro) y la relativa dice cuál: *das*.")
    ] },

    // Semana 27: wurde (pasiva en pasado o Präteritum de werden, «se hizo,
    // se puso») o würde (Konjunktiv II, nuestro condicional).
    { id: "wurdewuerde", week: 27, title: "wurde o würde", sub: "¿se hizo, se puso (pasado o pasiva) o haría (Konjunktiv II)?", items: [
      A("Das Haus ___ 1912 gebaut.", "wurde", "würde", "gebaut", "Participio al final (*gebaut*): pasiva en pasado, *wurde* = fue construida. *würde* va con infinitivo.", ["1912"]),
      B("Ich ___ gern nach Japan reisen.", "würde", "wurde", "reisen", "Infinitivo al final (*reisen*) y un deseo: *würde* = viajaría.", ["gern"]),
      A("Das Paket ___ gestern geliefert.", "wurde", "würde", "geliefert", "Participio (*geliefert*) + *gestern*: pasiva en pasado, *wurde*.", ["gestern"]),
      B("An deiner Stelle ___ ich das nicht machen.", "würde", "wurde", "An deiner Stelle", "*An deiner Stelle* = yo que vos: algo imaginado → *würde* (no lo haría).", ["machen"]),
      A("Es ___ schon dunkel, als wir nach Hause kamen.", "wurde", "würde", "kamen", "Todo pasa en el pasado (*kamen*): *wurde* = se hizo, se puso (oscuro). *würde* sería «se pondría».", ["als"]),
      B("___ Sie bitte das Fenster schließen?", "Würden", "Wurden", "bitte", "Un pedido amable (*bitte* + infinitivo): *Würden Sie…?* = ¿cerraría…?", ["schließen"]),
      A("Mein Bruder ___ 2015 Arzt.", "wurde", "würde", "2015", "Un año del pasado: Präteritum de *werden*, *wurde Arzt* = se recibió de médico.", ["Arzt"]),
      B("Wenn ich Zeit hätte, ___ ich mehr lesen.", "würde", "wurde", "hätte", "*Wenn … hätte*: condición irreal, Konjunktiv II en las dos partes → *würde* lesen.", ["Wenn", "lesen"]),
      A("Die Fenster ___ letzte Woche repariert.", "wurden", "würden", "repariert", "Participio (*repariert*) + *letzte Woche*: pasiva en pasado, *wurden* (plural).", ["letzte", "Woche"]),
      B("Was ___ du jetzt an meiner Stelle tun?", "würdest", "wurdest", "an meiner Stelle", "*an meiner Stelle* = en mi lugar: es imaginario, y *tun* queda en infinitivo → *würdest*.", ["tun"]),
      A("Der Brief ___ von meiner Oma geschrieben.", "wurde", "würde", "geschrieben", "Participio (*geschrieben*) + *von* (quién lo hizo): pasiva, *wurde*.", ["von"]),
      B("Sie ___ nie so etwas sagen.", "würde", "wurde", "sagen", "Infinitivo al final (*sagen*): *würde* = ella nunca diría algo así. *wurde* nunca va con infinitivo.", ["nie"]),
      A("Plötzlich ___ es ganz still im Saal.", "wurde", "würde", "Plötzlich", "*Plötzlich* (de repente) cuenta algo que pasó: *wurde* = se hizo silencio.", ["still"]),
      B("Ohne dich ___ ich das nicht schaffen.", "würde", "wurde", "schaffen", "Infinitivo (*schaffen*) y una condición imaginada (*ohne dich*): *würde* = no lo lograría.", ["Ohne", "dich"]),
      A("Die Rechnung ___ schon bezahlt.", "wurde", "würde", "bezahlt", "Participio (*bezahlt*): pasiva en pasado, *wurde* = ya se pagó.", ["schon"]),
      B("Es wäre schön, wenn du mich morgen besuchen ___.", "würdest", "wurdest", "wäre schön, wenn", "*Es wäre schön, wenn…* imagina: Konjunktiv II en las dos partes, y *besuchen* queda en infinitivo → *würdest*.", ["besuchen"]),
      A("Gestern ___ das Wetter immer schlechter.", "wurde", "würde", "Gestern", "*Gestern*: pasado → *wurde* (se puso cada vez peor).", ["schlechter"]),
      B("Wir ___ gern ein Haus am Meer kaufen.", "würden", "wurden", "kaufen", "Infinitivo al final (*kaufen*) y un deseo: *würden* = compraríamos.", ["gern"]),
      A("Die Stadt ___ im Krieg zerstört.", "wurde", "würde", "zerstört", "Participio (*zerstört*): pasiva en pasado, *wurde* = fue destruida.", ["Krieg"]),
      B("Mit mehr Geld ___ ich eine Weltreise machen.", "würde", "wurde", "machen", "Infinitivo (*machen*) y algo imaginado (*mit mehr Geld*): *würde* = haría.", ["Mit", "mehr", "Geld"])
    ] },

    // ---- Los casos y otras parejas (22-12-2026).  Van al final: el orden de
    // los de arriba no se toca.  Dentro de cada uno, la semana manda el léxico.

    // Semana 4: solo masculinos, que son los únicos que cambian.  En los de
    // «den», el sujeto es un pronombre o un plural: con die, das o un nombre
    // propio, «der» también daría una oración posible (Die Mutter liebt der
    // Hund = a la madre la quiere el perro).
    { id: "derden", week: 4, title: "der o den", sub: "el masculino, ¿es el sujeto (der) o el objeto directo (den)?", items: [
      A("___ Hund liebt mich.", "Der", "Den", "mich", "*mich* ya es el objeto (a mí): el que quiere es el perro, el sujeto → *der Hund*."),
      B("Ich brauche heute ___ Schlüssel.", "den", "der", "Ich brauche", "El sujeto es *ich*; la llave es lo que necesito, el objeto → *den Schlüssel*."),
      A("Arbeitet ___ Lehrer heute in Köln?", "der", "den", "Arbeitet", "*arbeiten* no lleva objeto: el profesor es el que trabaja, aunque en la pregunta vaya detrás del verbo → *der*."),
      B("Wir kaufen ___ Tisch und die Lampe.", "den", "der", "Wir kaufen", "Compramos nosotros (*wir*, sujeto); la mesa es lo comprado → *den Tisch*."),
      A("___ Mann hat zwei Kinder und einen Hund.", "Der", "Den", "einen Hund", "Lo que tiene es *einen Hund*, el objeto; el que tiene es el hombre, el sujeto → *der Mann*."),
      B("Brauchst du ___ Stuhl hier?", "den", "der", "Brauchst du", "El sujeto es *du*; la silla es lo que necesitás → *den Stuhl*."),
      A("In Berlin wohnt ___ Bruder, in Wien die Schwester.", "der", "den", "wohnt", "*wohnen* no lleva objeto: el hermano es el que vive ahí. Va detrás del verbo porque *in Berlin* ocupa el primer lugar."),
      B("Die Kinder lieben ___ Hund sehr.", "den", "der", "Die Kinder lieben", "El verbo en plural (*lieben*) señala al sujeto, *die Kinder*; el perro es el querido → *den Hund*."),
      A("Wie heißt ___ Lehrer aus Köln?", "der", "den", "heißt", "Con *heißen*, el que se llama así es el sujeto: *der Lehrer*. No hay objeto."),
      B("Er hat ___ Schlüssel, nicht die Tasche.", "den", "der", "Er hat", "El que tiene es *er*; la llave es lo que tiene, el objeto → *den Schlüssel*."),
      A("___ Stuhl ist sehr klein.", "Der", "Den", "ist", "*sein* (ser, estar) nunca lleva objeto: la silla es el sujeto → *der Stuhl*."),
      B("Ihr habt ___ Hund und wir die Katze.", "den", "der", "Ihr habt", "Los que tienen son ustedes (*ihr*); el perro es el objeto → *den Hund*."),
      A("Braucht ___ Bruder einen Tisch?", "der", "den", "einen Tisch", "*einen Tisch* es lo que hace falta, el objeto; el que necesita es el hermano, sujeto aunque vaya detrás del verbo → *der Bruder*."),
      B("Ich möchte ___ Tisch und die Stühle.", "den", "der", "Ich möchte", "Quiero yo (*ich*); la mesa es lo que quiero, el objeto → *den Tisch*."),
      A("Hier ist ___ Schlüssel, Anna!", "der", "den", "ist", "«Acá está la llave»: con *sein* no hay objeto, la llave es el sujeto aunque vaya después → *der Schlüssel*."),
      B("Wir brauchen ___ Lehrer heute.", "den", "der", "Wir brauchen", "Los que necesitamos somos nosotros (*wir*, sujeto); el profesor es a quien necesitamos, el objeto → *den Lehrer*."),
      A("Heute braucht mich ___ Lehrer.", "der", "den", "mich", "*mich* es el objeto (me necesita a mí): el profesor es el sujeto, aunque venga al final → *der Lehrer*."),
      B("Liebst du ___ Mann, Eva?", "den", "der", "Liebst du", "La que quiere es *du*, el sujeto; el hombre es el querido, el objeto → *den Mann*."),
      A("Heute kommt ___ Vater aus Chile.", "der", "den", "kommt", "*kommen* no lleva objeto: el que viene es el padre, sujeto. *Heute* ocupó el primer lugar y él pasó detrás del verbo."),
      B("Hast du ___ Kaffee, Anna?", "den", "der", "Hast du", "El sujeto es *du*; el café es lo que tenés, el objeto → *den Kaffee*.")
    ] },

    // Semana 4: lado «ein», neutro como objeto o masculino como sujeto; lado
    // «einen», masculino como objeto.
    { id: "eineinen", week: 4, title: "ein o einen", sub: "¿es un masculino que hace de objeto (einen), o un neutro o un sujeto (ein)?", items: [
      A("Das ist ___ Stuhl und kein Tisch.", "ein", "einen", "Das ist", "Después de *das ist* no hay objeto, se dice qué es: nominativo, *ein Stuhl*.", ["kein", "Stuhl"]),
      B("Wir brauchen hier ___ Stuhl.", "einen", "ein", "Stuhl", "*der Stuhl* es masculino y es lo que necesitamos, el objeto → *einen Stuhl*.", ["brauchen"]),
      A("Wir brauchen heute ___ Auto.", "ein", "einen", "Auto", "También es objeto, pero *das Auto* es neutro, y el neutro no cambia: *ein Auto*.", ["brauchen"]),
      B("Hat Anna auch ___ Bruder?", "einen", "ein", "Bruder", "*der Bruder*, masculino, y es lo que Anna tiene → *einen Bruder*.", ["Hat"]),
      A("Hier wohnt ___ Lehrer aus Chile.", "ein", "einen", "wohnt", "*Lehrer* es masculino, pero es el que vive ahí: sujeto → *ein Lehrer*. *wohnen* no lleva objeto.", ["Lehrer"]),
      B("Anna hat in Köln ___ Freund.", "einen", "ein", "Freund", "*der Freund*, masculino y objeto de *hat* → *einen Freund*.", ["hat"]),
      A("Anna hat in Wien ___ Zimmer.", "ein", "einen", "Zimmer", "*das Zimmer* es neutro: aunque sea el objeto de *hat*, queda *ein Zimmer*.", ["hat"]),
      B("Ich möchte bitte ___ Kaffee.", "einen", "ein", "Kaffee", "*der Kaffee*, masculino, y es lo que pedís → *einen Kaffee*.", ["möchte"]),
      A("Ich möchte bitte ___ Bier.", "ein", "einen", "Bier", "*das Bier* es neutro: al pedirlo no cambia, *ein Bier*.", ["möchte"]),
      B("Das Zimmer hat ___ Tisch und zwei Stühle.", "einen", "ein", "Tisch", "*der Tisch*, masculino, y es lo que el cuarto tiene → *einen Tisch*.", ["hat"]),
      A("Ist das hier ___ Schlüssel, Max?", "ein", "einen", "Ist das", "Con *sein* no hay objeto: preguntás qué es eso. Nominativo, *ein Schlüssel*.", ["Schlüssel"]),
      B("Ihr braucht heute ___ Schlüssel.", "einen", "ein", "Schlüssel", "*der Schlüssel*, masculino, y es lo que les hace falta → *einen Schlüssel*.", ["braucht"]),
      A("Das Mädchen hat ___ Handy und eine Tasche.", "ein", "einen", "Handy", "*das Handy* es neutro: como objeto queda igual, *ein Handy*.", ["hat", "eine"]),
      B("Eva hat ___ Sohn und zwei Töchter.", "einen", "ein", "Sohn", "*der Sohn*, masculino y objeto de *hat* → *einen Sohn*.", ["hat"]),
      A("Anna hat ___ Kind und ich habe zwei.", "ein", "einen", "Kind", "*das Kind* es neutro, sea nena o varón: como objeto, *ein Kind*.", ["hat", "habe"]),
      B("Habt ihr ___ Lehrer aus Berlin?", "einen", "ein", "Lehrer", "*der Lehrer*, masculino, y acá es el objeto de *habt* → *einen Lehrer*.", ["Habt"]),
      A("Heute kommt ___ Freund aus Chile.", "ein", "einen", "kommt", "*Freund* es masculino, pero es el que viene: sujeto → *ein Freund*.", ["Freund"]),
      B("Die Eltern kaufen ___ Computer.", "einen", "ein", "Computer", "*der Computer*, masculino, y es lo que compran → *einen Computer*.", ["kaufen"]),
      A("Die Eltern haben ___ Haus in Spanien.", "ein", "einen", "Haus", "*das Haus* es neutro: objeto y todo, *ein Haus*.", ["haben"]),
      B("Max hat ___ Hund und drei Katzen.", "einen", "ein", "Hund", "*der Hund*, masculino y objeto de *hat* → *einen Hund*.", ["hat"])
    ] },

    // Semana 7: la negación da vuelta el sentido.  Cada oración trae el
    // contexto que descarta la otra; «will / möchte» aparece en los dos lados
    // (no quiere y no hace falta / quiere y no lo dejan), para que no delate.
    { id: "muessenduerfen", week: 7, title: "nicht müssen o nicht dürfen", sub: "¿no hace falta (nicht müssen) o está prohibido (nicht dürfen)?", items: [
      A("Du ___ nicht tanzen, aber du kannst gern.", "musst", "darfst", "du kannst gern", "Si podés cuando quieras, prohibido no está: no hace falta que bailes → *nicht müssen*. Con *darfst* se contradiría.", ["aber"]),
      B("Kann ich hier parken? Nein, hier ___ man nicht parken.", "darf", "muss", "Kann ich", "Preguntás si se puede y te dicen que no: está prohibido → *nicht dürfen*. *Man muss nicht parken* sería «no es obligatorio estacionar».", ["Nein"]),
      A("Sie ___ nicht um acht Uhr kommen, neun Uhr ist auch gut.", "müssen", "dürfen", "auch gut", "A las nueve **también** está bien: las ocho no son obligatorias → *nicht müssen*. Con *dürfen* las ocho estarían prohibidas, y el *auch* no cerraría.", ["neun"]),
      B("Max möchte im Kino rauchen, aber das ___ man nicht.", "darf", "muss", "Max möchte", "Quiere y no se puede: falta el permiso → *nicht dürfen*. «Quiere, pero no es obligatorio» no tiene sentido.", ["aber", "Kino", "rauchen"]),
      A("Muss ich heute kochen? Nein, du ___ nicht.", "musst", "darfst", "Muss ich", "La pregunta es por la obligación (*Muss ich…?*), y el *Nein* la saca: no hace falta → *nicht müssen*.", ["Nein"]),
      B("Wir wollen hier Fußball spielen, aber die Polizei sagt: Hier ___ ihr nicht spielen!", "dürft", "müsst", "die Polizei sagt", "La policía los frena: está prohibido → *nicht dürfen*. *Ihr müsst nicht* sería «no están obligados», y ustedes querían jugar.", ["wollen", "aber", "hier"]),
      A("Das Wasser ist hier gratis. Wir ___ nicht zahlen.", "müssen", "dürfen", "gratis", "Es gratis: pagar no hace falta → *nicht müssen*. Prohibido no está.", ["Wasser"]),
      B("Stopp, das ist privat! Sie ___ hier nicht wandern!", "dürfen", "müssen", "privat", "Es privado y te frenan: está prohibido → *nicht dürfen*. *Sie müssen nicht* solo diría que no hace falta.", ["Stopp"]),
      A("Du willst heute nicht schwimmen? Kein Problem, du ___ nicht.", "musst", "darfst", "Kein Problem", "No querés, y no pasa nada: nadie te obliga → *nicht müssen*. Prohibirte algo que no querés hacer no tendría sentido.", ["willst", "nicht"]),
      B("Max will den Film sehen, aber er ___ nicht. Er ist zehn.", "darf", "muss", "Max will", "Quiere verlo y por la edad no lo dejan: prohibición → *nicht dürfen*.", ["aber", "zehn"]),
      A("Eva möchte kein Bier trinken. Das ist okay, sie ___ nicht.", "muss", "darf", "möchte kein Bier", "No quiere, y está bien: no está obligada → *nicht müssen*. Con *darf* se lo estarían prohibiendo.", ["okay"]),
      B("Wir wollen ins Kino gehen, aber der Vater sagt Nein: Wir ___ nicht.", "dürfen", "müssen", "sagt Nein", "Queremos ir y el padre dijo que no: no hay permiso → *nicht dürfen*.", ["wollen", "aber"]),
      A("Sie ___ nicht Deutsch sprechen, Frau López. Ich spreche auch Spanisch.", "müssen", "dürfen", "Ich spreche auch Spanisch", "Pueden hablar en castellano: el alemán no es obligatorio → *nicht müssen*."),
      B("Die Kinder wollen schwimmen. Die Mutter sagt: Nein, ihr ___ nicht!", "dürft", "müsst", "Nein", "Quieren nadar y la madre no los deja: falta el permiso → *nicht dürfen*. *Ihr müsst nicht* no contesta lo que piden.", ["wollen", "sagt", "Mutter"]),
      A("Müssen wir heute lernen, Frau Weber? Nein, heute ___ ihr nicht.", "müsst", "dürft", "Müssen wir", "La pregunta es por la obligación (*Müssen wir…?*) y el *Nein* la saca: no hace falta → *nicht müssen*.", ["Nein"]),
      B("Ich möchte so gern Kaffee trinken, aber der Arzt sagt, ich ___ nicht.", "darf", "muss", "der Arzt sagt", "Tenés ganas y el médico no te deja → *nicht dürfen*. *Ich muss nicht* sería «no estoy obligado», y vos querías.", ["möchte", "gern", "aber", "ich"]),
      A("Die Kinder wollen nicht singen? Gut, sie ___ nicht.", "müssen", "dürfen", "wollen nicht", "No quieren, y se acepta (*Gut*): nadie los obliga → *nicht müssen*. Prohibido no está.", ["Gut"]),
      B("Die Lehrerin sagt: Kein Handy! Wir ___ nicht telefonieren.", "dürfen", "müssen", "Kein Handy", "Es una orden: nada de celular. Está prohibido → *nicht dürfen*.", ["Lehrerin", "sagt"]),
      A("Du ___ nicht perfekt kochen, wir sind Freunde!", "musst", "darfst", "wir sind Freunde", "Entre amigos no hace falta que salga perfecto → *nicht müssen*. *Du darfst nicht* te lo prohibiría."),
      B("Du willst hier singen? Nein, das ___ du nicht!", "darfst", "musst", "Nein", "El *Nein* niega un permiso: está prohibido → *nicht dürfen*. Con *musst* sería «no estás obligado», y vos querías cantar.", ["willst"])
    ] },

    // Semana 13: el verbo decide.  Sin reflexivos (llegan en la 17).
    { id: "michmir", week: 13, title: "mich o mir", sub: "¿el verbo pide acusativo (mich, dich) o dativo (mir, dir)?", items: [
      A("Meine Mutter ruft ___ jeden Abend an.", "mich", "mir", "ruft", "*anrufen* (llamar por teléfono) lleva acusativo: a quien llaman es el objeto directo → *mich*."),
      B("Kannst du ___ bitte helfen?", "mir", "mich", "helfen", "*helfen* pide siempre dativo, aunque digamos «lo ayudo» → *mir*."),
      A("Verstehst du ___ oder spreche ich zu schnell?", "mich", "mir", "Verstehst", "*verstehen* lleva acusativo: a mí me entienden, soy el objeto directo → *mich*."),
      B("Der Film gefällt ___ nicht.", "mir", "mich", "gefällt", "*gefallen* es nuestro «gustar»: la película es el sujeto y la persona va en dativo → *mir*."),
      A("Ich habe ___ gestern im Supermarkt gesehen.", "dich", "dir", "gesehen", "*sehen* lleva acusativo: vos sos lo que vi → *dich*."),
      B("Das Fahrrad hier gehört ___.", "mir", "mich", "gehört", "*gehören* (ser de alguien) pide el dueño en dativo → *mir*: es mía."),
      A("Paul besucht ___ am Wochenende in Wien.", "mich", "mir", "besucht", "*besuchen* lleva acusativo: el visitado es el objeto directo → *mich*."),
      B("Meine Oma schenkt ___ zum Geburtstag ein Buch.", "mir", "mich", "ein Buch", "El objeto directo ya es *ein Buch*; el que lo recibe va en dativo → *mir*.", ["schenkt"]),
      A("Hat Anna ___ nicht eingeladen? Das ist nicht nett.", "dich", "dir", "eingeladen", "*einladen* lleva acusativo: el invitado es el objeto directo → *dich*."),
      B("Ich danke ___ sehr, Peter.", "dir", "dich", "danke", "*danken* pide dativo, como «te agradezco **a vos**» → *dir*."),
      A("Der Lehrer fragt ___ immer zuerst.", "mich", "mir", "fragt", "«Me pregunta» suena a dativo, pero *fragen* lleva acusativo → *mich*."),
      B("Wann antwortest du ___, Paul?", "mir", "mich", "antwortest", "*antworten* pide dativo (al revés que *fragen*) → *mir*."),
      A("Ich liebe ___ sehr, Anna.", "dich", "dir", "liebe", "*lieben* lleva acusativo: la persona querida es el objeto directo → *dich*."),
      B("Schmeckt ___ der Kuchen, Eva?", "dir", "dich", "Schmeckt", "*schmecken* funciona como «gustar»: la torta es el sujeto y a quien le gusta va en dativo → *dir*."),
      A("Kannst du ___ um acht Uhr abholen?", "mich", "mir", "abholen", "*abholen* (pasar a buscar) lleva acusativo: el buscado soy yo → *mich*."),
      B("Passt es ___ am Montag um zehn?", "dir", "dich", "Passt", "*passen* (venirle bien a alguien) pide dativo → *dir*, como «¿**te** viene bien?»."),
      A("Unser Nachbar kennt ___ sehr gut.", "mich", "mir", "kennt", "*kennen* lleva acusativo: a quien conoce es a mí → *mich*."),
      B("Zeigst du ___ morgen die Fotos aus Rom?", "mir", "mich", "die Fotos", "Lo que se muestra son *die Fotos*, el objeto directo; a quien se las mostrás va en dativo → *mir*.", ["Zeigst"]),
      A("Meine Kinder brauchen ___ heute zu Hause.", "mich", "mir", "brauchen", "*brauchen* (necesitar) lleva acusativo: lo que necesitan es a mí → *mich*."),
      B("Ich gratuliere ___ zum Geburtstag!", "dir", "dich", "gratuliere", "*gratulieren* pide dativo, aunque digamos «**lo** felicito» → *dir*.")
    ] },

    { id: "ihnihm", week: 13, title: "ihn o ihm", sub: "¿lo (acusativo: ihn) o le (dativo: ihm)? Vale también para las cosas con der", items: [
      A("Wo ist der Schlüssel? Ich finde ___ nicht.", "ihn", "ihm", "finde", "*finden* lleva acusativo: la llave (*der Schlüssel*) es lo que no encontrás → *ihn*."),
      B("Mein Freund hat viel Arbeit. Wir helfen ___ heute.", "ihm", "ihn", "helfen", "*helfen* pide dativo → *ihm*, aunque en castellano digas «**lo** ayudamos»."),
      A("Kennst du Paul? Ich treffe ___ morgen.", "ihn", "ihm", "treffe", "*treffen* (encontrarse con alguien) lleva acusativo en alemán → *ihn*.", ["Kennst"]),
      B("Paul hat Geburtstag. Ich schenke ___ ein Buch.", "ihm", "ihn", "ein Buch", "*ein Buch* ya es el objeto directo; Paul es quien lo recibe, dativo → *ihm*.", ["schenke"]),
      A("Der Kuchen ist sehr gut. Hast du ___ gekauft?", "ihn", "ihm", "gekauft", "La torta (*der Kuchen*) es lo que se compró, objeto directo → *ihn*."),
      B("Max isst noch ein Brötchen. Das Frühstück schmeckt ___.", "ihm", "ihn", "schmeckt", "Con *schmecken*, lo rico es el sujeto y la persona va en dativo → *ihm* (**le** gusta)."),
      A("Mein Vater kommt um acht. Ich hole ___ am Bahnhof ab.", "ihn", "ihm", "hole", "*abholen* (pasar a buscar) lleva acusativo → *ihn*."),
      B("Das ist Peter. Das Auto hier gehört ___.", "ihm", "ihn", "gehört", "*gehören* pide el dueño en dativo → *ihm*: el auto es de él."),
      A("Der Film war super. Hast du ___ auch gesehen?", "ihn", "ihm", "gesehen", "*der Film* es lo que se ve, objeto directo de *sehen* → *ihn*."),
      B("Das Kind hat Hunger. Ich gebe ___ einen Apfel.", "ihm", "ihn", "einen Apfel", "La manzana es el objeto directo; el nene la recibe, dativo → *ihm* (el neutro *das Kind* también da *ihm*).", ["gebe"]),
      A("Der Nachbar ist nett. Wir laden ___ am Samstag ein.", "ihn", "ihm", "laden", "*einladen* lleva acusativo: el invitado es el objeto directo → *ihn*."),
      B("Der Nachbar war sehr nett. Wir haben ___ gedankt.", "ihm", "ihn", "gedankt", "*danken* pide dativo → *ihm*: **le** agradecimos."),
      A("Herr Weber kann das erklären. Frag ___!", "ihn", "ihm", "Frag", "Decimos «pregunta**le**», pero *fragen* lleva acusativo → *ihn*. Es uno de los que más engañan."),
      B("Tom hat geschrieben. Hast du ___ schon geantwortet?", "ihm", "ihn", "geantwortet", "*antworten* pide dativo → *ihm*: ¿ya **le** contestaste?"),
      A("Dein Koffer ist hier. Möchtest du ___ mitnehmen?", "ihn", "ihm", "mitnehmen", "La valija es *der Koffer*, y es lo que te llevás: objeto directo → *ihn*, no «sie»."),
      B("Mein Bruder war im Konzert. Es hat ___ gut gefallen.", "ihm", "ihn", "gefallen", "*gefallen* = gustar: el concierto (*es*) es el sujeto y la persona va en dativo → *ihm*."),
      A("Mein Bruder wohnt in Wien. Ich besuche ___ jedes Jahr.", "ihn", "ihm", "besuche", "*besuchen* lleva acusativo → *ihn*: **lo** visito."),
      B("Mein Vater ist in Chile. Ich schreibe ___ eine Postkarte.", "ihm", "ihn", "eine Postkarte", "Lo que escribís es la postal, objeto directo; tu papá la recibe, dativo → *ihm*.", ["schreibe"]),
      A("Der Kaffee ist nicht gut. Ich trinke ___ nicht.", "ihn", "ihm", "trinke", "El café (*der Kaffee*) es lo que se toma, objeto directo → *ihn*."),
      B("Herr Weber hat heute keine Zeit. Passt es ___ am Montag?", "ihm", "ihn", "Passt", "*passen* (venirle bien a alguien) pide dativo → *ihm*.")
    ] },

    // Semana 13: el verbo (o mit + transporte, semana 9) ya pide dativo en
    // todas; lo que decide es el género del sustantivo.
    { id: "demder", week: 13, title: "dem o der", sub: "todo en dativo: ¿el sustantivo es masculino o neutro (dem), o femenino (der)?", items: [
      A("Ich helfe ___ Kind heute nicht.", "dem", "der", "Kind", "*das Kind*, neutro: en dativo, *dem Kind*.", ["helfe"]),
      B("Wir helfen ___ Oma heute in der Küche.", "der", "dem", "Oma", "*die Oma*, femenino: el dativo de *die* es *der*. No es el *der* masculino.", ["helfen", "Küche"]),
      A("Das Auto gehört ___ Vermieter.", "dem", "der", "Vermieter", "*der Vermieter*, masculino: en dativo, *dem Vermieter*.", ["gehört"]),
      B("Die Tasche gehört ___ Lehrerin.", "der", "dem", "Lehrerin", "*die Lehrerin*, femenino (*-in*): en dativo, *der Lehrerin*.", ["gehört"]),
      A("Das Hotel gefällt ___ Mädchen sehr.", "dem", "der", "Mädchen", "Es una nena, pero la palabra es neutra (*das Mädchen*, por el *-chen*): en dativo, *dem*.", ["gefällt"]),
      B("Die Wohnung gefällt ___ Frau nicht.", "der", "dem", "Frau", "*die Frau* en dativo es *der Frau*: a ella no le gusta.", ["gefällt"]),
      A("Kannst du ___ Hund Wasser geben?", "dem", "der", "Hund", "*der Hund*, masculino, y es quien recibe el agua: *dem Hund*.", ["geben"]),
      B("Gibst du ___ Katze bitte die Milch?", "der", "dem", "Katze", "*die Katze*, femenino, y es quien recibe la leche: *der Katze*.", ["Gibst"]),
      A("Wir gratulieren ___ Vater zum Geburtstag.", "dem", "der", "Vater", "*der Vater*, masculino: *gratulieren* + dativo, *dem Vater*.", ["gratulieren"]),
      B("Max dankt ___ Nachbarin sehr.", "der", "dem", "Nachbarin", "*die Nachbarin*, femenino: *danken* + dativo, *der Nachbarin*.", ["dankt"]),
      A("Anna fährt jeden Tag mit ___ Zug.", "dem", "der", "Zug", "*der Zug*, masculino: con *mit*, *dem Zug*.", ["mit"]),
      B("Ich fahre heute mit ___ Straßenbahn.", "der", "dem", "Straßenbahn", "*die Straßenbahn*, femenino (como *die Bahn*): con *mit*, *der Straßenbahn*.", ["mit"]),
      A("Das Essen schmeckt ___ Gast sehr gut.", "dem", "der", "Gast", "*der Gast*, masculino: *schmecken* + dativo, *dem Gast*.", ["schmeckt"]),
      B("Die Torte schmeckt ___ Familie sehr gut.", "der", "dem", "Familie", "*die Familie*, femenino: *schmecken* + dativo, *der Familie*.", ["schmeckt"]),
      A("Fahrt ihr mit ___ Auto ans Meer?", "dem", "der", "Auto", "*das Auto*, neutro: con *mit*, *dem Auto*, igual que el masculino.", ["mit"]),
      B("Kommst du mit ___ U-Bahn oder zu Fuß?", "der", "dem", "U-Bahn", "*die U-Bahn*, femenino: con *mit*, *der U-Bahn*.", ["mit"]),
      A("Wir zeigen ___ Freund aus Chile die Stadt.", "dem", "der", "Freund", "*der Freund*, masculino, y es a quien le muestran la ciudad: *dem Freund*.", ["zeigen"]),
      B("Ich schreibe ___ Freundin aus Köln eine Postkarte.", "der", "dem", "Freundin", "*die Freundin*, femenino, y es quien recibe la postal: *der Freundin*.", ["schreibe"]),
      A("Der Arzt antwortet ___ Mann nicht.", "dem", "der", "Mann", "*der Mann*, masculino: *antworten* + dativo, *dem Mann*.", ["antwortet"]),
      B("Tom schenkt ___ Mutter eine Torte.", "der", "dem", "Mutter", "*die Mutter*, femenino, y es quien recibe la torta: *der Mutter*.", ["schenkt"])
    ] },

    // Semana 13: siempre un masculino, para que decida el verbo.  En los de
    // «dem», ningún sustantivo con el plural igual en dativo (gehört den
    // Nachbarn = a los vecinos sería correcto).
    { id: "verbocaso", week: 13, title: "den Mann o dem Mann", sub: "¿qué caso pide el verbo: acusativo (den) o dativo (dem)?", items: [
      A("Ich frage ___ Lehrer morgen.", "den", "dem", "frage", "*fragen* lleva acusativo, aunque digamos «**le** pregunto» → *den Lehrer*."),
      B("Ich antworte ___ Lehrer morgen.", "dem", "den", "antworte", "*antworten* pide dativo: le contesto **a él** → *dem Lehrer*."),
      A("Wir besuchen ___ Vater am Sonntag.", "den", "dem", "besuchen", "*besuchen* lleva acusativo: el visitado es el objeto directo → *den Vater*."),
      B("Wir gratulieren ___ Freund zum Geburtstag.", "dem", "den", "gratulieren", "*gratulieren* pide dativo, aunque digamos «**lo** felicitamos» → *dem Freund*."),
      A("Kennst du ___ Mann hier?", "den", "dem", "Kennst", "*kennen* lleva acusativo → *den Mann*."),
      B("Hilfst du bitte ___ Mann hier?", "dem", "den", "Hilfst", "*helfen* pide siempre dativo → *dem Mann*."),
      A("Hast du ___ Arzt schon angerufen?", "den", "dem", "angerufen", "*anrufen* lleva acusativo: el llamado es el objeto directo → *den Arzt*."),
      B("Der Hund gehört ___ Vermieter.", "dem", "den", "gehört", "*gehören* pide el dueño en dativo → *dem Vermieter*."),
      A("Das Kind liebt ___ Hund sehr.", "den", "dem", "liebt", "*lieben* lleva acusativo: el querido es el perro → *den Hund*."),
      B("Die Wohnung gefällt ___ Vater nicht.", "dem", "den", "gefällt", "*gefallen* = gustar: el departamento es el sujeto y la persona va en dativo → *dem Vater*."),
      A("Sucht ihr ___ Bahnhof oder das Hotel?", "den", "dem", "Sucht", "*suchen* lleva acusativo: la estación es lo que buscan → *den Bahnhof*."),
      B("Ich danke ___ Arzt sehr.", "dem", "den", "danke", "*danken* pide dativo: le agradecés **a él** → *dem Arzt*."),
      A("Ich zeige der Frau ___ Zug nach Köln.", "den", "dem", "der Frau", "El dativo ya está ocupado por *der Frau* (a ella); el tren es lo que mostrás, objeto directo → *den Zug*.", ["zeige"]),
      B("Er zeigt ___ Gast am Abend das Zimmer.", "dem", "den", "das Zimmer", "Lo que muestra es *das Zimmer*; el huésped es a quien se lo muestra, dativo → *dem Gast*.", ["zeigt"]),
      A("Wir haben ___ Freund aus Köln eingeladen.", "den", "dem", "eingeladen", "*einladen* lleva acusativo: el invitado es el objeto directo → *den Freund*."),
      B("Ich schenke ___ Freund aus Köln ein Buch.", "dem", "den", "ein Buch", "El regalo es *ein Buch*, objeto directo; quien lo recibe va en dativo → *dem Freund*.", ["schenke"]),
      A("Holst du ___ Gast um neun Uhr ab?", "den", "dem", "Holst", "*abholen* lleva acusativo: el que pasás a buscar es el objeto directo → *den Gast*."),
      B("Schmeckt ___ Gast die Torte?", "dem", "den", "Schmeckt", "Con *schmecken*, la torta es el sujeto y a quien le gusta va en dativo → *dem Gast*."),
      A("Ich verstehe ___ Vermieter nicht gut.", "den", "dem", "verstehe", "*verstehen* lleva acusativo → *den Vermieter*."),
      B("Passt der Termin auch ___ Lehrer?", "dem", "den", "Passt", "*passen* (venirle bien a alguien) pide dativo → *dem Lehrer*.")
    ] },

    // Semana 14: las contracciones, que quedaron afuera de «dem o den».
    { id: "imins", week: 14, title: "im o ins", sub: "¿dónde está? (im, am) o ¿adónde va? (ins, ans)", items: [
      A("Wir sitzen heute ___ Café.", "im", "ins", "sitzen", "*sitzen* = estar sentado en un lugar (*wo?*): dativo, *in dem* → *im*."),
      B("Wir gehen heute ___ Kino.", "ins", "im", "gehen", "*gehen* te lleva hacia un lugar (*wohin?*): acusativo, *in das* → *ins*."),
      A("Liegst du noch ___ Bett?", "im", "ins", "Liegst", "*liegen* = estar acostado (*wo?*): dativo → *im Bett*."),
      B("Ich bringe das Kind jetzt ___ Bett.", "ins", "im", "bringe", "Llevás al nene hacia la cama (*wohin?*): acusativo → *ins Bett*."),
      A("Unser Hotel liegt direkt ___ Meer.", "am", "ans", "liegt", "El hotel queda ahí, quieto (*wo?*): dativo, *an dem* → *am Meer*."),
      B("Kommst du am Samstag mit ___ Meer?", "ans", "am", "Kommst", "*mitkommen* es ir hacia un lugar (*wohin?*): acusativo, *an das* → *ans Meer*.", ["mit"]),
      A("Die Gäste essen heute ___ Wohnzimmer.", "im", "ins", "essen", "Comer pasa adentro de un lugar, sin ir hacia él (*wo?*): dativo → *im*."),
      B("Stell die Blumen bitte ___ Wasser!", "ins", "im", "Stell", "*stellen* = poner: las flores van hacia el agua (*wohin?*), acusativo → *ins Wasser*."),
      A("Der Stuhl steht jetzt ___ Fenster.", "am", "ans", "steht", "*stehen*: la silla ya está ahí, quieta (*wo?*): dativo → *am Fenster*."),
      B("Stell den Stuhl bitte ___ Fenster!", "ans", "am", "Stell", "La silla va hacia la ventana (*wohin?*): acusativo → *ans Fenster*."),
      A("Ich habe Eva gestern ___ Theater getroffen.", "im", "ins", "getroffen", "El encuentro pasó adentro del teatro (*wo?*): dativo → *im Theater*."),
      B("Meine Eltern sind gestern ___ Theater gegangen.", "ins", "im", "gegangen", "*gehen* hacia el teatro (*wohin?*): acusativo → *ins Theater*."),
      A("Arbeitest du morgen ___ Café oder zu Hause?", "im", "ins", "Arbeitest", "Trabajar pasa en un lugar (*wo?*): dativo → *im Café*.", ["Hause"]),
      B("Kannst du mich morgen früh ___ Hotel fahren?", "ins", "im", "fahren", "Acá *fahren* es llevar a alguien en auto hacia un lugar (*wohin?*): acusativo → *ins Hotel*."),
      A("Die Flasche steht noch ___ Auto.", "im", "ins", "steht", "*stehen*: la botella está ahí, nadie la mueve (*wo?*): dativo → *im Auto*."),
      B("Legst du das Buch bitte ___ Regal?", "ins", "im", "Legst", "*legen* = poner: el libro va hacia el estante (*wohin?*), acusativo → *ins Regal*."),
      A("Meine Schwester wohnt jetzt ___ Zentrum.", "im", "ins", "wohnt", "*wohnen* es estar en un lugar (*wo?*): dativo → *im Zentrum*."),
      B("Wie komme ich schnell ___ Zentrum?", "ins", "im", "komme", "Preguntás cómo llegar (*wohin?*): acusativo → *ins Zentrum*."),
      A("Die Kinder schlafen heute ___ Wohnzimmer.", "im", "ins", "schlafen", "Dormir es estar quieto en un lugar (*wo?*): dativo → *im Wohnzimmer*."),
      B("Es ist spät, Kinder: Kommt jetzt ___ Haus!", "ins", "im", "Kommt", "Los llamás para que entren (*wohin?*): acusativo → *ins Haus*.")
    ] },

    { id: "legenliegen", week: 14, title: "legen o liegen", sub: "¿poner (legen, stellen, setzen) o estar (liegen, stehen, sitzen)?", items: [
      A("Meine Mutter ___ das Handy auf den Tisch.", "legt", "liegt", "auf den Tisch", "Acusativo (*auf den Tisch*) y un objeto (*das Handy*): alguien lo pone → *legen*.", ["das", "Handy"]),
      B("Dein Handy ___ dort auf dem Tisch.", "liegt", "legt", "auf dem Tisch", "Dativo (*auf dem Tisch*) y ningún objeto: el celular está ahí → *liegen*."),
      A("Ich ___ die Flasche später in den Kühlschrank.", "stelle", "stehe", "in den Kühlschrank", "Acusativo (*in den*): la botella va hacia la heladera, la ponés parada → *stellen*.", ["die", "Flasche"]),
      B("Ich ___ heute schon lange an der Haltestelle.", "stehe", "stelle", "an der Haltestelle", "Dativo (*an der Haltestelle*): estás ahí, parado → *stehen*.", ["schon", "lange"]),
      A("Wir ___ das Baby jetzt ins Bett.", "legen", "liegen", "ins Bett", "*ins* es acusativo: al bebé lo llevan a la cama → *legen*, acostar.", ["das", "Baby"]),
      B("Wir ___ am Sonntag lange im Bett.", "liegen", "legen", "im Bett", "*im* es dativo: están acostados, sin poner nada → *liegen*.", ["lange"]),
      A("Paul und Eva ___ das Bett an die Wand.", "stellen", "stehen", "an die Wand", "Acusativo (*an die Wand*) y objeto (*das Bett*): lo ponen ahí → *stellen*.", ["das", "Bett"]),
      B("Das Bett ___ jetzt an der Wand.", "steht", "stellt", "an der Wand", "Dativo (*an der Wand*): la cama es el sujeto y ya está ahí → *stehen*."),
      A("Paul, du ___ die Jacke immer auf den Stuhl!", "legst", "liegst", "auf den Stuhl", "Acusativo (*auf den Stuhl*) y objeto (*die Jacke*): la pone → *legen*.", ["die", "Jacke"]),
      B("Paul, du ___ heute schon drei Stunden auf dem Sofa!", "liegst", "legst", "auf dem Sofa", "Dativo (*auf dem Sofa*): estás acostado ahí → *liegen*.", ["schon", "drei", "Stunden"]),
      A("Der Vater ___ das Kind auf den Stuhl.", "setzt", "sitzt", "auf den Stuhl", "Acusativo (*auf den Stuhl*) y objeto (*das Kind*): lo sienta → *setzen*.", ["das", "Kind"]),
      B("Der Vater ___ müde auf dem Sofa.", "sitzt", "setzt", "auf dem Sofa", "Dativo (*auf dem Sofa*): ya está sentado → *sitzen*.", ["müde"]),
      A("Zuerst ___ wir den Teppich in den Flur.", "legen", "liegen", "in den Flur", "Acusativo (*in den Flur*): la alfombra va hacia el pasillo → *legen*.", ["Teppich"]),
      B("Der Teppich ___ jetzt im Flur.", "liegt", "legt", "im Flur", "*im* es dativo y la alfombra es el sujeto: está ahí → *liegen*."),
      A("Morgen ___ ich die Bücher ins Regal.", "stelle", "stehe", "ins Regal", "*ins* es acusativo y *die Bücher* es el objeto: los ponés parados → *stellen*.", ["die", "Bücher"]),
      B("Die Bücher ___ schon im Regal.", "stehen", "stellen", "im Regal", "*im* es dativo: los libros ya están, parados → *stehen*.", ["schon"]),
      A("___ Sie den Koffer bitte neben die Tür!", "Stellen", "Stehen", "neben die Tür", "Acusativo (*neben die Tür*) y objeto (*den Koffer*): que la ponga ahí → *stellen*.", ["den", "Koffer"]),
      B("___ der Koffer noch neben der Tür?", "Steht", "Stellt", "neben der Tür", "Dativo (*neben der Tür*): la valija sigue ahí, quieta → *stehen*."),
      A("Eva ___ die Schlüssel immer in die Schublade.", "legt", "liegt", "in die Schublade", "Acusativo (*in die Schublade*): las llaves van hacia el cajón → *legen*.", ["Schlüssel"]),
      B("Die Schlüssel ___ immer in der Schublade.", "liegen", "legen", "in der Schublade", "Dativo (*in der Schublade*): las llaves están ahí → *liegen*.")
    ] },

    // Semana 15: solo tras artículo definido (y dieser); el indefinido llega
    // en la 19.
    { id: "neueneuen", week: 15, title: "neue o neuen", sub: "tras der, die, das: ¿-e (nominativo singular; acusativo femenino y neutro) o -en (todo lo demás)?", items: [
      A("Der ___ Pullover gefällt mir nicht.", "blaue", "blauen", "Der", "*Der Pullover* es el sujeto, nominativo singular → *-e*: *der blaue Pullover*.", ["Pullover", "gefällt"]),
      B("Ich nehme bitte den ___ Pullover.", "blauen", "blaue", "den", "*den* es acusativo masculino: dos marcas, *den … -en* → *den blauen Pullover*.", ["Pullover", "nehme"]),
      A("Das ___ Hemd ist zu eng.", "weiße", "weißen", "Das", "*Das Hemd*, neutro, sujeto en singular → *-e*: *das weiße Hemd*.", ["Hemd"]),
      B("Die ___ Schuhe sind sehr bequem.", "neuen", "neue", "Schuhe", "*Schuhe* es plural, y detrás de *die* plural siempre va *-en*: *die neuen Schuhe*.", ["Die", "sind"]),
      A("Möchtest du die ___ Jacke anprobieren?", "grüne", "grünen", "Jacke", "*Jacke* es femenino singular: en acusativo no cambia nada → *-e*, *die grüne Jacke*.", ["die"]),
      B("Sie kommt mit der ___ Jacke ins Restaurant.", "roten", "rote", "mit der", "*mit der* es dativo, y en dativo siempre va *-en*: *mit der roten Jacke*.", ["Jacke"]),
      A("Wie viel kostet das ___ Kleid?", "rote", "roten", "das", "*das Kleid*, neutro singular y sujeto de *kostet* → *-e*: *das rote Kleid*.", ["Kleid"]),
      B("Das Fahrrad gehört dem ___ Mädchen.", "kleinen", "kleine", "dem", "*dem* es dativo → *-en* siempre: *dem kleinen Mädchen*.", ["Mädchen", "gehört"]),
      A("Die ___ Bluse ist leider zu teuer.", "schwarze", "schwarzen", "Bluse", "*Bluse* está en singular (*ist*): nominativo femenino → *-e*, *die schwarze Bluse*.", ["Die", "ist"]),
      B("Die ___ Blusen sind leider zu teuer.", "schwarzen", "schwarze", "Blusen", "*Blusen* es plural (*sind*) → *-en*: *die schwarzen Blusen*. El *die* es el mismo; cambia el número.", ["Die", "sind"]),
      A("Dieser ___ Mantel ist sehr warm.", "lange", "langen", "Dieser", "*dieser* se porta como *der*: nominativo singular → *-e*, *dieser lange Mantel*.", ["Mantel"]),
      B("Ich finde diesen ___ Mantel sehr schön.", "langen", "lange", "diesen", "*diesen* es acusativo masculino, como *den* → *-en*: *diesen langen Mantel*.", ["Mantel", "finde"]),
      A("Wir suchen das ___ Hotel am Bahnhof.", "kleine", "kleinen", "das", "Es objeto, pero neutro: el acusativo es igual al nominativo → *-e*, *das kleine Hotel*.", ["Hotel"]),
      B("Wir wohnen im ___ Hotel am Bahnhof.", "kleinen", "kleine", "im", "*im* = *in dem*, dativo → *-en*: *im kleinen Hotel*.", ["Hotel"]),
      A("Der ___ Rock kostet zwanzig Euro.", "graue", "grauen", "Der", "*Der Rock* es el sujeto, nominativo singular → *-e*: *der graue Rock*.", ["Rock"]),
      B("Hast du den ___ Rock schon anprobiert?", "grauen", "graue", "den", "*den* es acusativo masculino → *-en*: *den grauen Rock*.", ["Rock", "anprobiert"]),
      A("Ich nehme heute die ___ Tasche.", "große", "großen", "Tasche", "*Tasche*, femenino singular: en acusativo queda *-e*, *die große Tasche*.", ["die", "nehme"]),
      B("Mein Bruder hilft der ___ Frau im Supermarkt.", "alten", "alte", "hilft der", "*helfen* pide dativo: ese *der* es el femenino en dativo → *-en*, *der alten Frau*.", ["Frau"]),
      A("Hier liegt das ___ Handy.", "neue", "neuen", "das", "*das Handy*, neutro singular y sujeto de *liegt* → *-e*: *das neue Handy*.", ["Handy"]),
      B("Der Film gefällt den ___ Kindern.", "kleinen", "kleine", "den", "*den … Kindern* es dativo plural → *-en*: *den kleinen Kindern*.", ["Kindern", "gefällt"])
    ] },

    { id: "alswie", week: 16, title: "als o wie", sub: "al comparar: ¿más o menos que (als) o igual que (wie)?", items: [
      A("Berlin ist größer ___ Wien.", "als", "wie", "größer", "Comparativo en *-er* (*größer*): «más grande **que**» → *als*. *größer wie* se oye, pero no es el estándar."),
      B("Berlin ist nicht so teuer ___ London.", "wie", "als", "nicht so", "*nicht so … wie* = no tan … como. El adjetivo está en su forma base, sin *-er*.", ["teuer"]),
      A("Heute ist es kälter ___ gestern.", "als", "wie", "kälter", "*kälter* es comparativo (*-er*): hay diferencia → *als*."),
      B("Heute ist es so heiß ___ gestern.", "wie", "als", "so heiß", "*so* + forma base (*heiß*): es igual que ayer → *wie*."),
      A("Ich trinke lieber Tee ___ Kaffee.", "als", "wie", "lieber", "*lieber* es el comparativo de *gern*: preferís una cosa **a** otra → *als*."),
      B("Ich trinke genauso viel Tee ___ du.", "wie", "als", "genauso viel", "*genauso viel* = la misma cantidad: igualdad → *wie*."),
      A("Meine Schwester ist älter ___ ich.", "als", "wie", "älter", "*älter* es el comparativo de *alt*, con diéresis: más grande que yo → *als*."),
      B("Mein Bruder ist so alt ___ du.", "wie", "als", "so alt", "*so alt* = igual de grande, sin *-er* → *wie*."),
      A("Im Winter regnet es hier mehr ___ im Sommer.", "als", "wie", "mehr", "*mehr* es el comparativo de *viel*: más **que** → *als*."),
      B("Im Herbst regnet es so viel ___ im Winter.", "wie", "als", "so viel", "*so viel* = tanto: igualdad → *wie*."),
      A("Das Essen war besser ___ im Hotel.", "als", "wie", "besser", "*besser* es el comparativo irregular de *gut* → *als*."),
      B("Das Wetter ist genauso gut ___ am Montag.", "wie", "als", "genauso gut", "*genauso gut* = igual de bueno, con la forma base → *wie*."),
      A("Die Jacke ist teurer ___ der Mantel.", "als", "wie", "teurer", "*teurer* es comparativo (*teuer* + *-er*): cuesta más **que** → *als*."),
      B("Der Rock ist nicht so eng ___ die Hose.", "wie", "als", "nicht so", "*nicht so eng wie* = no tan ajustada **como**: la forma base pide *wie*, aunque el resultado sea una diferencia.", ["eng"]),
      A("Mit dem Zug geht es schneller ___ mit dem Bus.", "als", "wie", "schneller", "*schneller* es comparativo: más rápido **que** → *als*.", ["mit"]),
      B("Mit dem Fahrrad bin ich so schnell ___ mit dem Bus.", "wie", "als", "so schnell", "*so schnell* = igual de rápido, sin *-er* → *wie*.", ["mit"]),
      A("Dieses Zimmer ist nicht heller ___ die Küche.", "als", "wie", "heller", "*heller* = más luminoso, comparativo. El *nicht* no cambia nada: con *-er* siempre → *als*.", ["nicht"]),
      B("Das Schlafzimmer ist nicht so hell ___ das Wohnzimmer.", "wie", "als", "nicht so", "*nicht so hell* = no tan luminoso: forma base → *wie*.", ["hell", "das"]),
      A("Der Frühling ist hier schöner ___ der Sommer.", "als", "wie", "schöner", "*schöner* es comparativo: más lindo **que** → *als*.", ["der"]),
      B("Kannst du so gut ___ Eva kochen?", "wie", "als", "so gut", "*so gut* = tan bien, con la forma base → *wie*.")
    ] },

    // Semana 17: el mismo mich/mir, pero reflexivo: se cuentan los objetos.
    { id: "dichdir", week: 17, title: "dich o dir", sub: "reflexivos: ¿sos el único objeto (dich, mich) o hay otro más (dir, mir)?", items: [
      A("Wie fühlst du ___ heute?", "dich", "dir", "fühlst", "*sich fühlen*: no hay ningún otro objeto → acusativo, *dich*."),
      B("Wäschst du ___ bitte die Hände?", "dir", "dich", "die Hände", "Ya hay un objeto en acusativo, *die Hände*: el reflexivo pasa al dativo → *dir*."),
      A("Ich wasche ___ jeden Morgen im Bad.", "mich", "mir", "wasche", "Te lavás vos, entero: sos el único objeto → *mich*."),
      B("Ich wasche ___ jeden Abend die Haare.", "mir", "mich", "die Haare", "Lo que lavás es *die Haare*, el objeto: el reflexivo va en dativo → *mir*."),
      A("Ich habe ___ gestern erkältet.", "mich", "mir", "erkältet", "*sich erkälten* (resfriarse) no lleva otro objeto → *mich*."),
      B("Ich habe ___ gestern das Bein gebrochen.", "mir", "mich", "das Bein", "Lo roto es *das Bein*, el objeto: a quien le pasó va en dativo → *mir*.", ["gebrochen"]),
      A("Ruh ___ ein bisschen aus!", "dich", "dir", "Ruh", "*sich ausruhen* (descansar) no lleva otro objeto → *dich*.", ["aus"]),
      B("Putz ___ jetzt die Zähne!", "dir", "dich", "die Zähne", "El objeto es *die Zähne*: el reflexivo va en dativo → *dir*, como «lavate **los dientes**»."),
      A("Du musst ___ beeilen, der Bus kommt!", "dich", "dir", "beeilen", "*sich beeilen* (apurarse) no lleva otro objeto → *dich*."),
      B("Mach ___ keine Sorgen, Oma!", "dir", "dich", "keine Sorgen", "El objeto es *keine Sorgen*: el reflexivo pasa al dativo → *dir*."),
      A("Setz ___ bitte auf das Sofa!", "dich", "dir", "Setz", "*sich setzen*: a quien sentás es a vos, el único objeto. *auf das Sofa* es un lugar, no un objeto → *dich*."),
      B("Ich mache ___ einen Tee.", "mir", "mich", "einen Tee", "Lo que hacés es *einen Tee*; para quién es, va en dativo → *mir*."),
      A("Ich erhole ___ langsam im Urlaub.", "mich", "mir", "erhole", "*sich erholen* (recuperarse) no lleva otro objeto → *mich*."),
      B("Ich kaufe ___ am Samstag ein Fahrrad.", "mir", "mich", "ein Fahrrad", "Lo que comprás es *ein Fahrrad*, el objeto; vos sos quien lo recibe, dativo → *mir*."),
      A("Hast du ___ schon gewaschen, Paul?", "dich", "dir", "gewaschen", "No dice qué parte del cuerpo: el único objeto sos vos → *dich*."),
      B("Hast du ___ schon die Haare gewaschen?", "dir", "dich", "die Haare", "Apareció otro objeto, *die Haare*: el reflexivo pasa al dativo → *dir*.", ["gewaschen"]),
      A("Ich möchte ___ am Wochenende ausruhen.", "mich", "mir", "ausruhen", "*sich ausruhen*: ningún otro objeto → *mich*. *am Wochenende* solo dice cuándo."),
      B("Hast du ___ in den Bergen den Arm gebrochen?", "dir", "dich", "den Arm", "Lo que se rompió es *den Arm*, el objeto → reflexivo en dativo, *dir*.", ["gebrochen"]),
      A("Ich fühle ___ heute viel besser.", "mich", "mir", "fühle", "*sich fühlen* no lleva otro objeto → *mich*. *viel besser* dice cómo."),
      B("Ich putze ___ zuerst die Zähne.", "mir", "mich", "die Zähne", "El objeto es *die Zähne* → reflexivo en dativo, *mir*.")
    ] },

    // Semana 19: los tres casilleros en que ein no muestra el género.
    { id: "neueneuer", week: 19, title: "neue o neuer", sub: "¿el artículo ya muestra el género (der neue) o lo muestra el adjetivo (ein neuer, ein neues)?", items: [
      A("Der ___ Chef ist sehr nett.", "neue", "neuer", "Der", "*Der* ya muestra que es masculino: al adjetivo le alcanza con *-e*.", ["Chef"]),
      B("Ein ___ Chef hilft seinen Kollegen.", "guter", "gute", "Ein", "*Ein* no dice si es masculino o neutro: lo muestra el adjetivo con la *r* de *der* → *guter*.", ["Chef"]),
      A("Das ___ Büro liegt im Zentrum.", "neue", "neues", "Das", "*Das* ya muestra el neutro: adjetivo con *-e*.", ["Büro"]),
      B("Wir haben jetzt ein ___ Büro.", "neues", "neue", "ein", "*ein* no muestra el neutro: el adjetivo pone la *s* de *das* → *neues*.", ["Büro"]),
      A("Wo ist der ___ Kollege aus Chile?", "nette", "netter", "der", "*der* ya marca el masculino → *-e*.", ["Kollege"]),
      B("Paul ist auch ein ___ Kollege.", "netter", "nette", "ein", "*ein* sin terminación: la *r* del masculino aparece en el adjetivo → *netter*.", ["Kollege"]),
      A("Dieses ___ Hemd trage ich im Büro.", "weiße", "weißes", "Dieses", "*dieses* ya tiene la *s* del neutro, como *das* → adjetivo con *-e*.", ["Hemd"]),
      B("Ich trage heute ein ___ Hemd.", "weißes", "weiße", "ein", "*ein* no muestra el género: el adjetivo lleva la *s* de *das* → *weißes*.", ["Hemd"]),
      A("Das ___ Kind heißt Emma.", "kleine", "kleines", "Das", "*Das* ya muestra el neutro → *-e*.", ["Kind"]),
      B("Mein ___ Bruder ist Koch von Beruf.", "kleiner", "kleine", "Mein", "*mein* funciona como *ein*, sin marca de género: la *r* la pone el adjetivo → *kleiner*.", ["Bruder"]),
      A("Dieser ___ Koch verdient sehr gut.", "junge", "junger", "Dieser", "*dieser* ya tiene la *r* del masculino, como *der* → *-e*.", ["Koch"]),
      B("Unser ___ Koch verdient sehr gut.", "junger", "junge", "Unser", "Ojo: la *r* de *unser* es de la palabra, no una terminación. Es un posesivo, como *mein* → *junger*.", ["Koch"]),
      A("Ich finde das ___ Restaurant besser.", "alte", "altes", "das", "*das* ya marca el neutro → *-e*.", ["Restaurant"]),
      B("Das ist ein ___ Restaurant.", "gutes", "gute", "ein", "El *Das* del principio es «eso», no el artículo. El artículo es *ein*, que no muestra el género → *gutes*.", ["Restaurant"]),
      A("Der ___ Job gefällt mir nicht mehr.", "alte", "alter", "Der", "*Der* ya marca el masculino → *-e*.", ["Job"]),
      B("Das war leider kein ___ Job.", "guter", "gute", "kein", "*kein* se comporta como *ein*: no muestra el masculino, lo muestra el adjetivo → *guter*.", ["Job"]),
      A("Wann ist das ___ Zimmer frei?", "große", "großes", "das", "*das* ya marca el neutro → *-e*.", ["Zimmer"]),
      B("Unsere Wohnung hat ein ___ Bad.", "schönes", "schöne", "ein", "*ein* no muestra el neutro (*das Bad*): lo pone el adjetivo → *schönes*.", ["Bad"]),
      A("Der ___ Kaffee steht auf dem Tisch.", "heiße", "heißer", "Der", "*Der* ya marca el masculino → *-e*.", ["Kaffee"]),
      B("Mein ___ Lehrer wohnt jetzt in Wien.", "alter", "alte", "Mein", "*mein* no tiene marca de género: la *r* de *der* pasa al adjetivo → *alter*.", ["Lehrer"])
    ] },

    // Semana 20: la preposición decide, haya movimiento o no.
    { id: "meinenmeinem", week: 20, title: "meinen o meinem", sub: "¿la preposición pide acusativo (für, ohne, gegen, durch, um) o dativo (mit, bei, von, zu, aus, nach, seit)?", items: [
      A("Das Geschenk ist für ___ Bruder.", "meinen", "meinem", "für", "*für* pide siempre acusativo → *meinen*, aunque en castellano parezca un «a quién»."),
      B("Ich wohne noch bei ___ Bruder.", "meinem", "meinen", "bei", "*bei* (en lo de) pide siempre dativo → *meinem*."),
      A("Ohne ___ Ausweis gehe ich nie auf das Amt.", "meinen", "meinem", "Ohne", "*ohne* pide acusativo → *meinen*."),
      B("Nach ___ Termin trinken wir einen Kaffee.", "meinem", "meinen", "Nach", "*nach* (después de) pide dativo → *meinem*."),
      A("Haben Sie etwas gegen ___ Plan?", "meinen", "meinem", "gegen", "*gegen* (contra) pide acusativo → *meinen*."),
      B("Gehst du am Montag zu ___ Arzt?", "deinem", "deinen", "zu", "Hay movimiento, pero no importa: *zu* pide siempre dativo → *deinem*."),
      A("Der Hund läuft um ___ Tisch.", "unseren", "unserem", "um", "*um* (alrededor de) pide acusativo → *unseren*."),
      B("Er kommt gerade aus ___ Büro.", "seinem", "seinen", "aus", "*aus* (salir de) pide dativo: *das Büro* → *seinem Büro*."),
      A("Fährst du ohne ___ Hund in den Urlaub?", "deinen", "deinem", "ohne", "*ohne* pide acusativo → *deinen*. (*mit* sería *mit deinem Hund*.)"),
      B("Ich gehe jeden Abend mit ___ Hund in den Park.", "meinem", "meinen", "mit", "*mit* pide dativo → *meinem*. El *den* de *in den Park* es de otra preposición."),
      A("Vielen Dank für ___ Brief, Frau Weber!", "Ihren", "Ihrem", "für", "*Dank für* + acusativo → *Ihren Brief*."),
      B("Dieser Brief ist von ___ Vermieter.", "meinem", "meinen", "von", "*von* (de parte de) pide dativo → *meinem*."),
      A("Er ist mit dem Auto gegen ___ Bus gefahren.", "einen", "einem", "gegen", "*gegen* pide acusativo → *einen Bus*. El *mit* rige solo a *dem Auto*."),
      B("Seit ___ Umzug wohne ich in Köln.", "meinem", "meinen", "Seit", "*seit* (desde) pide dativo → *meinem*."),
      A("Geht bitte nicht durch ___ Garten!", "meinen", "meinem", "durch", "*durch* (por, a través de) pide acusativo → *meinen*."),
      B("Ich fahre am Samstag zu ___ Freund nach Köln.", "einem", "einen", "zu", "*zu* + persona, siempre en dativo → *einem Freund*."),
      A("Ich brauche ein Formular für ___ Sohn.", "meinen", "meinem", "für", "*für* pide acusativo → *meinen Sohn*."),
      B("Ich überweise das Geld von ___ Konto.", "meinem", "meinen", "von", "*von* pide dativo: *das Konto* → *meinem Konto*."),
      A("Nach der Arbeit laufe ich gern durch ___ Park.", "einen", "einem", "durch", "*durch* (por, a través de) pide acusativo → *einen Park*. El *nach* rige solo a *der Arbeit*."),
      B("Bei ___ Chef muss man pünktlich sein.", "meinem", "meinen", "Bei", "*bei* pide dativo → *meinem Chef*.")
    ] },

    { id: "nachzu", week: 20, title: "nach o zu", sub: "¿una ciudad, un país o nach Hause (nach), o una persona, un lugar o estar en casa (zu)?", items: [
      A("Wir fliegen im August ___ Spanien.", "nach", "zu", "Spanien", "País sin artículo → *nach*."),
      B("Ich muss heute noch ___ Arzt.", "zum", "nach", "Arzt", "A lo de una persona → *zu*: *zu dem Arzt* = *zum Arzt*."),
      A("Dieser Zug fährt ___ Berlin.", "nach", "zu", "Berlin", "Una ciudad → *nach Berlin*."),
      B("Dieser Bus fährt ___ Bahnhof.", "zum", "nach", "Bahnhof", "Un lugar de la ciudad → *zu*: *zu dem Bahnhof* = *zum Bahnhof*."),
      A("Es ist spät, ich gehe jetzt ___ Hause.", "nach", "zu", "gehe", "*gehen* te lleva **a** casa → *nach Hause*. *zu Hause* es estar **en** casa.", ["Hause"]),
      B("Heute bleibe ich den ganzen Tag ___ Hause.", "zu", "nach", "bleibe", "*bleiben* = quedarse **en** casa → *zu Hause*. *nach Hause* es ir hacia ahí.", ["Hause"]),
      A("Morgen fahren wir ___ Österreich.", "nach", "zu", "Österreich", "País sin artículo → *nach Österreich*."),
      B("Morgen fahren wir ___ Anna.", "zu", "nach", "Anna", "A lo de una persona → *zu Anna*, sin artículo con el nombre."),
      A("Wann bist du gestern ___ Hause gekommen?", "nach", "zu", "gekommen", "*kommen*: llegaste **a** casa, hay movimiento → *nach Hause*.", ["Hause"]),
      B("Bist du morgen Abend ___ Hause?", "zu", "nach", "Bist", "*sein*: preguntás si va a **estar** en casa → *zu Hause*.", ["Hause"]),
      A("Ich habe ein Paket ___ Argentinien geschickt.", "nach", "zu", "Argentinien", "País sin artículo → *nach*, también para lo que mandás."),
      B("Kannst du bitte ___ Post gehen?", "zur", "nach", "Post", "Un lugar → *zu*; *die Post* en dativo es *der Post*: *zu der* = *zur*."),
      A("Wie komme ich mit dem Zug ___ Zürich?", "nach", "zu", "Zürich", "Una ciudad → *nach Zürich*."),
      B("Wie komme ich mit dem Bus ___ Bank?", "zur", "nach", "Bank", "Un lugar de la ciudad → *zu*; *die Bank* → *zur Bank*."),
      A("Meine Tochter fährt am Samstag ___ Hamburg.", "nach", "zu", "Hamburg", "Va a una ciudad → *nach Hamburg*."),
      B("Meine Tochter fährt am Samstag ___ ihrem Freund.", "zu", "nach", "ihrem Freund", "Va a lo de una persona → *zu* + dativo, *zu ihrem Freund*."),
      A("Fahren Sie oft ___ Italien, Frau Weber?", "nach", "zu", "Italien", "País sin artículo → *nach Italien*."),
      B("Kommst du am Sonntag ___ mir?", "zu", "nach", "mir", "A mi casa, a lo de una persona → *zu mir*."),
      A("Ist das der Bus ___ Köln?", "nach", "zu", "Köln", "El destino es una ciudad → *nach Köln*."),
      B("Gehen Sie mit dem Formular ___ Schalter 3!", "zu", "nach", "Schalter 3", "Un lugar puntual, la ventanilla → *zu*. Con número va sin artículo.")
    ] },

    { id: "umdamit", week: 23, title: "um … zu o damit", sub: "¿«para» con el mismo sujeto (um … zu) o «para que» con otro (damit)?", items: [
      A("Ich lerne Deutsch, ___ in Wien zu arbeiten.", "um", "damit", "zu arbeiten", "Aprendo yo y trabajo yo: mismo sujeto, y el infinitivo con *zu* cierra → *um*."),
      B("Ich spreche langsam, ___ du mich verstehst.", "damit", "um", "du mich verstehst", "Hablo yo, entendés vos: otro sujeto y verbo conjugado al final → *damit*."),
      A("Sie spart Geld, ___ ein Auto zu kaufen.", "um", "damit", "zu kaufen", "Ella ahorra y ella compra: *zu* + infinitivo → *um*."),
      B("Sie spart Geld, ___ ihre Tochter studieren kann.", "damit", "um", "ihre Tochter", "Ahorra ella, estudia la hija: cambia el sujeto → *damit*.", ["studieren", "kann"]),
      A("Er steht früh auf, ___ in Ruhe zu lesen.", "um", "damit", "zu lesen", "Se levanta y lee la misma persona → *um … zu*."),
      B("Er kocht jeden Abend, ___ seine Frau sich ausruhen kann.", "damit", "um", "seine Frau", "Cocina él, descansa ella: otro sujeto → *damit*.", ["ausruhen", "kann", "sich"]),
      A("Ich rufe dich an, ___ dir alles zu erklären.", "um", "damit", "zu erklären", "Llamo yo y explico yo. *dir* es a quién, no un sujeto → *um … zu*."),
      B("Gib mir deine Nummer, ___ ich dich anrufen kann.", "damit", "um", "ich dich", "La das vos, llamo yo: aparece otro sujeto, *ich* → *damit*.", ["anrufen", "kann"]),
      A("___ fit zu bleiben, schwimme ich viel.", "Um", "Damit", "zu bleiben", "Aunque vaya adelante, el grupo cierra con *zu bleiben* y no tiene sujeto propio → *um*."),
      B("___ die Kinder schlafen können, sind wir ganz ruhig.", "Damit", "Um", "die Kinder", "Los que duermen son *die Kinder*; los callados, nosotros: dos sujetos → *damit*.", ["schlafen", "können"]),
      A("Wir brauchen mehr Zeit, ___ das Ziel zu erreichen.", "um", "damit", "zu erreichen", "Necesitamos y llegamos nosotros → *um … zu*."),
      B("Wir helfen ihm, ___ er sein Ziel erreicht.", "damit", "um", "er sein Ziel erreicht", "Ayudamos nosotros, llega él: sujeto nuevo y verbo conjugado → *damit*."),
      A("Sie geht zur Bank, ___ Geld abzuheben.", "um", "damit", "abzuheben", "En los separables el *zu* va adentro: *abzuheben*. Mismo sujeto → *um*."),
      B("Ich schreibe alles auf, ___ wir nichts vergessen.", "damit", "um", "wir nichts vergessen", "Anoto yo, no nos olvidamos **nosotros**: el sujeto es otro y tiene su verbo → *damit*."),
      A("Er macht eine Ausbildung, ___ Koch zu werden.", "um", "damit", "zu werden", "Estudia él y va a ser cocinero él → *um … zu*."),
      B("Mach bitte das Fenster zu, ___ es nicht kalt wird.", "damit", "um", "es nicht kalt wird", "*es* es un sujeto nuevo, con su verbo conjugado (*wird*) → *damit*. El *zu* de antes es de *zumachen*."),
      A("Ich bin gekommen, ___ mit dir zu sprechen.", "um", "damit", "zu sprechen", "Vine yo y hablo yo → *um … zu*."),
      B("Der Lehrer erklärt es noch einmal, ___ alle es verstehen.", "damit", "um", "alle es verstehen", "Explica el profesor, entienden todos: otro sujeto → *damit*."),
      A("Man muss viel lernen, ___ die Prüfung zu bestehen.", "um", "damit", "zu bestehen", "El que estudia es el que aprueba → *um … zu*."),
      B("Ich helfe dir, ___ du die Prüfung bestehst.", "damit", "um", "du die Prüfung bestehst", "Ayudo yo, aprobás vos: sujeto nuevo, verbo conjugado → *damit*.")
    ] },

    // Semana 24: siempre un antecedente masculino; en los de «der», a veces
    // el antecedente está en acusativo, para que no decida la principal.
    { id: "relativo", week: 24, title: "…, der o …, den", sub: "dentro de la relativa, ¿«que» es el sujeto (der) o el objeto (den)?", items: [
      A("Der Mann, ___ dort steht, ist mein Chef.", "der", "den", "steht", "Suelta: *Der Mann steht dort*. En la relativa, el hombre es el sujeto → *der*."),
      B("Der Mann, ___ du dort siehst, ist mein Chef.", "den", "der", "du", "En la relativa el sujeto ya es *du*; el hombre es lo que ves → *den*.", ["siehst"]),
      A("Das ist der Zug, ___ um sechs Uhr abfährt.", "der", "den", "abfährt", "*Der Zug fährt ab*: el tren es el que sale, sujeto → *der*."),
      B("Das ist der Zug, ___ wir nehmen müssen.", "den", "der", "wir", "El sujeto es *wir*; el tren es lo que tomamos → *den*.", ["nehmen"]),
      A("Ich habe einen Nachbarn, ___ jeden Abend Musik macht.", "der", "den", "Musik macht", "*einen Nachbarn* es acusativo en la principal, pero en la relativa el vecino es el que hace la música: sujeto → *der*."),
      B("Der Nachbar, ___ ich gestern getroffen habe, ist nett.", "den", "der", "ich", "El sujeto de la relativa es *ich*; el vecino es a quien encontré → *den*.", ["getroffen", "habe"]),
      A("Kennst du den Kollegen, ___ mich angerufen hat?", "der", "den", "mich", "*mich* es el objeto: el colega es el que llamó, sujeto → *der*. El *den* de la principal no cuenta.", ["angerufen"]),
      B("Kennst du den Kollegen, ___ ich angerufen habe?", "den", "der", "ich", "Llamé yo (*ich*); el colega es el llamado, objeto → *den*.", ["angerufen", "habe"]),
      A("Ich suche einen Computer, ___ nicht so viel kostet.", "der", "den", "kostet", "*Der Computer kostet nicht viel*: es el sujeto de *kostet* → *der*, aunque en la principal sea *einen*."),
      B("Der Computer, ___ ich gekauft habe, ist sehr gut.", "den", "der", "ich", "Compré yo; la computadora es lo comprado, objeto → *den*, aunque en la principal sea el sujeto.", ["gekauft", "habe"]),
      A("Der Film, ___ heute im Kino läuft, ist sehr lang.", "der", "den", "läuft", "*Der Film läuft heute*: la película es el sujeto de *läuft* → *der*."),
      B("Der Film, ___ wir gesehen haben, war langweilig.", "den", "der", "wir", "La vimos nosotros (*wir*, sujeto); la película es el objeto → *den*.", ["gesehen", "haben"]),
      A("Sie hat einen Sohn, ___ in Berlin studiert.", "der", "den", "studiert", "*Der Sohn studiert in Berlin*: es el sujeto → *der*."),
      B("Der Kuchen, ___ meine Oma gemacht hat, schmeckt sehr gut.", "den", "der", "meine Oma", "La hizo mi abuela, el sujeto de la relativa; la torta es el objeto → *den*. Que en la principal sea el sujeto de *schmeckt* no cuenta.", ["gemacht", "hat", "schmeckt"]),
      A("Wo ist der Schlüssel, ___ immer hier hängt?", "der", "den", "hängt", "*Der Schlüssel hängt hier*: cuelga él, sujeto → *der*."),
      B("Wo ist der Schlüssel, ___ ich dir gegeben habe?", "den", "der", "ich", "Te la di yo (*ich*); la llave es lo que di, objeto → *den*. *dir* es a quién.", ["gegeben", "habe", "dir"]),
      A("Mein Bruder ist ein Mensch, ___ mir immer hilft.", "der", "den", "hilft", "El que ayuda es él, sujeto de *hilft* → *der*. *mir* es a quién.", ["mir"]),
      B("Mein Opa ist ein Mensch, ___ alle lieben.", "den", "der", "alle lieben", "*lieben* está en plural: los que quieren son *alle*; el abuelo es el querido → *den*. *Der alle liebt* sería «que quiere a todos»."),
      A("Der Brief, ___ heute gekommen ist, ist von der Bank.", "der", "den", "gekommen ist", "*Der Brief ist gekommen*: la carta es el sujeto → *der*."),
      B("Der Text, ___ man hier schreiben muss, ist kurz.", "den", "der", "man", "*man* es siempre sujeto: el texto es lo que se escribe, objeto → *den*.", ["schreiben"])
    ] },

    // Semana 26: el sustantivo con -s o -es está siempre a la vista, así que
    // «wegen dem…» (coloquial) no compite: *dem Streiks* no existe.
    { id: "desdem", week: 26, title: "des o dem", sub: "¿genitivo (des, meines, y el sustantivo con -s) o dativo (dem, meinem)?", items: [
      A("Das Ende ___ Films war nicht gut.", "des", "dem", "Films", "*Films* lleva la *-s* del genitivo: el final **de la** película → *des*.", ["Ende"]),
      B("Nach ___ Film gehen wir essen.", "dem", "des", "Nach", "*nach* pide dativo, y *Film* va sin *-s* → *dem*.", ["Film"]),
      A("Wegen ___ Streiks fährt heute kein Zug.", "des", "dem", "Streiks", "*wegen* va con genitivo, y se ve en la *-s* de *Streiks* → *des*.", ["Wegen"]),
      B("Seit ___ Streik fahren weniger Züge.", "dem", "des", "Seit", "*seit* pide dativo, y *Streik* no lleva *-s* → *dem*.", ["Streik"]),
      A("Hier steht das Auto ___ Bruders.", "meines", "meinem", "Bruders", "El auto **de** mi hermano: genitivo, con *-s* en *Bruders* → *meines*.", ["Auto"]),
      B("Das Auto gehört ___ Bruder.", "meinem", "meines", "gehört", "La misma idea con *gehören*, que pide dativo: *Bruder* sin *-s* → *meinem*.", ["Bruder"]),
      A("Trotz ___ Regens sind wir ans Meer gefahren.", "des", "dem", "Regens", "*trotz* + genitivo, con la *-s* en *Regens* → *des*.", ["Trotz"]),
      B("Bei ___ Regen bleiben wir zu Hause.", "dem", "des", "Bei", "*bei* pide dativo: *Regen* sin *-s* → *dem*.", ["Regen"]),
      A("Während ___ Fluges habe ich geschlafen.", "des", "dem", "Fluges", "*während* + genitivo: *Flug* suma *-es* → *des Fluges*.", ["Während"]),
      B("Mit ___ Bus gab es heute ein Problem.", "dem", "des", "Mit", "*mit* pide dativo → *dem*. Ojo: la *-s* de *Bus* es de la palabra, no del genitivo, que sería *des Busses*.", ["Bus"]),
      A("Die Farbe ___ Hemdes gefällt mir nicht.", "des", "dem", "Hemdes", "El color **de la** camisa: genitivo, *-es* en *Hemdes* → *des*. El dativo de *gefällt* es *mir*.", ["Farbe"]),
      B("Die Schuhe passen gut zu ___ Hemd.", "dem", "des", "zu", "*zu* pide dativo: *Hemd* sin terminación → *dem*.", ["Hemd"]),
      A("Ich habe den Namen ___ Hotels vergessen.", "des", "dem", "Hotels", "El nombre **del** hotel: genitivo, con *-s* → *des Hotels*.", ["Namen"]),
      B("Ich habe ___ Hotel eine Mail geschrieben.", "dem", "des", "eine Mail", "El objeto es *eine Mail*; el hotel es quien la recibe, dativo → *dem Hotel*.", ["Hotel", "geschrieben"]),
      A("Der Koffer ___ Fahrgastes steht noch am Gleis.", "eines", "einem", "Fahrgastes", "La valija **de un** pasajero: genitivo, *-es* en *Fahrgastes* → *eines*.", ["Koffer"]),
      B("Wir helfen ___ Fahrgast am Schalter.", "einem", "eines", "helfen", "*helfen* pide dativo: *Fahrgast* sin terminación → *einem*.", ["Fahrgast"]),
      A("Die Wohnung ___ Vaters ist sehr klein.", "seines", "seinem", "Vaters", "El departamento **de** su papá: genitivo, *-s* en *Vaters* → *seines*.", ["Wohnung"]),
      B("Mein Freund wohnt jetzt bei ___ Vater.", "seinem", "seines", "bei", "*bei* pide dativo: *Vater* sin *-s* → *seinem*.", ["Vater"]),
      A("Am Ende ___ Monats bezahle ich die Miete.", "des", "dem", "Monats", "A fin **de** mes: genitivo, *-s* en *Monats* → *des*.", ["Ende"]),
      B("Ich warte seit ___ Monat auf mein Geld.", "einem", "eines", "seit", "*seit* pide dativo: *Monat* sin *-s* → *einem*.", ["Monat"])
    ] },

    { id: "wennob", week: 26, title: "wenn o ob", sub: "«si»: ¿una condición (wenn) o una pregunta de sí o no (ob)?", items: [
      A("___ es morgen regnet, bleiben wir zu Hause.", "Wenn", "Ob", "bleiben wir", "Hay una consecuencia (*bleiben wir*): es una condición → *wenn*.", ["Hause"]),
      B("Ich weiß nicht, ___ es morgen regnet.", "ob", "wenn", "Ich weiß nicht", "Podés agregar «o no»: no sé si llueve **o no** → *ob*."),
      A("Was machst du, ___ der Flug ausfällt?", "wenn", "ob", "Was machst du", "La pregunta es qué hacés; el vuelo cancelado es la condición, «en caso de que» → *wenn*."),
      B("Ich frage mich, ___ der Flug wirklich ausfällt.", "ob", "wenn", "Ich frage mich", "Es la pregunta *Fällt der Flug aus?* metida en otra oración → *ob*."),
      A("Ich komme nicht mit, ___ es zu teuer ist.", "wenn", "ob", "Ich komme nicht mit", "Ser caro es la condición; no ir, la consecuencia → *wenn*. El *nicht* niega el ir: no hay ninguna duda."),
      B("Er möchte wissen, ___ ich Kinder habe.", "ob", "wenn", "wissen", "Quiere saber si tengo hijos **o no**: pregunta indirecta → *ob*."),
      A("___ du willst, kann ich dich abholen.", "Wenn", "Ob", "kann ich", "Te paso a buscar con esa condición → *wenn*.", ["abholen"]),
      B("___ das Zimmer noch frei ist, weiß ich leider nicht.", "Ob", "Wenn", "weiß ich leider nicht", "La pregunta va adelante, pero depende de *weiß ich nicht*: libre **o no** → *ob*."),
      A("Ich bin immer müde, ___ ich schlecht schlafe.", "wenn", "ob", "immer müde", "Cada vez que duermo mal: *immer* + una situación que se repite → *wenn*.", ["ich"]),
      B("Ich bin nicht sicher, ___ ich die Tür zugemacht habe.", "ob", "wenn", "nicht sicher", "La duda es si la cerré **o no** → *ob*."),
      A("___ der Bus Verspätung hat, nehmen wir ein Taxi.", "Wenn", "Ob", "nehmen wir", "El taxi es la consecuencia; el retraso, la condición → *wenn*.", ["Taxi"]),
      B("Wissen Sie, ___ der Zug heute Verspätung hat?", "ob", "wenn", "Wissen Sie", "La pregunta directa es de sí o no (*Hat der Zug heute Verspätung?*) → *ob*."),
      A("Sie bekommen kein Geld zurück, ___ Sie die Reise heute stornieren.", "wenn", "ob", "bekommen kein Geld", "Cancelar es la condición; que no te devuelvan la plata, la consecuencia → *wenn*."),
      B("Er hat noch nicht geschrieben, ___ er mitkommt.", "ob", "wenn", "nicht geschrieben", "Falta el dato: ¿viene **o no**? Pregunta indirecta → *ob*."),
      A("Ich freue mich immer, ___ du mich besuchst.", "wenn", "ob", "immer", "*immer*: cada vez que venís, algo que se repite → *wenn*.", ["freue"]),
      B("Weiß jemand, ___ hier noch ein Platz frei ist?", "ob", "wenn", "Weiß jemand", "Alguien puede contestar sí o no: pregunta indirecta → *ob*."),
      A("Nimm eine Jacke mit, ___ es dort kalt ist.", "wenn", "ob", "Nimm eine Jacke mit", "Llevate la campera con esa condición: que haga frío → *wenn*."),
      B("Sie hat mich gestern gefragt, ___ ich Hunger habe.", "ob", "wenn", "gefragt", "*fragen* + una pregunta de sí o no (*Hast du Hunger?*) → *ob*."),
      A("Es ist schön, ___ man am Sonntag lange schlafen kann.", "wenn", "ob", "Es ist schön", "No hay ninguna duda: decís qué situación es linda → *wenn*."),
      B("Wissen deine Eltern schon, ___ sie am Sonntag kommen?", "ob", "wenn", "Wissen deine Eltern", "Lo que saben o no es la respuesta: vienen **o no** → *ob*.")
    ] },

    // Semana 27: con werden, el sujeto decide.  Ningún verbo con el
    // infinitivo igual al participio.
    { id: "futuropasiva", week: 27, title: "putzen o geputzt", sub: "werden + infinitivo (futuro: el sujeto lo hace) o + participio (pasiva: se lo hacen)", items: [
      A("Wir werden morgen die Fenster ___.", "putzen", "geputzt", "Wir", "*wir* limpiamos: el sujeto hace la acción → infinitivo, futuro.", ["Fenster", "die"]),
      B("Die Fenster werden morgen ___.", "geputzt", "putzen", "Die Fenster", "Las ventanas no limpian nada: se limpian → participio, pasiva."),
      A("Ich werde dich morgen ___.", "anrufen", "angerufen", "dich", "*dich* es el objeto: el que llama soy yo → infinitivo, futuro.", ["Ich"]),
      B("Ich werde oft von meiner Mutter ___.", "besucht", "besuchen", "von meiner Mutter", "*von meiner Mutter* dice quién lo hace: a mí me visitan → participio, pasiva."),
      A("Die Stadt wird hier einen Park ___.", "bauen", "gebaut", "einen Park", "*einen Park* es acusativo, un objeto: la ciudad construye → infinitivo, futuro.", ["Stadt"]),
      B("Hier wird ein Park ___.", "gebaut", "bauen", "ein Park", "*ein Park* es nominativo, el sujeto, y un parque no construye: lo construyen → participio, pasiva."),
      A("Paul wird das Auto morgen ___.", "waschen", "gewaschen", "Paul", "Paul es el que lava; el auto es el objeto → infinitivo, futuro.", ["das", "Auto"]),
      B("Das Auto wird heute noch ___.", "gewaschen", "waschen", "Das Auto", "El auto es el sujeto y no lava: lo lavan → participio, pasiva."),
      A("Ich werde den Müll ab jetzt ___.", "trennen", "getrennt", "den Müll", "*den Müll* es acusativo, el objeto: separo yo → infinitivo, futuro.", ["Ich"]),
      B("Der Müll wird bei uns ___.", "getrennt", "trennen", "Der Müll", "*Der Müll* es nominativo, el sujeto: la basura se separa → participio, pasiva."),
      A("Du wirst deine Ziele sicher ___.", "erreichen", "erreicht", "Du", "El que llega sos vos; *deine Ziele* es el objeto → infinitivo, futuro.", ["deine", "Ziele"]),
      B("Du wirst um acht Uhr von Eva ___.", "abgeholt", "abholen", "von Eva", "*von Eva* dice quién: a vos te pasan a buscar → participio, pasiva."),
      A("Unsere Firma wird bald mehr Papier ___.", "recyceln", "recycelt", "Unsere Firma", "La empresa es la que recicla; *mehr Papier* es el objeto → infinitivo, futuro.", ["Papier", "mehr"]),
      B("In dieser Firma wird viel Papier ___.", "recycelt", "recyceln", "viel Papier", "El sujeto es *viel Papier*: el papel se recicla. *In dieser Firma* es solo dónde → participio, pasiva."),
      A("Wer wird am Samstag für uns ___?", "kochen", "gekocht", "Wer", "*wer* pregunta quién hace la acción → infinitivo, futuro."),
      B("Das Frühstück wird jeden Morgen um sechs Uhr ___.", "gemacht", "machen", "Das Frühstück", "El desayuno no hace nada: se hace → participio, pasiva."),
      A("Die Kinder werden im Garten ___.", "spielen", "gespielt", "Die Kinder", "Los chicos juegan ellos: hacen la acción → infinitivo, futuro."),
      B("Viele Flaschen werden leider nicht ___.", "gesammelt", "sammeln", "Viele Flaschen", "Las botellas no juntan nada: se juntan → participio, pasiva."),
      A("Meine Eltern werden das Haus bald ___.", "verkaufen", "verkauft", "Meine Eltern", "Venden mis padres; *das Haus* es el objeto → infinitivo, futuro.", ["das", "Haus"]),
      B("Dieses Haus wird leider nicht ___.", "verkauft", "verkaufen", "Dieses Haus", "La casa es el sujeto, y no vende: no se vende → participio, pasiva.")
    ] },

    { id: "obwohltrotzdem", week: 34, title: "obwohl o trotzdem", sub: "¿«aunque» (verbo al final) o «igual, sin embargo» (el verbo, enseguida detrás)?", items: [
      A("Er geht zur Arbeit, ___ er krank ist.", "obwohl", "trotzdem", "krank ist", "*ist* está al final y después del hueco viene el sujeto: subordinada → *obwohl*. *trotzdem er krank ist* se oye en la charla, pero no es el estándar."),
      B("Er ist krank, ___ geht er zur Arbeit.", "trotzdem", "obwohl", "geht er", "El verbo viene enseguida y el sujeto detrás: el hueco ocupa la posición 1 → *trotzdem*."),
      A("___ die Wohnung teuer ist, nehmen wir sie.", "Obwohl", "Trotzdem", "teuer ist", "*ist* cierra su parte y después choca con *nehmen*: verbo, coma, verbo → *obwohl*."),
      B("Die Wohnung ist teuer. ___ nehmen wir sie.", "Trotzdem", "Obwohl", "nehmen wir", "Oración principal con el verbo pegado al hueco → *trotzdem*: igual la tomamos."),
      A("Sie fühlt sich fremd, ___ sie seit zehn Jahren hier lebt.", "obwohl", "trotzdem", "hier lebt", "*lebt* va al final → *obwohl*. Trae el dato que debería impedir lo otro.", ["sie"]),
      B("Sie lebt seit zehn Jahren hier, ___ fühlt sie sich fremd.", "trotzdem", "obwohl", "fühlt sie", "Verbo y después sujeto (*fühlt sie*) → *trotzdem*."),
      A("Ich habe die Prüfung nicht bestanden, ___ ich viel gelernt habe.", "obwohl", "trotzdem", "gelernt habe", "En el Perfekt, *habe* se fue detrás del participio: verbo al final → *obwohl*.", ["ich"]),
      B("Ich habe viel gelernt, ___ habe ich die Prüfung nicht bestanden.", "trotzdem", "obwohl", "habe ich die Prüfung", "*habe* va enseguida, con el sujeto detrás → *trotzdem*."),
      A("___ er einen guten Job hat, ist er nicht zufrieden.", "Obwohl", "Trotzdem", "Job hat", "*hat* cierra la subordinada y la principal arranca con *ist* → *obwohl*."),
      B("Er hat einen guten Job. ___ ist er nicht zufrieden.", "Trotzdem", "Obwohl", "ist er", "Después del punto, el verbo está en segundo lugar → *trotzdem*."),
      A("Wir sind spazieren gegangen, ___ es geregnet hat.", "obwohl", "trotzdem", "geregnet hat", "*hat* al final, detrás del participio → *obwohl*."),
      B("Es hat den ganzen Tag geregnet, ___ sind wir spazieren gegangen.", "trotzdem", "obwohl", "sind wir", "*sind* pegado al hueco y el sujeto detrás → *trotzdem*."),
      A("Sie kauft das Kleid, ___ es ihr nicht passt.", "obwohl", "trotzdem", "nicht passt", "*passt* va al final → *obwohl*."),
      B("Das Kleid ist zu eng, aber sie kauft es ___.", "trotzdem", "obwohl", "aber", "*aber* ya une las dos oraciones; en el medio o al final solo cabe un adverbio → *trotzdem*, nuestro «igual»."),
      A("Viele Leute haben Vorurteile, ___ sie keine Zuwanderer kennen.", "obwohl", "trotzdem", "Zuwanderer kennen", "*kennen* cierra la oración → *obwohl*."),
      B("Der Kaffee ist kalt, aber ich trinke ihn ___.", "trotzdem", "obwohl", "aber", "Está al final, sin oración detrás: no puede ser conjunción. Es el adverbio → *trotzdem*."),
      A("___ ich sehr müde war, konnte ich nicht schlafen.", "Obwohl", "Trotzdem", "müde war", "*war* al final de su parte y enseguida *konnte* → *obwohl*."),
      B("Ich war sehr müde. ___ konnte ich nicht schlafen.", "Trotzdem", "Obwohl", "konnte ich", "*konnte* en segundo lugar, con el sujeto detrás → *trotzdem*."),
      A("Er hilft mir immer, ___ er selbst wenig Zeit hat.", "obwohl", "trotzdem", "Zeit hat", "*hat* va al final → *obwohl*: lo de la falta de tiempo es el obstáculo."),
      B("Er hat wenig Zeit, ___ hilft er mir immer.", "trotzdem", "obwohl", "hilft er", "*hilft* pegado al hueco, sujeto detrás → *trotzdem*: primero el obstáculo, después lo que pasa igual.")
    ] },

    // Semana 24: con relativas.  Lo separado no compite nunca con lo junto en
    // «A» (fechas, estaciones, ríos, superlativo) ni al revés: «in dem» es
    // relativo, pronombre suelto, «en ese momento» o anuncia una relativa.
    { id: "imindem", week: 24, title: "im o in dem", sub: "¿se junta (im, am) o va separado (in dem, an dem), porque señala o es «que»?", items: [
      A("___ Winter wird es in Wien sehr früh dunkel.", "Im", "In dem", "Winter", "Una estación en general, sin señalar ninguna: se junta, *im Winter*."),
      B("Das kleine Hotel, ___ wir gewohnt haben, ist heute ein Museum.", "in dem", "im", "wir gewohnt haben", "Verbo al final: es una relativa y *dem* es «que» (en el que). Un relativo nunca se junta."),
      A("Die Stadt Köln liegt ___ Rhein, nicht in Bayern.", "am", "an dem", "Rhein", "Hay un solo Rin, no hace falta señalarlo: *am Rhein*, como *am Meer*."),
      B("Ich erinnere mich gern an den Tag, ___ wir uns kennengelernt haben.", "an dem", "am", "kennengelernt haben", "El verbo se fue al final: relativa. *dem* es «que» (el día en que) → separado.", ["Tag"]),
      A("Goethe wurde ___ 28. August 1749 in Frankfurt geboren.", "am", "an dem", "28. August", "Con una fecha siempre se junta: *am 28. August*."),
      B("Anna wohnt nicht in diesem Haus, sondern ___ da hinten.", "in dem", "im", "da hinten", "*dem* está solo, sin sustantivo, y señala: «en **ese** de allá». *im* necesita un sustantivo detrás.", ["Haus", "diesem", "sondern"]),
      A("___ Moment arbeitet sie bei einer Bank in Zürich.", "Im", "In dem", "arbeitet", "En presente, *im Moment* = por ahora, en este momento: fija y junta. *In dem Moment* cuenta «en ese momento», en pasado.", ["Moment"]),
      B("Ich wollte gehen, und ___ Moment kam mein Chef.", "in dem", "im", "kam", "Estás contando algo en pasado: «en **ese** momento», señala → separado. *im Moment* es «ahora».", ["Moment", "wollte"]),
      A("Kommst du ___ Samstag mit uns ins Theater?", "am", "an dem", "Samstag", "Los días van siempre con *am*: *am Samstag*."),
      B("Siehst du das alte Haus dort? ___ bin ich geboren.", "In dem", "Im", "alte Haus", "Después del hueco no hay sustantivo: *dem* reemplaza a *das alte Haus* («en **esa** nací») → separado.", ["Siehst", "dort", "bin"]),
      A("Er liegt seit gestern mit Fieber ___ Bett.", "im", "in dem", "Bett", "*im Bett liegen* = estar en cama: no señalás qué cama es, se junta.", ["liegt"]),
      B("Dieser Tisch ist nicht frei, aber ___ dort sitzt noch niemand.", "an dem", "am", "dort", "*dem* va solo y señala con *dort*: «en **aquella**» → separado. *am* pide un sustantivo.", ["Dieser", "Tisch", "aber"]),
      A("Wir machen jedes Jahr Urlaub ___ Meer.", "am", "an dem", "Meer", "El mar en general: *am Meer*, siempre junto."),
      B("Nein, ich wohne nicht ___ Haus, das du meinst.", "in dem", "im", "das du meinst", "La relativa dice de cuál hablás: *dem* señala («en **la** casa que decís vos») → separado.", ["Haus"]),
      A("Das habe ich gestern ___ Internet gelesen.", "im", "in dem", "Internet", "Hay un solo internet: *im Internet*, siempre junto."),
      B("Wien ist der Ort, ___ ich alt werden möchte.", "in dem", "im", "alt werden möchte", "Verbo al final: relativa. «El lugar **en el que**» → *in dem*, separado.", ["Ort"]),
      A("___ Abend lese ich gern noch eine Zeitung.", "Am", "An dem", "Abend", "«A la noche», como costumbre: *am Abend*, junto."),
      B("Das Fenster, ___ Oma jeden Abend sitzt, ist immer offen.", "an dem", "am", "jeden Abend sitzt", "*sitzt* al final: relativa. «La ventana **junto a la que** se sienta» → *an dem*.", ["Fenster"]),
      A("In Berlin ist es im Juli oft ___ heißesten.", "am", "an dem", "heißesten", "El superlativo después de *sein* va con *am …-sten*: nunca se separa."),
      B("Das Jahr, ___ die Berliner Mauer fiel, war 1989.", "in dem", "im", "Mauer fiel", "*fiel* cierra la relativa: «el año **en que** cayó» → *in dem*, separado.", ["Jahr"])
    ] },

    // Semana 20: siempre zu + dativo; decide el género del sustantivo.
    { id: "zumzur", week: 20, title: "zum o zur", sub: "¿el sustantivo es masculino o neutro (zu dem = zum) o femenino (zu der = zur)?", items: [
      A("Vom Hotel ___ Strand sind es nur fünf Minuten.", "zum", "zur", "Strand", "*der Strand*, masculino: *zu dem* → *zum Strand*.", ["Hotel"]),
      B("Mit Rückenschmerzen gehe ich lieber ___ Ärztin.", "zur", "zum", "Ärztin", "*die Ärztin*, femenino (*-in*): *zu der* → *zur Ärztin*."),
      A("Ich schenke Eva ___ Geburtstag ein Buch von Borges.", "zum", "zur", "Geburtstag", "*der Geburtstag*, masculino → *zum Geburtstag*: para el cumpleaños."),
      B("Kommst du auch ___ Hochzeit von Paul und Anna?", "zur", "zum", "Hochzeit", "*die Hochzeit*, femenino → *zur Hochzeit*."),
      A("___ Frühstück trinke ich immer Kaffee mit Milch.", "Zum", "Zur", "Frühstück", "*das Frühstück*, neutro: *zu dem* → *zum*, igual que el masculino."),
      B("Meine Schwester fährt mit dem Fahrrad ___ Arbeit.", "zur", "zum", "Arbeit", "*die Arbeit*, femenino → *zur Arbeit*. El *dem* de *Fahrrad* es de *mit*.", ["Fahrrad"]),
      A("Entschuldigung, wie komme ich ___ Museum?", "zum", "zur", "Museum", "*das Museum*, neutro (*-um*) → *zum Museum*."),
      B("Gehen Sie geradeaus bis ___ Ampel und dann links!", "zur", "zum", "Ampel", "*die Ampel*, femenino → *bis zur Ampel*."),
      A("Der Bus ___ Flughafen fährt um sechs Uhr.", "zum", "zur", "Flughafen", "*der Flughafen*, masculino → *zum*. El que cuenta es el sustantivo que viene después, no *der Bus*.", ["Bus"]),
      B("Geh mit diesem Rezept gleich ___ Apotheke!", "zur", "zum", "Apotheke", "*die Apotheke*, femenino → *zur Apotheke*.", ["Rezept"]),
      A("Morgen muss Lukas ___ Vorstellungsgespräch nach Hamburg.", "zum", "zur", "Vorstellungsgespräch", "Manda la última parte de la palabra: *das Gespräch*, neutro → *zum*."),
      B("Zu Fuß sind es zehn Minuten ___ Haltestelle.", "zur", "zum", "Haltestelle", "*die Haltestelle*, femenino → *zur Haltestelle*."),
      A("Geh doch ___ Chef und sag deine Meinung!", "zum", "zur", "Chef", "*der Chef*, masculino → *zum Chef*. A la jefa sería *zur Chefin*."),
      B("Am Sonntag fahren die Kinder ___ Oma aufs Land.", "zur", "zum", "Oma", "*die Oma*, femenino → *zur Oma*."),
      A("Wann gehst du mit dem Hund ___ Tierarzt?", "zum", "zur", "Tierarzt", "*der Arzt*, y por eso *der Tierarzt*, masculino → *zum*.", ["Hund"]),
      B("Bring den Gast bitte noch ___ Tür!", "zur", "zum", "Tür", "*die Tür*, femenino → *zur Tür*.", ["Gast"]),
      A("Ich muss heute ___ Amt und ein Formular unterschreiben.", "zum", "zur", "Amt", "*das Amt*, neutro → *zum Amt*.", ["Formular"]),
      B("Dieser Bus fährt direkt ___ Universität.", "zur", "zum", "Universität", "Las palabras en *-tät* son femeninas: *die Universität* → *zur*.", ["Bus"]),
      A("Kommen am Samstag alle Nachbarn ___ Fest?", "zum", "zur", "Fest", "*das Fest*, neutro → *zum Fest*."),
      B("Kommst du morgen auch ___ Diskussion im Museum?", "zur", "zum", "Diskussion", "Las palabras en *-ion* son femeninas: *die Diskussion* → *zur*.", ["Museum"])
    ] },

    // Semana 22: verbo (o adjetivo) + preposición fija, las dos con acusativo.
    { id: "anauf", week: 22, title: "an o auf", sub: "¿qué preposición pide el verbo: an (denken, sich erinnern) o auf (warten, sich freuen, stolz)?", items: [
      A("Ich denke oft ___ meine Großeltern in Italien.", "an", "auf", "denke", "*denken an* + acusativo = pensar **en**."),
      B("Wir warten seit einer Stunde ___ den Zug nach Köln.", "auf", "an", "warten", "*warten auf* + acusativo: en castellano esperás el tren, sin preposición."),
      A("Erinnerst du dich noch ___ deine erste Lehrerin?", "an", "auf", "Erinnerst", "*sich erinnern an* + acusativo = acordarse **de**."),
      B("Die Kinder freuen sich schon ___ die Ferien im Juli.", "auf", "an", "freuen", "*sich freuen auf* + acusativo: esperar con ganas algo que viene."),
      A("___ denkst du gerade? Du bist so ruhig.", "Woran", "Worauf", "denkst", "Pregunta por una cosa: *denken an* → *woran?*, «¿en qué?»."),
      B("___ wartest du noch? Ruf sie doch an!", "Worauf", "Woran", "wartest", "Pregunta por una cosa: *warten auf* → *worauf?*. El *an* del final es de *anrufen*.", ["Ruf"]),
      A("Denk bitte ___ die Milch, wenn du einkaufst!", "an", "auf", "Denk", "*denken an*: también es «no olvidarse de»."),
      B("Meine Eltern sind sehr stolz ___ meine Schwester.", "auf", "an", "stolz", "*stolz auf* + acusativo = orgulloso **de**."),
      A("Die Reise war sehr anstrengend. Ich erinnere mich nicht gern ___.", "daran", "darauf", "erinnere", "*sich erinnern an* + una cosa ya nombrada (*die Reise*) → *daran*."),
      B("Am Samstag ist das Konzert. Ich freue mich sehr ___!", "darauf", "daran", "freue", "*sich freuen auf* + una cosa ya nombrada (*das Konzert*) → *darauf*."),
      A("Im Urlaub will ich nicht ___ die Arbeit denken.", "an", "auf", "denken", "*denken an*: el verbo está al final, pero la preposición la pone él.", ["will"]),
      B("Anna ist sauer ___ ihren Chef und will nicht mit ihm sprechen.", "auf", "an", "sauer", "*sauer auf* + acusativo = enojado **con**."),
      A("Erinnert ihr euch ___ unseren Ausflug nach Potsdam?", "an", "auf", "Erinnert", "*sich erinnern an* + acusativo: *unseren Ausflug*."),
      B("Wartet bitte noch fünf Minuten ___ mich!", "auf", "an", "Wartet", "*warten auf* + acusativo: *auf mich*."),
      A("Mein Bruder denkt immer nur ___ sich.", "an", "auf", "denkt", "*denken an*: solo piensa **en** él mismo."),
      B("Oma freut sich ___ unseren Besuch am Sonntag.", "auf", "an", "freut", "La visita todavía no llegó y ya está contenta: *sich freuen auf*."),
      A("Viele Berliner erinnern sich noch gut ___ das Jahr 1989.", "an", "auf", "erinnern", "*sich erinnern an* + acusativo: *an das Jahr*."),
      B("Du hast viel gelernt. Sei ruhig stolz ___ dich!", "auf", "an", "stolz", "*stolz auf* + acusativo: *auf dich*, orgulloso de vos.", ["gelernt"]),
      A("Denkst du auch so oft ___ unsere Reise nach Peru?", "an", "auf", "Denkst", "*denken an* + acusativo = pensar **en**."),
      B("Viele Leute warten lange ___ eine Antwort vom Amt.", "auf", "an", "warten", "*warten auf* + acusativo: *auf eine Antwort*.")
    ] },

    // Semana 14: adónde.  Solo femeninos y plurales, para que compitan
    // in die y nach; los países con artículo vienen de la semana 12.
    { id: "indienach", week: 14, title: "in die o nach", sub: "¿un lugar con artículo (in die) o una ciudad o un país sin artículo, o a casa (nach)?", items: [
      A("Meine Eltern fliegen im Mai ___ Schweiz.", "in die", "nach", "Schweiz", "Suiza lleva artículo, *die Schweiz* → *in die*, acusativo porque vas."),
      B("Meine Eltern fliegen im Juli ___ Argentinien.", "nach", "in die", "Argentinien", "País sin artículo, como casi todos → *nach*."),
      A("Ich möchte im April ___ Türkei reisen.", "in die", "nach", "Türkei", "*die Türkei* lleva artículo → *in die Türkei*."),
      B("Ich möchte im Oktober ___ Japan reisen.", "nach", "in die", "Japan", "*Japan* va sin artículo → *nach Japan*."),
      A("Mein Opa ist 1950 ___ USA gegangen.", "in die", "nach", "USA", "*die USA* es plural y lleva artículo → *in die USA*."),
      B("Mein Opa ist 1950 ___ Chile gegangen.", "nach", "in die", "Chile", "País sin artículo → *nach Chile*."),
      A("Am Wochenende fahren wir ___ Berge.", "in die", "nach", "Berge", "*die Berge* no es un nombre de ciudad ni de país: lugar con artículo → *in die*."),
      B("Am Wochenende fahren wir ___ München.", "nach", "in die", "München", "Una ciudad → *nach München*."),
      A("Heute Nachmittag fahre ich mit der U-Bahn ___ Stadt.", "in die", "nach", "Stadt", "*die Stadt* es un sustantivo común con artículo → *in die Stadt*, al centro.", ["U-Bahn"]),
      B("Es ist sehr spät, wir gehen jetzt ___ Hause.", "nach", "in die", "Hause", "*nach Hause* = a casa: fija y sin artículo. No confundir con *in das Haus*, adentro de la casa."),
      A("Von Köln fährt man mit dem Auto schnell ___ Niederlande.", "in die", "nach", "Niederlande", "Los Países Bajos son plural con artículo, *die Niederlande* → *in die*."),
      B("Von Köln fährt man mit dem Zug schnell ___ Brüssel.", "nach", "in die", "Brüssel", "Una ciudad → *nach Brüssel*."),
      A("Bring die Flasche bitte ___ Küche!", "in die", "nach", "Küche", "Una habitación, con artículo → *in die Küche*. *nach* no va con lugares de la casa."),
      B("Goethe ist 1786 ___ Italien gereist.", "nach", "in die", "Italien", "País sin artículo → *nach Italien*."),
      A("Die Kinder gehen um acht Uhr ___ Schule.", "in die", "nach", "Schule", "*die Schule*, un lugar con artículo → *in die Schule*."),
      B("Dieser Zug fährt direkt ___ Zürich.", "nach", "in die", "Zürich", "Suiza lleva artículo, pero Zúrich es una ciudad → *nach Zürich*."),
      A("Von Wien fahren viele Busse ___ Slowakei.", "in die", "nach", "Slowakei", "*die Slowakei*, como *die Türkei*, lleva artículo → *in die*.", ["Wien"]),
      B("Von Berlin fahren viele Züge ___ Polen.", "nach", "in die", "Polen", "*Polen* es un país sin artículo → *nach Polen*.", ["Berlin"]),
      A("Meine Schwester ist gestern ___ Ukraine gefahren.", "in die", "nach", "Ukraine", "*die Ukraine* lleva artículo → *in die Ukraine*."),
      B("Meine Schwester ist 2015 ___ Deutschland gekommen.", "nach", "in die", "Deutschland", "País sin artículo → *nach Deutschland*.")
    ] },

    // Semana 20: las dos son «de», con dativo.  Nada de lugares que aceptan
    // las dos (der Zug aus / von Hamburg; aus dem / vom Büro).
    { id: "ausvon", week: 20, title: "aus o von", sub: "¿de dónde sos o de adentro de algo (aus), o de quién y desde qué punto (von)?", items: [
      A("Viele Familien in Argentinien kommen ___ Italien.", "aus", "von", "Italien", "El origen, de qué país son → *aus*.", ["Argentinien"]),
      B("Dieser Brief hier ist ___ meiner Oma.", "von", "aus", "Oma", "De quién es, quién lo escribió → *von*."),
      A("Sie nimmt den Ausweis ___ der Tasche.", "aus", "von", "Tasche", "Estaba **adentro** del bolso y sale → *aus*."),
      B("Meine Frau kommt um sechs Uhr ___ der Arbeit.", "von", "aus", "Arbeit", "El trabajo como punto de partida, no un lugar cerrado → *von der Arbeit*."),
      A("Unsere Nachbarin kommt ___ der Türkei.", "aus", "von", "Türkei", "Es su país de origen → *aus*; con artículo, *aus der Türkei*."),
      B("Wie lange fährt man ___ Köln nach Berlin?", "von", "aus", "nach Berlin", "Un trayecto, desde un punto hasta otro → *von … nach*.", ["Köln"]),
      A("Die Katze trinkt Wasser ___ meinem Glas!", "aus", "von", "Glas", "El agua está **adentro** del vaso → *aus*. Por eso «tomar de un vaso» es *aus einem Glas trinken*."),
      B("Das Geschenk ist ___ meinem Bruder.", "von", "aus", "Bruder", "De parte de quién → *von*."),
      A("Nimm bitte die Milch ___ dem Kühlschrank!", "aus", "von", "Kühlschrank", "La leche está **adentro** de la heladera → *aus*."),
      B("Ich komme gerade ___ Anna; sie ist krank.", "von", "aus", "Anna", "Venís de lo de una persona → *von Anna*. De una persona nunca se viene con *aus*."),
      A("Dieser Wein kommt ___ Argentinien.", "aus", "von", "Argentinien", "Dónde se hizo, su origen → *aus*."),
      B("Das Buch „Faust“ ist ___ Goethe.", "von", "aus", "Goethe", "Quién lo escribió → *von*, como en *ein Film von…*."),
      A("Geh bitte nicht ohne Jacke ___ dem Haus!", "aus", "von", "Haus", "Salir de adentro de la casa → *aus dem Haus*."),
      B("___ der Haltestelle bis zum Hotel sind es fünf Minuten.", "Von", "Aus", "bis zum Hotel", "Desde un punto hasta otro → *von … bis zu*.", ["Haltestelle"]),
      A("Unser neuer Kollege kommt ___ Rosario, wie Messi.", "aus", "von", "Rosario", "La ciudad de donde es → *aus*.", ["Messi", "wie"]),
      B("Die Kinder kommen müde ___ Strand zurück.", "vom", "aus dem", "Strand", "La playa es un lugar abierto, no se sale de adentro → *von dem* = *vom Strand*."),
      A("Hol bitte noch zwei Stühle ___ der Küche!", "aus", "von", "Küche", "Están **adentro** de una habitación → *aus der Küche*."),
      B("Ich komme gerade ___ Zahnarzt und kann nicht essen.", "vom", "aus dem", "Zahnarzt", "Venís de lo de una persona → *von dem* = *vom Zahnarzt*."),
      A("Seine Kollegin ist Deutsche, aber er kommt ___ der Schweiz.", "aus", "von", "Schweiz", "El país de origen → *aus*, y con artículo *aus der Schweiz*.", ["Deutsche"]),
      B("Hier ist eine Postkarte ___ deinem Freund Lukas.", "von", "aus", "Freund Lukas", "Quién la mandó → *von*. *aus* diría de qué ciudad o país viene.")
    ] },

    // De acá al final: las semanas 26 a 48, lo que en B1-C1 se confunde de
    // verdad (el auxiliar, el participio, la cita, el caso del relativo).
    // Semana 26: «cuyo» mira al dueño, no a lo que viene después (al revés
    // que en castellano): por eso casi siempre los dos géneros son distintos.
    { id: "dessenderen", week: 26, title: "dessen o deren", sub: "«cuyo»: ¿el dueño es masculino o neutro (dessen), o femenino o plural (deren)?", items: [
      A("Das ist der Mann, ___ Tochter in Wien studiert.", "dessen", "deren", "der Mann", "El dueño es *der Mann*: *dessen*. «Cuya hija» concuerda con la hija; en alemán manda el dueño."),
      B("Das ist die Frau, ___ Sohn in Köln arbeitet.", "deren", "dessen", "die Frau", "La dueña es *die Frau*: *deren*, aunque el hijo sea masculino."),
      A("Ich suche den Kollegen, ___ Brille hier liegt.", "dessen", "deren", "den Kollegen", "Los anteojos son de él, *der Kollege*: *dessen*. *die Brille* no cuenta."),
      B("Ich suche die Kollegin, ___ Schlüssel hier liegt.", "deren", "dessen", "die Kollegin", "La llave es de ella, *die Kollegin*: *deren*. *der Schlüssel* no cuenta."),
      A("Ein Kind, ___ Eltern lange arbeiten, isst in der Schule.", "dessen", "deren", "Ein Kind", "El que tiene los padres es *das Kind*, neutro: *dessen*. El plural de *Eltern* no cuenta."),
      B("Die Gäste, ___ Koffer fehlen, warten am Schalter.", "deren", "dessen", "Die Gäste", "Los dueños son varios, *die Gäste*: plural, *deren*."),
      A("Der Nachbar, ___ Katze immer bei uns ist, zieht um.", "dessen", "deren", "Der Nachbar", "El dueño es *der Nachbar*: *dessen*, aunque *die Katze* sea femenino."),
      B("Die Nachbarin, ___ Hund so laut ist, zieht um.", "deren", "dessen", "Die Nachbarin", "La dueña es *die Nachbarin*: *deren*, aunque *der Hund* sea masculino."),
      A("Das Haus, ___ Türen so alt sind, gehört meiner Tante.", "dessen", "deren", "Das Haus", "Las puertas son de *das Haus*, neutro: *dessen*."),
      B("Eine Stadt, ___ Zentrum so schön ist, hat viele Touristen.", "deren", "dessen", "Eine Stadt", "El centro es de *die Stadt*, femenino: *deren*."),
      A("Wir haben einen Freund, ___ Frau aus Chile kommt.", "dessen", "deren", "einen Freund", "«Cuya mujer»: el que tiene mujer es *der Freund*, *dessen*."),
      B("Wir haben Freunde, ___ Haus direkt am Meer steht.", "deren", "dessen", "Freunde", "La casa es de varios, *die Freunde*: *deren*."),
      A("Goethe ist ein Autor, ___ Bücher jeder kennt.", "dessen", "deren", "ein Autor", "Los libros son de *der Autor*: *dessen*. El plural de *Bücher* no cuenta."),
      B("Das ist eine Firma, ___ Chef niemand kennt.", "deren", "dessen", "eine Firma", "El jefe es de *die Firma*, femenino: *deren*."),
      A("Das ist das Hotel, ___ Zimmer viel zu klein waren.", "dessen", "deren", "das Hotel", "Las habitaciones son de *das Hotel*, neutro: *dessen*."),
      B("Die Schule, ___ Dach kaputt ist, bleibt heute geschlossen.", "deren", "dessen", "Die Schule", "El techo es de *die Schule*, femenino: *deren*. *das Dach* no cuenta."),
      A("Kennst du den Sänger, ___ Stimme so tief ist?", "dessen", "deren", "den Sänger", "La voz es de él, *der Sänger*: *dessen*."),
      B("Kennst du die Sängerin, ___ Lied gerade im Radio läuft?", "deren", "dessen", "die Sängerin", "La canción es de ella, *die Sängerin*: *deren*."),
      A("Der Bus, ___ Türen kaputt sind, fährt heute nicht.", "dessen", "deren", "Der Bus", "Las puertas son de *der Bus*: *dessen*."),
      B("Die Kinder, ___ Vater Deutscher ist, sprechen zwei Sprachen.", "deren", "dessen", "Die Kinder", "El padre es de varios, *die Kinder*: plural, *deren*.")
    ] },

    // Semana 30: una diéresis separa lo que pasó de lo que no pasó.
    { id: "hattehaette", week: 30, title: "hatte o hätte", sub: "¿pasó de verdad (hatte) o es algo imaginado, que no fue (hätte)?", items: [
      A("Nachdem ich gegessen ___, ging ich spazieren.", "hatte", "hätte", "Nachdem", "*nachdem* cuenta algo que pasó, un paso antes de *ging*: Plusquamperfekt, *hatte*.", ["gegessen", "ging"]),
      B("Wenn ich Zeit ___, würde ich mehr lesen.", "hätte", "hatte", "würde", "*würde* en la otra parte: es imaginado, no tenés tiempo → *hätte*.", ["Wenn", "lesen"]),
      A("Gestern ___ ich leider keine Zeit.", "hatte", "hätte", "Gestern", "Un hecho de ayer: no tuviste tiempo → *hatte*.", ["leider"]),
      B("___ ich das gewusst, wäre ich nicht gekommen.", "Hätte", "Hatte", "wäre", "«De haberlo sabido, no habría venido»: no lo sabías → *hätte*, y *wäre* en la otra parte.", ["gewusst", "gekommen"]),
      A("Als Kind ___ sie einen Hund.", "hatte", "hätte", "Als Kind", "*als Kind* = de chica: un período real del pasado → *hatte*."),
      B("Danke! Ohne dich ___ ich die Prüfung nicht bestanden.", "hätte", "hatte", "Ohne dich", "«Sin vos no habría aprobado»: pero aprobaste, entonces es irreal → *hätte*.", ["Danke", "bestanden"]),
      A("Wir kamen zu spät, weil wir den Bus verpasst ___.", "hatten", "hätten", "Wir kamen zu spät", "Llegaron tarde de verdad, y antes perdieron el colectivo: Plusquamperfekt → *hatten*.", ["verpasst", "weil"]),
      B("Ich wünschte, ich ___ mehr Geduld.", "hätte", "hatte", "wünschte", "*Ich wünschte* = ojalá: deseás lo que no tenés → *hätte*.", ["mehr"]),
      A("Er war müde, denn er ___ schlecht geschlafen.", "hatte", "hätte", "war müde", "Un hecho y su causa, anterior a *war*: Plusquamperfekt → *hatte*.", ["denn"]),
      B("Wenn du mich gefragt ___, wäre ich sofort gekommen.", "hättest", "hattest", "wäre", "No preguntaste, y no fui: las dos partes en Konjunktiv II → *hättest*.", ["Wenn", "gekommen", "gefragt"]),
      A("Meine Großeltern ___ 1960 noch kein Telefon.", "hatten", "hätten", "1960", "Un dato de esa época, real → *hatten*.", ["noch"]),
      B("Sie tut so, als ob sie keine Zeit ___.", "hätte", "hatte", "als ob", "*als ob* = como si: compara con algo que no es → *hätte*.", ["tut"]),
      A("Als wir ankamen, ___ die Gäste schon alles aufgegessen.", "hatten", "hätten", "Als wir ankamen", "Pasó antes de que llegaran, y pasó de verdad → *hatten*.", ["schon", "aufgegessen"]),
      B("___ ich doch auf meine Mutter gehört!", "Hätte", "Hatte", "doch", "Un lamento: no le hiciste caso. Auxiliar adelante y *doch* → *hätte*.", ["gehört"]),
      A("Früher ___ fast niemand ein Auto.", "hatte", "hätte", "Früher", "*früher* = antes, en otra época: así era → *hatte*.", ["fast"]),
      B("An deiner Stelle ___ ich den Job nicht angenommen.", "hätte", "hatte", "An deiner Stelle", "«En tu lugar»: es imaginario → *hätte*.", ["angenommen"]),
      A("Zum Glück ___ ich den Schlüssel dabei und konnte die Tür öffnen.", "hatte", "hätte", "konnte die Tür öffnen", "Abriste la puerta, entonces la llave la tenías → *hatte*.", ["Glück", "Zum", "dabei"]),
      B("Fast ___ wir den Zug verpasst, aber er kam auch zu spät.", "hätten", "hatten", "Fast", "*fast* + Konjunktiv II = casi lo perdemos: al final no pasó → *hätten*.", ["aber", "kam", "auch", "spät", "verpasst"]),
      A("Sie konnte nicht zahlen, weil sie kein Geld mehr ___.", "hatte", "hätte", "konnte nicht zahlen", "Un hecho y su causa real → *hatte*.", ["weil"]),
      B("Mit mehr Zeit ___ wir auch noch das Museum besucht.", "hätten", "hatten", "Mit mehr Zeit", "«Con más tiempo habríamos ido»: tiempo no hubo → *hätten*.", ["besucht", "auch", "noch"])
    ] },

    // Semana 31: werden tiene dos participios.
    { id: "wordengeworden", week: 31, title: "worden o geworden", sub: "¿hay otro participio, porque es pasiva (worden), o werden está solo: volverse, llegar a ser (geworden)?", items: [
      A("Die Heizung ist gestern repariert ___.", "worden", "geworden", "repariert", "Ya hay un participio, *repariert*: es pasiva → *worden*, sin *ge-*."),
      B("Meine Schwester ist letztes Jahr Ärztin ___.", "geworden", "worden", "Ärztin", "*Ärztin* es un sustantivo, no un participio: llegó a ser médica → *geworden*."),
      A("Unser Auto ist in der Nacht gestohlen ___.", "worden", "geworden", "gestohlen", "Alguien lo robó: *gestohlen* es el participio de la pasiva → *worden*."),
      B("Es ist heute plötzlich sehr kalt ___.", "geworden", "worden", "kalt", "*kalt* es un adjetivo: se puso frío → *geworden*."),
      A("Die Rechnung ist schon bezahlt ___.", "worden", "geworden", "bezahlt", "*bezahlt* es el participio de *bezahlen*: la pagaron → *worden*."),
      B("Die Mieten sind in Berlin viel teurer ___.", "geworden", "worden", "teurer", "*teurer* es un comparativo: se pusieron más caros → *geworden*.", ["viel"]),
      A("Mein Bruder ist am Knie operiert ___.", "worden", "geworden", "operiert", "Los de *-ieren* no llevan *ge-*, pero *operiert* es un participio: lo operaron → *worden*."),
      B("Mit diesem Film ist sie sehr bekannt ___.", "geworden", "worden", "bekannt", "*bekannt* parece un participio, pero es un adjetivo (conocido, famoso): se hizo famosa → *geworden*."),
      A("Hier ist 1990 ein Krankenhaus gebaut ___.", "worden", "geworden", "gebaut", "Lo construyeron: *gebaut* + *worden*, pasiva en Perfekt."),
      B("Aus dem kleinen Dorf ist eine Stadt ___.", "geworden", "worden", "eine Stadt", "El pueblo se convirtió en *eine Stadt*: no hay otro participio → *geworden*."),
      A("Wir sind zur Hochzeit eingeladen ___.", "worden", "geworden", "eingeladen", "Alguien los invitó: *eingeladen* es el participio de la pasiva → *worden*."),
      B("Im Krankenhaus ist er langsam wieder gesund ___.", "geworden", "worden", "gesund", "*gesund* es un adjetivo: se fue curando → *geworden*."),
      A("Dieses Buch ist in zwanzig Sprachen übersetzt ___.", "worden", "geworden", "übersetzt", "*übersetzen* no se separa y no lleva *ge-*, pero *übersetzt* es participio → *worden*."),
      B("Mein Vater ist am Montag sechzig ___.", "geworden", "worden", "sechzig", "Cumplir años es «llegar a ser» sesenta: *werden* solo → *geworden*."),
      A("Der Brief ist an die falsche Adresse geschickt ___.", "worden", "geworden", "geschickt", "Alguien lo mandó: *geschickt* + *worden*."),
      B("Nach dem Essen ist mir schlecht ___.", "geworden", "worden", "schlecht", "«Me descompuse»: *schlecht* es un adjetivo → *geworden*."),
      A("Das alte Kino ist leider verkauft ___.", "worden", "geworden", "verkauft", "Lo vendieron: *verkauft* no lleva *ge-* por el *ver-*, pero es participio → *worden*."),
      B("Aus den Nachbarn sind gute Freunde ___.", "geworden", "worden", "gute Freunde", "Se hicieron amigos: *Freunde* es un sustantivo → *geworden*."),
      A("Bei dem Unfall ist zum Glück niemand verletzt ___.", "worden", "geworden", "verletzt", "Nadie fue herido: *verletzt* es el participio de *verletzen* → *worden*."),
      B("Der Kuchen ist richtig gut ___.", "geworden", "worden", "gut", "«Salió bueno»: *gut* es un adjetivo → *geworden*.", ["richtig"])
    ] },

    // Semana 31: la acción (se cierra) y el resultado (está cerrado).
    { id: "wirdist", week: 31, title: "wird o ist", sub: "con participio: ¿la acción, que alguien hace (wird), o cómo quedó (ist)?", items: [
      A("Dein Auto ___ gerade repariert, du kannst es morgen abholen.", "wird", "ist", "gerade", "*gerade* = en este momento lo están arreglando: la acción → *wird*.", ["morgen", "abholen"]),
      B("Dein Auto ___ schon repariert, du kannst es sofort mitnehmen.", "ist", "wird", "du kannst es sofort mitnehmen", "Te lo podés llevar: el arreglo terminó y ese es el estado → *ist*.", ["schon"]),
      A("Das Fenster ___ jeden Morgen vom Hausmeister geöffnet.", "wird", "ist", "vom Hausmeister", "Se dice quién lo hace (*von*): es una acción → *wird*.", ["jeden", "Morgen"]),
      B("Das Fenster ___ seit gestern Abend geöffnet.", "ist", "wird", "seit gestern Abend", "Desde anoche hasta ahora: un estado que dura → *ist*, está abierta."),
      A("Leise bitte, hier ___ gearbeitet!", "wird", "ist", "gearbeitet", "«Acá se trabaja»: pasiva sin sujeto, siempre con *werden*. *arbeiten* no deja nada en un estado."),
      B("Der Laden ___ leider immer noch geschlossen.", "ist", "wird", "immer noch", "*immer noch* = todavía: el estado sigue igual → *ist*."),
      A("Der Teig ___ zuerst gemacht und dann eine Stunde gekühlt.", "wird", "ist", "zuerst", "Los pasos de una receta, uno tras otro: acciones → *wird*.", ["dann", "Stunde"]),
      B("Das Museum ___ heute den ganzen Tag geöffnet.", "ist", "wird", "den ganzen Tag", "Está abierto todo el día: un estado que dura. La acción de abrir es un momento → *ist*."),
      A("Die Kinder ___ jeden Tag von der Oma abgeholt.", "werden", "sind", "von der Oma", "*von der Oma* = quién lo hace: acción → *werden*.", ["jeden", "Tag"]),
      B("Endlich ___ alles erledigt, jetzt können wir feiern.", "ist", "wird", "jetzt können wir feiern", "Ya se puede festejar: todo quedó hecho → *ist*.", ["Endlich"]),
      A("Hier ___ ein Krankenhaus gebaut, aber es ist noch lange nicht fertig.", "wird", "ist", "nicht fertig", "Todavía no está terminado: lo están construyendo → *wird*.", ["noch", "lange"]),
      B("Das Haus ___ aus Holz gebaut und schon hundert Jahre alt.", "ist", "wird", "schon hundert Jahre alt", "Tiene cien años: nadie lo está construyendo, así está hecho → *ist*.", ["Holz"]),
      A("In diesem Restaurant ___ sehr gut gekocht.", "wird", "ist", "gekocht", "«Acá se cocina muy bien»: pasiva sin sujeto → *wird*. No hay nada que esté cocido."),
      B("Der Brief ___ auf Spanisch geschrieben, ich verstehe jedes Wort.", "ist", "wird", "ich verstehe jedes Wort", "Ya lo estás leyendo: está escrito → *ist*.", ["Spanisch"]),
      A("Die Zimmer ___ jeden Morgen geputzt.", "werden", "sind", "jeden Morgen", "Todas las mañanas alguien las limpia: una acción que se repite → *werden*."),
      B("Die Rechnung ___ seit einer Woche bezahlt.", "ist", "wird", "seit einer Woche", "Hace una semana que está paga: estado → *ist*."),
      A("Moment, dein Kaffee ___ gerade gemacht.", "wird", "ist", "gerade", "Lo están haciendo en este momento → *wird*.", ["Moment"]),
      B("Wie lange ___ die Straße schon gesperrt?", "ist", "wird", "schon", "*wie lange … schon* pregunta desde cuándo dura: un estado → *ist*.", ["Wie", "lange"]),
      A("Das Paket ___ morgen von einem Kollegen gebracht.", "wird", "ist", "von einem Kollegen", "Alguien lo trae (*von*): acción → *wird*.", ["morgen"]),
      B("Die Fabrik ___ seit 1990 geschlossen.", "ist", "wird", "seit 1990", "Desde 1990 está cerrada: el estado dura hasta hoy → *ist*.")
    ] },

    // Semana 34: «a pesar de» y «aunque».  trotz va con un sustantivo en
    // genitivo; obwohl, con una oración entera.
    { id: "trotzobwohl", week: 34, title: "trotz o obwohl", sub: "¿sigue solo un sustantivo, en genitivo (trotz), o una oración con su verbo al final (obwohl)?", items: [
      A("___ des Regens gehen wir spazieren.", "Trotz", "Obwohl", "des Regens", "Solo un sustantivo en genitivo, sin verbo propio: *trotz*."),
      B("___ es regnet, gehen wir spazieren.", "Obwohl", "Trotz", "es regnet", "Una oración con sujeto y verbo: *obwohl*."),
      A("Er arbeitet ___ seiner Krankheit jeden Tag.", "trotz", "obwohl", "seiner Krankheit", "*seiner Krankheit* es genitivo y no trae verbo: *trotz*."),
      B("Er arbeitet jeden Tag, ___ er krank ist.", "obwohl", "trotz", "krank ist", "*ist* cierra la oración: *obwohl*."),
      A("Wir sind ___ der Verspätung pünktlich angekommen.", "trotz", "obwohl", "der Verspätung", "*der Verspätung* es genitivo femenino, sin verbo: *trotz*."),
      B("Wir sind pünktlich, ___ der Zug Verspätung hatte.", "obwohl", "trotz", "Verspätung hatte", "*der Zug* es un sujeto y tiene su verbo al final (*hatte*): *obwohl*.", ["der", "Zug"]),
      A("___ des hohen Preises kaufen viele Leute das Handy.", "Trotz", "Obwohl", "des hohen Preises", "Un sustantivo en genitivo; el verbo que sigue (*kaufen*) es de *viele Leute* → *trotz*.", ["kaufen"]),
      B("___ der Preis so hoch ist, kaufen viele Leute das Handy.", "Obwohl", "Trotz", "hoch ist", "*der Preis … ist*: oración con verbo al final → *obwohl*.", ["Preis", "der"]),
      A("Sie hat ___ ihrer Angst die Wahrheit gesagt.", "trotz", "obwohl", "ihrer Angst", "*ihrer Angst*, genitivo y sin verbo: *trotz*."),
      B("Sie hat die Wahrheit gesagt, ___ sie Angst hatte.", "obwohl", "trotz", "Angst hatte", "*sie … hatte*: sujeto y verbo al final → *obwohl*.", ["sie"]),
      A("___ der Kälte saßen die Kinder draußen.", "Trotz", "Obwohl", "der Kälte", "*der Kälte* es genitivo; *saßen* es de los chicos → *trotz*.", ["saßen"]),
      B("___ ihre Wohnung klein ist, hat sie oft Gäste.", "Obwohl", "Trotz", "klein ist", "*ihre Wohnung* es el sujeto de *ist*: oración entera → *obwohl*.", ["Wohnung", "ihre"]),
      A("___ des Streiks fuhren heute einige Züge.", "Trotz", "Obwohl", "des Streiks", "*des Streiks*, genitivo con *-s*: *trotz*.", ["fuhren"]),
      B("Die Züge fuhren pünktlich, ___ viele Fahrer krank waren.", "obwohl", "trotz", "krank waren", "*waren* está al final: es una oración → *obwohl*.", ["viele", "Fahrer"]),
      A("___ vieler Probleme ist die Firma gewachsen.", "Trotz", "Obwohl", "vieler Probleme", "*vieler* es genitivo plural, y no hay verbo antes de *ist die Firma*: *trotz*.", ["ist"]),
      B("Die Firma ist gewachsen, ___ sie viele Probleme hatte.", "obwohl", "trotz", "Probleme hatte", "*sie … hatte*: verbo al final → *obwohl*.", ["sie", "viele"]),
      A("Ich habe ___ des Lärms gut geschlafen.", "trotz", "obwohl", "des Lärms", "*des Lärms* (del ruido) es genitivo: *trotz*."),
      B("Ich habe gut geschlafen, ___ die Nachbarn laut waren.", "obwohl", "trotz", "laut waren", "*die Nachbarn … waren*: oración → *obwohl*.", ["die", "Nachbarn"]),
      A("Meine Oma läuft ___ ihres Alters jeden Morgen fünf Kilometer.", "trotz", "obwohl", "ihres Alters", "*ihres Alters* (de su edad), genitivo y sin verbo: *trotz*."),
      B("___ meine Oma achtzig ist, läuft sie jeden Morgen.", "Obwohl", "Trotz", "achtzig ist", "*ist* cierra la primera parte: oración → *obwohl*.", ["läuft", "meine", "Oma"])
    ] },

    // Semana 35: el auxiliar en la cita.  Es la elección de la 12, con la
    // forma del Konjunktiv I.  (habe / hätte no sirve de duelo: con «er», las
    // dos se usan de verdad.)
    { id: "habesei", week: 35, title: "habe o sei", sub: "contás lo que dijo otro: ¿va con haben (habe) o con sein (sei)?", items: [
      A("Der Zeuge sagt, er ___ nichts gesehen.", "habe", "sei", "gesehen", "*er hat gesehen* → en la cita, *er habe gesehen*."),
      B("Der Zeuge sagt, der Mann ___ durch das Fenster geflohen.", "sei", "habe", "geflohen", "*fliehen* es irse de un lugar: *er ist geflohen* → *er sei geflohen*."),
      A("Sie sagte, sie ___ leider keine Zeit.", "habe", "sei", "keine Zeit", "Tiempo se tiene: *sie hat keine Zeit* → *sie habe keine Zeit*."),
      B("Er sagte, er ___ gestern krank gewesen.", "sei", "habe", "gewesen", "*gewesen* va con *sein*: *er ist gewesen* → *er sei gewesen*. «Había estado» engaña.", ["krank"]),
      A("Der Minister erklärte, er ___ davon nichts gewusst.", "habe", "sei", "gewusst", "*er hat gewusst* → *er habe gewusst*."),
      B("Der Minister erklärte, die Lage ___ sehr ernst.", "sei", "habe", "ernst", "*ernst* es un adjetivo: la situación **es** seria → *sei*.", ["sehr"]),
      A("Paul sagt, er ___ Angst vor großen Hunden.", "habe", "sei", "Angst", "*Angst haben* = tener miedo: *er habe Angst*."),
      B("Die Polizei teilte mit, der Fahrer ___ zu schnell gefahren.", "sei", "habe", "gefahren", "*fahren*, sin objeto, va con *sein*: *er sei gefahren*.", ["schnell"]),
      A("Die Firma teilte mit, sie ___ keine Fehler gemacht.", "habe", "sei", "gemacht", "*machen* lleva objeto (*Fehler*): *sie habe gemacht*.", ["Fehler", "keine"]),
      B("Eva erzählt, ihr Zug ___ wieder nicht gekommen.", "sei", "habe", "gekommen", "*kommen* va con *sein*: *er ist gekommen* → *er sei gekommen*."),
      A("Der Arzt meint, Eva ___ zu wenig geschlafen.", "habe", "sei", "geschlafen", "Dormir es una actividad, *hat geschlafen* → *habe geschlafen*."),
      B("Die Mutter sagt, das Kind ___ endlich eingeschlafen.", "sei", "habe", "eingeschlafen", "Dormirse es un cambio de estado: *ist eingeschlafen* → *sei eingeschlafen*."),
      A("Er behauptet, jemand ___ sein Fahrrad gestohlen.", "habe", "sei", "gestohlen", "Alguien robó algo, con objeto: *hat gestohlen* → *habe gestohlen*.", ["Fahrrad"]),
      B("Er behauptet, sein Fahrrad ___ gestohlen worden.", "sei", "habe", "worden", "*worden*: la bici fue robada, pasiva en pasado, siempre con *sein* → *sei*.", ["gestohlen"]),
      A("Die Polizei sagt, der Fahrer ___ sich verletzt.", "habe", "sei", "sich", "Con *sich* siempre *haben*: *er hat sich verletzt* → *er habe sich verletzt*.", ["verletzt"]),
      B("Die Zeitung schreibt, niemand ___ verletzt worden.", "sei", "habe", "worden", "Pasiva en pasado (*worden*): *ist verletzt worden* → *sei verletzt worden*.", ["verletzt"]),
      A("Die Nachbarin erzählt, ihr Sohn ___ in Rom geheiratet.", "habe", "sei", "geheiratet", "*heiraten* va con *haben*, aunque te cambie el estado civil: *er habe geheiratet*."),
      B("Die Nachbarin erzählt, ihr Sohn ___ in Rom geblieben.", "sei", "habe", "geblieben", "*bleiben* va con *sein*, aunque nadie se mueva: *er sei geblieben*."),
      A("Der Chef fragt, ob jemand Hunger ___.", "habe", "sei", "Hunger", "*Hunger haben* = tener hambre: en la pregunta citada, *habe*."),
      B("Der Chef fragt, ob jemand müde ___.", "sei", "habe", "müde", "*müde* es un adjetivo, va con *sein*: en la pregunta citada, *sei*.")
    ] },

    // Semana 37: quién lo afirma.  Los demás (soll) o él mismo (will).
    { id: "sollwill", week: 37, title: "soll o will", sub: "¿lo dicen otros (soll) o lo dice él de sí mismo, y uno duda (will)?", items: [
      A("Ich kenne ihn nicht, aber er ___ sehr nett sein.", "soll", "will", "Ich kenne ihn nicht", "No lo conocés: te lo dijeron otros → *soll*, dicen que es simpático.", ["nett"]),
      B("Er ___ nichts gesehen haben, aber ich glaube ihm nicht.", "will", "soll", "ich glaube ihm nicht", "No le creés **a él**: lo afirma él mismo → *will*."),
      A("Das neue Restaurant ___ ausgezeichnet sein.", "soll", "will", "Das neue Restaurant", "Un restaurante no puede afirmar nada de sí mismo: lo dicen otros → *soll*."),
      B("Sie ___ von nichts gewusst haben, das hat sie selbst erzählt.", "will", "soll", "das hat sie selbst erzählt", "La fuente es ella misma → *will*.", ["nichts"]),
      A("In der Zeitung steht es auch: Der Minister ___ krank sein.", "soll", "will", "In der Zeitung steht es", "Lo publica un diario: información de otros → *soll*.", ["auch"]),
      B("Der Zeuge behauptet es immer wieder: Er ___ den Täter genau gesehen haben.", "will", "soll", "Der Zeuge behauptet es", "El que lo afirma es el propio testigo → *will*.", ["genau", "immer", "wieder"]),
      A("Es ist nur ein Gerücht, aber die Firma ___ verkauft werden.", "soll", "will", "ein Gerücht", "Un rumor lo repiten los demás → *soll*.", ["nur"]),
      B("Mein Onkel redet gern über sich: Er ___ Maradona gut gekannt haben.", "will", "soll", "redet gern über sich", "Lo cuenta él, y uno sospecha que exagera → *will*.", ["Maradona"]),
      A("Alle im Haus erzählen es: Der Nachbar ___ im Lotto gewonnen haben.", "soll", "will", "Alle im Haus erzählen es", "Lo dicen todos menos él → *soll*.", ["Lotto"]),
      B("Unser Chef lobt sich wieder: Er ___ alles allein gemacht haben.", "will", "soll", "lobt sich", "Se elogia a sí mismo: la versión es de él → *will*.", ["allein", "wieder"]),
      A("Die Stadt ___ im Winter wunderschön sein, sagt mein Reiseführer.", "soll", "will", "sagt mein Reiseführer", "Lo dice la guía de viaje, otro → *soll*.", ["Stadt"]),
      B("Keiner glaubt ihr, aber sie ___ den Brief nie bekommen haben.", "will", "soll", "Keiner glaubt ihr", "Si nadie le cree **a ella**, es ella la que lo afirma → *will*.", ["nie"]),
      A("Zwei Nachbarn haben ihn gesehen: Der Dieb ___ über den Balkon geflohen sein.", "soll", "will", "Zwei Nachbarn haben ihn gesehen", "La información es de los testigos, no del ladrón → *soll*."),
      B("Der Dieb hat mit der Polizei gesprochen: Er ___ nur das Bad gesucht haben.", "will", "soll", "Der Dieb hat mit der Polizei gesprochen", "Es su propia versión, y suena poco creíble → *will*.", ["nur"]),
      A("Hier ___ früher ein Schloss gestanden haben.", "soll", "will", "ein Schloss", "Un castillo no cuenta nada: es lo que se dice en el lugar → *soll*.", ["früher"]),
      B("Er erzählt jedem von seiner Karriere und ___ ein berühmter Pianist sein.", "will", "soll", "Er erzählt jedem", "Lo dice él de sí mismo → *will*: se las da de pianista famoso.", ["berühmter"]),
      A("Von Anna habe ich gehört, dass Paul umgezogen sein ___.", "soll", "will", "Von Anna habe ich gehört", "Te lo contó Anna, no Paul → *soll*."),
      B("Paul ___ den ganzen Abend zu Hause gewesen sein, aber nur er selbst sagt das.", "will", "soll", "nur er selbst sagt das", "La única fuente es Paul → *will*.", ["aber"]),
      A("Das Haus ___ dreihundert Jahre alt sein.", "soll", "will", "Das Haus", "Una casa no afirma nada: lo dicen otros → *soll*.", ["alt"]),
      B("Vor Gericht sprach der Fahrer selbst: Er ___ die Ampel nicht gesehen haben.", "will", "soll", "sprach der Fahrer selbst", "Habla el propio conductor → *will*: dice que no vio el semáforo.")
    ] },

    // Semana 38: el estilo nominal contra el verbal.  La preposición lleva
    // un sustantivo; la conjunción, una oración entera con su verbo al final.
    { id: "nachnachdem", week: 38, title: "nach o nachdem", sub: "¿sigue solo un sustantivo (nach, vor) o una oración con su verbo al final (nachdem, bevor)?", items: [
      A("___ der Auswertung der Daten veröffentlichten die Forscher das Ergebnis.", "Nach", "Nachdem", "der Auswertung", "Detrás hay un sustantivo en dativo (*der Auswertung*) y enseguida el verbo principal: estilo nominal, *nach*."),
      B("___ die Forscher die Daten ausgewertet hatten, veröffentlichten sie das Ergebnis.", "Nachdem", "Nach", "ausgewertet hatten", "Hay sujeto y verbo al final (*ausgewertet hatten*): es una oración, y la abre *nachdem*."),
      A("Kurz ___ der Entdeckung begann die Herstellung des Medikaments.", "nach", "nachdem", "der Entdeckung", "*der Entdeckung* es un sustantivo en dativo, sin verbo propio (*begann* es el principal): *kurz nach*."),
      B("Kurz ___ man das Mittel entdeckt hatte, begann die Herstellung.", "nachdem", "nach", "entdeckt hatte", "*man … entdeckt hatte* es una oración con su verbo al final: *kurz nachdem*."),
      A("___ der Zulassung wird das Medikament an Patienten getestet.", "Vor", "Bevor", "der Zulassung", "*der Zulassung* es un sustantivo en dativo: *vor*. Con verbo sería *bevor es zugelassen wird*."),
      B("___ das Medikament zugelassen wird, testet man es an Patienten.", "Bevor", "Vor", "zugelassen wird", "*zugelassen wird* cierra una subordinada: la abre *bevor*, no *vor*."),
      A("___ dem Anstieg der Temperatur musste man die Messung wiederholen.", "Nach", "Nachdem", "dem Anstieg", "*dem Anstieg* es *steigen* hecho sustantivo, en dativo: *nach*."),
      B("___ die Temperatur im Labor gestiegen war, musste man die Messung wiederholen.", "Nachdem", "Nach", "gestiegen war", "*gestiegen war* es un verbo conjugado al final: *nachdem*."),
      A("___ einer langen Untersuchung der Proben wurde der Versuch beendet.", "Nach", "Nachdem", "einer langen Untersuchung", "Un sustantivo con su adjetivo, en dativo: *nach*. Lo que sigue (*wurde*) ya es la principal."),
      B("___ man die Proben lange untersucht hatte, wurde der Versuch beendet.", "Nachdem", "Nach", "untersucht hatte", "*man … untersucht hatte*: sujeto y verbo al final → *nachdem*."),
      A("Die Wissenschaftler diskutieren ___ jeder Messung über das Ergebnis.", "nach", "nachdem", "jeder Messung", "*jeder Messung* es solo un sustantivo en dativo: *nach*."),
      B("Die Wissenschaftler diskutieren lange, ___ sie ein Ergebnis veröffentlichen.", "bevor", "vor", "veröffentlichen", "Después de la coma hay sujeto (*sie*) y verbo al final (*veröffentlichen*): *bevor*.", ["sie"]),
      A("___ Beginn der Messung muss das Gerät gereinigt werden.", "Vor", "Bevor", "Beginn", "*Beginn* es el sustantivo de *beginnen*, acá sin artículo: *vor Beginn*. El *muss* es de la principal."),
      B("___ die Messung beginnt, muss das Gerät gereinigt werden.", "Bevor", "Vor", "beginnt", "*beginnt*, con minúscula y *-t*, es verbo: hay una oración y va *bevor*."),
      A("___ der Veröffentlichung des Berichts, der viele Fehler enthielt, trat der Direktor zurück.", "Nach", "Nachdem", "der Veröffentlichung", "*enthielt* es el verbo de la relativa (*der viele Fehler enthielt*), no de lo que abre la frase: ahí hay solo un sustantivo, *nach*."),
      B("___ der Bericht, der viele Fehler enthielt, veröffentlicht worden war, trat der Direktor zurück.", "Nachdem", "Nach", "veröffentlicht worden war", "Sacá la relativa del medio y queda *der Bericht … veröffentlicht worden war*: una oración, *nachdem*.", ["enthielt"]),
      A("Erst ___ Abschluss der Forschung darf die Firma das Mittel verkaufen.", "nach", "nachdem", "Abschluss", "*Abschluss* (de *abschließen*) es un sustantivo: *erst nach Abschluss*. El *darf* es de la principal."),
      B("Erst ___ die Forschung abgeschlossen ist, darf die Firma das Mittel verkaufen.", "nachdem", "nach", "abgeschlossen ist", "*abgeschlossen ist* cierra la subordinada: *erst nachdem*."),
      A("Der Verbrauch ist ___ der Einführung der neuen Technik deutlich gesunken.", "nach", "nachdem", "der Einführung", "*der Einführung* va en dativo y no tiene verbo propio: *nach*. *ist … gesunken* es la principal."),
      B("Der Verbrauch sank deutlich, ___ man die neue Technik eingeführt hatte.", "nachdem", "nach", "eingeführt hatte", "*man … eingeführt hatte*: hay verbo al final → *nachdem*.", ["man"])
    ] },

    // Semana 38: al nominalizar, el adverbio se vuelve adjetivo y se declina.
    // Con un participio delante del sustantivo (semanas 33 y 36), no.
    { id: "schnellschnelle", week: 38, title: "schnell o schnelle", sub: "¿dice cómo es la acción o el adjetivo (schnell, sin terminación) o describe a un sustantivo que sigue (schnelle, schneller…)?", items: [
      A("Die Preise steigen seit einem Jahr ___.", "schnell", "schnelle", "steigen", "Dice cómo **suben**: acompaña al verbo (*steigen*) y no lleva terminación."),
      B("Der ___ Anstieg der Preise überrascht die Forscher.", "schnelle", "schnell", "Anstieg", "El verbo se volvió sustantivo (*der Anstieg*), y el adverbio, adjetivo: *der schnelle Anstieg*.", ["der"]),
      A("Die Temperatur ist in zwei Stunden ___ gestiegen.", "stark", "starke", "gestiegen", "*stark gestiegen*: dice cuánto subió, con el verbo. Sin terminación."),
      B("Ein ___ Anstieg der Temperatur zerstört die Probe.", "starker", "stark", "Anstieg", "Delante de *Anstieg* se declina: *ein* no muestra el masculino, lo muestra el adjetivo, *starker*."),
      A("Die Daten wurden im Labor ___ ausgewertet.", "sorgfältig", "sorgfältige", "ausgewertet", "Dice cómo los analizaron (*ausgewertet*): adverbio, sin terminación."),
      B("Für eine ___ Auswertung der Daten braucht man Zeit.", "sorgfältige", "sorgfältig", "Auswertung", "*Auswertung* es un sustantivo femenino: *eine sorgfältige Auswertung*."),
      A("Das ist eine ___ wachsende Stadt.", "schnell", "schnelle", "wachsende", "La que describe a *Stadt* es *wachsende*; *schnell* dice cómo crece y queda sin terminación. Ojo: que haya un sustantivo después no alcanza."),
      B("Das ___ Wachstum der Stadt bringt auch Probleme.", "schnelle", "schnell", "Wachstum", "Acá sí describe al sustantivo (*das Wachstum*): *das schnelle Wachstum*."),
      A("Die Firma hat ___ auf die Kritik reagiert.", "ruhig", "ruhige", "reagiert", "Cómo reaccionó (*reagiert*): con el verbo, sin terminación.", ["die"]),
      B("Die ___ Reaktion der Firma auf die Kritik war klug.", "ruhige", "ruhig", "Reaktion", "*reagieren* pasó a *die Reaktion*: el adverbio se vuelve adjetivo, *die ruhige Reaktion*.", ["die"]),
      A("Das neue Gerät arbeitet sehr ___.", "genau", "genaue", "arbeitet", "Dice cómo **trabaja** (*arbeitet*), no cómo es el aparato: sin terminación."),
      B("Nur eine ___ Messung führt zu einem sicheren Ergebnis.", "genaue", "genau", "Messung", "Delante de *Messung*, femenino: *eine genaue Messung*."),
      A("Die Untersuchung der Proben war sehr ___.", "gründlich", "gründliche", "war", "Después de *sein* (*war*), el adjetivo no se declina, aunque hable de un sustantivo."),
      B("Nach einer ___ Untersuchung der Proben war alles klar.", "gründlichen", "gründlich", "Untersuchung", "Delante de *Untersuchung* y en dativo, tras *einer*: *gründlichen*."),
      A("Der Verbrauch von Strom ist ___ zurückgegangen.", "deutlich", "deutliche", "zurückgegangen", "*deutlich zurückgegangen*: cuánto bajó. Va con el verbo, sin terminación."),
      B("Der ___ Rückgang des Verbrauchs ist ein Fortschritt.", "deutliche", "deutlich", "Rückgang", "*zurückgehen* → *der Rückgang*; el adverbio → *der deutliche Rückgang*."),
      A("Der Impfstoff wurde ___ entwickelt.", "erfolgreich", "erfolgreiche", "entwickelt", "Cómo lo desarrollaron (*entwickelt*): adverbio, sin terminación."),
      B("Die ___ Entwicklung des Impfstoffs dauerte zwei Jahre.", "erfolgreiche", "erfolgreich", "Entwicklung", "*entwickeln* → *die Entwicklung*; *erfolgreich* pasa a adjetivo y suma la *-e*."),
      A("Die ___ entwickelte Methode spart viel Zeit.", "neu", "neue", "entwickelte", "*neu* va con *entwickelte*: «recién desarrollado». El participio lleva la terminación; el adverbio, no."),
      B("Die ___ Methode spart viel Zeit.", "neue", "neu", "Methode", "Sin participio en el medio, describe directamente a *Methode*: *die neue Methode*.")
    ] },

    // Semana 48: en castellano, casi todo es «de» (orgulloso de, dependiente
    // de, ganas de); en alemán hay que saber cuál.
    { id: "aufvon", week: 48, title: "auf o von", sub: "«orgulloso de, dependiente de, ganas de»: ¿la palabra pide auf (stolz) o von (abhängig)?", items: [
      A("Meine Eltern sind sehr stolz ___ meine Schwester.", "auf", "von", "stolz", "«Orgulloso de» es *stolz auf* + acusativo.", ["meine"]),
      B("Der Preis ist abhängig ___ der Größe.", "von", "auf", "abhängig", "«Dependiente de» es *abhängig von* + dativo.", ["der", "Größe"]),
      A("Er ist neidisch ___ das neue Auto seines Bruders.", "auf", "von", "neidisch", "«Envidioso de» es *neidisch auf* + acusativo.", ["das"]),
      B("Ich bin ___ dieser Idee nicht überzeugt.", "von", "auf", "überzeugt", "«Convencido de» es *überzeugt von* + dativo.", ["dieser", "Idee"]),
      A("Paul ist eifersüchtig ___ den Kollegen seiner Freundin.", "auf", "von", "eifersüchtig", "«Celoso de» es *eifersüchtig auf* + acusativo.", ["den"]),
      B("Alle waren ___ dem Konzert begeistert.", "von", "auf", "begeistert", "«Encantado con» es *begeistert von* + dativo.", ["dem", "Konzert"]),
      A("Viele Rentner sind ___ Hilfe angewiesen.", "auf", "von", "angewiesen", "«Dependen de la ayuda», pero *angewiesen* pide *auf* + acusativo. Con *abhängig* sería *von*."),
      B("Sie ist sehr enttäuscht ___ ihrem Sohn.", "von", "auf", "enttäuscht", "«Decepcionada de» es *enttäuscht von* + dativo.", ["ihrem", "Sohn"]),
      A("Hast du heute Lust ___ ein Eis?", "auf", "von", "Lust", "«Ganas de» es *Lust auf* + acusativo.", ["Eis"]),
      B("Viele Firmen sind ___ einem einzigen Kunden abhängig.", "von", "auf", "abhängig", "*abhängig von* + dativo, aunque el adjetivo recién aparezca al final.", ["einem", "einzigen", "Kunden"]),
      A("Ich bin immer noch wütend ___ meinen Chef.", "auf", "von", "wütend", "«Furioso con» alguien es *wütend auf* + acusativo.", ["meinen"]),
      B("Die Kritiker sind begeistert ___ seinem neuen Roman.", "von", "auf", "begeistert", "*begeistert von* + dativo: *von seinem Roman*.", ["seinem", "neuen", "Roman"]),
      A("Ich bin stolz ___, dass du es geschafft hast.", "darauf", "davon", "stolz", "Antes de *dass*, la preposición va con *da-*: *stolz auf* → *darauf*."),
      B("Ich bin fest ___ überzeugt, dass er recht hat.", "davon", "darauf", "überzeugt", "Antes de *dass*, la preposición va con *da-*: *überzeugt von* → *davon*."),
      A("Kranke Menschen sind ___ angewiesen, dass jemand hilft.", "darauf", "davon", "angewiesen", "*angewiesen auf* → *darauf*, aunque digamos «dependen de que»."),
      B("Alles ist ___ abhängig, dass das Wetter gut bleibt.", "davon", "darauf", "abhängig", "*abhängig von* → *davon*: depende de que haga buen tiempo."),
      A("___ wen ist sie so eifersüchtig?", "Auf", "Von", "eifersüchtig", "*eifersüchtig auf* + acusativo: *auf wen?* Con *von* sería *von wem?*", ["wen"]),
      B("___ wem bist du finanziell abhängig?", "Von", "Auf", "abhängig", "*abhängig von* + dativo: *von wem?* Con *auf* sería *auf wen?*", ["wem"]),
      A("Ihre Lust ___ neue Reisen ist riesig.", "auf", "von", "Lust", "*die Lust auf* + acusativo: las ganas **de** viajar."),
      B("Er träumt immer noch ___ einem Haus am Meer.", "von", "auf", "träumt", "«Soñar con» es *träumen von* + dativo.", ["einem", "Haus"])
    ] },

    // Semana 49: sein + zu es pasivo (se puede, se debe); haben + zu, activo
    // (tener que).  De los dos lados hay un infinitivo con zu.
    { id: "istzuhatzu", week: 49, title: "ist … zu o hat … zu", sub: "¿el sujeto recibe la acción (ist zu: se puede, se debe) o la tiene que hacer (hat zu)?", items: [
      A("Die Arbeit ___ bis Juni abzugeben.", "ist", "hat", "Die Arbeit", "El trabajo no entrega nada: **es entregado**. *ist abzugeben* = *muss abgegeben werden*."),
      B("Die Studierenden ___ die Arbeit bis Juni abzugeben.", "haben", "sind", "Die Studierenden", "Los que entregan son ellos (*die Studierenden*): *haben … abzugeben* = *müssen … abgeben*.", ["Arbeit"]),
      A("Dieser Befund ___ nicht leicht zu erklären.", "ist", "hat", "Dieser Befund", "Al hallazgo lo explican otros: *ist zu erklären* = *kann erklärt werden*."),
      B("Der Autor ___ seine Quellen vollständig anzugeben.", "hat", "ist", "Der Autor", "El que cita es *der Autor*, y *seine Quellen* es lo que cita: *hat … anzugeben* = *muss … angeben*.", ["seine", "Quellen"]),
      A("Die Quellen ___ vollständig anzugeben.", "sind", "haben", "Die Quellen", "Las fuentes son citadas, no citan: *sind anzugeben* = *müssen angegeben werden*."),
      B("Alle Teilnehmenden ___ den Fragebogen bis Freitag auszufüllen.", "haben", "sind", "Alle Teilnehmenden", "Los que completan son *alle Teilnehmenden*: activo, *haben … auszufüllen*.", ["Fragebogen"]),
      A("Der Fragebogen ___ bis Freitag auszufüllen.", "ist", "hat", "Der Fragebogen", "Al cuestionario lo completa alguien que no se nombra: *ist auszufüllen*."),
      B("Wer an der Studie teilnimmt, ___ sich vorher anzumelden.", "hat", "ist", "Wer", "El que se inscribe es el sujeto, *wer …*: *hat sich anzumelden* = *muss sich anmelden*.", ["teilnimmt", "sich"]),
      A("Es ___ davon auszugehen, dass die Zahlen stimmen.", "ist", "hat", "Es", "Nadie hace la acción: el sujeto es un *es* vacío. *Es ist davon auszugehen* = hay que partir de la base."),
      B("Du ___ hier nichts zu sagen.", "hast", "bist", "Du", "El que habla (o no) sos vos: *du hast nichts zu sagen*. *ist* sería para lo dicho: *Dazu ist nichts zu sagen*.", ["nichts"]),
      A("In diesem Fall ___ zwei Ursachen zu unterscheiden.", "sind", "haben", "zwei Ursachen", "El sujeto está detrás, *zwei Ursachen*, y es lo que se distingue: *sind zu unterscheiden*."),
      B("In diesem Fall ___ wir zwei Ursachen zu unterscheiden.", "haben", "sind", "wir", "Ahora el sujeto es *wir*, que distingue; *zwei Ursachen* pasa a objeto: *haben … zu unterscheiden*.", ["zwei", "Ursachen"]),
      A("Das Gerät ___ nach jedem Versuch zu reinigen.", "ist", "hat", "Das Gerät", "El aparato es limpiado: *ist zu reinigen* = *muss gereinigt werden*."),
      B("Der Assistent ___ das Gerät nach jedem Versuch zu reinigen.", "hat", "ist", "Der Assistent", "El que limpia es *der Assistent*: *hat … zu reinigen* = *muss … reinigen*.", ["Gerät"]),
      A("Die Ergebnisse ___ mit Vorsicht zu lesen.", "sind", "haben", "Die Ergebnisse", "Los resultados no leen: se leen. *sind zu lesen* = *müssen gelesen werden*."),
      B("Die Forscher ___ die Ergebnisse bis Ende Mai vorzulegen.", "haben", "sind", "Die Forscher", "Los que presentan son *die Forscher*: *haben … vorzulegen*.", ["Ergebnisse"]),
      A("Diese Hypothese ___ durch weitere Daten zu belegen.", "ist", "hat", "Diese Hypothese", "La hipótesis es respaldada **por** los datos (*durch weitere Daten*): sentido pasivo, *ist*.", ["durch"]),
      B("Wir ___ noch viele Fragen zu klären.", "haben", "sind", "Wir", "Los que aclaran somos nosotros (*wir*): *haben … zu klären*.", ["viele", "Fragen"]),
      A("Viele Fragen ___ noch zu klären.", "sind", "haben", "Viele Fragen", "Las preguntas no aclaran nada: quedan por aclarar. *sind … zu klären*."),
      B("Die Autorin ___ zu der Kritik Stellung zu nehmen.", "hat", "ist", "Die Autorin", "La que opina es *die Autorin*: *hat Stellung zu nehmen* = *muss Stellung nehmen*.", ["Stellung"])
    ] },

    // Semana 50: was retoma toda la oración (o alles, nichts, das Beste);
    // das, un sustantivo neutro.  Del lado de was no hay ningún neutro cerca.
    { id: "wasdas", week: 50, title: "was o das", sub: "¿«lo cual, lo que» (retoma toda la oración, o alles, nichts, das Beste) o «que» (retoma un sustantivo neutro)?", items: [
      A("Er kommt nie pünktlich, ___ alle sehr nervt.", "was", "das", "kommt nie pünktlich", "No molesta una cosa, molesta que nunca llegue a horario: retoma toda la oración → *was*."),
      B("Das Kapitel, ___ mich am meisten überzeugt hat, ist das letzte.", "das", "was", "Das Kapitel", "«El capítulo que…»: retoma un sustantivo neutro, *das Kapitel* → *das*."),
      A("Die Mieten steigen seit Jahren, ___ viele Familien belastet.", "was", "das", "Die Mieten steigen", "«Lo cual pesa sobre muchas familias»: retoma el hecho entero → *was*. *Die Mieten* es plural y no podría ser *das*."),
      B("Das Thema, ___ der Artikel behandelt, ist sehr aktuell.", "das", "was", "Das Thema", "Retoma *das Thema*, neutro aunque termine en *-a* → *das*."),
      A("Alles, ___ die Autorin schreibt, ist gut belegt.", "was", "das", "Alles", "Después de *alles* va *was*: «todo lo que»."),
      B("Jedes Argument, ___ die Autorin nennt, ist gut belegt.", "das", "was", "Jedes Argument", "Hay un sustantivo neutro, *Argument*: «cada argumento que» → *das*."),
      A("In dem Text steht nichts, ___ wir nicht schon wussten.", "was", "das", "nichts", "Después de *nichts* va *was*: «nada que»."),
      B("Der Text nennt kein Beispiel, ___ wir nicht schon kannten.", "das", "was", "kein Beispiel", "Retoma *Beispiel*, un sustantivo neutro → *das*, aunque esté negado."),
      A("Das Beste, ___ man jetzt tun kann, ist warten.", "was", "das", "Das Beste", "*Das Beste* no nombra una cosa: es «lo mejor». Con un superlativo sin sustantivo va *was*."),
      B("Das beste Buch, ___ ich dieses Jahr gelesen habe, hat nur hundert Seiten.", "das", "was", "Buch", "El superlativo acá acompaña a un sustantivo, *Buch*, neutro: «el mejor libro que» → *das*.", ["beste"]),
      A("Sie hat die Prüfung bestanden, ___ niemand erwartet hatte.", "was", "das", "bestanden", "Lo que nadie esperaba es que aprobara: toda la oración → *was*. *die Prüfung* es femenino y pediría *die*.", ["Prüfung"]),
      B("Das Ergebnis, ___ niemand erwartet hatte, überraschte sogar die Forscher.", "das", "was", "Das Ergebnis", "Lo inesperado es *das Ergebnis*, un neutro con nombre → *das*."),
      A("Die Autorin hat ihre These zurückgenommen, ___ viele überrascht hat.", "was", "das", "zurückgenommen", "Sorprendió que la retirara: retoma toda la oración → *was*. *ihre These* pediría *die*.", ["These"]),
      B("Ich suche ein Fazit, ___ den ganzen Text in einem Satz wiedergibt.", "das", "was", "ein Fazit", "«Una conclusión que resuma el texto»: retoma *das Fazit* → *das*."),
      A("Vieles, ___ in dem Artikel steht, stimmt leider nicht.", "was", "das", "Vieles", "Después de *vieles* (muchas cosas, sin nombrarlas) va *was*, como después de *alles*."),
      B("Ein Detail, ___ in dem Artikel fehlt, ist der Preis.", "das", "was", "Ein Detail", "*Das Detail* es un sustantivo neutro: «un detalle que» → *das*."),
      A("Der Autor nennt keine Quellen, ___ ich problematisch finde.", "was", "das", "nennt keine Quellen", "Lo problemático es que no las nombre: toda la oración → *was*."),
      B("Ein Problem, ___ der Autor nicht nennt, sind die Kosten.", "das", "was", "Ein Problem", "Retoma *das Problem*, que es neutro aunque «el problema» sea masculino → *das*."),
      A("Das Wichtigste, ___ ich aus dem Text gelernt habe, steht im Fazit.", "was", "das", "Das Wichtigste", "«Lo más importante que…»: superlativo sin sustantivo → *was*."),
      B("Das Wort, ___ ich nicht verstanden habe, steht im dritten Absatz.", "das", "was", "Das Wort", "Retoma una palabra concreta, *das Wort* → *das*.")
    ] },

    // Semana 51: los falsos amigos de la lección, cada uno contra la palabra
    // que de verdad significa lo que parece.  k = 0: la parecida es la buena.
    { id: "firmaunterschrift", week: 51, title: "Firma o Unterschrift", sub: "falsos amigos: ¿sirve la palabra que se parece a la nuestra, o la otra?", items: [
      A("Meine ___ hat dreihundert Mitarbeiter.", "Firma", "Unterschrift", "Mitarbeiter", "La que tiene empleados es la empresa: *die Firma*. Lo que ponés al pie es *die Unterschrift*."),
      B("Bitte setzen Sie Ihre ___ mit dem blauen Stift unter den Vertrag.", "Unterschrift", "Firma", "unter den Vertrag", "Lo que va abajo del contrato es la firma: *die Unterschrift*. *Die Firma* es la empresa.", ["Stift", "blauen"]),
      A("Mein Opa ist fünfundsechzig und geht jetzt in ___.", "Rente", "Einkommen", "fünfundsechzig", "*in Rente gehen* = jubilarse. La renta, lo que uno gana, es *das Einkommen*.", ["Opa", "geht"]),
      B("Mit zwei Jobs hat Lisa jetzt ein gutes ___.", "Einkommen", "Rente", "zwei Jobs", "Lo que ganás trabajando es *das Einkommen*. *Die Rente* es la jubilación.", ["gutes"]),
      A("Nach der Grundschule geht Max aufs ___ und macht später das Abitur.", "Gymnasium", "Fitnessstudio", "Abitur", "*Das Gymnasium* es el secundario que termina con el *Abitur*; ahí no se levantan pesas.", ["Grundschule"]),
      B("Nach der Arbeit geht Max ins ___ und trainiert eine Stunde.", "Fitnessstudio", "Gymnasium", "trainiert", "Se entrena en *das Fitnessstudio*. *Das Gymnasium* es una escuela."),
      A("Die Rechnungen liegen in der blauen ___ auf dem Schreibtisch.", "Mappe", "Landkarte", "Rechnungen", "Las facturas se guardan en una carpeta: *die Mappe*. El mapa es *die Landkarte*.", ["Schreibtisch", "liegen"]),
      B("Auf dieser ___ sieht man alle Flüsse und Berge.", "Landkarte", "Mappe", "Flüsse und Berge", "Ríos y montañas se ven en un mapa: *die Landkarte*. *Die Mappe* es la carpeta."),
      A("Bezahlbare Wohnungen sind in München ___: Man sucht monatelang.", "rar", "seltsam", "sucht monatelang", "Se buscan durante meses porque hay pocas: *rar* = escaso. «Raro» es *seltsam*."),
      B("Er redet mit seinen Schuhen. Das finde ich ziemlich ___.", "seltsam", "rar", "mit seinen Schuhen", "Hablar con los zapatos es raro, extraño: *seltsam*. *rar* es «escaso».", ["redet"]),
      A("Die Firma kann ihre Schulden nicht zahlen und meldet ___ an.", "Konkurs", "Wettbewerb", "Schulden", "Con deudas que no se pueden pagar llega la quiebra: *Konkurs anmelden*. El concurso es *der Wettbewerb*.", ["zahlen", "meldet"]),
      B("Beim ___ hat ihr Lied den ersten Preis gewonnen.", "Wettbewerb", "Konkurs", "den ersten Preis", "Donde se ganan premios es un concurso: *der Wettbewerb*. *Der Konkurs* es la quiebra.", ["gewonnen"]),
      A("Ich habe am Dienstag um zehn einen ___ beim Zahnarzt.", "Termin", "Begriff", "beim Zahnarzt", "Con el dentista tenés un turno: *der Termin*. Un término, una palabra, es *der Begriff*.", ["Dienstag", "zehn"]),
      B("Diglossie ist ein ___ aus der Sprachwissenschaft.", "Begriff", "Termin", "Sprachwissenschaft", "Es un término de la lingüística: *der Begriff*. *Der Termin* es la cita, el turno.", ["Diglossie"]),
      A("Unsere ___ verkauft das gleiche Produkt viel billiger.", "Konkurrenz", "Publikum", "verkauft", "Los que venden lo mismo son la competencia: *die Konkurrenz*. La concurrencia es *das Publikum*.", ["Produkt", "billiger", "gleiche"]),
      B("Nach dem Konzert klatschte das ganze ___ zehn Minuten lang.", "Publikum", "Konkurrenz", "klatschte", "La que aplaude es la concurrencia, el público: *das Publikum*. *Die Konkurrenz* es la competencia.", ["Konzert"]),
      A("Während der Vorlesung macht sie sich viele ___.", "Notizen", "Nachrichten", "Vorlesung", "En clase se toman apuntes: *sich Notizen machen*. Las noticias son *die Nachrichten*.", ["macht", "sich"]),
      B("Um acht Uhr sehen wir im Fernsehen die ___.", "Nachrichten", "Notizen", "Fernsehen", "En la tele se ven las noticias: *die Nachrichten*. *Die Notizen* son los apuntes.", ["sehen"]),
      A("Beim Gericht liegt über ihn eine dicke ___ mit allen Dokumenten.", "Akte", "Protokoll", "mit allen Dokumenten", "Todos los papeles de un caso, juntos, son el expediente: *die Akte*. El acta de una reunión es *das Protokoll*.", ["Gericht", "dicke"]),
      B("Wer schreibt heute das ___ der Sitzung?", "Protokoll", "Akte", "der Sitzung", "De una reunión se escribe el acta: *das Protokoll*. *Die Akte* es el expediente.", ["schreibt"])
    ] },

    // Semana 52: la n-Deklination, uno de los tres chequeos del examen.
    // Todo en singular; el orden de la oración no siempre ayuda.
    { id: "kollegekollegen", week: 52, title: "Kollege o Kollegen", sub: "uno solo, de los que suman -n o -en: ¿es el sujeto (der Kollege) o está en otro caso (den, dem, des Kollegen)?", items: [
      A("Unser neuer ___ kommt aus Zürich.", "Kollege", "Kollegen", "Unser neuer", "*Unser neuer* es nominativo: es el sujeto, y va la forma del diccionario, *Kollege*."),
      B("Kennst du schon unseren neuen ___?", "Kollegen", "Kollege", "unseren neuen", "*unseren neuen* es acusativo: fuera del nominativo suma *-n*, *Kollegen*. Sigue siendo uno solo."),
      A("Heute kommt ___ Weber später.", "Herr", "Herrn", "kommt", "El que llega (*kommt*) es *Herr Weber*: sujeto, aunque vaya detrás del verbo."),
      B("Haben Sie heute schon mit ___ Weber gesprochen?", "Herrn", "Herr", "mit", "*mit* pide dativo, y *Herr* también es de este grupo: *mit Herrn Weber*."),
      A("Der ___ fragt den Arzt nach dem Ergebnis.", "Patient", "Patienten", "Der", "*Der* es nominativo: el que pregunta es el paciente, *der Patient*.", ["fragt"]),
      B("Der Arzt fragt den ___ nach seinen Schmerzen.", "Patienten", "Patient", "den", "*den* es acusativo: al paciente le preguntan, *den Patienten*."),
      A("Neben mir wohnt ein sehr netter ___.", "Nachbar", "Nachbarn", "ein sehr netter", "*ein netter*, con *-er*, es nominativo: el sujeto está al final y no suma nada, *Nachbar*."),
      B("Das Auto meines ___ steht vor der Tür.", "Nachbarn", "Nachbar", "meines", "*meines* es genitivo: *meines Nachbarn*, con *-n* y sin *-s*."),
      A("Sein ___ fällt mir einfach nicht ein.", "Name", "Namen", "Sein", "*Sein*, sin terminación, es nominativo: lo que no se me ocurre es el sujeto, *sein Name*.", ["fällt"]),
      B("Ich kann mir seinen ___ einfach nicht merken.", "Namen", "Name", "seinen", "*seinen* es acusativo: *seinen Namen*. *Der Name* es de los que suman *-n* sin ser una persona."),
      A("Als ___ hatte er wenig Geld.", "Student", "Studenten", "er", "*Als* + profesión va en el caso de quien se habla: *er*, el sujeto → nominativo, *als Student*."),
      B("Dem ___ fehlen noch zwei Punkte.", "Studenten", "Student", "Dem", "*Dem* es dativo: *fehlen* dice a quién le falta algo, *dem Studenten*. Estar primero no lo hace sujeto."),
      A("Wenn der ___ zufrieden ist, kommt er wieder.", "Kunde", "Kunden", "der", "*der* es nominativo, y después lo retoma *er*: el sujeto, *der Kunde*.", ["ist", "kommt"]),
      B("Wegen eines ___ musste das Geschäft länger offen bleiben.", "Kunden", "Kunde", "eines", "*wegen* + genitivo: *eines Kunden*, con *-n* y no con *-s*.", ["Wegen"]),
      A("Kein ___ ist perfekt, auch du nicht.", "Mensch", "Menschen", "Kein", "*Kein*, sin terminación, es nominativo: *kein Mensch*.", ["ist"]),
      B("Ohne einen ___, der mir hilft, schaffe ich die Prüfung nicht.", "Menschen", "Mensch", "einen", "*ohne* pide acusativo: *einen Menschen*. El *der* que sigue es de la relativa y no cambia nada acá.", ["Ohne"]),
      A("Den Vertrag hat der neue ___ unterschrieben.", "Präsident", "Präsidenten", "der neue", "Lo que abre es el objeto (*Den Vertrag*); el que firma es *der neue Präsident*, nominativo."),
      B("Den neuen ___ haben die meisten nicht gewählt.", "Präsidenten", "Präsident", "Den neuen", "Está primero, pero *Den neuen* es acusativo: al presidente no lo votaron. *Den Präsidenten*."),
      A("Gestern hat mich ein ___ nach dem Weg gefragt.", "Tourist", "Touristen", "ein", "*ein* es nominativo: el que preguntó es el turista; *mich* es el objeto.", ["mich"]),
      B("Gestern habe ich einem ___ den Weg erklärt.", "Touristen", "Tourist", "einem", "*einem* es dativo: le expliqué a él, *einem Touristen*.")
    ] },

    { id: "hattewar", week: 28, title: "hatte o war", sub: "lo que ya había pasado: ¿el verbo va con «haber» (hatte) o es de los que se mueven o cambian (war)?", items: [
      A("Als ich nach Hause kam, ___ meine Schwester schon gegessen.", "hatte", "war", "gegessen", "*Essen* va con *haben*: *sie hat gegessen* → *sie **hatte** gegessen*."),
      B("Als ich nach Hause kam, ___ meine Schwester schon weggegangen.", "war", "hatte", "weggegangen", "*Gehen* es moverse: *sie ist weggegangen* → *sie **war** weggegangen*."),
      A("Er war müde, denn er ___ die ganze Nacht gearbeitet.", "hatte", "war", "gearbeitet", "*Arbeiten* no te lleva a ningún lado: *er hat gearbeitet* → *hatte*."),
      B("Er war müde, denn er ___ sehr früh aufgestanden.", "war", "hatte", "aufgestanden", "*Aufstehen* es pasar de acostado a parado, un cambio: *ist aufgestanden* → *war*."),
      A("Der Zug fuhr ohne uns ab, weil ich die Fahrkarten vergessen ___.", "hatte", "war", "vergessen", "*Vergessen* va con *haben*: *ich habe vergessen* → *hatte*. El auxiliar cierra la parte de *weil*."),
      B("Wir kamen zu spät: Der Zug ___ schon abgefahren.", "war", "hatte", "abgefahren", "*Abfahren* es irse: *der Zug ist abgefahren* → *war*."),
      A("Nachdem sie das Buch gelesen ___, sah sie den Film.", "hatte", "war", "gelesen", "*Lesen* va con *haben* → *hatte*. «Después de que había leído»."),
      B("Nachdem sie in Berlin angekommen ___, rief sie ihre Mutter an.", "war", "hatte", "angekommen", "*Ankommen* es llegar: *sie ist angekommen* → *war*."),
      A("Ich kannte die Stadt, weil ich dort studiert ___.", "hatte", "war", "studiert", "*Studieren* va con *haben*: *ich habe studiert* → *hatte*."),
      B("Ich kannte die Stadt, weil ich als Kind oft dorthin gefahren ___.", "war", "hatte", "gefahren", "*Fahren* con un destino es moverse: *ich bin gefahren* → *war*."),
      A("Das Kind weinte, weil es seinen Ball verloren ___.", "hatte", "war", "verloren", "*Verlieren* va con *haben*: *es hat verloren* → *hatte*."),
      B("Das Kind weinte, weil es vom Fahrrad gefallen ___.", "war", "hatte", "gefallen", "*Fallen* es caerse, un movimiento: *es ist gefallen* → *war*."),
      A("Bevor wir uns trafen, ___ er mir einen langen Brief geschrieben.", "hatte", "war", "geschrieben", "*Schreiben* va con *haben* → *hatte*."),
      B("Bevor wir uns trafen, ___ er nie im Ausland gewesen.", "war", "hatte", "gewesen", "*Sein* se lleva a sí mismo: *er ist gewesen* → *er **war** gewesen*."),
      A("Die Küche war sauber, weil Paul am Morgen geputzt ___.", "hatte", "war", "geputzt", "*Putzen* va con *haben* → *hatte*."),
      B("Die Wohnung war leer, weil die Familie im Sommer umgezogen ___.", "war", "hatte", "umgezogen", "*Umziehen* es mudarse: *ist umgezogen* → *war*."),
      A("Wir hatten keinen Hunger mehr, denn Oma ___ für alle gekocht.", "hatte", "war", "gekocht", "*Kochen* va con *haben* → *hatte*. El *hatten* de adelante es otro: «teníamos» hambre.", ["hatten"]),
      B("Es war ganz still, denn die Kinder schliefen und der Hund ___ auch eingeschlafen.", "war", "hatte", "eingeschlafen", "*Einschlafen* es pasar de despierto a dormido, un cambio: *ist eingeschlafen* → *war*."),
      A("Sie konnte nicht bezahlen, weil sie ihr Geld zu Hause gelassen ___.", "hatte", "war", "gelassen", "*Lassen* va con *haben*: *sie hat gelassen* → *hatte*."),
      B("Sie konnte schon Deutsch, weil sie mit zehn Jahren nach Wien gekommen ___.", "war", "hatte", "gekommen", "*Kommen* es moverse: *sie ist gekommen* → *war*.")
    ] },

    { id: "abersondern", week: 29, title: "aber o sondern", sub: "¿«pero» (valen las dos cosas) o «sino» (la primera es que no, y va la correcta)?", items: [
      A("Die Wohnung ist nicht groß, ___ sie ist gemütlich.", "aber", "sondern", "sie ist gemütlich", "No es grande **y** es acogedora: valen las dos → *aber*, «pero»."),
      B("Die Wohnung ist nicht groß, ___ sehr klein.", "sondern", "aber", "nicht groß", "«No grande **sino** muy chica»: la segunda corrige la primera → *sondern*.", ["sehr"]),
      A("Er spricht kein Englisch, ___ er versteht alles.", "aber", "sondern", "er versteht alles", "No lo habla, **pero** lo entiende: una cosa no reemplaza a la otra → *aber*."),
      B("Er spricht kein Englisch, ___ Französisch.", "sondern", "aber", "kein", "No inglés **sino** francés: cambia uno por el otro → *sondern*."),
      A("Ich komme gern, ___ ich habe erst am Abend Zeit.", "aber", "sondern", "Ich komme gern", "Adelante no hay ningún «no»: *sondern* no puede ir → *aber*."),
      B("Ich komme nicht am Montag, ___ am Dienstag.", "sondern", "aber", "nicht am Montag", "No el lunes **sino** el martes → *sondern*."),
      A("Das Essen war teuer, ___ es hat sich gelohnt.", "aber", "sondern", "Das Essen war teuer", "No se niega nada: caro, **pero** valió la pena → *aber*."),
      B("Das Essen war nicht teuer, ___ ganz billig.", "sondern", "aber", "nicht teuer", "No caro **sino** barato: lo contrario → *sondern*."),
      A("Sie ist nicht reich, ___ sie hat viele Freunde.", "aber", "sondern", "sie hat viele Freunde", "No es rica, **pero** tiene amigos: son dos cosas distintas y valen las dos → *aber*."),
      B("Sie ist nicht Ärztin, ___ Lehrerin.", "sondern", "aber", "nicht Ärztin", "No médica **sino** maestra → *sondern*."),
      A("Es regnet nicht mehr, ___ es ist noch kalt.", "aber", "sondern", "es ist noch kalt", "Dejó de llover, **pero** sigue el frío: valen las dos → *aber*."),
      B("Es regnet nicht, ___ es schneit.", "sondern", "aber", "nicht", "No llueve **sino** que nieva: una cosa en lugar de la otra → *sondern*."),
      A("Wir haben kein Auto, ___ wir wohnen direkt am Bahnhof.", "aber", "sondern", "direkt am Bahnhof", "Vivir al lado de la estación no corrige lo del auto, lo compensa → *aber*."),
      B("Wir fahren nicht mit dem Auto, ___ mit der Bahn.", "sondern", "aber", "nicht mit dem Auto", "No en auto **sino** en tren → *sondern*."),
      A("Der Film ist lang, ___ meiner Meinung nach nie langweilig.", "aber", "sondern", "Der Film ist lang", "Largo **pero** nunca aburrido. El «no» que hay está después, no antes → *aber*.", ["nie"]),
      B("Der Film ist nicht nur lang, ___ auch langweilig.", "sondern", "aber", "nicht nur", "*Nicht nur … sondern auch*: «no solo… **sino** también»."),
      A("Ich bin nicht müde, ___ ich gehe jetzt trotzdem ins Bett.", "aber", "sondern", "trotzdem", "«No tengo sueño, **pero** igual me acuesto»: valen las dos → *aber*."),
      B("Ich bin nicht müde, ___ krank.", "sondern", "aber", "nicht müde", "No cansado **sino** enfermo: esto es lo que me pasa de verdad → *sondern*."),
      A("Das Buch ist nicht neu, ___ immer noch aktuell.", "aber", "sondern", "immer noch aktuell", "No es nuevo, **pero** sigue vigente: valen las dos → *aber*."),
      B("Das Buch ist nicht von Anna, ___ von ihrer Schwester.", "sondern", "aber", "nicht von Anna", "No de Anna **sino** de la hermana → *sondern*.")
    ] },

    { id: "bringenkommen", week: 32, title: "bringen o kommen", sub: "«sacar el tema» o «el tema salió»: ¿alguien lo trajo (gebracht) o llegó solo (gekommen)?", items: [
      A("Die Chefin hat das Thema zur Sprache ___.", "gebracht", "gekommen", "hat das Thema", "Alguien lo hace y hay un objeto: la jefa **trajo** el tema → *gebracht*, con *hat*."),
      B("Das Thema ist in der Sitzung zur Sprache ___.", "gekommen", "gebracht", "ist", "Nadie lo trae: el tema **salió** → *gekommen*, con *ist*."),
      A("Er hat endlich seine Meinung zum Ausdruck ___.", "gebracht", "gekommen", "hat", "Él expresó su opinión: alguien la **trae** afuera → *gebracht*."),
      B("In dem Brief ist seine Enttäuschung zum Ausdruck ___.", "gekommen", "gebracht", "ist seine Enttäuschung", "La decepción **se nota**, sale sola → *gekommen*, con *ist*."),
      A("Der neue Techniker hat die Maschine wieder in Gang ___.", "gebracht", "gekommen", "Techniker hat", "El técnico la pone en marcha → *gebracht*."),
      B("Nach der Pause ist das Gespräch wieder in Gang ___.", "gekommen", "gebracht", "ist das Gespräch", "La charla se puso en marcha, sin que se diga quién → *gekommen*."),
      A("Wir haben das Projekt pünktlich zum Abschluss ___.", "gebracht", "gekommen", "Wir haben", "Nosotros lo terminamos: hay quien lo hace → *gebracht*."),
      B("Die Verhandlungen sind gestern zum Abschluss ___.", "gekommen", "gebracht", "sind", "Las negociaciones llegaron a su fin → *gekommen*, con *sind*."),
      A("Der Streik hat den Verkehr zum Stehen ___.", "gebracht", "gekommen", "hat den Verkehr", "La huelga paró el tránsito: hace algo a otra cosa → *gebracht*."),
      B("Der Verkehr ist wegen des Unfalls zum Stehen ___.", "gekommen", "gebracht", "Verkehr ist", "El tránsito **se** paró. *Wegen* dice la causa, pero nadie lo hace → *gekommen*.", ["wegen", "des", "Unfalls"]),
      A("Der Lehrer hat die Klasse mit einem Blick zur Ruhe ___.", "gebracht", "gekommen", "Lehrer hat die Klasse", "El maestro calmó a la clase → *gebracht*."),
      B("Die Klasse ist erst nach zehn Minuten zur Ruhe ___.", "gekommen", "gebracht", "Klasse ist", "La clase se calmó sola → *gekommen*."),
      A("Diese Frage hat mich in Verlegenheit ___.", "gebracht", "gekommen", "hat mich", "La pregunta me puso en un aprieto: hay un *mich*, a quien se lo hace → *gebracht*."),
      B("Durch diese Frage bin ich in Verlegenheit ___.", "gekommen", "gebracht", "bin ich", "Yo **quedé** en un aprieto → *gekommen*, con *bin*."),
      A("Seine Firma hat ihn in Schwierigkeiten ___.", "gebracht", "gekommen", "hat ihn", "La empresa lo metió en problemas: hay un *ihn* → *gebracht*."),
      B("Seine Firma ist letztes Jahr in Schwierigkeiten ___.", "gekommen", "gebracht", "ist letztes Jahr", "La empresa entró en problemas → *gekommen*."),
      A("Der Kollege hat uns auf eine gute Idee ___.", "gebracht", "gekommen", "hat uns", "El compañero nos dio la idea: hay un *uns* → *gebracht*."),
      B("Beim Spazieren bin ich auf eine gute Idee ___.", "gekommen", "gebracht", "bin ich", "«Se me ocurrió»: la idea me salió al paso → *gekommen*, con *bin*."),
      A("Mein Bruder hat die Sache wieder in Ordnung ___.", "gebracht", "gekommen", "hat die Sache", "Mi hermano lo arregló → *gebracht*."),
      B("Keine Sorge, die Sache ist wieder in Ordnung ___.", "gekommen", "gebracht", "ist wieder", "El asunto se arregló, sin decir quién → *gekommen*.")
    ] },

    { id: "partizipeins", week: 33, title: "kochend o gekocht", sub: "pegado a la cosa: ¿lo está haciendo (kochend) o ya está hecho (gekocht)?", items: [
      A("Vorsicht, in dem Topf ist ___ Wasser!", "kochendes", "gekochtes", "Vorsicht", "Si hay que tener cuidado, está hirviendo ahora: *kochendes Wasser*."),
      B("Zum Frühstück esse ich gern ein ___ Ei.", "gekochtes", "kochendes", "Zum Frühstück", "El huevo ya está cocido: *ein gekochtes Ei*."),
      A("Er hörte ein laut ___ Kind und ging schnell ins Zimmer.", "rufendes", "gerufenes", "ging schnell ins Zimmer", "El chico llamaba a los gritos en ese momento: *ein rufendes Kind*."),
      B("Auf dem Tisch lag ein auf Deutsch ___ Brief.", "geschriebener", "schreibender", "auf Deutsch", "La carta ya estaba escrita: *ein geschriebener Brief*."),
      A("Die in ihrem Buch ___ Frau hörte die Durchsage im Zug nicht.", "lesende", "gelesene", "hörte die Durchsage", "Estaba leyendo en ese momento, por eso no oyó el aviso: *die lesende Frau*. *Gelesen* está el libro, no la mujer."),
      B("Die frisch ___ Hemden hängen im Schrank.", "gewaschenen", "waschenden", "im Schrank", "Las camisas ya están lavadas: *gewaschene Hemden*."),
      A("Der gerade ___ Zug kommt aus Hamburg. Bitte Vorsicht am Gleis!", "einfahrende", "eingefahrene", "Vorsicht am Gleis", "Está entrando: *der einfahrende Zug*. Ya entrado, no haría falta avisar."),
      B("Die gestern ___ Pakete liegen noch bei der Nachbarin.", "angekommenen", "ankommenden", "gestern", "Ya llegaron, ayer: *die angekommenen Pakete*."),
      A("Eine freundlich ___ Frau öffnete uns die Tür.", "grüßende", "gegrüßte", "öffnete uns die Tür", "Es ella la que saluda mientras abre: *eine grüßende Frau*."),
      B("Die von allen ___ Lehrerin geht in Rente.", "geliebte", "liebende", "von allen", "*Von allen* dice quién: se lo hacen a ella, querida **por** todos → *geliebte*."),
      A("Man sah das ___ Haus schon von weitem, und die Feuerwehr war noch nicht da.", "brennende", "gebrannte", "noch nicht da", "Los bomberos no llegaron: el fuego sigue → *das brennende Haus*."),
      B("Das im letzten Jahr ___ Haus ist sehr modern.", "gebaute", "bauende", "im letzten Jahr", "La casa ya está construida: *das gebaute Haus*."),
      A("Die ___ Preise machen vielen Familien Angst: Jeden Monat wird alles teurer.", "steigenden", "gestiegenen", "Jeden Monat wird", "Suben mes a mes, todavía: *die steigenden Preise*."),
      B("Die seit Januar ___ Preise sind jetzt wieder stabil.", "gestiegenen", "steigenden", "jetzt wieder stabil", "Subieron y ya pararon: *die gestiegenen Preise*."),
      A("Im Park gab es viele ___ Kinder und laute Musik.", "spielende", "gespielte", "laute Musik", "Los chicos jugaban en ese momento: *spielende Kinder*."),
      B("Das zuletzt ___ Lied war mein Lieblingslied.", "gespielte", "spielende", "zuletzt", "La canción ya se tocó: *das gespielte Lied*."),
      A("Die laut ___ Kinder waren im ganzen Haus zu hören.", "singenden", "gesungenen", "Kinder waren", "Los chicos cantaban en ese momento: *die singenden Kinder*. *Gesungen* está la canción."),
      B("Mit ___ Augen konnte er die Melodie besser hören.", "geschlossenen", "schließenden", "konnte er die Melodie", "Los ojos ya están cerrados: *mit geschlossenen Augen*."),
      A("Der seinen Hund ___ Mann fragte alle Nachbarn.", "suchende", "gesuchte", "seinen Hund", "Es él el que busca, y se dice qué, *seinen Hund*: *der suchende Mann*."),
      B("Der von der Polizei ___ Mann wurde gestern gefunden.", "gesuchte", "suchende", "von der Polizei", "A él lo buscan, **la policía**: *der gesuchte Mann*.")
    ] },

    { id: "wegentrotz", week: 41, title: "wegen o trotz", sub: "con una cosa sola: ¿pasó por eso (wegen) o pasó igual (trotz)?", items: [
      A("___ des starken Regens wurde das Konzert abgesagt.", "Wegen", "Trotz", "abgesagt", "Se suspendió **por** la lluvia → *wegen*."),
      B("___ des starken Regens fand das Konzert im Park statt.", "Trotz", "Wegen", "fand das Konzert", "Llovía y se hizo **igual** → *trotz*.", ["statt", "Park"]),
      A("Der Flug hat ___ des Nebels zwei Stunden Verspätung.", "wegen", "trotz", "Verspätung", "La niebla es la causa de la demora → *wegen*."),
      B("Der Flug war ___ des Nebels pünktlich.", "trotz", "wegen", "pünktlich", "Había niebla y salió a horario **igual** → *trotz*."),
      A("Sie blieb ___ einer Erkältung zu Hause.", "wegen", "trotz", "zu Hause", "Se quedó en casa **por** el resfrío → *wegen*."),
      B("Sie ging ___ einer starken Erkältung ins Büro.", "trotz", "wegen", "ging", "Resfriada y todo, fue **igual** → *trotz*.", ["ins", "Büro"]),
      A("___ der hohen Mieten ziehen viele Familien aufs Land.", "Wegen", "Trotz", "ziehen viele Familien aufs Land", "Se van **por** los alquileres → *wegen*."),
      B("___ der hohen Mieten wollen alle in der Stadt wohnen.", "Trotz", "Wegen", "wollen alle in der Stadt", "Son caros y quieren vivir ahí **igual** → *trotz*."),
      A("Er hat den Job ___ seiner guten Sprachkenntnisse bekommen.", "wegen", "trotz", "bekommen", "Lo tomaron **por** los idiomas que sabe → *wegen*."),
      B("Er hat den Job ___ seiner guten Sprachkenntnisse nicht bekommen.", "trotz", "wegen", "nicht bekommen", "Sabía idiomas y **no** se lo dieron: pasó lo contrario de lo que esperabas → *trotz*."),
      A("___ des Streiks fahren heute keine Züge.", "Wegen", "Trotz", "keine Züge", "No hay trenes **por** la huelga → *wegen*."),
      B("___ des Streiks sind alle pünktlich zur Arbeit gekommen.", "Trotz", "Wegen", "pünktlich zur Arbeit", "Había huelga y llegaron **igual** → *trotz*."),
      A("Ich konnte ___ des Lärms die ganze Nacht nicht schlafen.", "wegen", "trotz", "nicht schlafen", "No durmió **por** el ruido → *wegen*."),
      B("Ich habe ___ des Lärms sehr gut geschlafen.", "trotz", "wegen", "sehr gut geschlafen", "Había ruido y durmió bien **igual** → *trotz*."),
      A("Die Straße ist ___ eines Unfalls gesperrt.", "wegen", "trotz", "gesperrt", "Está cortada **por** un accidente → *wegen*."),
      B("Sie fährt ___ ihres Unfalls immer noch gern Motorrad.", "trotz", "wegen", "immer noch gern", "Tuvo un accidente y le sigue gustando **igual** → *trotz*."),
      A("___ der schlechten Ernte ist Kaffee teurer geworden.", "Wegen", "Trotz", "teurer geworden", "Subió **por** la mala cosecha → *wegen*."),
      B("___ der schlechten Ernte ist der Preis nicht gestiegen.", "Trotz", "Wegen", "nicht gestiegen", "Mala cosecha y el precio **no** subió: lo que no esperabas → *trotz*."),
      A("Das Museum bleibt ___ Bauarbeiten bis März geschlossen.", "wegen", "trotz", "geschlossen", "Cerrado **por** obras → *wegen*.", ["bleibt", "März"]),
      B("Das Museum bleibt ___ der Bauarbeiten für Besucher geöffnet.", "trotz", "wegen", "geöffnet", "Hay obras y abre **igual** → *trotz*.", ["bleibt", "Besucher"])
    ] },

    { id: "haettewuerde", week: 43, title: "hätte o würde", sub: "lo imaginado: ¿ya pasó y no tiene arreglo (hätte … gemacht), o todavía es de hoy (würde … machen)?", items: [
      A("Ohne deine Hilfe ___ ich die Prüfung nie geschafft.", "hätte", "würde", "geschafft", "Al fondo hay un *ge-*: ya pasó → *hätte geschafft*, «no lo habría logrado»."),
      B("Ohne deine Hilfe ___ ich die Prüfung nicht schaffen.", "würde", "hätte", "schaffen", "Al fondo está el verbo entero: todavía no pasó → *würde schaffen*, «no lo lograría»."),
      A("An deiner Stelle ___ ich gestern sofort angerufen.", "hätte", "würde", "angerufen", "*Gestern* y *angerufen*: ya no tiene arreglo → *hätte*."),
      B("An deiner Stelle ___ ich jetzt sofort anrufen.", "würde", "hätte", "anrufen", "*Jetzt* y el verbo entero: todavía se puede → *würde*."),
      A("Mit mehr Zeit ___ sie das Buch zu Ende gelesen.", "hätte", "würde", "gelesen", "Con *gelesen*, algo que no pasó: «lo **habría** leído» → *hätte*."),
      B("Mit mehr Zeit ___ sie jeden Abend ein Buch lesen.", "würde", "hätte", "lesen", "Con *lesen*, algo de hoy: «**leería**» → *würde*."),
      A("Wenn ich das gewusst hätte, ___ ich dir etwas mitgebracht.", "hätte", "würde", "mitgebracht", "*Mitgebracht*: ya pasó. Los dos lados llevan *hätte*.", ["gewusst"]),
      B("Wenn ich im Lotto gewinnen könnte, ___ ich dir ein Haus kaufen.", "würde", "hätte", "kaufen", "*Kaufen*, el verbo entero: es un sueño de hoy → *würde*."),
      A("Er ___ das Fenster besser zugemacht, dann wäre es jetzt nicht so kalt.", "hätte", "würde", "zugemacht", "*Zugemacht*: ya no lo hizo. Es un reproche → *hätte*.", ["wäre"]),
      B("Er ___ das Fenster gern zumachen, aber es geht nicht.", "würde", "hätte", "zumachen", "*Zumachen*, el verbo entero: lo quiere hacer ahora → *würde*."),
      A("Fast ___ ich den Termin vergessen! Zum Glück hast du angerufen.", "hätte", "würde", "Zum Glück", "«**Casi** me olvido»: por suerte no pasó. *Fast* con algo que ya fue pide *hätte*.", ["angerufen", "hast"]),
      B("Das ___ ich nie vergessen, auch in hundert Jahren nicht.", "würde", "hätte", "in hundert Jahren", "*Vergessen* es igual en las dos formas; decide el tiempo: de acá a cien años → *würde*."),
      A("Mein Großvater ___ über diesen Witz sehr gelacht.", "hätte", "würde", "gelacht", "*Gelacht*: el abuelo ya no está, o el chiste ya se contó → *hätte*."),
      B("Mein Großvater ___ über diesen Witz sicher lachen. Erzähl ihn ihm!", "würde", "hätte", "lachen", "*Lachen*, y se lo podés contar: todavía puede pasar → *würde*."),
      A("Wir ___ den Zug verpasst, wenn du nicht so schnell gefahren wärst.", "hätten", "würden", "gefahren wärst", "*Gefahren wärst* ya es pasado: el tren no se perdió → *hätten*."),
      B("Wir ___ mehr reisen, wenn die Flüge billiger wären.", "würden", "hätten", "reisen", "*Reisen*, el verbo entero, y *wären*: es de hoy → *würden*."),
      A("Du ___ mich fragen können! Jetzt ist es zu spät.", "hättest", "würdest", "Jetzt ist es zu spät", "Es tarde: ya fue. «Me **podrías haber** preguntado» → *hättest fragen können*."),
      B("Was ___ du mit einer Million Euro machen?", "würdest", "hättest", "machen", "*Machen*, el verbo entero: imaginás hoy → *würdest*."),
      A("In dieser Situation ___ niemand anders gehandelt.", "hätte", "würde", "gehandelt", "*Gehandelt*: la situación ya pasó → *hätte*."),
      B("In so einer Situation ___ niemand ruhig bleiben.", "würde", "hätte", "bleiben", "*Bleiben*, el verbo entero: habla de cualquier vez → *würde*.")
    ] },

    { id: "ihregross", week: 45, title: "Ihr- o ihr-", sub: "en una carta: ¿es «su» del que la lee (Ihr, con mayúscula) o «su» de otra persona (ihr)?", items: [
      A("Sehr geehrte Frau Weber, vielen Dank für ___ Nachricht vom 3. Mai.", "Ihre", "ihre", "Sehr geehrte Frau Weber", "Le escribís a ella: su mensaje, de **usted** → *Ihre*, con mayúscula."),
      B("Frau Weber ist im Urlaub, aber ich habe ___ Nachricht gelesen.", "ihre", "Ihre", "Frau Weber ist", "Hablás **de** ella con otro: su mensaje, de **ella** → *ihre*."),
      A("Bitte schicken Sie uns ___ Unterlagen bis Freitag.", "Ihre", "ihre", "schicken Sie", "Se lo pedís a quien lee: *Sie* → *Ihre*."),
      B("Die Bewerberin hat ___ Unterlagen schon geschickt.", "ihre", "Ihre", "Die Bewerberin", "Los papeles de la postulante, de **ella** → *ihre*."),
      A("Haben Sie ___ Pass dabei, Herr Klein?", "Ihren", "ihren", "Haben Sie", "El pasaporte del que te escucha: *Sie* → *Ihren*."),
      B("Meine Mutter hat ___ Pass verloren.", "ihren", "Ihren", "Meine Mutter", "El pasaporte de mi madre → *ihren*, con minúscula."),
      A("Wir freuen uns auf ___ Antwort und verbleiben mit freundlichen Grüßen.", "Ihre", "ihre", "mit freundlichen Grüßen", "Fin de carta: la respuesta del que lee → *Ihre*."),
      B("Die Kundin wartet: Haben wir ___ Brief schon beantwortet?", "ihren", "Ihren", "Die Kundin wartet", "La carta de la clienta, de **ella** → *ihren*."),
      A("Könnten Sie mir bitte ___ Telefonnummer geben?", "Ihre", "ihre", "Könnten Sie", "El teléfono de **usted** → *Ihre*."),
      B("Die Nachbarn sind weg, aber ich habe ___ Telefonnummer.", "ihre", "Ihre", "Die Nachbarn", "El teléfono de los vecinos, de **ellos** → *ihre*."),
      A("Sehr geehrte Damen und Herren, ich habe ___ Anzeige in der Zeitung gelesen.", "Ihre", "ihre", "Sehr geehrte Damen und Herren", "El aviso de los que leen la carta → *Ihre*."),
      B("Die Firma sucht Leute; ich habe ___ Anzeige in der Zeitung gelesen.", "ihre", "Ihre", "Die Firma sucht", "El aviso de la empresa, *die Firma* → *ihre*."),
      A("Hiermit nehme ich ___ Angebot an und bitte Sie um eine Bestätigung.", "Ihr", "ihr", "bitte Sie", "Le escribís a quien hizo la oferta: *Sie* → *Ihr*."),
      B("Meine Tochter möchte ___ Vertrag kündigen.", "ihren", "Ihren", "Meine Tochter", "El contrato de mi hija → *ihren*."),
      A("Wie geht es ___ Kindern, Frau Müller?", "Ihren", "ihren", "Frau Müller", "Los hijos de la que te escucha → *Ihren*."),
      B("Frau Müller hat angerufen. Es geht ___ Kindern besser.", "ihren", "Ihren", "Frau Müller hat angerufen", "Lo contás de ella: los hijos de **ella** → *ihren*."),
      A("Vielen Dank für ___ Verständnis, liebe Fahrgäste.", "Ihr", "ihr", "liebe Fahrgäste", "Se lo dicen a los pasajeros: la comprensión de **ustedes** → *Ihr*."),
      B("Die Lehrerin ist geduldig; alle loben ___ Verständnis.", "ihr", "Ihr", "Die Lehrerin", "La comprensión de la maestra → *ihr*."),
      A("Ich danke Ihnen für ___ Einladung und komme sehr gern.", "Ihre", "ihre", "Ich danke Ihnen", "Le agradecés a quien lee: *Ihnen* → *Ihre*."),
      B("Oma wird achtzig. Ich danke ihr für ___ Einladung.", "ihre", "Ihre", "Ich danke ihr", "Se lo contás a otro: la invitación de la abuela, de **ella** → *ihre*.")
    ] },

    { id: "konntekoennte", week: 25, title: "konnte o könnte", sub: "los puntos: ¿pasó de verdad (konnte, war, hatte) o es imaginado o amable (könnte, wäre, hätte)?", items: [
      A("Gestern ___ ich nicht schlafen, es war zu laut.", "konnte", "könnte", "Gestern", "*Gestern*: pasó de verdad, no **pude** → *konnte*, sin puntos."),
      B("Mit etwas Musik ___ ich vielleicht besser schlafen.", "könnte", "konnte", "vielleicht", "*Vielleicht*, «quizás»: lo imaginás, **podría** → *könnte*, con puntos."),
      A("Als Kind ___ er schon mit vier Jahren lesen.", "konnte", "könnte", "Als Kind", "De chico **podía**, es un hecho → *konnte*."),
      B("___ Sie mir bitte das Salz geben?", "Könnten", "Konnten", "bitte", "Un pedido amable: «¿**podría**…?» → *könnten*."),
      A("Letztes Jahr ___ wir kein Auto.", "hatten", "hätten", "Letztes Jahr", "El año pasado **no teníamos**: un hecho → *hatten*."),
      B("Mit einem Auto ___ wir es leichter.", "hätten", "hatten", "Mit einem Auto", "No hay auto, lo imaginan: «**tendríamos**» → *hätten*."),
      A("Der Film ___ gestern leider ausverkauft.", "war", "wäre", "gestern", "*Gestern*: estaba agotada, un hecho → *war*."),
      B("Ein freier Tag ___ jetzt schön!", "wäre", "war", "jetzt", "No lo tenés, lo soñás: «**sería** lindo» → *wäre*."),
      A("Früher ___ man hier rauchen.", "durfte", "dürfte", "Früher", "*Früher*, antes: se **podía**, un hecho → *durfte*."),
      B("___ ich Sie kurz stören?", "Dürfte", "Durfte", "kurz stören", "Pedís permiso con cuidado: «¿**podría** molestarlo?» → *dürfte*."),
      A("Weil der Bus nicht kam, ___ sie zu Fuß gehen.", "musste", "müsste", "der Bus nicht kam", "No vino y **tuvo que** caminar: pasó → *musste*."),
      B("Eigentlich ___ ich heute lernen, aber ich habe keine Lust.", "müsste", "musste", "Eigentlich", "«En realidad **tendría que**»: no lo está haciendo → *müsste*."),
      A("Am Montag ___ ich Fieber und blieb im Bett.", "hatte", "hätte", "blieb im Bett", "Se quedó en cama: pasó, **tenía** fiebre → *hatte*."),
      B("Ich ___ gern ein Glas Wasser.", "hätte", "hatte", "gern", "*Ich hätte gern*: la fórmula amable para pedir → *hätte*."),
      A("Wir ___ letzten Sommer in Italien.", "waren", "wären", "letzten Sommer", "El verano pasado **estuvimos**, un hecho → *waren*."),
      B("Wenn wir reich ___, würden wir am Meer wohnen.", "wären", "waren", "würden wir", "Con *würden* al lado: «si **fuéramos** ricos» → *wären*."),
      A("Er suchte lange, aber er ___ den Schlüssel nicht finden.", "konnte", "könnte", "suchte lange", "Buscó y no **pudo**: pasó → *konnte*."),
      B("Du ___ ihn anrufen, wenn du Zeit hättest.", "könntest", "konntest", "hättest", "*Hättest*, con puntos, contagia: «**podrías** llamarlo» → *könntest*."),
      A("Vor zehn Jahren ___ sie noch kein Deutsch.", "konnte", "könnte", "Vor zehn Jahren", "Hace diez años no **sabía**: un hecho → *konnte*."),
      B("Es ist bewölkt, es ___ heute noch regnen.", "könnte", "konnte", "heute noch", "Todavía no llueve: «**podría** llover» → *könnte*.")
    ] },

    { id: "darfmuss", week: 36, title: "darf nicht o muss nicht", sub: "¿está prohibido (darf nicht) o no hace falta (muss nicht)?", items: [
      A("Diese Tür ___ nicht geöffnet werden: Lebensgefahr!", "darf", "muss", "Lebensgefahr", "Peligro de muerte: está **prohibido** abrirla → *darf nicht*."),
      B("Die Tür ___ nicht abgeschlossen werden, hier klaut niemand.", "muss", "darf", "hier klaut niemand", "Nadie roba: **no hace falta** cerrar con llave → *muss nicht*."),
      A("Im Krankenhaus ___ nicht geraucht werden.", "darf", "muss", "Im Krankenhaus", "En un hospital fumar está **prohibido** → *darf nicht*."),
      B("Das Formular ___ nicht heute abgegeben werden, morgen reicht auch.", "muss", "darf", "morgen reicht auch", "Mañana alcanza: **no hace falta** hoy → *muss nicht*."),
      A("Das Medikament ___ nicht mit Alkohol genommen werden.", "darf", "muss", "mit Alkohol", "Con alcohol hace mal: **no se puede** → *darf nicht*."),
      B("Das Hemd ist sauber, es ___ nicht gewaschen werden.", "muss", "darf", "sauber", "Está limpia: **no hace falta** lavarla → *muss nicht*."),
      A("Hier ___ man nicht parken, das kostet fünfzig Euro Strafe.", "darf", "muss", "Strafe", "Hay multa: está **prohibido** → *darf nicht*."),
      B("Sonntags ___ man hier nicht bezahlen, das Parken ist kostenlos.", "muss", "darf", "kostenlos", "Es gratis: **no hace falta** pagar → *muss nicht*."),
      A("Während der Prüfung ___ man nicht mit dem Nachbarn sprechen.", "darf", "muss", "Während der Prüfung", "En un examen está **prohibido** → *darf nicht*."),
      B("Man ___ nicht alles verstehen, der Sinn genügt.", "muss", "darf", "der Sinn genügt", "Con la idea alcanza: **no hace falta** entender todo → *muss nicht*."),
      A("Das ist ein Geheimnis: Du ___ es niemandem sagen!", "darfst", "musst", "ein Geheimnis", "Es un secreto: **no podés** decirlo → *darfst*."),
      B("Du ___ nicht kochen, ich bestelle eine Pizza.", "musst", "darfst", "ich bestelle eine Pizza", "Pido pizza: **no hace falta** que cocines → *musst nicht*."),
      A("Kinder unter sechzehn ___ hier nicht hinein.", "dürfen", "müssen", "unter sechzehn", "No los dejan entrar: **prohibido** → *dürfen nicht*."),
      B("Kinder unter sechs ___ keinen Eintritt bezahlen.", "müssen", "dürfen", "keinen Eintritt", "Los chicos entran gratis: **no hace falta** pagar → *müssen*."),
      A("Der Hund ist krank, er ___ keine Schokolade fressen.", "darf", "muss", "Schokolade fressen", "Le hace mal: **no puede** comer → *darf*."),
      B("Der Brief ___ nicht übersetzt werden, alle hier sprechen Deutsch.", "muss", "darf", "alle hier sprechen Deutsch", "Todos lo entienden: **no hace falta** → *muss nicht*."),
      A("Fotos ___ im Museum nicht gemacht werden, steht auf dem Schild.", "dürfen", "müssen", "auf dem Schild", "Lo dice el cartel: **prohibido** → *dürfen nicht*."),
      B("Sie ___ nicht stehen, hier ist noch ein Stuhl frei.", "müssen", "dürfen", "ein Stuhl frei", "Hay una silla: **no hace falta** que esté parado → *müssen nicht*."),
      A("Man ___ das Wasser hier nicht trinken, es macht krank.", "darf", "muss", "es macht krank", "Enferma: **no se puede** → *darf nicht*."),
      B("Man ___ das Wasser nicht kaufen, man kann es aus dem Hahn trinken.", "muss", "darf", "aus dem Hahn", "De la canilla se puede: **no hace falta** comprarla → *muss nicht*.")
    ] },

    { id: "ausserdemtrotzdem", week: 42, title: "außerdem o trotzdem", sub: "¿suma otro argumento (außerdem) o va en contra de lo anterior (trotzdem)?", items: [
      A("Die Wohnung ist hell, ___ liegt sie zentral.", "außerdem", "trotzdem", "ist hell", "Luminosa **y además** céntrica: dos cosas a favor → *außerdem*."),
      B("Die Wohnung ist dunkel, ___ nehme ich sie.", "trotzdem", "außerdem", "nehme ich sie", "Es oscura y la tomo **igual** → *trotzdem*."),
      A("Das Hotel war schmutzig, ___ war das Essen schlecht.", "außerdem", "trotzdem", "schmutzig", "Sucio **y además** se comía mal: dos quejas → *außerdem*."),
      B("Das Hotel war schmutzig, ___ haben wir gut geschlafen.", "trotzdem", "außerdem", "gut geschlafen", "Sucio, y durmieron bien **igual** → *trotzdem*."),
      A("Radfahren ist gesund, ___ spart man Geld.", "außerdem", "trotzdem", "spart man Geld", "Sano **y además** barato: otra ventaja → *außerdem*."),
      B("Radfahren ist hier gefährlich, ___ fahren viele mit dem Rad.", "trotzdem", "außerdem", "gefährlich", "Es peligroso y van **igual** → *trotzdem*."),
      A("Er spricht Spanisch, ___ lernt er gerade Griechisch.", "außerdem", "trotzdem", "lernt er gerade", "Un idioma **y además** otro: suma → *außerdem*."),
      B("Er lernt seit Jahren Griechisch, ___ versteht er wenig.", "trotzdem", "außerdem", "versteht er wenig", "Años estudiando y **aun así** entiende poco → *trotzdem*."),
      A("Ich habe keine Zeit, ___ habe ich keine Lust.", "außerdem", "trotzdem", "keine Lust", "Ni tiempo **ni, además**, ganas: dos motivos para no ir → *außerdem*."),
      B("Ich habe keine Zeit, ___ helfe ich dir.", "trotzdem", "außerdem", "helfe ich dir", "No tengo tiempo y te ayudo **igual** → *trotzdem*."),
      A("Das Gesetz ist teuer, ___ ist es ungerecht.", "außerdem", "trotzdem", "ungerecht", "Caro **y además** injusto: dos críticas → *außerdem*."),
      B("Das Gesetz ist ungerecht, ___ haben alle dafür gestimmt.", "trotzdem", "außerdem", "dafür gestimmt", "Injusto, y votaron a favor **igual** → *trotzdem*."),
      A("Sie ist klug, ___ arbeitet sie viel.", "außerdem", "trotzdem", "ist klug", "Inteligente **y además** trabajadora → *außerdem*."),
      B("Sie arbeitet viel, ___ verdient sie fast nichts.", "trotzdem", "außerdem", "verdient sie fast nichts", "Trabaja mucho y **aun así** gana poco → *trotzdem*."),
      A("Der Zug ist bequem, ___ ist er besser für die Umwelt.", "außerdem", "trotzdem", "besser für die Umwelt", "Cómodo **y además** ecológico → *außerdem*."),
      B("Der Zug hatte zwei Stunden Verspätung, ___ kamen wir pünktlich an.", "trotzdem", "außerdem", "pünktlich", "Con dos horas de demora, llegaron a horario **igual** → *trotzdem*."),
      A("Das Buch hat viele Fehler, ___ ist es langweilig.", "außerdem", "trotzdem", "langweilig", "Errores **y además** aburrido: dos defectos → *außerdem*."),
      B("Das Buch hat viele Fehler, ___ empfehle ich es.", "trotzdem", "außerdem", "empfehle ich es", "Tiene errores y lo recomiendo **igual** → *trotzdem*."),
      A("Es regnet, ___ ist es kalt: Bleiben wir zu Hause!", "außerdem", "trotzdem", "Bleiben wir zu Hause", "Lluvia **y además** frío: dos razones para quedarse → *außerdem*."),
      B("Es regnet seit heute Morgen, ___ gehen die Kinder spielen.", "trotzdem", "außerdem", "gehen die Kinder spielen", "Llueve y salen a jugar **igual** → *trotzdem*.")
    ] },

    { id: "dennmal", week: 46, title: "denn o mal", sub: "la palabrita que hace amable la frase: ¿es una pregunta (denn) o un pedido (mal)?", items: [
      A("Wie spät ist es ___? Mein Handy ist leer.", "denn", "mal", "Wie spät", "Es una pregunta: «¿**y** qué hora es?» → *denn*."),
      B("Schau ___, da ist ein Regenbogen!", "mal", "denn", "Schau", "Un pedido: «mirá **un cachito**» → *mal*."),
      A("Was machst du ___ hier? Ich dachte, du bist in Wien!", "denn", "mal", "Was machst du", "Una pregunta con sorpresa: «¿**y** qué hacés acá?» → *denn*."),
      B("Komm ___ her, ich zeige dir etwas.", "mal", "denn", "Komm", "Un pedido: «vení **un cachito**» → *mal*."),
      A("Wo warst du ___ gestern Abend?", "denn", "mal", "Wo warst du", "Pregunta con interés → *denn*."),
      B("Hör ___ zu, das ist wichtig.", "mal", "denn", "Hör", "Una orden que no quiere sonar a orden → *mal*."),
      A("Warum weinst du ___? Ist etwas passiert?", "denn", "mal", "Warum", "Pregunta con cariño: «¿**pero** por qué llorás?» → *denn*."),
      B("Gib mir ___ die Zeitung, bitte.", "mal", "denn", "Gib mir", "Un pedido, más liviano con *mal*."),
      A("Wer hat ___ das Fenster zerbrochen?", "denn", "mal", "Wer hat", "Una pregunta → *denn*."),
      B("Warte ___ kurz, ich komme gleich.", "mal", "denn", "Warte", "«Esperá **un cachito**» → *mal*."),
      A("Wie heißt ___ deine neue Freundin?", "denn", "mal", "Wie heißt", "«¿**Y** cómo se llama?» → *denn*."),
      B("Probier ___ den Kuchen, er ist lecker!", "mal", "denn", "Probier", "«Probá, **dale**» → *mal*."),
      A("Was ist ___ passiert? Du bist ganz blass.", "denn", "mal", "Was ist", "Pregunta preocupada → *denn*."),
      B("Ruf mich ___ an, wenn du Zeit hast.", "mal", "denn", "Ruf mich", "«Llamame **un día de estos**» → *mal*."),
      A("Wann fängt ___ der Film an?", "denn", "mal", "Wann fängt", "Una pregunta → *denn*."),
      B("Sag ___, hast du Geschwister?", "mal", "denn", "Sag", "El pedido es «decime»: *sag mal*. La pregunta viene después."),
      A("Woher kennst du ___ meinen Bruder?", "denn", "mal", "Woher", "Pregunta con curiosidad → *denn*."),
      B("Lies ___ diesen Satz, da stimmt etwas nicht.", "mal", "denn", "Lies", "«Leé **un cachito** esto» → *mal*."),
      A("Wohin gehst du ___ so früh?", "denn", "mal", "Wohin", "Una pregunta → *denn*."),
      B("Mach ___ das Licht an, man sieht nichts.", "mal", "denn", "Mach", "Un pedido: «prendé **un cachito** la luz» → *mal*.")
    ] }
  ];

  root.DUELLI_DATA = { DUELLI: DUELLI };
})(typeof window !== "undefined" ? window : globalThis);
