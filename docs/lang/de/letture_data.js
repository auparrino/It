/*
 * Las lecturas de Weg C1: «Lesen», uno o dos textos cortos por semana desde
 * la semana 2 (historia, filosofía y política del mundo de lengua alemana,
 * y la vida de todos los días), con la gramática de esa semana y las
 * palabras ya vistas o glosadas.
 *
 * Solo la configuración: los textos están en letture_settimana.js, que arma
 * tools/de/build_lecturas.py desde tools/de/lecturas_t*.py, y la lógica en
 * el núcleo (docs/js/letture.js), que lee window.LETTURE_DATA.  El alemán no
 * tiene (todavía) una historia por capítulos: EPISODI va vacío.
 *
 * `letters`: las letras de una palabra son las latinas más la ß (ä, ö y ü
 * ya están en el rango; sin la ß, «weiß» se leería «wei»).
 * tools/de/build_lecturas.py usa las mismas letras.
 */
(function (root) {
  "use strict";

  var SERIES = [
    { id: "settimana", name: "Lesen", emoji: "📖",
      blurb: "«Leer»: uno o dos textos cortos por semana sobre historia, filosofía y política del mundo de lengua alemana, y sobre " +
             "la vida de todos los días, con la gramática que estás viendo y palabras que ya conocés. Las que no, están glosadas: tocalas." },
    { id: "idee", name: "Ideen", emoji: "💡",
      blurb: "Historia, filosofía, política y sociología: del hombre del hielo a Hartmut Rosa, de una ciudad de la Edad Media a la central atómica que nunca " +
             "se encendió, en textos cortos para leer por gusto. Cada texto se abre en su semana, con la gramática que ya viste; las palabras nuevas están glosadas: tocalas." }
  ];

  root.LETTURE_DATA = {
    EPISODI: [],
    SERIES: SERIES,
    // The letters of a word: Latin with its accents and umlauts, and ß.
    letters: "a-zß-öø-ÿ",
    // Multiple-choice glosses: grammar words are never asked.
    MC_SKIP: /^(aber|oder|denn|sondern|doch|auch|noch|schon|sehr|immer|nie|nicht|kein|keine|keinen|einen|einem|einer|eines|dieser|diese|dieses|diesen|diesem|jeder|jede|jedes|alle|allen|mein|meine|dein|deine|sein|seine|seinen|ihre|ihren|unser|unsere|euer|eure|mich|dich|sich|mir|dir|ihm|ihn|uns|euch|ihnen|wir|ihr|hier|dort|jetzt|dann|heute|weil|dass|wenn|als|obwohl|damit|während|bevor|nachdem|also|deshalb|trotzdem|nämlich|zwar|sogar|nur|mehr|viel|viele|wenig|etwas|nichts|man|wer|was|wie|wo|wann|warum|woher|wohin|von|vom|mit|bei|beim|nach|aus|zur|zum|für|ohne|gegen|durch|über|unter|vor|hinter|neben|zwischen|auf|ist|sind|war|waren|hat|haben|hatte|wird|werden|wurde|kann|muss|will|soll|darf)$/,
    // Comprehension in German (Goethe-Zertifikat): right, wrong or not in the text.
    // alias: accepted spellings of the answers.
    vf: { prompt: "Richtig, falsch oder steht nicht im Text?", options: ["richtig", "falsch", "steht nicht im Text"],
          alias: { richtig: "richtig", r: "richtig", verdadero: "richtig", falsch: "falsch", f: "falsch", falso: "falsch",
                   "steht nicht im text": "steht nicht im Text", "nicht im text": "steht nicht im Text",
                   "no se dice": "steht nicht im Text" } },
    hunt: "Caza de formas · ",
    /* The today screen (app.js readTodayHtml): the readings of the week,
       and one of an earlier week still unread, right under the main button,
       each with its theme (the reading's «tema»). */
    today: { title: "📖 Para leer hoy", prefer: "idee",
             temas: { historia: "🏛️ historia", "filosofía": "🦉 filosofía", "política": "🗳️ política", "sociología": "👥 sociología", vida: "🌿 vida" } }
  };
})(typeof window !== "undefined" ? window : globalThis);
