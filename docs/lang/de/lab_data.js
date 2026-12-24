/*
 * El laboratorio de Weg C1: los datos.  La lógica (sesiones, opciones,
 * intercalado) está en el núcleo, docs/js/lab.js, que lee window.LAB_DATA.
 *
 * El alemán no tiene Ponte ni falsos amigos (RULES y FALSI vacíos): solo
 * Capire — input estructurado (VanPatten & Cadierno 1993; VanPatten 2004):
 * antes de producir una forma, aprender a interpretarla.  Cada ítem se
 * resuelve solo mirando la forma (el caso del artículo, el auxiliar, el
 * Konjunktiv), no el orden ni el contexto.  Cada set trae `week`: la semana
 * del temario (tools/de/TEMARIO.md) en la que se enseña la forma.
 */
(function (root) {
  "use strict";

  var RULES = [];
  var FALSI = [];
  var FALSI_WEEK = 0;

  /* ------------------------------------------------------------ capire */

  // Cada set: una regla breve (la Explicit Information de VanPatten) e ítems
  // [oración, respuesta, semana?].  Un tercer elemento es la semana desde la
  // que se muestra el ítem (si usa algo que llega después que el set).
  var HM = ["el hombre", "el perro"];
  var LS = ["el profesor", "la alumna"];
  var T = ["ya pasó", "pasa ahora / siempre", "va a pasar"];
  var K = ["pasó de verdad", "es imaginado, deseado o posible"];
  var W = ["pasiva: algo se hace", "se vuelve, llega a ser", "futuro: va a pasar"];
  var S = ["de él", "de ella", "de ellos", "de usted"];
  var D = ["el diario lo afirma", "el diario cuenta lo que dice otro"];
  // Con personas distintas en cada oración, se contesta por el lugar.
  var O = ["el que se nombra primero", "el que se nombra segundo"];
  var V = ["una sola vez", "cada vez que se daba"];
  var L = ["sí, llamó", "no llamó"];
  var E = ["lo están haciendo", "ya está hecho", "falta hacerlo"];
  var Q = ["lo dicen otros", "lo dice él mismo", "lo supone el que habla"];

  var CAPIRE = [
    { id: "objeto", week: 4, h: "¿Quién hace qué?",
      body: "***der*** hace la acción; ***den, einen, ihn*** la recibe, vaya donde vaya. *Den Bruder kennt der Vater* = el padre conoce al hermano, aunque el hermano esté adelante. En alemán el orden no dice quién hace qué: lo dice el artículo.",
      q: "¿Quién hace la acción?",
      opts: HM,
      items: [["Den Hund kennt der Mann.", HM[0]], ["Der Hund kennt den Mann.", HM[1]],
              ["Den Mann kennt der Hund.", HM[1]], ["Der Mann kennt den Hund.", HM[0]],
              ["Den Hund liebt der Mann.", HM[0]], ["Den Mann liebt der Hund.", HM[1]],
              ["Einen Hund braucht der Mann.", HM[0]], ["Einen Mann braucht der Hund.", HM[1]],
              ["Den Mann kennt der Hund nicht.", HM[1]], ["Den Hund kennt der Mann nicht.", HM[0]],
              ["Ihn liebt der Hund.", HM[1]], ["Ihn liebt der Mann.", HM[0]],
              ["Den Hund sieht der Mann.", HM[0], 6], ["Der Hund sieht den Mann.", HM[1], 6],
              ["Den Mann sieht der Hund nicht.", HM[1], 6]] },

    { id: "sein-ihr", week: 10, h: "¿De quién es?",
      body: "Mirá al **dueño**, no a la cosa: ***sein*** = de él; ***ihr*** = de ella o de ellos; ***Ihr*** (con mayúscula) = de usted. La terminación sí copia la cosa: *Lisa und ihr Schrank* es de ella aunque *Schrank* sea masculino.",
      q: "¿De quién es?",
      opts: S,
      items: [["Anna und ihr Bruder.", S[1]], ["Paul und seine Schwester.", S[0]],
              ["Die Kinder und ihre Katze.", S[2]], ["Herr Weber, ist das Ihr Auto?", S[3]],
              ["Paul sucht seine Brille.", S[0]], ["Lisa sucht ihre Brille.", S[1]],
              ["Die Nachbarn verkaufen ihre Wohnung.", S[2]], ["Frau Klein, ist das Ihre Tasche?", S[3]],
              ["Maria ruft ihren Vater an.", S[1]], ["Peter ruft seinen Vater an.", S[0]],
              ["Meine Eltern lieben ihren Garten.", S[2]], ["Anna und ihr Balkon.", S[1]],
              ["Paul und seine Küche.", S[0]], ["Die Frau sucht ihren Hund.", S[1]],
              ["Der Mann sucht seinen Hund.", S[0]]] },

    { id: "dativo", week: 13, h: "¿Quién recibe?",
      body: "El que recibe va en **dativo**: ***dem*** para el masculino (*dem Lehrer*) y ***der*** para el femenino (*der Schülerin*). Ojo: *der* también es sujeto masculino. *Der Mutter gibt der Vater den Schlüssel*: el padre da, la madre recibe.",
      q: "¿Quién recibe?",
      opts: LS,
      items: [["Dem Lehrer gibt die Schülerin das Heft.", LS[0]], ["Die Schülerin gibt dem Lehrer das Heft.", LS[0]],
              ["Der Lehrer gibt der Schülerin das Heft.", LS[1]], ["Der Schülerin gibt der Lehrer das Heft.", LS[1]],
              ["Dem Lehrer zeigt die Schülerin ihr Foto.", LS[0]], ["Der Schülerin zeigt der Lehrer sein Foto.", LS[1]],
              ["Der Lehrer schenkt der Schülerin ein Buch.", LS[1]], ["Die Schülerin schenkt dem Lehrer ein Buch.", LS[0]],
              ["Der Schülerin bringt der Lehrer einen Stift.", LS[1]], ["Dem Lehrer bringt die Schülerin einen Kaffee.", LS[0]],
              ["Die Schülerin gibt ihm das Heft.", LS[0]], ["Der Lehrer gibt ihr das Heft.", LS[1]],
              ["Ein Buch schenkt der Lehrer der Schülerin.", LS[1]], ["Einen Kaffee bringt die Schülerin dem Lehrer.", LS[0]]] },

    { id: "tiempo", week: 23, h: "¿Cuándo pasa?",
      body: "*haben* o *sein* **+ participio** (*hat gegessen*), o ***war, hatte***: ya pasó; *werden* **+ infinitivo** (*wird essen*): va a pasar; el verbo solo, en presente: ahora o siempre. La clave está casi siempre en la última palabra: *Er ist krank* no tiene participio, así que es ahora.",
      q: "¿Cuándo pasa?",
      opts: T,
      items: [["Ich habe Pizza gegessen.", T[0]], ["Ich esse Pizza.", T[1]],
              ["Ich werde Pizza essen.", T[2]], ["Er ist nach Berlin gefahren.", T[0]],
              ["Er fährt jeden Tag nach Berlin.", T[1]], ["Er wird nach Berlin fahren.", T[2]],
              ["Wir sind müde.", T[1]], ["Wir sind spät gekommen.", T[0]],
              ["Wir werden spät kommen.", T[2]], ["Sie hat ein Auto.", T[1]],
              ["Sie hat ein Auto gekauft.", T[0]], ["Sie wird ein Auto kaufen.", T[2]],
              ["Ich hatte keine Zeit.", T[0]], ["Ihr werdet das schaffen.", T[2]],
              ["Du arbeitest zu viel.", T[1]], ["Du hast zu viel gearbeitet.", T[0]]] },

    { id: "relativo", week: 24, h: "¿Quién lo hizo?",
      body: "***der*** = el que se nombra adelante hace la acción; ***den*** = la recibe; ***dem*** = también la recibe, en dativo (*folgen, helfen*). El relativo lleva el caso. *Der Vater, den der Sohn gerufen hat*: el hijo llamó al padre.",
      q: "En la relativa, ¿quién hace la acción?",
      opts: HM,
      items: [["Der Mann, den der Hund gebissen hat, ist im Krankenhaus.", HM[1]],
              ["Der Mann, der den Hund gebissen hat, ist verrückt.", HM[0]],
              ["Der Hund, den der Mann gebissen hat, hat Angst.", HM[0]],
              ["Der Hund, der den Mann gebissen hat, ist weg.", HM[1]],
              ["Der Mann, dem der Hund folgt, wohnt hier.", HM[1]],
              ["Der Hund, dem der Mann hilft, ist alt.", HM[0]],
              ["Der Mann, dem der Hund geholfen hat, ist sehr dankbar.", HM[1]],
              ["Der Hund, der dem Mann folgt, heißt Max.", HM[1]],
              ["Der Mann, der dem Hund hilft, ist Tierarzt.", HM[0]],
              ["Wo ist der Hund, den der Mann sucht?", HM[0]],
              ["Wo ist der Mann, den der Hund sucht?", HM[1]],
              ["Das ist der Hund, den der Mann jeden Tag füttert.", HM[0]],
              ["Das ist der Mann, den der Hund jeden Morgen weckt.", HM[1]],
              ["Das ist der Mann, der den Hund jeden Tag füttert.", HM[0]]] },

    { id: "konj2", week: 25, h: "¿Pasó o es imaginado?",
      body: "***war, hatte, konnte*** = pasó de verdad; ***wäre, hätte, könnte, würde***, con diéresis = imaginado, deseado o posible. La diéresis cambia todo. *Ich war in Wien* = estuve; *Ich wäre gern in Wien* = me gustaría estar.",
      q: "¿Pasó de verdad o es imaginado?",
      opts: K,
      items: [["Gestern hatte ich keine Zeit.", K[0]], ["Wenn ich Zeit hätte, würde ich mitkommen.", K[1]],
              ["Er konnte gut schwimmen.", K[0]], ["Er könnte gut schwimmen, wenn er mehr trainieren würde.", K[1]],
              ["Wir waren in Rom.", K[0]], ["Wir wären gern in Rom.", K[1]],
              ["Sie hatte ein Auto.", K[0]], ["Sie hätte gern ein Auto.", K[1]],
              ["Das Wetter war schön.", K[0]], ["Das wäre schön!", K[1]],
              ["Wir konnten nicht kommen.", K[0]], ["Wir könnten morgen kommen.", K[1]],
              ["Ich wäre jetzt lieber am Strand.", K[1]], ["Als Kind war ich oft krank.", K[0]],
              ["Ich hatte das nicht gewusst.", K[0], 30], ["Hätte ich das nur gewusst!", K[1], 30]] },

    { id: "werden", week: 27, h: "¿Es pasiva?",
      body: "Lo que va al final decide: **+ participio** (*wird gemacht*) = pasiva; **+ sustantivo o adjetivo** (*wird Arzt, wird kalt*) = se vuelve, llega a ser; **+ infinitivo** (*wird kommen*) = futuro.",
      q: "¿Qué hace *werden* acá?",
      opts: W,
      items: [["Das Haus wird gebaut.", W[0]], ["Er wird Arzt.", W[1]],
              ["Er wird morgen kommen.", W[2]], ["Es wird kalt.", W[1]],
              ["Die Briefe wurden gestern geschickt.", W[0]], ["Sie wurde Lehrerin.", W[1]],
              ["Wir werden das Auto verkaufen.", W[2]], ["Das Auto wird verkauft.", W[0]],
              ["Der Müll wird getrennt.", W[0]], ["Die Tage werden kürzer.", W[1]],
              ["Ich werde dich anrufen.", W[2]], ["Das Glas wird recycelt.", W[0]],
              ["Mein Bruder wird bald 30.", W[1]], ["Es wird morgen regnen.", W[2]],
              ["Die Fabrik wurde 1990 gebaut.", W[0]]] },

    { id: "konj1", week: 35, h: "¿Lo dice él o lo dice el diario?",
      body: "Con ***sei, habe, komme*** (Konjunktiv I, sin *-t*) o con ***soll***, el diario cuenta lo que dijo otro; con ***ist, hat, kommt***, lo afirma él. El Konjunktiv I marca que el diario no se hace cargo; *soll* + infinitivo es «dicen que».",
      q: "Lo leés en el diario. ¿Quién lo afirma?",
      opts: D,
      items: [["Der Minister ist krank.", D[0]], ["Der Minister sei krank.", D[1]],
              ["Die Firma hat keine Schulden.", D[0]], ["Die Firma habe keine Schulden.", D[1]],
              ["Der Zug kommt später.", D[0]], ["Der Zug komme später.", D[1]],
              ["Die Polizei weiß noch nichts.", D[0]], ["Die Polizei wisse noch nichts.", D[1]],
              ["Das Museum wird im Mai öffnen.", D[0]], ["Das Museum werde im Mai öffnen.", D[1]],
              ["Die Stadt kann das nicht bezahlen.", D[0]], ["Die Stadt könne das nicht bezahlen.", D[1]],
              ["Der Minister soll krank sein.", D[1], 37], ["Der Sänger soll viel Geld verloren haben.", D[1], 37],
              ["Der Sänger hat viel Geld verloren.", D[0], 37]] },

    // ¿Quién a quién?, dos sets: tres de cada cuatro oraciones llevan el
    // objeto adelante, y el sentido no ayuda (cualquiera pudo hacerlo).
    { id: "quien-acusativo", week: 14, h: "¿Quién a quién? El que va adelante",
      body: "***der, ein, mein, er*** hace la acción; ***den, einen, meinen, ihn, mich, dich*** la recibe, aunque vaya adelante. Si uno de los dos es femenino o neutro, te lo dice el otro: *Den Chef hat das Mädchen gesucht* = la chica buscó al jefe. En castellano, el que va adelante casi siempre es el que hace algo; en alemán, adelante puede ir cualquiera.",
      q: "¿Quién hace la acción?",
      opts: O,
      items: [["Den Lehrer fragt der Vater.", O[1]], ["Den Bruder ruft der Freund an.", O[1]],
              ["Der Vater fragt den Lehrer.", O[0]], ["Den Vater holt der Sohn ab.", O[1]],
              ["Meinen Vater kennt der Vermieter gut.", O[1]], ["Ihn hat der Nachbar gesehen.", O[1]],
              ["Den Gast hat der Vermieter eingeladen.", O[1]], ["Der Nachbar hat ihn gesehen.", O[0]],
              ["Deinen Bruder hat mein Freund besucht.", O[1]], ["Einen Lehrer hat der Mann angerufen.", O[1]],
              ["Den Mann hat das Kind gesucht.", O[1]], ["Mein Bruder hat deinen Freund besucht.", O[0]],
              ["Den Freund liebt die Lehrerin.", O[1]], ["Den Gast versteht der Kollege nicht.", O[1]],
              ["Den Kollegen hat der Gast nicht verstanden.", O[1]], ["Der Vermieter hat den Gast eingeladen.", O[0]],
              ["Unseren Lehrer kennt der Vermieter nicht.", O[1]], ["Dich hat der Nachbar gesehen.", O[1]],
              ["Mich versteht der Vermieter nicht.", O[1]], ["Das Kind hat den Mann gesucht.", O[0]],
              ["Den Nachbarn hört der Mann nicht.", O[1]], ["Einen Freund braucht der Lehrer jetzt.", O[1]],
              ["Meinen Sohn hat die Lehrerin getroffen.", O[1]], ["Der Vermieter kennt meinen Vater gut.", O[0]]] },

    { id: "quien-dativo", week: 18, h: "¿Quién a quién? Con dativo",
      body: "Recibe el que va en dativo (***dem, der*** + femenino, ***den … -n, ihm, ihr, mir, uns***), aunque vaya adelante; hace la acción el otro. Ojo con ***der***: puede ser el que hace (*der Koch*) o la que recibe (*der Köchin*). Mirá los dos: *Der Nachbarin hat der Koch gedankt* = el cocinero le dio las gracias a ella.",
      q: "¿Quién hace la acción?",
      opts: O,
      items: [["Dem Nachbarn hilft der Lehrer.", O[1]], ["Der Lehrerin antwortet der Junge nicht.", O[1]],
              ["Der Kollegin hat der Chef gratuliert.", O[1]], ["Der Lehrer hilft dem Nachbarn.", O[0]],
              ["Dem Arzt dankt der Koch.", O[1]], ["Den Eltern hat das Kind geschrieben.", O[1]],
              ["Ihr hat der Nachbar geholfen.", O[1]], ["Die Kollegin hat der Chefin gratuliert.", O[0]],
              ["Ihm hat die Nachbarin ein Buch geschenkt.", O[1]], ["Meiner Schwester zeigt der Vermieter die Wohnung.", O[1]],
              ["Dem Kind glaubt die Lehrerin nicht.", O[1]], ["Der Koch dankt den Gästen.", O[0]],
              ["Der Ärztin hat die Frau nicht geantwortet.", O[1]], ["Uns haben die Nachbarn eine Torte gebracht.", O[1]],
              ["Den Gästen dankt der Koch.", O[1]], ["Die Frau hat der Ärztin nicht geantwortet.", O[0]],
              ["Deinem Bruder hat der Arzt nichts gesagt.", O[1]], ["Der Chefin bringt die Kollegin einen Kaffee.", O[1]],
              ["Dem Vater erklärt der Sohn das Handy.", O[1]], ["Der Sohn erklärt dem Vater das Handy.", O[0]],
              ["Einer Freundin hat die Lehrerin das Rezept gegeben.", O[1]], ["Den Freunden hat mein Bruder alles erzählt.", O[1]],
              ["Mir widerspricht der Chef immer.", O[1]], ["Die Nachbarin hat ihm ein Buch geschenkt.", O[0]]] },

    { id: "als-wenn", week: 21, h: "¿Una vez o cada vez?",
      body: "***als*** = pasó una sola vez (o fue una sola época); ***wenn*** = cada vez que se daba. Son los dos «cuando» del pasado. *Als Lisa kam, schlief ich*: aquella vez. *Wenn Lisa kam, schlief ich*: siempre me agarraba durmiendo.",
      q: "Lo que cuenta, ¿pasó una sola vez o se repetía?",
      opts: V,
      items: [["Als Paul anrief, war ich im Bad.", V[0]], ["Wenn Paul anrief, war ich im Bad.", V[1]],
              ["Wenn ich Oma besuchte, gab es Kuchen.", V[1]], ["Als ich Oma besuchte, gab es Kuchen.", V[0]],
              ["Als es regnete, blieben wir zu Hause.", V[0]], ["Wenn es regnete, blieben wir zu Hause.", V[1]],
              ["Ich war nervös, wenn ich mit dem Chef sprechen musste.", V[1]], ["Ich war nervös, als ich mit dem Chef sprechen musste.", V[0]],
              ["Wenn wir ans Meer fuhren, war ich glücklich.", V[1]], ["Als wir ans Meer fuhren, war ich glücklich.", V[0]],
              ["Mein Vater sang, als er kochte.", V[0]], ["Mein Vater sang, wenn er kochte.", V[1]],
              ["Als der Lehrer kam, lachten wir nicht mehr.", V[0]], ["Wenn der Lehrer kam, lachten wir nicht mehr.", V[1]],
              ["Sie war traurig, wenn ihr Bruder nicht da war.", V[1]], ["Sie war traurig, als ihr Bruder nicht da war.", V[0]]] },

    { id: "irreal-pasado", week: 30, h: "¿Anna llamó o no?",
      body: "***hätte*** **+ participio** cuenta lo contrario de lo que pasó: sin *nicht*, no llamó; con *nicht*, sí llamó. *Wenn Anna angerufen hätte…* = no llamó; *Wenn Anna nicht angerufen hätte…* = llamó. Con *hatte*, *rief* o *Annas Anruf*, en cambio, pasó de verdad.",
      q: "¿Anna llamó?",
      opts: L,
      items: [["Wenn Anna angerufen hätte, wären wir gekommen.", L[1]], ["Wenn Anna nicht angerufen hätte, wären wir nicht gekommen.", L[0]],
              ["Hätte Anna nicht angerufen, hätten wir den Zug verpasst.", L[0]], ["Hätte Anna angerufen, hätte ich nicht gewartet.", L[1]],
              ["Wir gingen erst, nachdem Anna angerufen hatte.", L[0]], ["Hätte Anna doch angerufen!", L[1]],
              ["Hätte Anna doch nicht angerufen!", L[0]], ["Ich wäre zu Hause geblieben, wenn Anna mich angerufen hätte.", L[1]],
              ["Ich wäre zu Hause geblieben, wenn Anna mich nicht angerufen hätte.", L[0]], ["Anna hätte fast angerufen.", L[1]],
              ["Als Anna anrief, war ich nicht da.", L[0]], ["Anna tut so, als hätte sie angerufen.", L[1]],
              ["Ohne Annas Anruf wären wir zu spät gekommen.", L[0]], ["Ich hätte mich gefreut, wenn Anna angerufen hätte.", L[1]],
              ["Anna hätte mich anrufen sollen.", L[1], 43], ["Anna hätte mich nicht anrufen sollen.", L[0], 43]] },

    { id: "estado", week: 31, h: "¿Se hace, está hecho o falta?",
      body: "***wird*** **+ participio** = lo están haciendo; ***ist*** **+ participio** = ya está; ***muss, soll*** o ***ist … zu*** = falta hacerlo. *Der Schrank wird gebaut*, lo están haciendo; *ist gebaut* o *ist gebaut worden*, ya está; *muss gebaut werden*, falta. Y *ist zu lesen* no es «está leído»: es «hay que leerlo».",
      q: "¿En qué anda la cosa?",
      opts: E,
      items: [["Das Auto wird repariert.", E[0]], ["Das Auto ist repariert.", E[1]],
              ["Das Auto muss repariert werden.", E[2]], ["Das Auto ist repariert worden.", E[1]],
              ["Die Rechnung ist bezahlt.", E[1]], ["Die Rechnung muss bezahlt werden.", E[2]],
              ["Die Fenster werden geputzt.", E[0]], ["Die Fenster sind geputzt.", E[1]],
              ["Die Fenster müssen geputzt werden.", E[2]], ["Das Zimmer wird aufgeräumt.", E[0]],
              ["Das Zimmer ist aufgeräumt worden.", E[1]], ["Der Brief wird geschrieben.", E[0]],
              ["Der Drucker soll ausgetauscht werden.", E[2]], ["Der Drucker wird ausgetauscht.", E[0]],
              ["Die Rechnung ist sofort zu bezahlen.", E[2], 40], ["Der Brief ist bis Freitag zu schreiben.", E[2], 40]] },

    { id: "soll-will", week: 37, h: "¿Quién lo dice?",
      body: "***soll*** = lo dicen otros; ***will*** = lo dice él de sí mismo, y uno duda; ***muss, dürfte, könnte, kann nicht*** = lo deduce el que habla. Es el modal hablando de lo que es o de lo que ya pasó: dice de dónde sale el dato. *Er will in Rom gewohnt haben* = según él, vivió en Roma.",
      q: "¿De dónde sale el dato?",
      opts: Q,
      items: [["Er soll sehr reich sein.", Q[0]], ["Er muss sehr reich sein.", Q[2]],
              ["Er will in Paris studiert haben.", Q[1]], ["Er soll in Paris studiert haben.", Q[0]],
              ["Er dürfte in Paris studiert haben.", Q[2]], ["Er soll den Täter gesehen haben.", Q[0]],
              ["Er will den Täter gesehen haben.", Q[1]], ["Er muss den Täter gesehen haben.", Q[2]],
              ["Er will von nichts gewusst haben.", Q[1]], ["Er soll von allem gewusst haben.", Q[0]],
              ["Er kann das nicht gewesen sein.", Q[2]], ["Er will den ganzen Abend zu Hause gewesen sein.", Q[1]],
              ["Er soll den ganzen Abend zu Hause gewesen sein.", Q[0]], ["Er könnte den Zug verpasst haben.", Q[2]],
              ["Er will früher ein berühmter Sänger gewesen sein.", Q[1]], ["Er soll früher ein berühmter Sänger gewesen sein.", Q[0]]] }
  ];

  root.LAB_DATA = {
    RULES: RULES,
    FALSI: FALSI,
    FALSI_WEEK: FALSI_WEEK,
    CAPIRE: CAPIRE,
    ui: {}
  };
})(typeof window !== "undefined" ? window : globalThis);
