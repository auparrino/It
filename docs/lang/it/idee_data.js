/*
 * Idee: historia, filosofía y política en textos cortos, la serie «idee»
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
 *   vf: 3 × [afirmación en italiano, "vero" | "falso" | "non si dice"],
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 *
 * Largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
 * 40-52, 250-500.  Control: python3 tools/lib/check_idee.py it
 *
 * MUESTRA PROVISORIA: un solo texto (semana 10) para probar el lector; los
 * textos de verdad reemplazan el contenido de IDEE_DATA.
 */
(function (root) {
  "use strict";

  root.IDEE_DATA = [
    { id: "i-10", series: "idee", week: 10, level: "A2", emoji: "🏛️", title: "Roma senza re",
      tema: "historia", grammar: "el presente y los pronombres",
      text: "Nel 509 avanti Cristo Roma è una piccola città vicino al fiume Tevere. I romani non vogliono più un re: lo mandano via e non lo chiamano più.\n\n" +
        "Nasce così la repubblica. La parola viene dal latino «res publica»: la cosa di tutti. Ogni anno i cittadini scelgono due consoli. Perché due? Perché nessuno deve avere tutto il potere. Un console controlla l'altro, e dopo un anno torna a casa.\n\n" +
        "Poi c'è il senato: trecento uomini di famiglie ricche che discutono le leggi e danno consigli ai consoli. Il popolo li ascolta, ma non sempre è d'accordo. I poveri chiedono più diritti e alla fine li ottengono: i tribuni li difendono e possono dire «veto», cioè «io lo vieto».",
      gloss: { fiume: "río", re: "rey", nasce: "nace", scelgono: "eligen", consoli: "cónsules", nessuno: "nadie",
               potere: "poder", console: "cónsul", leggi: "leyes", consigli: "consejos", popolo: "pueblo", poveri: "pobres",
               diritti: "derechos", ottengono: "consiguen", tribuni: "tribunos", difendono: "defienden", vieto: "prohíbo",
               cittadini: "ciudadanos", ricche: "ricas", latino: "latín", senato: "senado", veto: "veto (en latín: «prohíbo»)" },
      questions: [
        ["¿Qué hacen los romanos con el rey?", ["lo echan", "lo eligen cónsul", "lo mandan al senado"], "lo echan"],
        ["¿Por qué hay dos cónsules?", ["para que nadie tenga todo el poder", "porque Roma tiene dos ríos", "porque uno es rico y el otro pobre"], "para que nadie tenga todo el poder"],
        ["¿Qué pueden hacer los tribunos?", ["prohibir una decisión", "elegir al rey", "escribir todas las leyes"], "prohibir una decisión"]
      ],
      vf: [
        ["I consoli restano al potere per un anno.", "vero"],
        ["Il senato è fatto di uomini poveri.", "falso"],
        ["I tribuni sono dieci.", "non si dice"]
      ],
      hunt: { label: "Tocá los pronombres de objeto directo (lo, li)", targets: ["lo", "li"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
