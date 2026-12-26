/*
 * «Taller» (docs/js/taller.js): lo que más le cuesta del alemán a quien habla
 * castellano es el lugar del verbo: segundo en la principal, último en la
 * subordinada, y partido cuando son dos o cuando el prefijo se separa.
 * Control: node tools/lib/test_taller.js
 */
(function (root) {
  "use strict";
  root.TALLER_DATA = {
    lugar: [
      [2, 6, "Heute {komme} ich aus Berlin.", "Hoy vengo de Berlín.", "Si algo va antes, el verbo sigue segundo y *ich* pasa atrás."],
      [2, 5, "Wo {wohnst} du?", "¿Dónde vivís?", "Primero la palabra que pregunta, y en seguida el verbo."],
      [4, 8, "Das Haus ist {nicht} groß.", "La casa no es grande.", "*Nicht* va delante de cómo es algo, no delante del verbo."],
      [4, 8, "Ich kenne ihn {nicht}.", "No lo conozco.", "Se niega la frase entera y detrás no queda nada: *nicht* va al final. En castellano, «no» va antes del verbo."],
      [6, 7, "Am Morgen {trinke} ich Kaffee.", "A la mañana tomo café.", "*Am Morgen* ocupa el primer lugar; el verbo, el segundo."],
      [6, 7, "Um acht Uhr {beginnt} der Kurs.", "A las ocho empieza el curso.", "Tres palabras, pero es un solo lugar: después viene el verbo."],
      [7, 0, "Ich möchte am Samstag ins Kino {gehen}.", "El sábado me gustaría ir al cine.", "Con *möchte*, el otro verbo se va al final de todo."],
      [7, 0, "Kannst du gut {schwimmen}?", "¿Sabés nadar bien?", "Con *kannst*, el otro verbo cierra la pregunta."],
      [7, 2, "Heute muss ich lange {arbeiten}.", "Hoy tengo que trabajar mucho rato.", "*Muss* va segundo, y *arbeiten*, al final."],
      [7, 5, "Ich kann {nicht} kommen.", "No puedo ir.", "Con dos verbos, *nicht* va justo antes del último."],
      [8, 0, "Ich stehe um sieben Uhr {auf}.", "Me levanto a las siete.", "*Aufstehen* se parte: *auf* se va al final."],
      [8, 0, "Der Zug fährt um acht Uhr {ab}.", "El tren sale a las ocho.", "*Abfahren* se parte: *ab* se va al final."],
      [8, 0, "Rufst du mich morgen {an}?", "¿Me llamás mañana?", "*Anrufen* se parte también en la pregunta."],
      [8, 2, "Ich muss morgen früh {aufstehen}.", "Mañana tengo que levantarme temprano.", "Con *muss* no se parte: va entero, y al final."],
      [9, 2, "Steigen Sie am Bahnhof {aus}!", "¡Baje en la estación!", "En la orden también se parte: *aus*, al final."],
      [11, 0, "Ich habe gestern Pizza {gegessen}.", "Ayer comí pizza.", "*Habe* va segundo, y *gegessen* cierra la oración."],
      [11, 0, "Gestern {habe} ich lange geschlafen.", "Ayer dormí mucho.", "*Gestern* va primero; *habe*, segundo; *ich*, después."],
      [12, 0, "Wir sind mit dem Auto nach Italien {gefahren}.", "Fuimos en auto a Italia.", "*Gefahren* espera hasta el final, por larga que sea la oración."],
      [13, 7, "Ich gebe {es} meinem Bruder.", "Se lo doy a mi hermano.", "La palabra corta va pegada al verbo, antes de *meinem Bruder*."],
      [18, 0, "Ich bleibe zu Hause, weil ich krank {bin}.", "Me quedo en casa porque estoy enfermo.", "Después de *weil*, el verbo se va al final."],
      [18, 0, "Sie lernt Deutsch, weil sie in Berlin {arbeitet}.", "Estudia alemán porque trabaja en Berlín.", "*Weil* manda el verbo al final de su parte."],
      [18, 1, "Er kommt nicht, weil er arbeiten {muss}.", "No viene porque tiene que trabajar.", "Si hay dos verbos, el que cambia con la persona va último."],
      [18, 1, "Ich bin müde, weil ich schlecht geschlafen {habe}.", "Estoy cansado porque dormí mal.", "*Habe* pasa al final, después de *geschlafen*."],
      [18, 2, "Ich bleibe zu Hause, denn ich {bin} krank.", "Me quedo en casa, porque estoy enfermo.", "*Denn* no mueve nada: el verbo queda segundo."],
      [18, 3, "Ich denke, dass er heute {kommt}.", "Creo que hoy viene.", "Después de *dass*, el verbo se va al final."],
      [18, 3, "Sie sagt, dass sie keine Zeit {hat}.", "Dice que no tiene tiempo.", "*Dass* manda el verbo al final. En castellano, «tiene» va antes."],
      [18, 10, "Ich denke, {dass} du recht hast.", "Creo que tenés razón.", "*Dass* abre su parte, detrás de la coma."],
      [18, 5, "Wenn es {regnet}, bleiben wir zu Hause.", "Si llueve, nos quedamos en casa.", "*Wenn* manda el verbo al final de su parte, justo antes de la coma."],
      [18, 6, "Wenn ich Zeit habe, {koche} ich.", "Cuando tengo tiempo, cocino.", "La subordinada ocupa el primer lugar: el verbo va en seguida, pegado a la coma."],
      [18, 6, "Weil es regnet, {bleiben} wir hier.", "Como llueve, nos quedamos acá.", "Verbo, coma, verbo: *regnet, bleiben*."],
      [18, 7, "Ich bin krank, deshalb {bleibe} ich zu Hause.", "Estoy enfermo, por eso me quedo en casa.", "*Deshalb* ocupa el primer lugar: el verbo va segundo."],
      [21, 5, "Als ich klein {war}, wohnten wir in Rosario.", "Cuando era chico, vivíamos en Rosario.", "*Als* manda el verbo al final de su parte."],
      [21, 8, "Es regnet, trotzdem {gehen} wir spazieren.", "Llueve, y salimos a caminar igual.", "*Trotzdem* ocupa el primer lugar: el verbo va segundo."],
      [23, 3, "Ich habe keine Lust {zu} kochen.", "No tengo ganas de cocinar.", "*Zu* va pegado delante del verbo del final."],
      [23, 5, "Ich lerne Deutsch, um in Wien {zu} studieren.", "Estudio alemán para estudiar en Viena.", "*Um* abre y *zu* espera hasta el verbo: lo del medio va adentro."],
      [23, 6, "Ich spreche langsam, damit du mich {verstehst}.", "Hablo despacio para que me entiendas.", "*Damit* también manda el verbo al final."],
      [24, 2, "Das ist der Mann, der nebenan {wohnt}.", "Ese es el hombre que vive al lado.", "En la parte que describe, el verbo también va al final."],
      [24, 2, "Das ist das Buch, das ich lesen {muss}.", "Ese es el libro que tengo que leer.", "Dos verbos: el que cambia con la persona, último."],
      [24, 4, "Die Stadt, in der ich {wohne}, ist klein.", "La ciudad donde vivo es chica.", "La parte que describe termina en su verbo, y recién ahí sigue lo demás."],
      [25, 3, "Wenn ich mehr Zeit hätte, {würde} ich mehr lesen.", "Si tuviera más tiempo, leería más.", "Verbo, coma, verbo: *hätte, würde*."],
      [26, 5, "Können Sie mir sagen, wo der Bahnhof {ist}?", "¿Me puede decir dónde está la estación?", "La pregunta metida adentro de otra manda el verbo al final."],
      [26, 5, "Ich weiß nicht, wann der Zug {ankommt}.", "No sé cuándo llega el tren.", "Al final, el verbo va entero: *ankommt*, sin partirse."],
      [26, 6, "Ich weiß nicht, ob sie heute {arbeitet}.", "No sé si trabaja hoy.", "*Ob* manda el verbo al final."],
      [27, 2, "Ich weiß, dass das Haus verkauft {wird}.", "Sé que la casa se vende.", "*Wird* pasa al final, después de *verkauft*."],
      [28, 2, "Nachdem ich gegessen {hatte}, ging ich schlafen.", "Después de comer, me fui a dormir.", "*Nachdem* manda *hatte* al final de su parte."],
      [28, 3, "Bevor du {gehst}, mach bitte das Fenster zu.", "Antes de irte, cerrá la ventana, por favor.", "*Bevor* manda el verbo al final de su parte."],
      [29, 5, "Je mehr ich lese, desto mehr {verstehe} ich.", "Cuanto más leo, más entiendo.", "Después de *desto mehr* viene el verbo, y recién después *ich*."],
      [30, 6, "Er tut so, als ob er alles {wüsste}.", "Hace como si supiera todo.", "*Als ob* manda el verbo al final."],
      [30, 7, "Er tut so, als {wüsste} er alles.", "Hace como si supiera todo.", "Sin *ob*, el verbo va pegado a *als*."],
      [31, 1, "Ich weiß, dass das repariert werden {muss}.", "Sé que eso hay que repararlo.", "Tres verbos al final, y último el que cambia: *muss*."],
      [34, 0, "Obwohl es {regnet}, gehen wir raus.", "Aunque llueve, salimos.", "*Obwohl* manda el verbo al final de su parte."],
      [34, 1, "Es regnet. Trotzdem {gehen} wir raus.", "Llueve. Igual salimos.", "*Trotzdem* no es *obwohl*: el verbo va segundo."],
      [34, 8, "Er ging, ohne ein Wort {zu} sagen.", "Se fue sin decir una palabra.", "*Ohne* abre y *zu* espera hasta el verbo."],
      [42, 0, "Ich arbeite viel, während er den ganzen Tag {schläft}.", "Yo trabajo mucho, mientras que él duerme todo el día.", "*Während* manda el verbo al final."],
      [43, 3, "Ich hätte früher {gehen} sollen.", "Tendría que haberme ido antes.", "Los dos sin cambiar cierran la oración, y *sollen*, último."],
      [43, 5, "Ich weiß, dass ich {} früher {hätte} gehen sollen.", "Sé que tendría que haberme ido antes.", "La excepción: con dos verbos sin cambiar al final, *hätte* va delante de ellos. *Früher* puede ir antes o después de *hätte*."],
      [47, 1, "Ich habe {es} meiner Mutter gesagt.", "Se lo dije a mi mamá.", "La palabra corta se adelanta: va pegada a *habe*."],
      [47, 3, "Ich interessiere mich {nicht} für Fußball.", "No me interesa el fútbol.", "*Nicht* va delante de lo que pide el verbo: *für Fußball*."],
      [47, 3, "Er wohnt {nicht} in Berlin.", "No vive en Berlín.", "*Nicht* va delante del lugar, no del verbo."]
    ],
    fuerza: [
      [8, 0, "*auf*·ste·hen", "levantarse", "Si el prefijo se separa (*ich stehe auf*), la fuerza va en él."],
      [8, 0, "*ein*·kau·fen", "hacer las compras", "*Ein* se separa (*ich kaufe ein*): lleva la fuerza."],
      [8, 0, "*fern*·se·hen", "mirar tele", "*Fern* se separa (*ich sehe fern*): lleva la fuerza."],
      [8, 0, "*an*·ru·fen", "llamar por teléfono", "*An* se separa (*ich rufe an*): lleva la fuerza."],
      [11, 5, "ver·*ste*·hen", "entender", "*Ver-* no se separa nunca: la fuerza va en el verbo."],
      [11, 5, "be·*kom*·men", "recibir", "*Be-* no se separa: la fuerza va en *kom*."],
      [11, 5, "er·*zäh*·len", "contar", "*Er-* no se separa: la fuerza va en *zäh*."],
      [11, 5, "stu·*die*·ren", "estudiar (una carrera)", "Los que terminan en *-ieren* llevan la fuerza en *ie*."],
      [11, 5, "te·le·fo·*nie*·ren", "hablar por teléfono", "Otra vez *-ieren*: la fuerza va en *nie*."],
      [16, 8, "Mu·*sik*", "música", "Las palabras que vienen de afuera suelen llevar la fuerza al final."],
      [16, 8, "Stu·*dent*", "estudiante", "Viene de afuera: la fuerza va al final. Es el mismo lugar que en «estu**dian**te», pero sin nada detrás."],
      [16, 8, "In·for·ma·*tion*", "información", "*-tion* se lleva siempre la fuerza, como nuestro «-ción»."],
      [16, 8, "Po·li·*zei*", "policía", "*-ei* se lleva la fuerza: *Polizei*, *Bäckerei*."],
      [39, 8, "ü·ber·*set*·zen", "traducir", "Acá *über* no se separa (*ich übersetze*): la fuerza va en el verbo."],
      [39, 8, "wie·der·*ho*·len", "repetir", "*Ich wiederhole*: no se separa, y la fuerza va en *ho*."],
      [39, 8, "un·ter·*schrei*·ben", "firmar", "*Ich unterschreibe*: no se separa, y la fuerza va en el verbo."],
      [39, 8, "*um*·zie·hen", "mudarse", "*Ich ziehe um*: se separa, y la fuerza va en *um*."],
      [39, 0, "*un*·freund·lich", "poco amable", "*Un-* suele llevarse la fuerza: da vuelta la palabra."]
    ],
    contesta: [
      [4, 9, "Hast du keinen Hunger?", "Que sí tenés, en una palabra.", "Doch. ~ Doch, ich habe Hunger.", "Sí, tengo.", "Te preguntan con «no» y es que sí: *doch*, no *ja*."],
      [4, 9, "Hast du Hunger?", "Que sí, en una palabra.", "Ja. ~ Ja, ich habe Hunger.", "Sí.", "Sin «no» en la pregunta, *ja*."],
      [4, 9, "Kommst du nicht aus Argentinien?", "Que sí venís de ahí, en una palabra.", "Doch. ~ Doch, ich komme aus Argentinien.", "Sí.", "La pregunta tiene *nicht*: para decir que sí, *doch*."],
      [6, 2, "Wann kommst du?", "Que el lunes.", "Am Montag. ~ Ich komme am Montag.", "El lunes.", "Con los días, *am*: *am Montag*."],
      [10, 7, "Hast du einen Stift?", "Que sí, sin repetir «Stift».", "Ja, ich habe einen. ~ Ich habe einen.", "Sí, tengo una.", "En castellano alcanza con «tengo»; en alemán, *einen* no se puede sacar."],
      [10, 7, "Hast du ein Auto?", "Que no, sin repetir «Auto».", "Nein, ich habe keins. ~ Nein, ich habe keines. ~ Ich habe keins.", "No, no tengo.", "*Das Auto*: sin nombrarlo, *keins*."],
      [13, 7, "Gibst du mir das Buch?", "Que sí, sin repetir «das Buch».", "Ja, ich gebe es dir. ~ Ich gebe es dir.", "Sí, te lo doy.", "Primero *es*, después *dir*: al revés que «te lo»."],
      [14, 6, "Wohin gehst du?", "Que al cine. (das Kino)", "Ins Kino. ~ Ich gehe ins Kino.", "Al cine.", "Vas hacia ahí: *ins*."],
      [14, 6, "Wo bist du?", "Que en el cine. (das Kino)", "Im Kino. ~ Ich bin im Kino.", "En el cine.", "Ya estás ahí, no vas hacia ahí: *im*."],
      [15, 7, "Wie findest du den Mantel?", "Que te gusta, sin repetir «Mantel». (gut)", "Den finde ich gut. ~ Ich finde ihn gut.", "Me gusta.", "*Den* solo, adelante: «ese». Y el verbo segundo."],
      [20, 9, "Seit wann lernst du Deutsch?", "Que hace dos años.", "Seit zwei Jahren. ~ Ich lerne seit zwei Jahren Deutsch.", "Desde hace dos años.", "*Seit* pide *-n*: *Jahren*. Y el verbo va en presente."],
      [22, 5, "Wartest du auf den Bus?", "Que sí, sin repetir «den Bus».", "Ja, ich warte darauf. ~ Ich warte darauf.", "Sí, lo espero.", "Una cosa: *auf* más *da*, *darauf*."],
      [22, 5, "Wartest du auf Anna?", "Que sí, sin repetir «Anna».", "Ja, ich warte auf sie. ~ Ich warte auf sie.", "Sí, la espero.", "Una persona: *auf sie*, nunca *darauf*."]
    ],
    pieza: [
      { id: "de-mantel", week: 15, b: 2, t: "El abrigo nuevo", q: "¿Con qué final va el adjetivo?", es: "neu, neue o neuen, según lo que tiene adelante", ops: ["neu", "neue", "neuen"],
        dice: { "neu": "*Neu*, pelado, va solo detrás de *ist* o *sind*.", "neue": "*Neue* va detrás de *der, die, das*, si es una sola cosa y no cambió el artículo.", "neuen": "*Neuen* va detrás de *den* y de *dem*, y siempre que son varios." }, pasos: [
        ["Der Mantel ist ___.", "neu", "El abrigo es nuevo.", "Detrás de *ist* no lleva nada: *neu*."],
        ["Der ___ Mantel ist teuer.", "neue", "El abrigo nuevo es caro.", "Ahora va delante de la cosa, detrás de *der*: *neue*."],
        ["Ich nehme den ___ Mantel.", "neuen", "Llevo el abrigo nuevo.", "*Der* pasó a *den*: con *den*, *neuen*."],
        ["Die ___ Jacke gefällt mir.", "neue", "La campera nueva me gusta.", "*Die*, y una sola: *neue*."],
        ["Die ___ Mäntel sind teuer.", "neuen", "Los abrigos nuevos son caros.", "También es *die*, pero son varios: *neuen*."],
        ["Das ___ Hemd ist zu klein.", "neue", "La camisa nueva es muy chica.", "Con *das*, igual que con *der*: *neue*."],
        ["Ich gehe mit dem ___ Mantel.", "neuen", "Voy con el abrigo nuevo.", "Con *dem*, siempre *neuen*."]] },
      { id: "de-job", week: 19, b: 4, t: "Un buen trabajo, una buena oficina", q: "¿Con qué final va el adjetivo?", es: "der gute, ein guter, einen guten", ops: ["gut", "gute", "guter", "gutes", "guten"],
        dice: { "gut": "*Gut*, pelado, va solo detrás de *ist*.", "gute": "*Gute* va detrás de *der, die, das* y de *eine*.", "guter": "*Guter* muestra la *-r* de *der*, cuando *ein* no la muestra.", "gutes": "*Gutes* muestra la *-s* de *das*, cuando *ein* no la muestra.", "guten": "*Guten* va cuando el artículo ya cambió: *den, einen, einem, einer*." }, pasos: [
        ["Der ___ Job ist weg.", "gute", "El trabajo bueno ya no está.", "*Der* ya dice todo: alcanza con *gute*."],
        ["Das ist ein ___ Job.", "guter", "Es un buen trabajo.", "*Ein* no dice si es *der* o *das*: lo dice el adjetivo, con la *-r* de *der*."],
        ["Ich suche einen ___ Job.", "guten", "Busco un buen trabajo.", "*Einen* ya lo muestra: *guten*."],
        ["Das ist ein ___ Büro.", "gutes", "Es una buena oficina.", "*Das Büro*: *ein* no muestra la *-s*, y la pone el adjetivo."],
        ["Ich suche ein ___ Büro.", "gutes", "Busco una buena oficina.", "Con las de *das*, buscarla no cambia nada: *ein gutes*."],
        ["Ich arbeite in einem ___ Büro.", "guten", "Trabajo en una buena oficina.", "*Einem* ya lo muestra: *guten*."],
        ["Das Büro ist ___.", "gut", "La oficina es buena.", "Detrás de *ist* no lleva nada."],
        ["Sie ist eine ___ Kollegin.", "gute", "Es una buena compañera.", "*Eine* ya muestra que es de *die*: *gute*."]] },
      { id: "de-wein", week: 19, b: 5, t: "El vino, con artículo y sin él", q: "¿Con qué final va el adjetivo?", es: "sin artículo, el adjetivo hace su trabajo", ops: ["gute", "guter", "guten", "gutem"],
        dice: { "gute": "*Gute* va detrás de *der, die, das*, o si son varios y no hay artículo.", "guter": "*Guter* lleva la *-r* de *der*: sin artículo, o detrás de *ein*.", "guten": "*Guten* lleva la *-n* de *den*, o va detrás de *den* y *dem*.", "gutem": "*Gutem* lleva la *-m* de *dem*, cuando *dem* no está." }, pasos: [
        ["Der ___ Wein ist teuer.", "gute", "El vino bueno es caro.", "Está *der*: al adjetivo le alcanza con *-e*."],
        ["Hier ist ___ Wein teuer.", "guter", "Acá el buen vino es caro.", "No hay artículo: el adjetivo se pone la *-r* de *der*."],
        ["Ich trinke gern ___ Wein.", "guten", "Me gusta tomar buen vino.", "Sería *den Wein*: sin artículo, la *-n* la lleva el adjetivo."],
        ["Ich koche mit ___ Wein.", "gutem", "Cocino con buen vino.", "Sería *mit dem Wein*: la *-m* pasa al adjetivo."],
        ["Ich koche mit dem ___ Wein.", "guten", "Cocino con el vino bueno.", "Ahora *dem* está: el adjetivo ya no necesita la *-m*."],
        ["Wir suchen ___ Weine.", "gute", "Buscamos buenos vinos.", "Son varios y sin artículo: la *-e* de *die*."]] }
    ],
    crece: [
      { id: "de-guter", week: 19, b: 3, t: "Un buen trabajo", de: "Der Job ist gut.", es: "el mismo adjetivo, cuatro finales", pasos: [
        ["Empezá con «Das ist ein…».", "Das ist ein guter Job.", "Es un buen trabajo.", "*Ein* no muestra la *-r* de *der*: la pone *guter*."],
        ["Ahora, que lo buscás. («Ich suche…»)", "Ich suche einen guten Job.", "Busco un buen trabajo.", "*Einen* ya lo muestra: *guten*."],
        ["Cambiá «Job» por «Büro».", "Ich suche ein gutes Büro.", "Busco una buena oficina.", "*Das Büro*: la *-s* la pone *gutes*."],
        ["Ahora, que trabajás ahí. («Ich arbeite in…»)", "Ich arbeite in einem guten Büro.", "Trabajo en una buena oficina.", "*Einem* ya lo muestra: *guten*."]] },
      { id: "de-modal", week: 7, b: 0, t: "Quiero, puedo, tengo que", de: "Ich spiele Tennis.", es: "dos verbos: uno segundo, otro al final", pasos: [
        ["Decí que te gustaría, con «möchte».", "Ich möchte Tennis spielen.", "Me gustaría jugar al tenis.", "*Möchte* toma el lugar del verbo, y *spielen* se va al final."],
        ["Empezá con «Heute».", "Heute möchte ich Tennis spielen.", "Hoy me gustaría jugar al tenis.", "*Heute* va primero, *möchte* sigue segundo e *ich* pasa atrás."],
        ["Cambiá «möchte» por «muss».", "Heute muss ich Tennis spielen.", "Hoy tengo que jugar al tenis.", "Cambia solo el segundo lugar: lo demás no se mueve."]] },
      { id: "de-separa", week: 8, b: 0, t: "El verbo que se parte", de: "Ich rufe an.", es: "anrufen, partido y entero", pasos: [
        ["Agregá «meine Mutter»: a quién llamás.", "Ich rufe meine Mutter an.", "Llamo a mi mamá.", "*An* espera al final: lo nuevo entra en el medio, y sin nuestra «a»."],
        ["Empezá con «Morgen».", "Morgen rufe ich meine Mutter an.", "Mañana llamo a mi mamá.", "*Rufe* sigue segundo y *an* sigue último."],
        ["Decí que tenés que hacerlo, con «muss».", "Morgen muss ich meine Mutter anrufen.", "Mañana tengo que llamar a mi mamá.", "Con *muss*, *anrufen* se junta y va al final."]] },
      { id: "de-perfekt", week: 11, b: 0, t: "Lo que hiciste ayer", de: "Ich esse Pizza.", es: "habe adelante, gegessen atrás", pasos: [
        ["Contalo como algo que ya pasó.", "Ich habe Pizza gegessen.", "Comí pizza.", "*Habe* en el lugar del verbo, y *gegessen* al final."],
        ["Empezá con «Gestern».", "Gestern habe ich Pizza gegessen.", "Ayer comí pizza.", "*Gestern* va primero; *habe* no se mueve del segundo lugar."],
        ["Preguntáselo a un amigo, con «gestern» en el medio.", "Hast du gestern Pizza gegessen?", "¿Comiste pizza ayer?", "En la pregunta el verbo abre, y *gegessen* sigue cerrando."]] },
      { id: "de-dass", week: 18, b: 3, t: "Creo que viene", de: "Er kommt heute.", es: "dass manda el verbo al final", pasos: [
        ["Empezá con «Ich denke, dass…».", "Ich denke, dass er heute kommt.", "Creo que hoy viene.", "Después de *dass*, *kommt* se va al final."],
        ["Ahora, que puede venir: agregá «kann».", "Ich denke, dass er heute kommen kann.", "Creo que hoy puede venir.", "Dos verbos al final, y último el que cambia: *kann*."],
        ["Cambiá: que vino. (kommen: gekommen)", "Ich denke, dass er heute gekommen ist.", "Creo que vino hoy.", "*Gekommen* y después *ist*: el que cambia, último."]] },
      { id: "de-weil", week: 18, b: 0, t: "Me quedo porque estoy enfermo", de: "Ich bin krank.", es: "weil, y la misma idea dada vuelta", pasos: [
        ["Empezá con «Ich bleibe zu Hause, weil…».", "Ich bleibe zu Hause, weil ich krank bin.", "Me quedo en casa porque estoy enfermo.", "*Weil* manda *bin* al final."],
        ["Dala vuelta: empezá con «Weil».", "Weil ich krank bin, bleibe ich zu Hause.", "Como estoy enfermo, me quedo en casa.", "Verbo, coma, verbo: *bin, bleibe*. Y después *ich*."],
        ["Decilo con «deshalb»: empezá con «Ich bin krank».", "Ich bin krank, deshalb bleibe ich zu Hause. ~ Ich bin krank. Deshalb bleibe ich zu Hause.", "Estoy enfermo, por eso me quedo en casa.", "*Deshalb* no manda nada al final: el verbo va segundo."]] },
      { id: "de-als", week: 21, b: 5, t: "Cuando era chico", de: "Ich war klein.", es: "als, y lo que pasaba", pasos: [
        ["Empezá con «Als», y agregá lo que hacías: «spielte ich Fußball».", "Als ich klein war, spielte ich Fußball.", "Cuando era chico, jugaba al fútbol.", "*Als* manda *war* al final, y *spielte* sale pegado a la coma."],
        ["Dala vuelta: empezá con «Ich spielte».", "Ich spielte Fußball, als ich klein war.", "Jugaba al fútbol cuando era chico.", "La parte de *als* va detrás, y *war* sigue cerrándola."],
        ["Cambiá: tenías que ayudar. (musste … helfen; empezá con «Als»)", "Als ich klein war, musste ich helfen.", "Cuando era chico, tenía que ayudar.", "*Musste* va pegado a la coma, y *helfen*, al final."]] },
      { id: "de-umzu", week: 23, b: 5, t: "Para vivir, para que esté contento", de: "Ich lerne Deutsch.", es: "um … zu y damit", pasos: [
        ["Agregá para qué: vivir en Berlín. (um … zu; wohnen)", "Ich lerne Deutsch, um in Berlin zu wohnen.", "Estudio alemán para vivir en Berlín.", "*Um* abre, *zu* va pegado al verbo, y lo demás queda adentro."],
        ["Cambiá: para poder vivir en Berlín. (können)", "Ich lerne Deutsch, um in Berlin wohnen zu können.", "Estudio alemán para poder vivir en Berlín.", "Dos verbos: *zu* va delante del último."],
        ["Cambiá: para que mi jefe esté contento. (damit; mein Chef; zufrieden)", "Ich lerne Deutsch, damit mein Chef zufrieden ist.", "Estudio alemán para que mi jefe esté contento.", "Es otra persona: *damit*, con el verbo al final."]] },
      { id: "de-relativ", week: 24, b: 2, t: "El hombre que vive al lado", de: "Der Mann wohnt nebenan.", es: "der, den, dem y el verbo al final", pasos: [
        ["Empezá con «Das ist der Mann, …».", "Das ist der Mann, der nebenan wohnt.", "Ese es el hombre que vive al lado.", "*Der*, porque él es el que vive, y el verbo al final."],
        ["Cambiá: el hombre que vi ayer. (sehen: gesehen; gestern)", "Das ist der Mann, den ich gestern gesehen habe.", "Ese es el hombre que vi ayer.", "Yo lo vi a él: *den*. Y *habe*, último."],
        ["Cambiá: el hombre al que ayudé. (helfen: geholfen)", "Das ist der Mann, dem ich geholfen habe.", "Ese es el hombre al que ayudé.", "*Helfen* pide *dem*, y *habe* cierra."]] },
      { id: "de-irreal", week: 25, b: 3, t: "Si tuviera tiempo", de: "Ich habe Zeit. Ich reise.", es: "wenn + hätte, y würde", pasos: [
        ["Imaginalo: «Si tuviera tiempo, viajaría».", "Wenn ich Zeit hätte, würde ich reisen.", "Si tuviera tiempo, viajaría.", "*Hätte* al final de su parte, y *würde* pegado a la coma."],
        ["Dala vuelta: empezá con «Ich würde».", "Ich würde reisen, wenn ich Zeit hätte.", "Viajaría si tuviera tiempo.", "*Hätte* sigue cerrando la parte de *wenn*."],
        ["Cambiá: podría viajar. (könnte; empezá con «Wenn»)", "Wenn ich Zeit hätte, könnte ich reisen.", "Si tuviera tiempo, podría viajar.", "*Könnte* toma el lugar de *würde*."]] },
      { id: "de-frage", week: 26, b: 5, t: "No sé dónde está", de: "Wo ist der Bahnhof?", es: "la pregunta adentro de otra", pasos: [
        ["Empezá con «Ich weiß nicht, …».", "Ich weiß nicht, wo der Bahnhof ist.", "No sé dónde está la estación.", "Adentro de otra frase, *ist* se va al final."],
        ["Ahora preguntá si la estación está cerca. («Ich weiß nicht, …»; in der Nähe)", "Ich weiß nicht, ob der Bahnhof in der Nähe ist.", "No sé si la estación está cerca.", "De sí o no: *ob*, y el verbo al final."],
        ["Pedilo con cortesía: «Können Sie mir sagen, …?», y otra vez dónde está.", "Können Sie mir sagen, wo der Bahnhof ist?", "¿Me puede decir dónde está la estación?", "El orden no cambia: *wo der Bahnhof ist*."]] },
      { id: "de-passiv", week: 27, b: 2, t: "La casa fue construida", de: "Man baut das Haus.", es: "werden, y dónde va", pasos: [
        ["Empezá por la casa, sin «man».", "Das Haus wird gebaut.", "La casa se construye.", "*Wird* en el lugar del verbo, y *gebaut* al final."],
        ["Pasalo a 1990, con «wurde». (el año va solo, sin «in», antes del último verbo)", "Das Haus wurde 1990 gebaut. ~ Das Haus wurde im Jahr 1990 gebaut.", "La casa fue construida en 1990.", "*Wird* pasa a *wurde*, y *gebaut* no se mueve."],
        ["Empezá con «Ich glaube, dass…».", "Ich glaube, dass das Haus 1990 gebaut wurde. ~ Ich glaube, dass das Haus im Jahr 1990 gebaut wurde.", "Creo que la casa fue construida en 1990.", "*Dass* manda *wurde* al final, después de *gebaut*."]] },
      { id: "de-nachdem", week: 28, b: 2, t: "Antes y después", de: "Ich esse. Ich gehe schlafen.", es: "bevor y nachdem", pasos: [
        ["Uní con «bevor», empezando por «Ich esse».", "Ich esse, bevor ich schlafen gehe.", "Como antes de irme a dormir.", "*Bevor* manda *gehe* al final."],
        ["Empezá con «Bevor».", "Bevor ich schlafen gehe, esse ich.", "Antes de irme a dormir, como.", "Verbo, coma, verbo: *gehe, esse*."],
        ["Contalo en pasado: «Después de haber comido, me fui a dormir». (Nachdem; ging)", "Nachdem ich gegessen hatte, ging ich schlafen.", "Después de comer, me fui a dormir.", "*Hatte* cierra la parte de *nachdem*, y *ging* sale pegado a la coma."]] },
      { id: "de-haette", week: 30, b: 2, t: "Si lo hubiera sabido", de: "Ich weiß es. Ich komme.", es: "hätte y wäre, en lo que no pasó", pasos: [
        ["Imaginalo ahora: «Si lo supiera, iría». (wüsste; würde … kommen)", "Wenn ich es wüsste, würde ich kommen. ~ Wenn ich das wüsste, würde ich kommen.", "Si lo supiera, iría.", "*Wüsste* cierra su parte, y *würde* sale pegado a la coma."],
        ["Llevalo al pasado: «Si lo hubiera sabido, habría ido».", "Wenn ich es gewusst hätte, wäre ich gekommen. ~ Wenn ich das gewusst hätte, wäre ich gekommen.", "Si lo hubiera sabido, habría ido.", "*Wissen* va con *hätte*, y *kommen*, con *wäre*."],
        ["Sacá «wenn».", "Hätte ich es gewusst, wäre ich gekommen. ~ Hätte ich das gewusst, wäre ich gekommen.", "De haberlo sabido, habría ido.", "Sin *wenn*, *hätte* toma su lugar y abre la oración."]] },
      { id: "de-obwohl", week: 34, b: 2, t: "Llueve, y salimos igual", de: "Es regnet. Wir gehen spazieren.", es: "tres maneras, tres lugares", pasos: [
        ["Uní con «obwohl», al principio.", "Obwohl es regnet, gehen wir spazieren.", "Aunque llueve, salimos a caminar.", "*Obwohl* manda *regnet* al final de su parte."],
        ["Con «trotzdem» abriendo la segunda parte. Empezá por «Es regnet».", "Es regnet, trotzdem gehen wir spazieren. ~ Es regnet. Trotzdem gehen wir spazieren. ~ Es regnet, wir gehen trotzdem spazieren. ~ Es regnet. Wir gehen trotzdem spazieren.", "Llueve, y salimos a caminar igual.", "*Trotzdem* va primero y el verbo, segundo."],
        ["Con «aber … trotzdem», empezando por «Es regnet».", "Es regnet, aber wir gehen trotzdem spazieren. ~ Es regnet, aber trotzdem gehen wir spazieren.", "Llueve, pero salimos a caminar igual.", "*Aber* no cuenta: detrás va una sola cosa, *wir* o *trotzdem*, y en seguida el verbo."]] },
      { id: "de-indirekt", week: 35, b: 1, t: "Dice que está enfermo", de: "«Ich bin krank.»", es: "lo que dijo otro", pasos: [
        ["Contalo charlando: «Er sagt, dass…».", "Er sagt, dass er krank ist.", "Dice que está enfermo.", "*Ich* pasa a *er*, y *ist* se va al final."],
        ["Contalo como en el diario, sin «dass».", "Er sagt, er sei krank.", "Dice que está enfermo.", "*Sei* avisa que son palabras de otro, y sin *dass* va segundo."],
        ["Lo mismo, pero que estuvo enfermo. (sin «dass»)", "Er sagt, er sei krank gewesen.", "Dice que estuvo enfermo.", "*Sei … gewesen*: un solo pasado para todo."]] },
      { id: "de-nominal", week: 38, b: 4, t: "Del verbo a la cosa", de: "Bevor der Zug abfährt, kaufe ich Wasser.", es: "la subordinada que se vuelve corta", pasos: [
        ["Cambiá la primera parte por «Vor der Abfahrt…».", "Vor der Abfahrt des Zuges kaufe ich Wasser. ~ Vor der Abfahrt des Zugs kaufe ich Wasser.", "Antes de la salida del tren compro agua.", "Ya no hay coma ni segundo verbo: *kaufe* va segundo."],
        ["Lo mismo con «Nachdem der Zug angekommen ist, kaufe ich Wasser». (Nach der Ankunft…)", "Nach der Ankunft des Zuges kaufe ich Wasser. ~ Nach der Ankunft des Zugs kaufe ich Wasser.", "Después de la llegada del tren compro agua.", "*Nachdem* pasa a *nach*, y el verbo, a *die Ankunft*."],
        ["Ahora, que perdiste el vuelo por la demora del tren. (Wegen der Verspätung…; verpassen: verpasst; der Flug)", "Wegen der Verspätung des Zuges habe ich den Flug verpasst. ~ Wegen der Verspätung des Zugs habe ich den Flug verpasst. ~ Wegen der Verspätung des Zuges habe ich meinen Flug verpasst. ~ Wegen der Verspätung des Zugs habe ich meinen Flug verpasst. ~ Wegen der Verspätung habe ich den Flug verpasst. ~ Wegen der Verspätung habe ich meinen Flug verpasst. ~ Wegen der Verspätung des Zuges verpasste ich den Flug. ~ Wegen der Verspätung des Zugs verpasste ich den Flug.", "Por la demora del tren perdí el vuelo.", "Con *wegen* no hace falta otro verbo: es una sola oración, y *habe* va segundo."]] },
      { id: "de-doppel", week: 43, b: 5, t: "Tendría que haber llamado", de: "Ich habe nicht angerufen.", es: "hätte y los dos verbos del final", pasos: [
        ["Reprochátelo: «Tendría que haber llamado». (sollen)", "Ich hätte anrufen sollen.", "Tendría que haber llamado.", "*Hätte* va segundo, y al final los dos sin cambiar."],
        ["Empezá con «Ich weiß, dass…».", "Ich weiß, dass ich hätte anrufen sollen.", "Sé que tendría que haber llamado.", "La excepción: *hätte* no va último, va delante de los dos."],
        ["Cambiá: podría haber llamado. (können; sigue «Ich weiß, dass…»)", "Ich weiß, dass ich hätte anrufen können.", "Sé que podría haber llamado.", "Mismo lugar: *hätte* y los dos sin cambiar."]] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
