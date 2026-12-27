/* Mediación (js/mediacion.js): «Tu amiga no entendió: contale en castellano,
   en 2 frases, qué pasó».  Escrito a mano.  Una tarea opcional después de
   cada episodio de Ράδιο Λιμάνι (radio: {semana: tarea}) y de cuatro
   lecturas largas (letture: {id: tarea}).

   Cada tarea: pide (lo que la amiga quiere saber, en castellano), claves
   [[lo que tiene que estar, [formas en castellano: comienzos de palabra; las
   de 3 letras o menos, palabra entera]]], need (cuántas claves alcanzan; por
   defecto todas menos una) y modelo (una versión posible, que tiene que
   pasar su propia corrección: tools/lib/test_mediacion.js).
   letras: el alfabeto de la lengua meta.  Una palabra con esas letras quedó
   sin pasar al castellano.  notEs: lo mismo, escrito con nuestras letras. */
(function (root) {
  "use strict";
  root.MEDIACION_DATA = {
    amiga: "Tu amiga",
    letras: "\u0370-\u03ff\u1f00-\u1fff",
    notEs: ["einai", "kai", "tha", "stin", "ston", "tora", "giati", "omos", "poly", "mou", "sou", "exei", "echei", "thelo", "xero", "tis"],

    letture: {
      "l-27": { pide: "¿Qué tenía de raro el cuaderno de la abuela y qué hizo la nieta con él?",
                claves: [["las recetas no tenían ni un número", ["numero", "cantidad", "medida", "gramos", "minutos"]],
                         ["la nieta las sacó de la memoria", ["memoria", "record", "acord", "descubr", "reconstru", "frase"]],
                         ["no quiso que lo publicaran", ["public", "libro", "editar"]],
                         ["empezó el suyo, con su hija en la cocina", ["hija", "propio", "su cuaderno", "el suyo", "otro cuaderno"]]],
                modelo: "Eran recetas de cocina, pero sin un solo número, así que Danai, la nieta, las fue sacando de la memoria: el aceite, por ejemplo, lo midió con la frase que decía la abuela mientras lo echaba. No quiso que lo publicaran, y ahora escribe su propio cuaderno, con su hija de nueve años ayudándola en la cocina." },
      "l-29": { pide: "¿Quién es Mijalis y qué está arreglando?",
                claves: [["hace barcos de madera, en el último taller de la isla", ["madera", "ultimo", "astillero"]],
                         ["en los noventa rompieron miles", ["destru", "romp", "noventa", "90", "topadora", "miles"]],
                         ["arregla uno que había hecho su padre", ["padre", "papa", "salvo"]],
                         ["lo ayudan los chicos de la escuela", ["chicos", "alumnos", "nenes", "ninos", "escuela"]]],
                modelo: "Mijalis tiene 74 años y el último taller de barcos de madera de la isla, porque en los noventa las topadoras rompieron miles en toda Grecia. Ahora arregla uno que se salvó, que había hecho su padre y que es de la escuela: lo ayudan los chicos, los sábados, y en septiembre vuelve al mar." },
      "l-31": { pide: "¿Cómo se conocieron los padres del que cuenta, según el padre y según la madre?",
                claves: [["bajo un toldo, por la lluvia", ["lluvia", "llov", "toldo"]],
                         ["para el padre, sin esa lluvia él no existiría", ["existir", "nacid", "no estaria"]],
                         ["la madre dice que ya había parado", ["paro", "parado", "ya no llov", "media hora"]],
                         ["ella abrió el paraguas porque quiso", ["abrio", "paraguas", "a proposito", "quiso", "queria"]],
                         ["él no se lo contó al padre", ["no se lo", "secreto", "no le dijo", "no le cont"]]],
                need: 3,
                modelo: "El padre cuenta siempre que se conocieron bajo un toldo, por la lluvia, y que sin ella su hijo no existiría. La madre dice que ya había parado hacía media hora: él seguía ahí mirándola y ella abrió otra vez el paraguas a propósito. El hijo no se lo dijo al padre." },
      "l-33": { pide: "¿Por qué la señora Evgenía compraba dos asientos y qué pasó esta vez?",
                claves: [["el otro era el de su marido", ["marido", "esposo"]],
                         ["él murió hace casi dos años", ["murio", "muert", "dos anos", "viuda", "fallec"]],
                         ["en el tren iba parada una embarazada", ["embaraz"]],
                         ["le dio la ventanilla y compartieron el sándwich", ["ventanilla", "sandwich", "sanguche", "compart", "le dio", "sentar"]]],
                modelo: "Compraba también el asiento de su marido, que hacía ese viaje todos los viernes y murió hace casi dos años. Esta vez vio que una embarazada iba parada: le dio la ventanilla, se sentó ella en el lugar de él y compartieron el sándwich, y desde entonces deja un asiento libre para cualquiera que tenga hambre." }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = root.MEDIACION_DATA;
})(typeof window !== "undefined" ? window : globalThis);
