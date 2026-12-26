/* Mediación (js/mediacion.js): «Tu amiga no entendió: contale en castellano,
   en 2 frases, qué pasó».  Escrito a mano.  Una tarea opcional después de
   cada episodio de Radio Kastanie (radio: {semana: tarea}) y de cuatro
   lecturas largas (letture: {id: tarea}).

   Cada tarea: pide (lo que la amiga quiere saber, en castellano), claves
   [[lo que tiene que estar, [formas en castellano: comienzos de palabra; las
   de 3 letras o menos, palabra entera]]], need (cuántas claves alcanzan; por
   defecto todas menos una) y modelo (una versión posible, que tiene que
   pasar su propia corrección: tools/lib/test_mediacion.js).
   notEs: palabras que delatan que el texto quedó en alemán, ya sin diéresis.
   No están «den» ni «da», que en castellano existen, ni «von», que va en
   los apellidos. */
(function (root) {
  "use strict";
  root.MEDIACION_DATA = {
    amiga: "Tu amiga",
    notEs: ["ich", "und", "der", "die", "das", "dem", "ist", "sind", "war", "nicht", "kein", "ein", "eine", "einen", "wir", "sie",
            "hat", "habe", "haben", "auf", "mit", "fur", "auch", "aber", "wenn", "dann", "heute", "noch", "sehr", "wie", "was"],

    letture: {
      "l-29": { pide: "¿Qué piensa el que escribe de que su sobrina no vaya a la universidad?",
                claves: [["la sobrina aprende carpintería", ["carpinter"]],
                         ["la familia compadece a la madre", ["lastima", "pena", "familia", "compadec", "tia"]],
                         ["la universidad no es el único camino: faltan oficios", ["oficio", "unico camino", "faltan", "abandon", "dejan"]],
                         ["la mesa que hizo ella no se mueve", ["mesa"]]],
                modelo: "Le parece muy bien: la sobrina tiene notas buenísimas y aprende carpintería, y la familia compadece a la madre, pero él dice que faltan personas con oficio y que muchos dejan la carrera por la mitad. Escribe en una mesa que hizo ella, y no se mueve ni un poco." },
      "l-31": { pide: "¿Qué le pasaba al lavarropas y cómo se arregló?",
                claves: [["el lavarropas se paró", ["lavarropas", "lavadora"]],
                         ["el técnico quería cambiar la bomba, por 312 euros", ["tecnico", "bomba", "312", "presupuesto"]],
                         ["el vecino limpió el filtro", ["vecino", "filtro"]],
                         ["anduvo, pero los 79 euros los pagó igual", ["anduvo", "volvio a", "79", "pagar", "pago"]]],
                modelo: "El lavarropas se paró a mitad del lavado y el técnico dijo que había que cambiar la bomba, por 312 euros. Al final el vecino le limpió el filtro, que el dueño ni sabía que existía, y anduvo, pero los 79 euros del presupuesto hubo que pagarlos igual." },
      "l-33": { pide: "¿Qué encontró el sereno del museo y qué hizo?",
                claves: [["es sereno en un museo desde hace 31 años", ["sereno", "guardia", "vigilante", "cuidador", "museo"]],
                         ["una nena le dejó una notita a la mujer de un cuadro", ["nena", "alumna", "notita", "papelito", "nota"]],
                         ["la nena vio que la mujer del cuadro está triste", ["trist", "mala noticia", "no viene", "no va a venir"]],
                         ["él le contestó y no lo anotó", ["contest", "respond", "respuesta", "mintio", "no anoto", "sin novedad"]]],
                modelo: "El sereno de un museo encontró una notita que una nena de quinto le había dejado a la mujer de un cuadro que lee una carta: se dio cuenta de que está triste, algo que él no había visto en treinta y un años. Le contestó atrás del papel, lo dejó en el mismo lugar y en el informe puso que no había pasado nada." },
      "l-37": { pide: "¿Quién se llevó el violín y por qué?",
                claves: [["desapareció un violín muy caro", ["violin"]],
                         ["en el estuche había un libro de cocina", ["libro", "receta"]],
                         ["fue Frau Berger, que trabaja en la casa", ["berger", "ama de llaves", "empleada", "mucama", "trabaja en la casa"]],
                         ["lo llevó a arreglar, y lo pagó ella", ["arregl", "repar", "luthier", "rajadura"]]],
                modelo: "Se lo llevó Frau Berger, la empleada de la casa, que dejó en el estuche un libro de recetas para que no se notara el peso. No lo robó: el violín tenía una rajadura, el dueño no le hacía caso y ella lo mandó a arreglar con su plata, porque la señora, que murió, se lo tocaba todas las noches." }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = root.MEDIACION_DATA;
})(typeof window !== "undefined" ? window : globalThis);
