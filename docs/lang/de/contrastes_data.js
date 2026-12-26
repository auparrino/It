/*
 * Contrastes del alemán (docs/js/contrastes.js explica el formato).
 *
 * modos: kann / konnte / könnte / könne.  El dueño: «me complicaba mucho cuándo era
 * Konjunktiv I o el otro parecido».  Los cuatro se deciden con una pregunta sola: quién se
 * hace cargo de lo que se dice.  En la cita, el alemán hablado usa también el
 * indicativo: por eso esos ítems dicen «el diario», que es donde el Konjunktiv I es la norma
 * (semana 35).  Con als ob no se ofrece el Konjunktiv I, que también vale.
 */
(function (root) {
  "use strict";
  var DIARIO = " (el diario, sin hacerse cargo)";
  root.CONTRASTES_DATA = [
    {
      id: "modos", tipo: "modo", week: 25, t: "kann · konnte · könnte · könne", sub: "Indikativ, Konjunktiv II y Konjunktiv I",
      por: "Se parecen en la forma, pero no en lo que hace el que habla. Preguntate una sola cosa: **¿quién se hace cargo?**",
      pide: "¿Qué hace el que habla?",
      g: [
        { n: "Indikativ", op: "Dice que es así", es: "es así, lo digo yo", corto: "es así", aca: "se dice que es así, sin vueltas", vin: "=**puede** venir", week: 1, tiempo: 1 },
        { n: "Präteritum", op: "Cuenta que era así", es: "era así, y ya pasó", corto: "era así", aca: "se cuenta algo que ya pasó de verdad", vin: "=ayer **pudo** venir", week: 21, tiempo: 2 },
        { n: "Konjunktiv II", op: "Se lo imagina", es: "no es así: lo imagino, lo deseo o lo pido con cuidado", corto: "lo imagino", aca: "es algo imaginado, no real", vin: "=**podría** venir", week: 25 },
        { n: "Konjunktiv I", op: "Lo dijo otro", es: "lo dijo otro, y no me hago cargo", corto: "lo dijo otro", aca: "se repite lo que dijo otro", vin: "=**dice que puede** venir", week: 35 }
      ],
      tabla: [
        ["sein", "ist", "war", "wäre", "sei"], ["haben", "hat", "hatte", "hätte", "habe"], ["können", "kann", "konnte", "könnte", "könne"],
        ["müssen", "muss", "musste", "müsste", "müsse"], ["dürfen", "darf", "durfte", "dürfte", "dürfe"], ["wissen", "weiß", "wusste", "wüsste", "wisse"],
        ["werden", "wird", "wurde", "würde", "werde"], ["geben", "gibt", "gab", "gäbe", "gebe"], ["kommen", "kommt", "kam", "käme", "komme"]
      ],
      // para reconocerlos en los demás ejercicios; con wir y sie (ellos) no: ahí el II hace también de cita
      mas: {
        ich: [["sein", "bin", "war", "wäre", "sei"], ["haben", "habe", "hatte", "hätte", ""], ["können", "kann", "konnte", "könnte", "könne"], ["müssen", "muss", "musste", "müsste", "müsse"],
              ["dürfen", "darf", "durfte", "dürfte", "dürfe"], ["wissen", "weiß", "wusste", "wüsste", "wisse"], ["werden", "werde", "wurde", "würde", ""], ["geben", "gebe", "gab", "gäbe", ""], ["kommen", "komme", "kam", "käme", ""]],
        du: [["sein", "bist", "warst", "wärst", ""], ["haben", "hast", "hattest", "hättest", "habest"], ["können", "kannst", "konntest", "könntest", ""], ["müssen", "musst", "musstest", "müsstest", ""],
             ["dürfen", "darfst", "durftest", "dürftest", ""], ["wissen", "weißt", "wusstest", "wüsstest", ""], ["werden", "wirst", "wurdest", "würdest", ""]],
        wir: [], ihr: []
      },
      nota: "Todo con *er* o *sie*. Con los demás verbos, el Konjunktiv II se dice casi siempre con *würde*: *er würde kommen*.",
      claves: [
        [25, "Los puntos son lo que uno se imagina: *konnte*, pudo; *könnte*, podría. *Hatte*, tenía; *hätte*, tendría. *War*, era; *wäre*, sería.", "koennte", 1],
        [25, "«Si **tuviera** tiempo, **leería**»: el castellano usa dos formas y el alemán la misma, porque las dos partes son imaginadas: *wenn ich Zeit **hätte**, **würde** ich lesen*."],
        [25, "*Könnten Sie…?* es cortés por lo mismo: lo pedís como si no lo dieras por hecho. Igual que «¿podría…?»."],
        [30, "*Als ob*, «como si», compara con algo que no es: Konjunktiv II, *als ob er krank **wäre***."],
        [35, "El Konjunktiv I es la raíz del infinitivo con **-e**, también con *er*: *er hab**e**, er könn**e**, er komm**e***. El único raro es *er **sei***.", "koenne", 1],
        [35, "Es el modo del diario. *Er **sei** krank*: está enfermo, **según él**. El castellano lo dice con «según dijo» o «estaría enfermo».", 0, 1],
        [35, "*Sie haben* es igual en los dos modos y no se nota que es una cita. Ahí el diario pasa al II: *sie **hätten** nichts gesehen*, no vieron nada, según ellos."]
      ],
      leer: [
        [25, "Er kann morgen kommen.", 0, "Mañana puede venir."],
        [25, "Er könnte morgen kommen.", 2, "Podría venir mañana."],
        [25, "Er konnte nicht kommen.", 1, "No pudo venir."],
        [25, "Das wäre schön.", 2, "Sería lindo."],
        [25, "Das war schön.", 1, "Fue lindo."],
        [25, "Sie hat viel Zeit.", 0, "Tiene mucho tiempo."],
        [25, "Sie hätte gern mehr Zeit.", 2, "Le gustaría tener más tiempo."],
        [25, "Sie hatte mehr Zeit.", 1, "Tenía más tiempo."],
        [25, "Er würde gern in Berlin wohnen.", 2, "Le gustaría vivir en Berlín."],
        [25, "Er weiß die Antwort.", 0, "Sabe la respuesta."],
        [35, "Er sei krank.", 3, "Está enfermo, según dice."],
        [35, "Er ist krank.", 0, "Está enfermo."],
        [35, "Sie habe nichts gesehen.", 3, "No vio nada, según ella."],
        [35, "Sie hätte nichts gesehen.", 2, "No habría visto nada."],
        [35, "Er könne nicht kommen.", 3, "No puede venir, según dice."],
        [35, "Er konnte nicht schlafen.", 1, "No pudo dormir."],
        [35, "Sie wisse nichts davon.", 3, "No sabe nada de eso, según ella."],
        [35, "Er wüsste eine Antwort.", 2, "Él sabría una respuesta."],
        [35, "Der Zug komme später.", 3, "El tren llega más tarde, según dicen."]
      ],
      items: [
        [25, "Wenn ich Zeit ___, würde ich mehr lesen. (haben)", "hätte", "Si tuviera tiempo, leería más.", 2, [["habe", 0], ["hatte", 1]], "No tiene tiempo: se lo imagina."],
        [25, "Als Kind ___ er schon gut schwimmen. (können)", "konnte", "De chico ya sabía nadar bien.", 1, 0, "*Als Kind*: pasó de verdad."],
        [25, "___ du mir bitte helfen? (können)", "Könntest", "¿Me podrías ayudar, por favor?", 2, [["Kannst", 0], ["Konntest", 1]], "«Podrías»: se pide con cuidado."],
        [25, "Ohne dich ___ ich das nicht. (wissen)", "wüsste", "Sin vos no lo sabría.", 2, [["weiß", 0], ["wusste", 1]], "Lo sabe, gracias a vos: lo otro es imaginado."],
        [25, "Gestern ___ das Wetter sehr schön. (sein)", "war", "Ayer hizo muy lindo tiempo.", 1, 0, "*Gestern*: ya pasó, y fue así."],
        [25, "Ein Haus am Meer, das ___ schön! (sein)", "wäre", "Una casa en el mar, ¡qué lindo sería!", 2, 0, "La casa no existe: es un deseo."],
        [25, "Sie ___ jetzt in Berlin und arbeitet dort. (sein)", "ist", "Ahora está en Berlín y trabaja ahí.", 0, 0, "*Jetzt*, y *arbeitet*: es así hoy."],
        [25, "An deiner Stelle ___ ich den Arzt anrufen. (werden)", "würde", "Yo en tu lugar llamaría al médico.", 2, [["werde", 0], ["wurde", 1]], "*An deiner Stelle*: no estoy en tu lugar."],
        [25, "Er ___ heute nicht kommen, er ist krank. (können)", "kann", "Hoy no puede venir, está enfermo.", 0, 0, "*Heute*, y *er ist krank*: es así."],
        [25, "Guten Tag, ich ___ gern einen Kaffee. (haben)", "hätte", "Buenas, querría un café.", 2, [["habe", 0], ["hatte", 1]], "Pedir con cuidado, como «querría»."],
        [25, "Er ___ viel Geld, aber er kauft nichts. (haben)", "hat", "Tiene mucha plata, pero no compra nada.", 0, 0, "*Er kauft* está en presente: es así."],
        [25, "Wenn er hier ___, würde er dir helfen. (sein)", "wäre", "Si estuviera acá, te ayudaría.", 2, 0, "No está: es imaginado."],
        [25, "Früher ___ ich keine Zeit für Sport. (haben)", "hatte", "Antes no tenía tiempo para el deporte.", 1, [["habe", 0], ["hätte", 2]], "*Früher*: era así de verdad."],
        [25, "Sie ___ das Museum nicht finden und fragte einen Mann. (können)", "konnte", "No pudo encontrar el museo y le preguntó a un hombre.", 1, 0, "*Fragte*: se está contando algo que pasó."],
        [27, "Das Haus ___ 1912 gebaut. (werden)", "wurde", "La casa fue construida en 1912.", 1, 0, "Un hecho con fecha: pasó."],
        [30, "Er tut so, als ob er nichts ___. (wissen)", "wüsste", "Hace como si no supiera nada.", 2, [["weiß", 0], ["wusste", 1]], "*Als ob*: sabe, y hace de cuenta que no."],
        [30, "Wenn ich das gewusst ___, wäre ich gekommen. (haben)", "hätte", "Si lo hubiera sabido, habría venido.", 2, [["habe", 0], ["hatte", 1]], "No lo supo: es imaginado, también en el pasado."],
        [30, "Nachdem er gegessen ___, ging er nach Hause. (haben)", "hatte", "Después de comer, se fue a su casa.", 1, [["hat", 0], ["hätte", 2]], "Las dos cosas pasaron, una antes que la otra."],
        [35, "Der Minister sagt, er ___ krank. (sein)", "sei", "El ministro dice que está enfermo." + DIARIO, 3, [["ist", 0], ["wäre", 2], ["war", 1]], "Lo dice él, no el diario."],
        [35, "Der Zeuge sagt, er ___ nichts gesehen. (haben)", "habe", "El testigo dice que no vio nada." + DIARIO, 3, [["hat", 0], ["hätte", 2]], "Es la palabra del testigo."],
        [35, "Er sagt, er ___ heute nicht kommen. (können)", "könne", "Dice que hoy no puede venir." + DIARIO, 3, [["kann", 0], ["könnte", 2], ["konnte", 1]], "Lo dice él: puede ser cierto o no."],
        [35, "Die Präsidentin sagt, sie ___ die Antwort nicht. (wissen)", "wisse", "La presidenta dice que no sabe la respuesta." + DIARIO, 3, [["weiß", 0], ["wüsste", 2]], "La palabra es de ella."],
        [35, "Die Nachbarn sagen, sie ___ nichts gehört. (haben)", "hätten", "Los vecinos dicen que no oyeron nada." + DIARIO, 3, [["haben", 0], ["hatten", 1]], "Con *sie*, el Konjunktiv I sería *haben*, igual al indicativo, y no se notaría la cita: se usa la forma del II."],
        [35, "Die Polizei sagt, der Dieb ___ geflohen. (sein)", "sei", "La policía dice que el ladrón huyó." + DIARIO, 3, [["ist", 0], ["wäre", 2]], "La versión es de la policía."],
        [35, "Wenn der Minister gesund ___, käme er heute. (sein)", "wäre", "Si el ministro estuviera sano, vendría hoy.", 2, [["ist", 0], ["sei", 3]], "*Käme*, vendría: no está sano, es imaginado."],
        [35, "Er ___ gestern in Rom, ich habe ihn gesehen. (sein)", "war", "Ayer estaba en Roma, yo lo vi.", 1, [["sei", 3], ["wäre", 2]], "*Ich habe ihn gesehen*: te hacés cargo vos."],
        [35, "Die Frau sagt, sie ___ kein Geld. (haben)", "habe", "La mujer dice que no tiene plata." + DIARIO, 3, [["hat", 0], ["hätte", 2]], "Es lo que ella dice."],
        [35, "Mit mehr Geld ___ sie eine Reise machen. (können)", "könnte", "Con más plata podría hacer un viaje.", 2, [["kann", 0], ["könne", 3]], "*Mit mehr Geld*: no la tiene."],
        [35, "Die Bahn sagt, der Zug ___ in zehn Minuten. (kommen)", "komme", "La empresa de trenes dice que el tren llega en diez minutos." + DIARIO, 3, [["kommt", 0], ["käme", 2], ["kam", 1]], "Lo promete la empresa, no el diario."],
        [35, "Die Erde ___ rund, das weiß jeder. (sein)", "ist", "La Tierra es redonda, eso lo sabe todo el mundo.", 0, [["sei", 3], ["wäre", 2]], "Nadie lo pone en duda."],
        [35, "Der Arzt sagt, er ___ zu viel arbeiten. (müssen)", "müsse", "El médico dice que tiene que trabajar demasiado." + DIARIO, 3, [["muss", 0], ["müsste", 2]], "Se queja el médico; el diario repite."],
        [35, "Ohne Auto ___ er zu Fuß gehen. (müssen)", "müsste", "Sin auto, tendría que ir a pie.", 2, [["muss", 0], ["müsse", 3]], "«Tendría»: tiene auto, y se imagina no tenerlo."]
      ]
    },
    {
      id: "conosin", tipo: "con", week: 13, t: "ich helfe dir · ich warte auf dich", sub: "Los verbos con o sin preposición", lengua: "el alemán", frase: true,
      por: "«Ayudo **a** Ana», «espero **a** Ana», «llamo **a** Ana»: el castellano usa una sola «a» y el alemán hace tres cosas distintas. Se aprenden **con el verbo**.",
      g: [
        { n: "acusativo", op: "sin nada, acusativo", marca: "acusativo", es: "acusativo", vin: "p-nada" },
        { n: "dativo", op: "sin nada, dativo", marca: "dativo", es: "dativo", cast: "a", vin: "p-dar" },
        { n: "auf", p: "auf", es: "sobre, a", vin: "p-sobre" },
        { n: "an", p: "an", es: "en, a", vin: "p-frente" },
        { n: "von", p: "von", es: "de", cast: "de", vin: "p-desde" },
        { n: "mit", p: "mit", es: "con", cast: "con", vin: "p-con" },
        { n: "für", p: "für", es: "para, por", cast: "por", vin: "p-para" },
        { n: "über", p: "über", es: "sobre, de", vin: "p-por" },
        { n: "um", p: "um", es: "alrededor de", vin: "p-alrededor" },
        { n: "in", p: "in", es: "en", cast: "en", vin: "p-en" },
        { n: "nach", p: "nach", es: "a, hacia", vin: "p-a" },
        { n: "vor", p: "vor", es: "delante de", vin: "p-frente" },
        { n: "zu", p: "zu", es: "a", vin: "p-a" }
      ],
      claves: [
        [13, "Con *helfen, danken, antworten, zuhören, gehören* y *gefallen*, la persona **recibe**: dativo. *Ich helfe **dem** Kind*.", 0, 1],
        [13, "*Fragen* y *anrufen* engañan: «**le** pregunto», «**le** hablo», pero en alemán van con acusativo. *Ich frage **den** Arzt, ich rufe **den** Chef an*.", 0, 1],
        [13, "*Treffen* y *heiraten* ya traen el «con» adentro: *ich treffe **einen** Freund*, me encuentro con un amigo."],
        [22, "*Warten **auf***: los ojos puestos encima de lo que va a llegar. *Ich warte **auf** dich*.", 0, 1],
        [22, "*Sich kümmern **um***, ocuparse de: uno da vueltas **alrededor** de alguien. *Bitten **um***, pedir, también."],
        [22, "Ojo con los calcos: soñar **con** es *träumen **von***, pensar **en** es *denken **an***, enamorarse **de** es *sich verlieben **in***."]
      ],
      verbos: [
        ["fragen", "preguntarle **a** alguien", 0, "sin", 13, "jemanden fragen"],
        ["anrufen", "llamar **a** alguien", 0, "sin", 13, "jemanden anrufen", "rufe?|rufst|ruft"],
        ["besuchen", "visitar **a** alguien", 0, "sin", 13, "jemanden besuchen"],
        ["kennen", "conocer **a** alguien", 0, "sin", 13, "jemanden kennen"],
        ["suchen", "buscar **a** alguien", 0, "sin", 13, "jemanden suchen"],
        ["einladen", "invitar **a** alguien", 0, "sin", 13, "jemanden einladen", "lade[nt]?|lädst|lädt"],
        ["sehen", "ver **a** alguien", 0, "sin", 13, "jemanden sehen"],
        ["treffen", "encontrarse **con** alguien", 0, "sin", 13, "jemanden treffen"],
        ["heiraten", "casarse **con** alguien", 0, "sin", 13, "jemanden heiraten"],
        ["helfen", "ayudar **a** alguien", 1, "sin", 13, "jemandem helfen"],
        ["danken", "agradecerle **a** alguien", 1, "sin", 13, "jemandem danken"],
        ["antworten", "contestarle **a** alguien", 1, "sin", 13, "jemandem antworten"],
        ["zuhören", "escuchar **a** alguien", 1, "sin", 13, "jemandem zuhören", "höre?|hörst|hört|hören"],
        ["gefallen", "gustarle **a** alguien", 1, "sin", 13, "jemandem gefallen"],
        ["gehören", "ser **de** alguien", 1, "sin", 13, "jemandem gehören"],
        ["bitten", "pedir algo", 8, "con", 22, "um etwas bitten"],
        ["warten", "esperar **a** alguien", 2, "otra", 22, "auf jemanden warten"],
        ["denken", "pensar **en** alguien", 3, "otra", 22, "an jemanden denken"],
        ["träumen", "soñar **con** algo", 4, "otra", 22, "von etwas träumen"],
        ["sich verlieben", "enamorarse **de** alguien", 9, "otra", 22, "sich in jemanden verlieben", "verlieb.*"],
        ["sich kümmern", "ocuparse **de** alguien", 8, "otra", 22, "sich um jemanden kümmern", "kümmer.*"],
        ["sich erinnern", "acordarse **de** algo", 3, "otra", 22, "sich an etwas erinnern", "erinner.*"],
        ["teilnehmen", "participar **en** algo", 3, "otra", 22, "an etwas teilnehmen", "nehmen|nimmt|nehme|nimmst"],
        ["sich freuen", "tener ganas **de** algo que viene", 2, "otra", 22, "sich auf etwas freuen", "freu.*"],
        ["lachen", "reírse **de** algo", 7, "otra", 22, "über etwas lachen"],
        ["Angst haben", "tenerle miedo **a** algo", 11, "otra", 22, "vor etwas Angst haben", "Angst"],
        ["riechen", "oler **a** algo", 10, "otra", 22, "nach etwas riechen"],
        ["aufhören", "dejar **de** hacer algo", 5, "otra", 22, "mit etwas aufhören", "höre?|hörst|hört|hören"],
        ["abhängen", "depender **de** algo", 4, "igual", 22, "von etwas abhängen", "hängt|hängen"],
        ["sprechen", "hablar **con** alguien", 5, "igual", 22, "mit jemandem sprechen"],
        ["sich interessieren", "interesarse **por** algo", 6, "igual", 22, "sich für etwas interessieren", "interessier.*"],
        ["anfangen", "empezar **con** algo", 5, "igual", 22, "mit etwas anfangen", "fange?|fängst|fängt|fangen"]
      ],
      items: [
        [13, "Ich frage ___.", "den Arzt", "Le pregunto al médico.", "fragen", [["dem Arzt", 1], ["zu dem Arzt", 12]]],
        [13, "Ich helfe ___.", "dem Kind", "Ayudo al chico.", "helfen", [["das Kind", 0], ["zu dem Kind", 12]]],
        [13, "Morgen besuche ich ___.", "meinen Bruder", "Mañana visito a mi hermano.", "besuchen", [["meinem Bruder", 1], ["zu meinem Bruder", 12]]],
        [13, "Ich rufe ___ an.", "den Chef", "Llamo al jefe.", "anrufen", [["dem Chef", 1], ["zu dem Chef", 12]]],
        [13, "Wir danken ___.", "dem Lehrer", "Le agradecemos al profesor.", "danken", [["den Lehrer", 0], ["zu dem Lehrer", 12]]],
        [13, "Kennst du ___?", "meinen Vater", "¿Conocés a mi papá?", "kennen", [["meinem Vater", 1], ["mit meinem Vater", 5]]],
        [13, "Ich antworte ___ morgen.", "der Frau", "Le contesto a la mujer mañana.", "antworten", [["die Frau", 0], ["zu der Frau", 12]]],
        [13, "Das Auto gehört ___.", "meinem Vater", "El auto es de mi papá.", "gehören", [["meinen Vater", 0], ["von meinem Vater", 4]]],
        [13, "Wir laden ___ ein.", "den Lehrer", "Invitamos al profesor.", "einladen", [["dem Lehrer", 1], ["zu dem Lehrer", 12]]],
        [13, "Ich treffe ___ im Café.", "meine Freundin", "Me encuentro con mi amiga en el café.", "treffen", [["mit meiner Freundin", 5], ["meiner Freundin", 1]]],
        [13, "Die Stadt gefällt ___.", "meiner Mutter", "La ciudad le gusta a mi mamá.", "gefallen", [["meine Mutter", 0], ["zu meiner Mutter", 12]]],
        [13, "Das Kind hört ___ zu.", "der Lehrerin", "El chico escucha a la maestra.", "zuhören", [["die Lehrerin", 0], ["zu der Lehrerin", 12]]],
        [13, "Sie heiratet ___.", "einen Arzt", "Se casa con un médico.", "heiraten", [["mit einem Arzt", 5], ["einem Arzt", 1]]],
        [13, "Ich sehe ___ jeden Tag.", "den Lehrer", "Veo al profesor todos los días.", "sehen", [["dem Lehrer", 1], ["zu dem Lehrer", 12]]],
        [13, "Wo ist er? Ich suche ___.", "meinen Sohn", "¿Dónde está? Busco a mi hijo.", "suchen", [["meinem Sohn", 1], ["zu meinem Sohn", 12]]],
        [22, "Ich warte ___.", "auf meinen Vater", "Espero a mi papá.", "warten", [["meinen Vater", 0], ["meinem Vater", 1]]],
        [22, "Ich denke oft ___.", "an dich", "Pienso mucho en vos.", "denken", [["in dich", 9], ["auf dich", 2]]],
        [22, "Ich träume ___.", "vom Meer", "Sueño con el mar.", "träumen", [["mit dem Meer", 5], ["an das Meer", 3]], "", ["von dem Meer"]],
        [22, "Er verliebt sich ___.", "in eine Ärztin", "Se enamora de una médica.", "sich verlieben", [["von einer Ärztin", 4], ["mit einer Ärztin", 5]]],
        [22, "Ich kümmere mich ___.", "um die Kinder", "Me ocupo de los chicos.", "sich kümmern", [["von den Kindern", 4], ["für die Kinder", 6]]],
        [22, "Er bittet ___.", "um Hilfe", "Pide ayuda.", "bitten", [["Hilfe", 0], ["für Hilfe", 6]]],
        [22, "Ich erinnere mich ___.", "an den Sommer", "Me acuerdo del verano.", "sich erinnern", [["von dem Sommer", 4], ["auf den Sommer", 2]]],
        [22, "Wir nehmen ___ teil.", "am Kurs", "Participamos en el curso.", "teilnehmen", [["im Kurs", 9], ["auf dem Kurs", 2]], "", ["an dem Kurs"]],
        [22, "Im Juli fahren wir weg. Ich freue mich ___.", "auf die Reise", "En julio nos vamos. Tengo ganas de que llegue el viaje.", "sich freuen", [["von der Reise", 4], ["an die Reise", 3]]],
        [22, "Alle lachen ___.", "über den Film", "Todos se ríen de la película.", "lachen", [["von dem Film", 4], ["auf den Film", 2]]],
        [22, "Das Kind hat Angst ___.", "vor dem Hund", "El chico le tiene miedo al perro.", "Angst haben", [["zu dem Hund", 12], ["von dem Hund", 4]]],
        [22, "Hier riecht es ___.", "nach Kaffee", "Acá huele a café.", "riechen", [["zu Kaffee", 12], ["von Kaffee", 4]]],
        [22, "Ich höre jetzt ___ auf.", "mit der Arbeit", "Ahora dejo de trabajar.", "aufhören", [["von der Arbeit", 4], ["die Arbeit", 0]]],
        [22, "Das hängt ___ ab.", "vom Wetter", "Eso depende del tiempo.", "abhängen", [["auf dem Wetter", 2], ["an dem Wetter", 3]], "", ["von dem Wetter"]],
        [22, "Ich spreche morgen ___.", "mit dem Chef", "Mañana hablo con el jefe.", "sprechen", [["zu dem Chef", 12], ["dem Chef", 1]]],
        [22, "Ich interessiere mich ___.", "für Politik", "Me intereso por la política.", "sich interessieren", [["um Politik", 8], ["in Politik", 9]]],
        [22, "Wir fangen ___ an.", "mit der Suppe", "Empezamos con la sopa.", "anfangen", [["von der Suppe", 4], ["an der Suppe", 3]]]
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
