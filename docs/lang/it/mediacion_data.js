/* Mediación (js/mediacion.js): «Tu amiga no entendió: contale en castellano,
   en 2 frases, qué pasó».  Escrito a mano.  Una tarea opcional después de
   algunas lecturas de la historia de Martín (letture: {id: tarea}).

   Cada tarea: pide (lo que la amiga quiere saber, en castellano), claves
   [[lo que tiene que estar, [formas en castellano: comienzos de palabra; las
   de 3 letras o menos, palabra entera]]], need (cuántas claves alcanzan; por
   defecto todas menos una) y modelo (una versión posible, que tiene que
   pasar su propia corrección: tools/lib/test_mediacion.js).
   notEs: palabras que delatan que el texto quedó en italiano (sin «che»,
   que en castellano rioplatense es de todos los días). */
(function (root) {
  "use strict";
  root.MEDIACION_DATA = {
    amiga: "Tu amiga",
    notEs: ["il", "della", "dello", "degli", "delle", "nella", "non", "abbiamo", "hanno", "fatto", "stato", "gli", "anche", "molto",
            "questo", "questa", "oggi", "domani", "stasera", "perche", "allora", "dove", "quando", "poi", "ancora", "ho", "ma"],

    letture: {
      ep4: { pide: "¿Cómo les fue a Martín y Giulia en Florencia?",
             claves: [["fueron a Florencia en tren", ["florencia", "firenze", "tren"]],
                      ["visitaron el Duomo y el Ponte Vecchio", ["duomo", "catedral", "ponte", "puente"]],
                      ["comieron un bife enorme", ["bife", "bistec", "carne", "abuela", "trattoria"]],
                      ["perdieron el tren y volvieron a medianoche", ["perdi", "medianoche", "tarde"]]],
             modelo: "Martín y Giulia fueron el sábado a Florencia en tren: vieron el Duomo y el Ponte Vecchio y comieron un bife enorme, que para Martín fue el mejor de su vida. Perdieron el tren de las seis y volvieron a medianoche, cansados pero contentos." },
      ep5: { pide: "¿Qué le contó Giulia de cuando era chica?",
             claves: [["vivía cerca del mar", ["mar", "playa", "costa"]],
                      ["el papá era pescador", ["pescador", "pesca"]],
                      ["la mamá cocinaba para todos", ["mama", "madre", "cocin", "veinte", "20"]],
                      ["el papá trajo un perro mojado", ["perro", "toto"]]],
             modelo: "Giulia le contó a Martín que de chica vivía cerca del mar, que su papá era pescador y que su mamá cocinaba para todo el barrio. Un día su papá volvió sin pescado pero con un perro mojado, Totò, que se quedó quince años con ellos." },
      ep7: { pide: "¿Cómo le fue a Martín en la entrevista?",
             claves: [["todavía no sabe", ["no sabe", "todavia", "no se sabe"]],
                      ["le pidieron el currículum otra vez", ["curricul", "cv"]],
                      ["le contestan antes del viernes", ["viernes"]],
                      ["festejan igual, con pizza", ["pizza", "festej"]]],
             modelo: "Martín salió de la entrevista y todavía no sabe cómo le fue: le hicieron muchas preguntas y el director le pidió el currículum otra vez. Le van a contestar antes del viernes, pero esta noche festejan igual: Giulia le lleva pizza y él le pide dos." },
      ep8: { pide: "¿Qué le pasa a Martín con la respuesta de la empresa?",
             claves: [["le ofrecieron el puesto en Módena", ["ofrec", "puesto", "trabajo", "modena"]],
                      ["está confundido: no quiere dejar Bologna", ["confund", "dejar", "mud", "extran", "bologna"]],
                      ["Giulia aceptaría y viajaría en tren", ["acept", "tren", "viaj"]],
                      ["a la noche le escribe a su mamá", ["mama", "madre", "mensaje"]]],
             modelo: "A Martín le ofrecieron el trabajo en Módena, pero está confundido porque tendría que dejar Bologna, a Giulia y a sus amigos. Giulia le dice que acepte y viaje en tren; él no duerme y a las tres de la mañana le escribe a su mamá." }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = root.MEDIACION_DATA;
})(typeof window !== "undefined" ? window : globalThis);
