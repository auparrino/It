/*
 * El oído en la oración: dos oraciones que existen y que cambian de sentido
 * por un solo sonido.  Se escuchan sin ver el texto; el contexto no decide.
 *
 * { id, week, a, b: las dos oraciones, ea, eb: qué quieren decir, son: el
 * contraste, why: qué escuchar }.  Lo controla tools/lib/check_expediente.js.
 */
(function (root) {
  "use strict";

  root.OIDO_DATA = [
    { id: "oi-01", week: 2, a: "Er kommt aus Essen.", b: "Er kommt aus Hessen.", ea: "Es de Essen (la ciudad).", eb: "Es de Hesse (la región).",
      son: "Essen / Hessen", why: "La *h* alemana se oye: es un soplo de aire antes de la vocal. Sin *h*, la vocal arranca con un golpecito seco." },
    { id: "oi-02", week: 7, a: "Wir kennen das.", b: "Wir können das.", ea: "Eso lo conocemos.", eb: "Eso lo sabemos hacer.",
      son: "kennen / können", why: "*ö*: decí «e» y redondeá los labios sin mover la lengua. En *kennen* los labios quedan estirados." },
    { id: "oi-03", week: 7, a: "Ist das Eis?", b: "Ist das heiß?", ea: "¿Eso es hielo (o helado)?", eb: "¿Eso está caliente?",
      son: "Eis / heiß", why: "El soplo de la *h* es toda la diferencia: lo demás suena igual." },
    { id: "oi-04", week: 9, a: "Wir singen.", b: "Wir sinken.", ea: "Cantamos.", eb: "Nos hundimos.",
      son: "singen / sinken", why: "En *singen* no se oye ninguna g: es una n de «tango», larga. En *sinken* hay una k clara." },
    { id: "oi-05", week: 10, a: "Das ist mein Wein.", b: "Das ist mein Bein.", ea: "Ése es mi vino.", eb: "Ésa es mi pierna.",
      son: "Wein / Bein", why: "La *w* vibra con los dientes sobre el labio; la *b* junta los dos labios y explota. En castellano las mezclamos." },
    { id: "oi-06", week: 10, a: "Die Miete ist wichtig.", b: "Die Mitte ist wichtig.", ea: "El alquiler es importante.", eb: "El centro es importante.",
      son: "Miete / Mitte", why: "*ie* es una i larga y tensa; la *i* de *Mitte*, cortita y más abierta, casi una e." },
    { id: "oi-07", week: 11, a: "Er hat vier Bücher bezahlt.", b: "Er hat für Bücher bezahlt.", ea: "Pagó cuatro libros.", eb: "Pagó por unos libros.",
      son: "vier / für", why: "Las dos empiezan con f. En *für* los labios se adelantan, como para silbar; en *vier*, sonrisa." },
    { id: "oi-08", week: 12, a: "Ich muss noch packen.", b: "Ich muss noch backen.", ea: "Todavía tengo que armar la valija.", eb: "Todavía tengo que hornear.",
      son: "packen / backen", why: "La *p* alemana suelta un soplido de aire. La *b* no, y por eso se parece a nuestra p." },
    { id: "oi-09", week: 12, a: "Hier gibt es nur Felder.", b: "Hier gibt es nur Wälder.", ea: "Acá hay solo campos.", eb: "Acá hay solo bosques.",
      son: "Felder / Wälder", why: "La *f* es puro aire; la *w* es lo mismo con voz: vibra. La vocal (*e*, *ä*) suena igual." },
    { id: "oi-10", week: 14, a: "Die Katze springt auf den Tisch.", b: "Die Katze springt auf dem Tisch.", ea: "La gata salta a la mesa.", eb: "La gata está saltando arriba de la mesa.",
      son: "den / dem", why: "Adónde o dónde, y solo cambia la última letra: en *dem* se cierran los labios." },
    { id: "oi-11", week: 14, a: "Das Mädchen sieht den Koffer.", b: "Das Mädchen zieht den Koffer.", ea: "La chica ve la valija.", eb: "La chica arrastra la valija.",
      son: "sieht / zieht", why: "La *z* es «ts», de golpe. La *s* antes de vocal zumba, como una abeja." },
    { id: "oi-12", week: 14, a: "Die Fische schlafen noch.", b: "Die Fischer schlafen noch.", ea: "Los peces todavía duermen.", eb: "Los pescadores todavía duermen.",
      son: "Fische / Fischer", why: "La *-e* final es una e apagada; *-er* suena casi como una a: «físha»." },
    { id: "oi-13", week: 15, a: "Kennst du die Tochter?", b: "Kennst du die Töchter?", ea: "¿Conocés a la hija?", eb: "¿Conocés a las hijas?",
      son: "Tochter / Töchter", why: "La diéresis hace el plural. Fijate también en la *ch*: raspa atrás después de *o*, y se adelanta después de *ö*." },
    { id: "oi-14", week: 15, a: "Wir suchen die Hüte.", b: "Wir suchen die Hütte.", ea: "Buscamos los sombreros.", eb: "Buscamos la cabaña.",
      son: "Hüte / Hütte", why: "Una sola *t*: la *ü* es larga. Doble *t*: la *ü* es corta, y la palabra pasa rápido." },
    { id: "oi-15", week: 16, a: "Es ist schon warm.", b: "Es ist schön warm.", ea: "Ya hace calor.", eb: "Hace un calorcito lindo.",
      son: "schon / schön", why: "Las dos vocales son largas y redondas: la *o* suena atrás; la *ö*, adelante, como una «e» con labios de «o»." },
    { id: "oi-16", week: 17, a: "Die Kinder müssen noch spielen.", b: "Die Kinder müssen noch spülen.", ea: "Los chicos todavía tienen que jugar.", eb: "Los chicos todavía tienen que lavar los platos.",
      son: "spielen / spülen", why: "Misma lengua, distintos labios: estirados en *ie*, adelantados en *ü*." },
    { id: "oi-17", week: 19, a: "Das ist aber eine schöne Kirche!", b: "Das ist aber eine schöne Kirsche!", ea: "¡Qué linda iglesia!", eb: "¡Qué linda cereza!",
      son: "Kirche / Kirsche", why: "La *ch* después de *r* es suave y fina, como la g de «gente» dicha con una sonrisa; *sch* es más grave, «sh»." },
    { id: "oi-18", week: 21, a: "Sie bleiben zwei Wochen.", b: "Sie blieben zwei Wochen.", ea: "Se quedan dos semanas.", eb: "Se quedaron dos semanas.",
      son: "bleiben / blieben", why: "*ei* suena «ai»; *ie*, una i larga. Presente o pasado, solo por la vocal." },
    { id: "oi-19", week: 25, a: "Wir hatten mehr Zeit.", b: "Wir hätten mehr Zeit.", ea: "Teníamos más tiempo.", eb: "Tendríamos más tiempo.",
      son: "hatten / hätten", why: "La *a* es abierta; la *ä* de *hätten*, una e corta. La diéresis separa lo que pasó de lo que se imagina." },
    { id: "oi-20", week: 25, a: "Ich musste mehr arbeiten.", b: "Ich müsste mehr arbeiten.", ea: "Tuve que trabajar más.", eb: "Tendría que trabajar más.",
      son: "musste / müsste", why: "La *u* se hace atrás; para la *ü*, los mismos labios y la lengua adelante, en la i." },
    { id: "oi-21", week: 26, a: "Das war die Höhle.", b: "Das war die Hölle.", ea: "Ésa era la cueva.", eb: "Eso fue el infierno.",
      son: "Höhle / Hölle", why: "La *h* del medio no suena: alarga la *ö*. La doble *l* la hace corta y más abierta." },
    { id: "oi-22", week: 28, a: "Ich kann das nicht lesen.", b: "Ich kann das nicht lösen.", ea: "No lo puedo leer.", eb: "No lo puedo resolver.",
      son: "lesen / lösen", why: "La misma e larga: con los labios estirados, *lesen*; redondeados, *lösen*." },
    { id: "oi-23", week: 31, a: "Hier müssen Sie drucken.", b: "Hier müssen Sie drücken.", ea: "Acá tiene que imprimir.", eb: "Acá tiene que apretar.",
      son: "drucken / drücken", why: "*u* corta atrás; *ü* corta adelante, cerca de una i con los labios en punta." },
    { id: "oi-24", week: 37, a: "Er durfte das wissen.", b: "Er dürfte das wissen.", ea: "Tenía permiso para saberlo.", eb: "Seguramente lo sabe.",
      son: "durfte / dürfte", why: "*u* es permiso, y pasado; *ü* es una suposición de ahora. Escuchá si la vocal suena atrás o adelante." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
