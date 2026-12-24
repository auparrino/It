/*
 * El oído en la oración: dos oraciones que solo se distinguen por un sonido
 * (una consonante doble, el acento, gn o nn, sc o c).  Se escuchan sin ver el
 * texto y las dos son posibles: decide el oído, no el contexto.
 *
 * a y b: las oraciones; ea y eb: qué quiere decir cada una; son: el par;
 * why: qué hay que escuchar.  Lo controla tools/lib/check_expediente.js.
 */
(function (root) {
  "use strict";

  root.OIDO_DATA = [
    { id: "oi-01", week: 3, a: "C'è un capello sul divano.", b: "C'è un cappello sul divano.",
      ea: "Hay un pelo en el sillón.", eb: "Hay un sombrero en el sillón.", son: "capello / cappello",
      why: "En *cappello* la *p* dura el doble: la voz se frena antes de soltarla." },
    { id: "oi-02", week: 3, a: "Che bella casa!", b: "Che bella cassa!",
      ea: "¡Qué linda casa!", eb: "¡Qué linda caja!", son: "casa / cassa",
      why: "En *cassa* la *s* es larga y la *a* de adelante, corta." },
    { id: "oi-03", week: 4, a: "La gonna di Carla è rosa.", b: "La gonna di Carla è rossa.",
      ea: "La pollera de Carla es rosa.", eb: "La pollera de Carla es roja.", son: "rosa / rossa",
      why: "En *rossa* la *s* es larga y la *o*, corta y cortada." },
    { id: "oi-04", week: 4, a: "È una bella sera.", b: "È una bella serra.",
      ea: "Es una linda noche.", eb: "Es un lindo invernadero.", son: "sera / serra",
      why: "*Sera* tiene una *r* de un solo golpe; en *serra* la *r* vibra, como en «sierra»." },
    { id: "oi-05", week: 5, a: "Cerco una pala.", b: "Cerco una palla.",
      ea: "Busco una pala.", eb: "Busco una pelota.", son: "pala / palla",
      why: "En *palla* la *l* se estira. No es la «ll» del castellano." },
    { id: "oi-06", week: 5, a: "Conto i fili.", b: "Conto i figli.",
      ea: "Cuento los hilos.", eb: "Cuento a los hijos.", son: "fili / figli",
      why: "En *figli* la lengua se aplasta contra el paladar; en *fili* la *l* es la nuestra." },
    { id: "oi-07", week: 6, a: "Che sonno!", b: "Che sogno!",
      ea: "¡Qué sueño que tengo!", eb: "¡Qué sueño que tuve!", son: "sonno / sogno",
      why: "*Sonno* tiene una *n* larga; *sogno*, una «ñ». Las ganas de dormir y lo que se sueña." },
    { id: "oi-08", week: 7, a: "È il nono della famiglia.", b: "È il nonno della famiglia.",
      ea: "Es el noveno de la familia.", eb: "Es el abuelo de la familia.", son: "nono / nonno",
      why: "En *nonno* la segunda *n* dura el doble." },
    { id: "oi-09", week: 9, a: "La copia è perfetta.", b: "La coppia è perfetta.",
      ea: "La copia es perfecta.", eb: "La pareja es perfecta.", son: "copia / coppia",
      why: "En *coppia* hay un silencio cortito antes de soltar la *p*." },
    { id: "oi-10", week: 11, a: "Ha comprato due pesci.", b: "Ha comprato due pezzi.",
      ea: "Compró dos pescados.", eb: "Compró dos piezas.", son: "pesci / pezzi",
      why: "*Sci* es como pedir silencio, «shhh»; *zzi* arranca con una *t*: «ttsi»." },
    { id: "oi-11", week: 11, a: "È stata una cena perfetta.", b: "È stata una scena perfetta.",
      ea: "Fue una cena perfecta.", eb: "Fue una escena perfecta.", son: "cena / scena",
      why: "*Ce* suena «che»; *sce* suena «she», sin golpe al principio." },
    { id: "oi-12", week: 11, a: "Il papa è arrivato.", b: "Il papà è arrivato.",
      ea: "Llegó el papa.", eb: "Llegó el papá.", son: "papa / papà",
      why: "Solo cambia el acento: *pàpa* o *papà*." },
    { id: "oi-13", week: 11, a: "Non ha trovato la pena giusta.", b: "Non ha trovato la penna giusta.",
      ea: "No encontró la pena justa.", eb: "No encontró la lapicera justa.", son: "pena / penna",
      why: "En *penna* la *n* es larga y la *e*, corta." },
    { id: "oi-14", week: 12, a: "Guarda quante bacche!", b: "Guarda quante vacche!",
      ea: "¡Mirá cuántas bayas!", eb: "¡Mirá cuántas vacas!", son: "bacche / vacche",
      why: "La *b* junta los labios; la *v* apoya los dientes en el labio y suena como un zumbido." },
    { id: "oi-15", week: 17, a: "Questo è il nostro camino.", b: "Questo è il nostro cammino.",
      ea: "Este es nuestro hogar a leña.", eb: "Este es nuestro camino.", son: "camino / cammino",
      why: "En *cammino* la *m* es larga. El «camino» del castellano es el de la *m* doble." },
    { id: "oi-16", week: 18, a: "Che passo!", b: "Che pazzo!",
      ea: "¡Qué paso, qué ritmo!", eb: "¡Qué loco!", son: "passo / pazzo",
      why: "*Ss* es una *s* larga, sin corte; *zz* frena y sale como «ts»." },
    { id: "oi-17", week: 20, a: "Verremo volentieri.", b: "Verremmo volentieri.",
      ea: "Vamos a ir con gusto.", eb: "Iríamos con gusto.", son: "verremo / verremmo",
      why: "Con *m* larga es condicional; con una sola, futuro. Una promesa o una excusa." },
    { id: "oi-18", week: 20, a: "Per loro venderemo la casa.", b: "Per loro venderemmo la casa.",
      ea: "Por ellos vamos a vender la casa.", eb: "Por ellos venderíamos la casa.", son: "venderemo / venderemmo",
      why: "*-remo*, futuro: es un hecho. *-remmo*, con *m* larga, condicional: es un decir." },
    { id: "oi-19", week: 37, a: "Beve tutto il vino.", b: "Bevve tutto il vino.",
      ea: "Se toma todo el vino.", eb: "Se tomó todo el vino.", son: "beve / bevve",
      why: "En *bevve* la *v* se sostiene: es el passato remoto." },
    { id: "oi-20", week: 37, a: "Compro la casa dei nonni.", b: "Comprò la casa dei nonni.",
      ea: "Compro la casa de los abuelos.", eb: "Compró la casa de los abuelos.", son: "compro / comprò",
      why: "El golpe al principio es *io*, hoy; el golpe al final es *lui* o *lei*, en el pasado." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
