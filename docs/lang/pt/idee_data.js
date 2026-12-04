/*
 * Ideias: historia, filosofía y política en textos cortos, la serie «idee»
 * de las lecturas (docs/js/letture.js los suma a los demás episodios; el
 * nombre y la descripción de la serie están en letture_data.js → SERIES).
 *
 * window.IDEE_DATA = [texto, …].  Cada texto, como un episodio de
 * letture_data.js:
 *   id ("i-NN" el primero de la semana NN; "i-NNb", "i-NNc" los siguientes),
 *   series: "idee", week (la semana en que se abre: nunca antes), level (el
 *   de esa semana del curso), emoji, title,
 *   tema ("historia" | "filosofía" | "política"),
 *   grammar (qué gramática usa, en castellano),
 *   text (párrafos separados por \n\n),
 *   gloss {forma exacta del texto, en minúsculas: significado en castellano},
 *   questions: 3 × [pregunta en castellano, [3 o 4 opciones], respuesta],
 *   vf: 3 × [afirmación en portugués, "verdadeiro" | "falso" | "não se diz"],
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 *
 * Largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
 * 40-52, 250-500.  Control: python3 tools/lib/check_idee.py pt
 *
 * MUESTRA PROVISORIA: un solo texto (semana 10) para probar el lector; los
 * textos de verdad reemplazan el contenido de IDEE_DATA.
 */
(function (root) {
  "use strict";

  root.IDEE_DATA = [
    { id: "i-10", series: "idee", week: 10, level: "A2", emoji: "👑", title: "O rei que mora no Rio",
      tema: "historia", grammar: "el presente, los posesivos y los demostrativos",
      text: "Em 1808 a cidade do Rio de Janeiro recebe uma visita que ninguém espera: o rei de Portugal, sua família e toda a sua corte. Eles fogem de Napoleão, que invade o seu país.\n\n" +
        "Este fato muda a história do Brasil. Naquele tempo o Brasil é uma colônia e não pode ter fábricas, jornais nem universidades. Agora o rei mora aqui, e esta cidade é a capital do império português. Dom João abre os portos aos navios de outros países, cria um banco, uma biblioteca e um jardim botânico.\n\n" +
        "Muitos brasileiros pensam: «Esta terra é nossa. Por que as decisões vêm de Lisboa?» Em 1821 o rei volta para Portugal, mas seu filho Pedro fica. Um ano depois, o Brasil é um país independente, e aquele filho é o seu primeiro imperador.",
      gloss: { ninguém: "nadie", rei: "rey", corte: "corte (la gente que vive con el rey)", fogem: "huyen", fato: "hecho",
               jornais: "diarios", portos: "puertos", navios: "barcos", cria: "crea", terra: "tierra", fica: "se queda",
               muda: "cambia", mora: "vive", vêm: "vienen", imperador: "emperador", fábricas: "fábricas", espera: "espera" },
      questions: [
        ["¿Por qué el rey de Portugal va a Río?", ["porque Napoleón invade su país", "porque quiere conocer Brasil", "porque los brasileños lo llaman"], "porque Napoleón invade su país"],
        ["¿Qué hace Dom João en Brasil?", ["abre los puertos y crea un banco", "cierra los diarios", "declara la independencia"], "abre los puertos y crea un banco"],
        ["¿Quién es el primer emperador de Brasil?", ["Pedro, el hijo del rey", "Dom João", "Napoleón"], "Pedro, el hijo del rey"]
      ],
      vf: [
        ["O rei volta para Portugal em 1821.", "verdadeiro"],
        ["Antes de 1808 o Brasil tem muitas universidades.", "falso"],
        ["A viagem de Lisboa ao Rio dura três meses.", "não se diz"]
      ],
      hunt: { label: "Tocá los posesivos y los demostrativos (sua, seu, nossa, este, esta, aquele)", targets: ["sua", "seu", "nossa", "este", "esta", "aquele"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
