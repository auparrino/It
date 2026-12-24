/* Enigmas del alemán (docs/js/enigmas.js; los controla tools/lib/check_enigmas.js). */
(function (root) {
  "use strict";
  root.ENIGMAS_DATA = [
    { id: "en-01", tipo: "camino", week: 21, emoji: "🌲", title: "Sieben Pinien", es: "Siete pinos", meta: "⚓",
      intro: "Banyuls, sur de Francia, octubre de 1940. Paul, un tipógrafo de Leipzig, y su mujer Martha tienen que cruzar a España antes de que los encuentre la Gestapo. La mujer que guía a los refugiados tiene fiebre y no puede ir. Les da un papel con las indicaciones que a ella le dio el intendente. Vos llevás el papel.",
      q: "¿Llegan a Portbou?",
      papel: { tipo: "Der Zettel",
        text: "Um fünf Uhr gehen die Arbeiter in den Weinberg. Gehen Sie nicht vor ihnen los und auch nicht nach ihnen. Sprechen Sie mit niemandem.\nNach dem letzten Haus kommt eine leere Hütte. Gehen Sie rechts an ihr vorbei. Auf dem richtigen Weg sehen Sie nie eine Straße.\nNach der Lichtung gibt es zwei Wege. Der obere ist breit und leicht. Der untere ist schlecht, aber von oben sieht man ihn nicht.\nAuf dem Plateau stehen sieben Pinien. Gehen Sie nicht zu ihnen, denn sie müssen rechts bleiben. Sonst kommen Sie zu weit nach Norden.\nDann geht es durch einen steilen Weinberg nach oben. Oben sehen Sie das Meer auf beiden Seiten. Dann sind Sie schon in Spanien.\nUnten liegt Portbou. Gehen Sie erst zum Bahnhof, wenn Sie den Stempel haben. Viel Glück!",
        gloss: { "Weinberg": "viñedo", "niemandem": "nadie", "Hütte": "cabaña", "leere": "vacía", "Lichtung": "claro del bosque", "obere": "de arriba", "untere": "de abajo", "breit": "ancho", "leicht": "fácil", "beiden": "los dos", "Plateau": "meseta", "Pinien": "pinos", "Sonst": "si no", "steilen": "empinado", "Seiten": "lados", "Stempel": "sello", "Norden": "norte" } },
      cruces: [
        { e: "🏘️", t: "Las cinco de la mañana", text: "Es ist dunkel. Zwanzig Arbeiter gehen mit Körben durch das Dorf.", gloss: { "Körben": "canastos", "dunkel": "oscuro" },
          o: [{ t: "Salir ya, antes de que lleguen", text: "Die Straße ist leer. Ein Hund bellt, und ein Fenster geht auf. Eine Frau sieht Sie an.", gloss: { "bellt": "ladra", "leer": "vacía" }, dos: { text: "Die Frau ruft ins Haus: «Komm mal! Wer sind die zwei?»", gloss: {} } },
              { t: "Meterse entre ellos", ok: 1, text: "Niemand sieht Sie an. Ein Mann gibt Ihnen einen Korb.", gloss: { "Niemand": "nadie", "Korb": "canasto" } },
              { t: "Dejarlos pasar y salir después", text: "Die Arbeiter sind schon weit weg. Jetzt hört man nur Ihre Schritte.", gloss: { "hört": "oír", "Schritte": "pasos" }, dos: { text: "Ein Polizist steht an der Ecke und raucht. Er sieht auf die Uhr.", gloss: { "Ecke": "esquina" } } }] },
        { e: "🛖", t: "La cabaña", text: "Die Hütte steht in der Mitte, und der Weg teilt sich.", gloss: { "Hütte": "cabaña", "Mitte": "medio", "teilt": "dividirse" },
          o: [{ t: "Pasar dejando la cabaña a tu izquierda", ok: 1, text: "Der Weg ist schmal und geht nach oben. Sie hören nur die Vögel.", gloss: { "schmal": "angosto", "hören": "oír", "Vögel": "pájaros" } },
              { t: "Pasar dejando la cabaña a tu derecha", text: "Nach zehn Minuten sehen Sie Lichter. Vor Ihnen ist eine breite Straße. Ein Auto kommt.", gloss: { "Lichter": "luces", "breite": "ancha" }, dos: { text: "Auf dem Schild steht: «Polizei, 100 m».", gloss: { "Schild": "cartel" } } }] },
        { e: "🌿", t: "El claro del bosque", text: "Das Gras ist nass. Martha braucht eine Pause. Dann sehen Sie die zwei Wege.", gloss: { "Gras": "pasto", "nass": "mojado", "Pause": "descanso" },
          o: [{ t: "Tomar el de arriba", text: "Der Weg ist wirklich leicht. Auf dem Boden liegen Zigaretten. Eine ist noch warm.", gloss: { "wirklich": "de verdad", "leicht": "fácil", "Boden": "suelo", "Zigaretten": "cigarrillos" }, dos: { text: "Vor Ihnen sprechen Männer. Einer lacht und sagt: «Hier kommt heute keiner mehr.»", gloss: { "keiner": "nadie" } } },
              { t: "Tomar el de abajo", ok: 1, text: "Überall sind Steine. Über Ihnen sprechen Männer. Dann ist es wieder still.", gloss: { "Überall": "por todos lados", "Steine": "piedras", "wieder": "otra vez", "still": "en silencio" } }] },
        { e: "🌲", t: "Los siete pinos", text: "Es ist neun Uhr, und die Sonne scheint. Vor Ihnen stehen die Pinien.", gloss: { "scheint": "brillar", "Pinien": "pinos" },
          o: [{ t: "Pasar por la derecha de los pinos", text: "Der Weg ist schön. Um zehn haben Sie die Sonne im Rücken.", gloss: { "Rücken": "espalda" }, dos: { text: "Unten liegt ein Dorf mit einer französischen Fahne. Sie kennen das Dorf: Es ist Banyuls.", gloss: { "französischen": "francesa", "Fahne": "bandera" } } },
              { t: "Pasar por la izquierda de los pinos", ok: 1, text: "Die Sonne scheint Ihnen ins Gesicht. Dann kommt der Weinberg, und er ist sehr steil. Oben bleibt Paul stehen. Links ist das Meer, und rechts ist das Meer.", gloss: { "scheint": "brillar", "Gesicht": "cara", "Weinberg": "viñedo", "steil": "empinado" } }] },
        { e: "🚉", t: "Portbou", text: "Es ist zwei Uhr. Sie sehen die Kirche, den Bahnhof und den Grenzposten. Um drei fährt ein Zug nach Barcelona.", gloss: { "Kirche": "iglesia", "Grenzposten": "puesto de frontera" },
          o: [{ t: "Ir primero al puesto de frontera", ok: 1, text: "Der Beamte sieht die Papiere lange an. Dann nimmt er den Stempel.", gloss: { "Beamte": "funcionario", "Stempel": "sello", "Papiere": "papeles" } },
              { t: "Ir primero a la estación, a sacar los pasajes", text: "Der Mann am Schalter fragt leise: «Haben Sie den Stempel?» Hinter Ihnen steht ein Polizist.", gloss: { "Schalter": "ventanilla", "Stempel": "sello", "leise": "en voz baja" }, dos: { text: "Der Polizist sagt: «Ihre Papiere, bitte.»", gloss: { "Papiere": "papeles" } } }] }
      ],
      trampas: [
        ["nicht vor ihnen… und auch nicht nach ihnen", "Ni antes ni después: **con** ellos. El que huye sale primero, y a las cinco de la mañana lo mira todo el mundo."],
        ["rechts an ihr vorbei", "Pasar por el lado derecho **de ella**: la cabaña queda a tu izquierda. No es «a la derecha, la cabaña»."],
        ["von oben sieht man ihn nicht", "*ihn* es el de abajo: desde arriba, a **ése** no se lo ve. El ancho y fácil es el que está vigilado."],
        ["denn sie müssen rechts bleiben", "Con minúscula, *sie* son **los pinos**: ellos tienen que quedar a la derecha. *Sie*, con mayúscula, sería usted. Una letra, y es lo contrario."],
        ["erst zum Bahnhof, wenn…", "*erst… wenn* es «**recién** cuando»: a la estación, con el sello ya puesto. No es «primero a la estación»."]
      ],
      fin: { t: "Llegaron",
        p: "El camino es de verdad. Lo dibujó de memoria Vincent Azéma, el intendente socialista de Banyuls, y Lisa Fittko lo hizo por primera vez a fines de septiembre de 1940 con un hombre enfermo del corazón que se paraba un minuto cada diez y no soltaba un portafolio negro: Walter Benjamin. A él le negaron la entrada en Portbou, y murió ahí. Durante meses, Lisa y Hans Fittko siguieron cruzando gente." },
      real: "Del relato de Lisa Fittko son la cabaña vacía, los siete pinos que «tienen que quedar a la derecha», el viñedo empinado, salir a las cinco mezclados con los viñateros, el camino vigilado por arriba y el escondido por abajo, el mar de los dos lados y el sello. Paul y Martha, la fiebre, el papel escrito, el cigarrillo y el tren de las tres son inventados.",
      src: [["Lisa Fittko (Wikipedia)", "https://de.wikipedia.org/wiki/Lisa_Fittko"], ["Walter Benjamin (Wikipedia)", "https://de.wikipedia.org/wiki/Walter_Benjamin"]] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
