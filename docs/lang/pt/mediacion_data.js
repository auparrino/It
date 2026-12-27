/* Mediación (js/mediacion.js): «Tu amiga no entendió: contale en castellano,
   en 2 frases, qué pasó».  Escrito a mano.  Una tarea opcional después de
   algunas lecturas de la historia de Martín (letture: {id: tarea}).

   Cada tarea: pide (lo que la amiga quiere saber, en castellano), claves
   [[lo que tiene que estar, [formas en castellano: comienzos de palabra; las
   de 3 letras o menos, palabra entera]]], need (cuántas claves alcanzan; por
   defecto todas menos una) y modelo (una versión posible, que tiene que
   pasar su propia corrección: tools/lib/test_mediacion.js).
   notEs: palabras que delatan que el texto quedó en portugués. */
(function (root) {
  "use strict";
  root.MEDIACION_DATA = {
    amiga: "Tu amiga",
    notEs: ["nao", "voce", "uma", "com", "muito", "muita", "ele", "ela", "eles", "elas", "isso", "isto", "tambem", "ainda",
            "hoje", "amanha", "ontem", "dele", "dela", "pra", "tem", "estou", "um", "uns", "na", "foi", "eu", "agora"],

    letture: {
      ep3: { pide: "¿Qué hicieron Bia y Martín el sábado?",
             claves: [["subieron a pie el Morro da Urca", ["a pie", "sendero", "morro", "urca", "mono", "camin"]],
                      ["el teleférico al Pan de Azúcar, las fotos", ["teleferico", "pan de azucar", "foto"]],
                      ["a la noche, samba en Lapa", ["lapa", "samba", "bail", "pis"]],
                      ["perdieron el subte y volvieron en taxi", ["taxi", "perdi", "subte", "metro"]]],
             modelo: "Bia y Martín subieron a pie el Morro da Urca, donde vieron monitos, y después tomaron el teleférico al Pan de Azúcar, donde Martín sacó más de cien fotos. A la noche fueron a Lapa a escuchar samba; Martín intentó bailar y pisó a todos, y como perdieron el último subte volvieron en taxi." },
      ep4: { pide: "¿Qué le contó Bia de cuando era chica?",
             claves: [["vivía cerca del mar", ["mar", "playa", "costa"]],
                      ["el papá era pescador", ["pescador", "pesca"]],
                      ["el papá trajo un perro mojado", ["perro", "garrincha"]],
                      ["Martín tiene una entrevista en Niterói", ["entrevista", "trabajo", "niteroi"]]],
             modelo: "Bia le contó a Martín que de chica vivía cerca del mar, que su papá era pescador y que un día volvió con un perro mojado, Garrincha, que se quedó quince años con ellos. Martín no le dijo nada, pero el lunes tiene una entrevista de trabajo justo en Niterói." },
      ep6: { pide: "¿Cómo le fue a Martín en la entrevista?",
             claves: [["todavía no sabe", ["no sabe", "todavia", "no se sabe"]],
                      ["le pidieron el currículum otra vez", ["curricul", "cv"]],
                      ["le contestan hasta el viernes", ["viernes"]],
                      ["festejan con pizza; la señora formal del barco", ["pizza", "festej", "formal"]]],
             modelo: "Martín salió de la entrevista y todavía no sabe cómo le fue: el director le pidió el currículum otra vez y le van a contestar hasta el viernes. Esta noche festejan igual con pizza, y en el barco de vuelta una señora de la empresa le habla de una forma muy formal." },
      ep7: { pide: "¿Qué le pasa a Martín con la propuesta?",
             claves: [["le ofrecen el puesto en Niterói", ["ofrec", "puesto", "trabajo", "niteroi"]],
                      ["está confundido: extrañaría su barrio", ["confund", "extran", "mud", "barrio", "santa teresa"]],
                      ["Bia aceptaría: ir en barco todos los días", ["acept", "barco", "barca", "ferry"]],
                      ["a la noche le escribe a su mamá", ["mama", "madre", "mensaje"]]],
             modelo: "A Martín le ofrecen el trabajo en Niterói, pero está confundido porque extrañaría la vida de Santa Teresa, a Bia y a sus amigos. Bia aceptaría enseguida y le dice que puede ir en barco todos los días; él no duerme y a las tres de la mañana le escribe a su mamá." }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = root.MEDIACION_DATA;
})(typeof window !== "undefined" ? window : globalThis);
