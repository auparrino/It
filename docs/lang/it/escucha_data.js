/* La escucha de la semana (docs/js/escucha.js), sobre los textos de dictogloss_data.js.
 * cambios: [lo que se oye, lo que está escrito, qué cambia]; piezas: [lo que dice, [parecida, por qué no], [parecida, por qué no]].
 * Lo controla tools/lib/test_escucha.js. */
(function (root) {
  "use strict";
  root.ESCUCHA_DATA = {
    10: {
      cambios: [
        ["lavoro", "bar", "Lo ve en el trabajo, *lavoro*, no en el bar."],
        ["stasera", "domani", "La llama esta noche, *stasera*. *Domani* es mañana."],
        ["sabato", "venerdì", "Los primos van el sábado, *sabato*. *Venerdì* es viernes."],
        ["pranzo", "cena", "*Pranzo* es el almuerzo y *cena*, la cena."],
        ["foto", "lettere", "Le manda fotos, no cartas. *Lettere* son cartas."],
        ["sei", "sette", "A las seis, *sei*. Las dos empiezan igual: el final decide."]
      ],
      piezas: [
        ["lo conosco bene", ["la conosco bene", "Habla de Marco, un varón: *lo*. *La* sería ella."], ["lo conosce bene", "El que conoce es él mismo que habla: *conosco*. *Conosce* es «conoce», otra persona."]],
        ["La chiamo stasera", ["Le chiamo stasera", "*Le* sería «las», a varias. Anna es una sola: *la*."], ["La chiama stasera", "*Chiama* es «llama», otra persona. Acá llama el que habla: *chiamo*."]],
        ["le racconto tutto", ["la racconto tutto", "Le cuenta algo **a** ella: *le*. *La* es para «la veo», «la llamo»."], ["gli racconto tutto", "*Gli* es para un varón. A Anna, *le*."]],
        ["Li vedo il sabato", ["Le vedo il sabato", "*Le* sería para mujeres. Los primos, *i cugini*, son *li*."], ["Li vede il sabato", "*Vede* es «ve», otra persona. El que habla dice *vedo*."]],
        ["gli mando molte foto", ["le mando molte foto", "Es a Paolo, un varón: *gli*. *Le* es «a ella»."], ["mi manda molte foto", "Sería al revés: «me manda». Acá las fotos las manda el que habla."]],
        ["Ci vediamo", ["Vi vediamo", "*Vi vediamo* es «los vemos a ustedes». Para «nos vemos» va *ci*."], ["Ci vedremo", "*Ci vedremo* es «nos vamos a ver». Para despedirse va el presente, *ci vediamo*."]]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
