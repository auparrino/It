/*
 * Las lecturas de Δρόμος C1: «Διαβάζω», uno o dos textos cortos por semana
 * desde la semana 3 (historia, filosofía y política de Grecia, y la vida de
 * todos los días), con la gramática de esa semana y las palabras ya vistas
 * o glosadas.
 *
 * Solo la configuración: los textos están en letture_settimana.js, que arma
 * tools/el/build_lecturas.py desde tools/el/lecturas_t*.py, y la lógica en
 * el núcleo (docs/js/letture.js), que lee window.LETTURE_DATA.  Los de la
 * serie «Ιδέες» están en idee_data.js, escritos a mano.  El griego no
 * tiene (todavía) una historia por capítulos: EPISODI va vacío.
 *
 * Lo propio de otro alfabeto: `letters` (las letras de una palabra: sin
 * ellas el núcleo solo ve las latinas) y `fold` (la sigma final es una
 * sigma: «λόγος» y «λόγοσ» son la misma palabra al buscar una glosa o una
 * forma de la caza).  tools/el/build_lecturas.py usa las mismas letras.
 */
(function (root) {
  "use strict";

  var SERIES = [
    { id: "settimana", name: "Διαβάζω", emoji: "📖",
      blurb: "«Leo»: uno o dos textos cortos por semana sobre historia, filosofía y política de Grecia, y sobre la vida de " +
             "todos los días, con la gramática que estás viendo y palabras que ya conocés. Las que no, están glosadas: tocalas." },
    { id: "idee", name: "Ιδέες", emoji: "💡",
      blurb: "«Ideas»: historia, filosofía y política del mundo griego, de las tablillas de Cnosos a los trenes de Múnich y las cédulas " +
             "del 2000, en textos cortos para leer por gusto. Cada texto se abre en su semana, con la gramática que ya viste; las palabras nuevas están glosadas: tocalas." }
  ];

  root.LETTURE_DATA = {
    EPISODI: [],
    SERIES: SERIES,
    // The letters of a word: Latin (a name, a brand) and Greek with its
    // accents (tonos, dialytika, polytonic), without the Greek signs of the
    // block (the question mark U+037E, the ano teleia U+0387, the loose accents).
    letters: "a-zà-öø-ÿͰ-ͷͻ-ͽͿΆΈ-Ͽἀ-῿",
    // The final sigma is a sigma.
    fold: function (w) { return String(w).replace(/ς/g, "σ"); },
    // Multiple-choice glosses: grammar words are never asked.
    MC_SKIP: /^(αυτός|αυτή|αυτό|αυτοί|αυτές|αυτά|εκείνος|εκείνη|εκείνο|εμείς|εσείς|εμένα|εσένα|ένας|έναν|ενός|μίας|μιας|στον|στην|στους|στις|στου|στης|στων|τους|αλλά|όμως|επίσης|ακόμα|ακόμη|πάντα|ποτέ|πολύ|λίγο|μόνο|ήδη|τώρα|μετά|πριν|τότε|εδώ|εκεί|όταν|όπου|όπως|ενώ|γιατί|επειδή|επομένως|δηλαδή|λοιπόν|ούτε|είτε|μήπως|ίσως|κάθε|όλος|όλη|όλο|όλοι|όλες|όλα|όλους|κάτι|κάποιος|κάποια|κάποιο|τίποτα|κανένας|καμία|κανένα|οποίος|οποία|οποίο|χωρίς|μέχρι|προς|κατά|μετά|παρά|αντί|μέσα|πάνω|κάτω|είναι|είμαι|είσαι|ήταν|έχει|έχουν)$/,
    // Comprehension in Greek: right, wrong or not mentioned.
    // alias: accepted spellings of the answers.
    vf: { prompt: "Σωστό, λάθος ή δεν αναφέρεται; (¿cierto, falso o no lo dice?)", options: ["σωστό", "λάθος", "δεν αναφέρεται"],
          alias: { "σωστό": "σωστό", "σωστο": "σωστό", "σ": "σωστό", verdadero: "σωστό",
                   "λάθος": "λάθος", "λαθος": "λάθος", "λ": "λάθος", falso: "λάθος",
                   "δεν αναφέρεται": "δεν αναφέρεται", "δεν αναφερεται": "δεν αναφέρεται", "δα": "δεν αναφέρεται",
                   "no se dice": "δεν αναφέρεται" } },
    hunt: "Caza de formas · ",
    /* The today screen (app.js readTodayHtml): the readings of the week,
       and one of an earlier week still unread, right under the main button,
       each with its theme (the reading's «tema»); the «Ιδέες» ones first. */
    today: { title: "📖 Para leer hoy", prefer: "idee",
             temas: { historia: "🏛️ historia", "filosofía": "🦉 filosofía", "política": "🗳️ política", "sociología": "👥 sociología", vida: "🌿 vida" } }
  };
})(typeof window !== "undefined" ? window : globalThis);
