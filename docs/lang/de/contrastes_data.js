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
        { n: "Indikativ", op: "Dice que es así", es: "es así, lo digo yo", corto: "es así", aca: "se dice que es así, sin vueltas", vin: "hecho", week: 1, tiempo: 1 },
        { n: "Präteritum", op: "Cuenta que era así", es: "era así, y ya pasó", corto: "era así", aca: "se cuenta algo que ya pasó de verdad", vin: "ayer", week: 21, tiempo: 2 },
        { n: "Konjunktiv II", op: "Se lo imagina", es: "no es así: lo imagino, lo deseo o lo pido con cuidado", corto: "lo imagino", aca: "es algo imaginado, no real", vin: "sueno", week: 25 },
        { n: "Konjunktiv I", op: "Lo dijo otro", es: "lo dijo otro, y no me hago cargo", corto: "lo dijo otro", aca: "se repite lo que dijo otro", vin: "cita", week: 35 }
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
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
