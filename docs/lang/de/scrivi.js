/* Scrivi del alemán (5.0): el texto corto de cada semana, su corrector y el
 * role-play con la IA.
 *
 * TASKS: de la 1 a la 26, un texto con destinatario y propósito, de 15 a 90
 * palabras; de la 27 a la 51, la escritura de la semana es la tarea del
 * tramo (tramo_data.js), de 120 a 230.  El corrector es docs/js/corrector.js
 * con las reglas de acá: solo lo que está mal seguro (el verbo en segundo
 * lugar, el caso de una preposición, un sustantivo en minúscula, «ich
 * habe … gegangen»…); el resto lo ven LanguageTool y la IA.
 * Los modelos pasan sin una marca: tools/lib/test_corrector.js.
 */
(function (root) {
  "use strict";
  var IA = root.IA || (typeof require === "function" ? (function () { try { return require("../../js/ia.js"); } catch (e) { return null; } })() : null);
  var Corrector = root.Corrector || (typeof require === "function" ? require("../../js/corrector.js") : null);

  /* ------------------------------------------------------------ tareas */
  var TASKS = {
    1: { t: "Llegás a un curso y saludás. Escribí un diálogo muy corto: saludá, preguntá cómo está la otra persona, contestá y despedite.", min: 12,
         use: [["gruss", 2, "2 saludos o despedidas"]],
         model: "Guten Tag! Wie geht es Ihnen? – Danke, sehr gut. Und Ihnen? – Auch gut, danke. Auf Wiedersehen! – Tschüss!" },
    2: { t: "Presentate en el grupo del curso: cómo te llamás, de dónde sos, dónde vivís. Y preguntale dos cosas a otro.", min: 15,
         use: [["ich", 3, "3 oraciones con ich"], ["frage", 2, "2 preguntas"]],
         model: "Hallo! Ich heiße Martín. Ich komme aus Argentinien und ich wohne in Berlin. Ich bin Lehrer. Und du? Wie heißt du? Woher kommst du?" },
    3: { t: "Mandale a una amiga la lista de lo que hay en tu pieza, y decile una cosa que no hay o que no es lo que parece.", min: 20,
         use: [["artikel", 5, "5 artículos (der, die, das, ein, eine)"], ["kein", 1, "1 kein / keine"]],
         model: "Das ist mein Zimmer. Hier ist der Tisch und dort ist das Bett. Die Lampe ist neu. Das Buch ist gut. Ist das ein Stuhl? Nein, das ist kein Stuhl, das ist eine Tasche!" },
    4: { t: "Contale a tu profesora cómo es tu familia, qué tenés (un perro, un gato) y qué no tenés.", min: 25,
         use: [["haben", 2, "2 formas de haben"], ["akk", 2, "2 acusativos (einen, keinen, den)"]],
         model: "Meine Familie ist klein. Ich habe einen Bruder und eine Schwester. Mein Bruder lernt Deutsch und meine Schwester spielt Gitarre. Wir haben einen Hund, aber wir haben keine Katze. Ich möchte eine Katze!" },
    5: { t: "Estás en una panadería. Escribí lo que pedís, cuánto cuesta y qué toma cada uno.", min: 25,
         use: [["zahl", 2, "2 números"], ["akk", 1, "1 acusativo (einen, keinen, den)"]],
         model: "Guten Morgen! Ich möchte einen Kaffee und zwei Brötchen, bitte. Meine Freundin trinkt einen Tee. Was kostet das? – Das kostet sechs Euro. – Gut, danke. Und ich nehme ein Stück Kuchen!" },
    6: { t: "Un compañero nuevo te pregunta cómo es tu semana. Contale tu día: a qué hora hacés las cosas y qué hacés el fin de semana.", min: 30,
         use: [["uhr", 3, "3 horas (um acht Uhr)"]],
         model: "Meine Arbeit beginnt um neun Uhr. Um acht Uhr trinke ich Kaffee und lese. Um eins esse ich Brot und Käse. Am Abend spreche ich mit Anna. Um elf Uhr schlafe ich. Am Wochenende fährt Paul nach Hamburg und ich spiele Gitarre." },
    7: { t: "Un club de tu barrio busca gente. Escribí qué sabés hacer, qué no, cuándo podés y qué tenés que hacer a la semana.", min: 35,
         use: [["modal", 4, "4 verbos modales (können, müssen, wollen…)"]],
         model: "Hallo! Ich heiße Sofía und ich möchte im Club spielen. Ich kann gut schwimmen und ich kann ein bisschen tanzen, aber ich kann nicht singen. Am Montag muss ich arbeiten. Am Samstag kann ich kommen. Darf man hier parken? Ich will auch Gitarre lernen!" },
    8: { t: "Invitá a un amigo a hacer algo el sábado: a qué hora te levantás, cuándo lo pasás a buscar, qué van a hacer. Preguntale si viene.", min: 40,
         use: [["trennbar", 3, "3 verbos separables (ich stehe … auf)"], ["frage", 1, "1 pregunta"]],
         model: "Hallo Jonas, am Samstag stehe ich früh auf. Um zehn Uhr kaufe ich ein und um halb eins hole ich dich ab. Wir essen zusammen und am Abend gehen wir ins Kino. Der Film fängt um acht Uhr an. Kommst du mit? Ruf mich bitte an! Bis bald, Lucas" },
    9: { t: "Una amiga alemana viene a tu casa y llega a la estación. Explicale por mensaje cómo llegar: qué toma, dónde baja y cómo sigue a pie.", min: 40,
         use: [["befehl", 3, "3 imperativos (nimm, geh, steig…)"], ["weg", 2, "2 indicaciones (links, rechts, geradeaus)"]],
         model: "Hallo Lena! Vom Bahnhof ist es nicht weit. Nimm die U-Bahn und steig nach drei Stationen aus. Dann geh geradeaus und an der Ampel links. Geh zu Fuß bis zur Kreuzung und dann rechts. Mein Haus ist an der Ecke, die Nummer ist zwölf. Bis morgen!" },
    10: { t: "Te mudaste. Contale a tu hermana cómo es el departamento: qué ambientes tiene, cómo son los muebles, de quién es cada cosa y cuánto pagás.", min: 45,
          use: [["poss", 3, "3 posesivos (mein, sein, ihr, unser…)"]],
          model: "Liebe Ana, meine neue Wohnung ist klein, aber gemütlich. Sie hat ein Schlafzimmer, eine Küche und ein Bad. Der Balkon ist hell. Mein Bett ist neu, und das Sofa ist nicht mein Sofa: Es ist das Sofa von Paul. Sein Schrank ist auch hier. Unsere Küche ist dunkel. Die Miete ist nicht teuer. Komm bald! Deine Clara" },
    11: { t: "Un amigo te pregunta por chat qué hiciste el fin de semana. Contale con detalles: qué cocinaste, a quién visitaste, qué compraste.", min: 45,
          use: [["perfekt", 4, "4 verbos en Perfekt (ich habe … gemacht)"]],
          model: "Hallo Tim! Mein Wochenende war schön. Am Samstag habe ich meine Oma besucht. Wir haben zusammen gekocht und ich habe einen Kuchen gemacht. Am Abend habe ich ein Konzert gehört und viel getanzt. Am Sonntag habe ich lange geschlafen und dann habe ich die Wohnung geputzt. Und du? Was hast du gemacht?" },
    12: { t: "Volviste de un viaje. Escribile una postal larga a tu profesora de alemán: adónde fuiste, cómo, cuánto te quedaste y qué pasó.", min: 50,
          use: [["perfektSein", 3, "3 verbos en Perfekt con sein (ich bin … gefahren)"], ["perfekt", 5, "5 verbos en Perfekt en total"]],
          model: "Liebe Frau Weber, ich bin im Juli nach Hamburg gefahren. Der Zug ist pünktlich angekommen und wir sind eine Woche geblieben. Am ersten Tag sind wir zum Hafen gegangen und haben viele Fotos gemacht. Am Mittwoch hat es geregnet, also haben wir ein Museum besucht. Am Ende habe ich meinen Koffer verloren! Aber alles ist gut. Viele Grüße, Marta" },
    13: { t: "Es el cumpleaños de tu compañera de piso. Escribiles a los otros un mensaje para organizar la fiesta: qué le regalan, quién trae qué, qué le gusta a ella.", min: 50,
          use: [["dativ", 5, "5 dativos (mir, ihr, dem, einer, mit der…)"]],
          model: "Hallo ihr Lieben, am Freitag hat Nora Geburtstag. Wir schenken ihr ein Buch, denn Bücher gefallen ihr sehr. Paul, kannst du mir mit der Torte helfen? Schokolade schmeckt ihr am besten. Eva kommt mit ihrem Bruder und bringt den Gästen Musik mit. Die Blumen kaufe ich im Laden an der Ecke. Danke euch! Lucía" },
    14: { t: "Te mudás el sábado y dos amigos te ayudan mientras vos trabajás. Dejales una nota: dónde está cada cosa y dónde la tienen que poner.", min: 55,
          use: [["wohin", 3, "3 «adónde» (in den, auf den, ins, an die…)"], ["wo", 3, "3 «dónde» (im, am, auf dem, in der…)"]],
          model: "Liebe Eva, lieber Tom, danke für eure Hilfe! Die Kartons stehen im Flur. Bitte stellt die Lampe auf den Tisch und legt die Bücher ins Regal. Der Teppich liegt auf dem Balkon: Legt ihn bitte ins Wohnzimmer. Das Bild hängt noch in der Küche. Hängt es bitte an die Wand im Schlafzimmer. Der Kaffee ist im Schrank. Bis heute Abend! Diego" },
    15: { t: "Compraste ropa por internet y algo no está bien. Escribile al negocio: qué pediste, qué llegó y qué querés.", min: 55,
          use: [["adj", 5, "5 adjetivos delante de su sustantivo (eine blaue Jacke)"]],
          model: "Guten Tag, ich habe bei Ihnen eine blaue Jacke und einen warmen Pullover gekauft. Der graue Pullover ist schön und bequem. Aber die Jacke ist zu eng, und es ist keine blaue Jacke, es ist eine schwarze Jacke! Ich brauche eine andere Größe. Kann ich die falsche Jacke zurückschicken? Vielen Dank und freundliche Grüße, Carla Ruiz" },
    16: { t: "Una amiga de Viena quiere venir a tu ciudad y no sabe en qué época. Comparale el tiempo de los dos lugares y recomendale un mes.", min: 55,
          use: [["komparativ", 4, "4 comparativos o superlativos"]],
          model: "Liebe Lisa, komm im November! Der Frühling ist hier schöner als der Sommer. Im Januar ist es viel heißer als in Wien, und die Stadt ist leerer. Im Juli ist es kälter, aber nicht so kalt wie bei euch. Am schönsten ist der November: Die Tage sind länger als im Juli, und die Flüge sind billiger als im Dezember. Hast du lieber Sonne oder Schnee? Deine Paula" },
    17: { t: "Hoy no podés ir al curso porque estás enfermo. Escribile a tu profesor: qué te pasa, desde cuándo, qué dijo el médico y qué necesitás.", min: 60,
          use: [["krank", 3, "3 palabras del cuerpo o de la salud"], ["modal", 1, "1 modal (muss, soll, kann…)"]],
          model: "Lieber Herr Braun, leider kann ich heute nicht zum Kurs kommen. Seit gestern habe ich Fieber und mir tut der Hals weh. Ich war am Morgen beim Arzt. Er sagt, ich soll drei Tage im Bett bleiben und viel trinken. Ich muss auch Tabletten nehmen. Können Sie mir bitte die Hausaufgaben schicken? Am Montag bin ich wieder gesund. Viele Grüße, Mateo" },
    18: { t: "En el foro del curso preguntan: «¿Es mejor vivir solo o compartir departamento?». Da tu opinión con razones y contestale a alguien que piensa lo contrario.", min: 60,
          use: [["neben", 4, "4 subordinadas (weil, dass, wenn, obwohl)"]],
          model: "Ich glaube, dass eine WG besser ist. Das Leben ist billiger, weil man die Miete teilt. Wenn ich traurig bin, kann ich mit jemandem sprechen. Tom sagt, dass er lieber allein wohnt, weil er seine Ruhe braucht. Das verstehe ich gut. Aber ich finde, dass man in einer WG viel lernt. Wenn man klare Regeln hat, gibt es keine Probleme." },
    19: { t: "Viste un aviso: un café busca gente para los fines de semana. Escribí un mail para postularte: quién sos, qué experiencia tenés, cuándo podés y qué querés saber.", min: 60,
          use: [["sie", 2, "2 formas de usted (Sie, Ihnen, Ihr)"], ["perfekt", 1, "1 Perfekt"]],
          model: "Sehr geehrte Frau Klein, ich habe Ihre Anzeige gelesen und möchte mich um die Stelle bewerben. Ich bin 24 Jahre alt und studiere in Köln. Letztes Jahr habe ich in einem Restaurant als Kellnerin gearbeitet. Ich bin pünktlich und spreche Spanisch, Englisch und Deutsch. Am Wochenende habe ich immer Zeit. Wie viele Stunden muss man arbeiten? Kann ich Sie anrufen? Mit freundlichen Grüßen, Julia Sosa" },
    20: { t: "Tenés que abrir una cuenta y te falta un papel. Escribile al banco: desde cuándo vivís ahí, para qué la necesitás, qué documentos tenés y qué preguntás.", min: 65,
          use: [["praep", 6, "6 preposiciones (für, mit, seit, bei, ohne, nach…)"], ["sie", 1, "1 forma de usted"]],
          model: "Sehr geehrte Damen und Herren, ich wohne seit März in Leipzig und möchte bei Ihnen ein Konto eröffnen. Ich brauche es für mein Gehalt, denn ich arbeite seit einer Woche bei einer Firma in der Stadt. Ich habe einen Pass und einen Vertrag, aber keine Anmeldung. Kann ich mit diesen Dokumenten zu Ihnen kommen? Ohne Konto bekomme ich leider kein Geld. Vielen Dank für Ihre Hilfe. Mit freundlichen Grüßen, Pablo Vera" },
    21: { t: "Una revista junta recuerdos de infancia. Contá uno: dónde vivías, qué hacías siempre y qué pasó un día.", min: 70,
          use: [["praet", 5, "5 verbos en Präteritum"], ["als", 1, "1 als (cuando, una vez)"]],
          model: "Als ich klein war, wohnten wir in einem Dorf ohne Kino. Am Sonntag gab es nur den Spielplatz und die Bäume. Wir konnten den ganzen Tag draußen spielen und mussten erst am Abend nach Hause gehen. Als ich acht Jahre alt war, fand ich hinter der Schule einen kleinen Hund. Er hatte Hunger. Ich nahm ihn mit und sagte zu meiner Mutter: Das ist ein Gast. Er blieb vierzehn Jahre bei uns." },
    22: { t: "Un amigo quiere dejar las redes. Contale qué te interesa a vos en internet, qué te molesta y qué esperás, y dale un consejo.", min: 70,
          use: [["verbprep", 4, "4 verbos con su preposición (warten auf, sich freuen über…)"]],
          model: "Lieber Max, ich verstehe dich gut. Ich interessiere mich für Musik und freue mich über gute Videos. Aber ich ärgere mich über die Werbung und warte manchmal eine Stunde auf nichts. Gestern habe ich an unsere Schulzeit gedacht: Wir haben uns auf den Sommer gefreut, nicht auf ein Like. Mein Rat: Mach eine Pause, aber geh nicht ganz weg. Schreib mir lieber einen Brief. Darauf freue ich mich! Deine Inés" },
    23: { t: "Es fin de año. Escribile a tu yo de dentro de un año: qué te proponés, para qué, y qué va a ser distinto.", min: 75,
          use: [["futur", 3, "3 formas de werden + infinitivo"], ["zu", 2, "2 infinitivos con zu (um mehr zu lernen, ich habe vor, … zu lesen)"]],
          model: "Liebe Clara in einem Jahr, wenn du das liest, wirst du besser Deutsch sprechen als ich heute. Ich habe vor, jeden Tag zu lesen, um mehr Wörter zu lernen. Ich werde weniger am Handy sein und werde mir mehr Zeit für meine Freunde nehmen. Vielleicht wirst du eine neue Arbeit haben. Ich hoffe, du hast nicht vergessen, warum wir das alles machen: um frei zu sein und um die Welt zu verstehen. Bis bald, Clara von heute" },
    24: { t: "Perdiste algo en un tren. Escribile a la oficina de objetos perdidos: describí el objeto, dónde ibas sentado y a la persona que quizás lo encontró.", min: 75,
          use: [["relativ", 3, "3 oraciones de relativo (…, der / die / das …)"]],
          model: "Sehr geehrte Damen und Herren, gestern habe ich im Zug nach Dresden eine Tasche vergessen. Es ist eine grüne Tasche, die nicht sehr groß ist. In der Tasche sind ein Buch, das ich für meine Prüfung brauche, und ein Schlüssel, der zu meiner Wohnung gehört. Ich saß neben einem Mann, der einen roten Hut trug und sehr freundlich war. Vielleicht hat er die Tasche gefunden. Können Sie mir bitte schreiben, wenn Sie etwas wissen? Mit freundlichen Grüßen, Tomás Gil" },
    25: { t: "Una amiga te cuenta que ganó 50.000 euros y no sabe qué hacer. Contestale: qué harías vos en su lugar y qué le aconsejás.", min: 80,
          use: [["konj", 5, "5 formas de Konjunktiv II (würde, wäre, hätte, könnte, solltest)"]],
          model: "Liebe Eva, was für eine Nachricht! An deiner Stelle würde ich zuerst eine Woche warten und nichts kaufen. Wenn ich so viel Geld hätte, wäre ich nervös und könnte nicht schlafen. Du solltest zuerst mit deiner Familie sprechen. Dann würde ich die Hälfte sparen, denn man weiß nie, was kommt. Und mit dem Rest? Ich würde reisen! Wir könnten zusammen nach Island fahren, das wäre ein Traum. Und du hättest endlich Zeit für dein Buch. Was meinst du? Dein Leo" },
    26: { t: "Tu tren se canceló y perdiste una combinación. Escribí un reclamo amable a la empresa: qué pasó, por qué, qué te costó y qué pedís.", min: 85,
          use: [["genitiv", 2, "2 veces wegen, trotz o während con genitivo"], ["konj", 1, "1 pedido amable (könnten Sie, ich würde…)"], ["sie", 2, "2 formas de usted"]],
          model: "Sehr geehrte Damen und Herren, am 3. Mai wollte ich mit dem Zug von Köln nach München fahren. Wegen eines Unwetters ist der Zug um 9 Uhr ausgefallen, und trotz der langen Wartezeit gab es keine Durchsage. Deshalb habe ich in Frankfurt meinen Anschluss verpasst und musste ein Hotel bezahlen. Während der Nacht war Ihr Schalter geschlossen. Ich verstehe, dass das Wetter nicht Ihre Schuld ist. Könnten Sie mir aber bitte die Kosten des Hotels erstatten? Die Rechnung finden Sie in der Anlage. Mit freundlichen Grüßen, Elena Díaz" }
  };

  /* ---------------------------------------------- lo que pide cada tarea */
  var PART = /^(?:ge\p{L}{2,}(?:t|en)|\p{L}{2,}ge\p{L}{2,}(?:t|en)|(?:be|ver|er|ent|zer|ge)\p{L}{2,}(?:t|en)|\p{L}{3,}iert)$/u;
  var HABEN = /^(?:habe|hab|hast|hat|haben|habt)$/, SEIN = /^(?:bin|bist|ist|sind|seid)$/;
  var SEINP = /^(?:gegangen|gekommen|geblieben|gewesen|gefahren|geflogen|gereist|gelaufen|aufgestanden|umgezogen|angekommen|abgefahren|ausgestiegen|eingestiegen|umgestiegen|gestorben|passiert|gewachsen|gefallen|aufgewacht|eingeschlafen|geworden|ausgefallen|zurückgekommen|weggegangen|ausgegangen|spazierengegangen)$/;
  // The auxiliary and its participle, in the same clause: how many (with sein, or all)
  function perfekt(solo) {
    return function (text, tk) {
      var n = 0;
      tk.forEach(function (t, i) {
        if (!t.w || !(solo ? SEIN.test(t.w) : HABEN.test(t.w) || SEIN.test(t.w))) return;
        for (var j = i + 1; j < tk.length && !(tk[j].p && /[.!?]/.test(tk[j].p)); j++) {
          if (!tk[j].w) continue;
          if (SEIN.test(t.w) ? SEINP.test(tk[j].w) : PART.test(tk[j].w) && !SEINP.test(tk[j].w)) { n++; if (!(tk[j + 1] && tk[j + 1].w === "und")) break; }
          if (HABEN.test(tk[j].w) || SEIN.test(tk[j].w)) break;
        }
      });
      return n;
    };
  }
  var RASGOS = {
    gruss: /(?<!\p{L})(?:hallo|guten (?:tag|morgen|abend)|tschüss|auf wiedersehen|bis (?:bald|morgen)|gute nacht)(?!\p{L})/giu,
    ich: /(?<!\p{L})ich(?!\p{L})/giu, frage: /\?/g,
    artikel: /(?<!\p{L})(?:der|die|das|ein|eine|einen)(?!\p{L})/giu, kein: /(?<!\p{L})kein(?:e|en)?(?!\p{L})/giu,
    haben: /(?<!\p{L})(?:habe|hast|hat|haben|habt)(?!\p{L})/giu, akk: /(?<!\p{L})(?:einen|keinen|den|meinen|deinen|seinen|ihren|unseren)(?!\p{L})/giu,
    zahl: /(?<!\p{L})(?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|\p{L}*zehn|\p{L}*zig|hundert)(?!\p{L})/giu,
    uhr: /(?<!\p{L})um (?:halb |viertel (?:vor|nach) )?(?:\p{L}+|\d+)(?: uhr)?/giu,
    modal: /(?<!\p{L})(?:kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|soll|sollst|sollen|möchte|möchtest|möchten)(?!\p{L})/giu,
    trennbar: /(?<!\p{L})(?:auf|an|ein|ab|mit|aus|vor|zu|fern|zurück|vorbei|um)(?=\s*(?:[.!?,;]|und(?!\p{L})|$))/gimu,
    befehl: /(?<!\p{L})(?:nimm|geh|steig|fahr|komm|warte|frag|ruf|lauf|bieg|nehmen sie|gehen sie|steigen sie|fahren sie)(?!\p{L})/giu,
    weg: /(?<!\p{L})(?:links|rechts|geradeaus|zu fuß|an der ecke|an der ampel)(?!\p{L})/giu,
    poss: /(?<!\p{L})(?:mein|dein|sein|ihr|unser|euer|eur)(?:e|en|em|er|es)?(?=\s+\p{L})/giu,
    perfekt: perfekt(false), perfektSein: perfekt(true),
    dativ: /(?<!\p{L})(?:mir|dir|ihm|ihr|ihnen|uns|euch|dem|einem|einer|meinem|meiner|deinem|deiner|ihrem|ihrer|seinem|seiner|den|zum|zur|beim|vom)(?!\p{L})/giu,
    wohin: /(?<!\p{L})(?:ins|ans|aufs|(?:in|an|auf|unter|über|neben|hinter|vor) (?:den|die|das|einen|eine))(?!\p{L})/giu,
    wo: /(?<!\p{L})(?:im|am|(?:in|an|auf|unter|über|neben|hinter|vor) (?:dem|der|einem|einer))(?!\p{L})/giu,
    adj: /(?<!\p{L})(?:der|die|das|den|dem|ein|eine|einen|einem|einer|kein|keine|keinen|mein|meine|meinen) \p{Ll}{2,}(?:e|en|er|es|em) \p{Lu}/gu,
    komparativ: /(?<!\p{L})(?:\p{Ll}{3,}er als|am \p{Ll}+sten|besser|lieber|mehr|höher|wärmer|kälter|länger|größer|billiger|leerer|schöner|heißer|älter|jünger)(?!\p{L})/gu,
    krank: /(?<!\p{L})(?:fieber|hals|kopf|bauch|rücken|husten|arzt|ärztin|tabletten?|\p{L}*schmerzen|krank|gesund|erkältet|erkältung|wehgetan|weh)(?!\p{L})/giu,
    neben: /(?<!\p{L})(?:weil|dass|wenn|obwohl|damit|ob|bevor|nachdem)(?!\p{L})/giu,
    sie: /(?<!\p{L})(?:Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)(?!\p{L})/gu,
    praep: /(?<!\p{L})(?:für|mit|seit|bei|beim|ohne|nach|von|vom|zu|zum|zur|aus|gegen|um|durch)(?!\p{L})/giu,
    praet: /(?<!\p{L})(?:war|waren|hatte|hatten|konnte|konnten|musste|mussten|wollte|wollten|durfte|durften|ging|gingen|kam|kamen|sah|sahen|gab|gaben|nahm|nahmen|fand|fanden|blieb|blieben|lief|liefen|fuhr|fuhren|schrieb|sprach|trank|saß|saßen|stand|standen|wusste|dachte|brachte|rief|schlief|aß|las|\p{Ll}{3,}(?:te|ten))(?!\p{L})/gu,
    als: /(?<!\p{L})als (?:ich|er|sie|wir|es|mein|meine|der|die|das)(?!\p{L})/giu,
    verbprep: /(?<!\p{L})(?:warte\p{Ll}*|gewartet|freu\p{Ll}*|gefreut|ärger\p{Ll}*|geärgert|interessier\p{Ll}*|erinner\p{Ll}*|träum\p{Ll}*|denk\p{Ll}*|gedacht|sorgen|sprech\p{Ll}*|achte\p{Ll}*|worauf|darauf|darüber|daran|dafür|wofür|worüber)(?!\p{L})/giu,
    futur: /(?<!\p{L})(?:werde|wirst|wird|werden|werdet)(?!\p{L})/giu, zu: /(?<!\p{L})zu \p{Ll}+(?:en|n)(?!\p{L})/gu,
    relativ: /, (?:(?:in|mit|von|auf|für|an|bei|zu|aus) )?(?:der|die|das|den|dem|denen|dessen|deren) \p{L}/gu,
    konj: /(?<!\p{L})(?:würde|würdest|würden|würdet|wäre|wärst|wären|hätte|hättest|hätten|könnte|könntest|könnten|müsste|müsstest|solltest|sollten|dürfte)(?!\p{L})/giu,
    genitiv: /(?<!\p{L})(?:wegen|trotz|während) (?:des|der|eines|einer|meines|meiner|\p{L}+)(?!\p{L})/giu
  };

  /* ------------------------------------------------------------- reglas */
  var SUJ = /^(?:ich|du|er|wir|man|es)$/;
  var ADV = /^(?:heute|gestern|morgen|dann|danach|jetzt|deshalb|deswegen|trotzdem|außerdem|leider|vielleicht|manchmal|normalerweise|später|hier|dort|zuerst|plötzlich|natürlich|darum|daher)$/;
  var FIN = /^(?:bin|bist|ist|sind|seid|habe|hast|hat|haben|habt|kann|kannst|können|muss|musst|müssen|will|willst|wollen|möchte|möchtest|soll|sollst|darf|darfst|war|waren|hatte|hatten|gehe|gehst|geht|komme|kommst|kommt|mache|machst|macht|wohne|wohnst|wohnt|arbeite|arbeitest|arbeitet|lerne|lernst|lernt)$/;
  var DAT_NO = { mit: 1, von: 1, aus: 1, bei: 1, nach: 1, zu: 1, seit: 1 }, AKK_NO = { "für": 1, ohne: 1, gegen: 1, durch: 1 };
  var A_DAT = { das: "dem", die: "der", einen: "einem", eine: "einer", meine: "meiner", mich: "mir", dich: "dir", ihn: "ihm" };
  var A_AKK = { dem: "den / das", einem: "einen / ein", meinem: "meinen / mein", mir: "mich", dir: "dich", ihm: "ihn", ihnen: "sie" };
  var ES = { y: "und", el: null, la: null, los: null, las: null, pero: "aber", con: "mit", muy: "sehr", porque: "weil", "también": "auch", para: "für", cuando: "wenn", como: "wie", yo: "ich", una: "eine", gracias: "danke" };
  var PERS = { ich: /^(?:bin|habe|hab|kann|muss|will|darf|soll|möchte|weiß|mag|war|hatte|\p{L}+(?:e|te))$/u };
  var MAL_ICH = { bist: "bin", ist: "bin", sind: "bin", hast: "habe", hat: "habe", haben: "habe", kannst: "kann", "können": "kann", musst: "muss", "müssen": "muss", willst: "will", wollen: "will", gehen: "gehe", geht: "gehe", kommen: "komme", kommt: "komme", wohnt: "wohne", wohnen: "wohne", arbeitet: "arbeite", arbeiten: "arbeite", macht: "mache", machen: "mache" };
  var MAL_ER = { bin: "ist", bist: "ist", habe: "hat", hast: "hat", kannst: "kann", muss: null, komme: "kommt", gehe: "geht", wohne: "wohnt", arbeite: "arbeitet", mache: "macht" };
  var MAL_WIR = { bin: "sind", ist: "sind", bist: "sind", habe: "haben", hat: "haben", hast: "haben", kann: "können", muss: "müssen", will: "wollen", gehe: "gehen", geht: "gehen", komme: "kommen", kommt: "kommen" };

  /* Lo que más se le escapa a un hispanohablante de B1 para arriba (5.0): el
     verbo al final, la coma antes de la subordinada, el caso después de cada
     preposición, el orden con participio y con «um … zu». */
  var SUB = /^(?:weil|dass|obwohl|wenn|ob|bevor|nachdem|sobald|solange|falls|indem|sodass)$/;
  var FINC = /^(?:bin|bist|ist|sind|seid|habe|hast|hat|haben|habt|kann|kannst|muss|musst|will|willst|soll|sollst|darf|darfst|möchte|möchtest|war|waren|hatte|hatten|wird|werde|würde|würden|wäre|wären|hätte|hätten|könnte|kommt|komme|geht|gehe|gibt|macht|mache|bleibt|bleibe)$/;
  var ANTES_COMA = /^(?:und|oder|aber|sondern|denn|auch|nur|so|als|erst|selbst|besonders|gerade|vor|allem|sogar|bis|ohne|außer|anstatt|statt|dadurch|nicht|wie|weder|noch|zwar|insbesondere|immer|nachdem|kurz|lange|jahre|tage|wochen|monate|stunden|minuten|egal|vielleicht|gleich|entweder|was|wer|wo|sowie|etwa|zumal|vorausgesetzt)$/;
  var VERBPREP = { warte: ["für", "auf"], wartest: ["für", "auf"], wartet: ["für", "auf"], warten: ["für", "auf"], gewartet: ["für", "auf"], "träume": ["mit", "von"], "träumt": ["mit", "von"], "geträumt": ["mit", "von"], interessiert: ["an", "für"], interessiere: ["an", "für"], erinnere: ["von", "an"], erinnert: ["von", "an"], "verliebt": ["von", "in"], "hängt": ["an", "von"], glaube: ["in", "an"] };
  var NOMI = { mir: "ich", mich: "ich", dir: "du", dich: "du", ihm: "er", ihn: "er" };
  var ARRANCA = /^(?:seit|im|am|in|nach|vor|mit|bei|für|ohne|meiner|heute|gestern|morgen|jetzt|dann|danach|deshalb|trotzdem|letzte|letztes|letzten|nächste|nächstes|jeden|jedes|früher|zuerst|außerdem|leider|vielleicht|manchmal|oft)$/;
  var CORTO = /^(?:ich|er|wir|es|man)$/;
  function reglas2(c, i, tk, w, G) {
    var t = tk[i], a = w(i), b = w(i + 1), k, g, x;
    // la coma antes de la subordinada
    if (/^(?:weil|dass|obwohl|ob)$/.test(a) && !t.cap && !t.start && w(i - 1) && !tk[i].cita && !ANTES_COMA.test(w(i - 1))) {
      c.marca(i - 1, 2, "puntuacion", tk[i - 1].o + ", " + t.o, "Delante de *" + a + "* va siempre coma: abre una oración subordinada."); return true;
    }
    // el verbo conjugado, al final de la subordinada
    if (SUB.test(a) && !(a === "ob" && w(i - 1) === "als")) {
      for (k = i + 2; k < i + 9 && w(k); k++) {
        if (!FINC.test(w(k))) continue;
        if (!w(k + 1) || /^(?:und|oder|als|wie|aber|sondern|weil|dass|ob)$/.test(w(k + 1)) || tk[k + 1].cita) break;
        for (x = k + 1; w(x) && /(?:en|n|te)$/.test(w(x)) && !tk[x].cap; x++) { /* «hat machen wollen» */ }
        if (!w(x)) break;
        if (FINC.test(w(x)) || /^(?:ich|du|er|wir|es|sie|man)$/.test(w(k + 1))) break;
        for (x = k + 1; w(x) && !/^(?:und|oder)$/.test(w(x)); x++) { /* the end of the clause */ }
        c.marca(k, 1, "orden", null, "Detrás de *" + a + "* el verbo conjugado va al final de la oración: *… " + tk[x - 1].o + " " + tk[k].o + "*."); return true;
      }
    }
    // für der, gegen der…: acusativo
    if (/^(?:für|gegen|durch|ohne)$/.test(a) && (b === "der" || b === "einer" || b === "meiner" || b === "deiner" || b === "seiner" || b === "ihrer") && G[w(i + 2)] && tk[i + 2].cap) {
      g = G[w(i + 2)]; x = b === "der" ? (g === "m" ? "den" : g === "n" ? "das" : "die") : b.slice(0, -2) + (g === "m" ? "en" : g === "n" ? "" : "e");
      c.marca(i, 2, "caso", t.o + " " + x, "*" + a + "* pide siempre acusativo."); return true;
    }
    // mit seiner Bruder: el dativo de un masculino o un neutro
    if (DAT_NO[a] && /^(?:der|einer|meiner|deiner|seiner|ihrer|unserer|keiner)$/.test(b) && tk[i + 2] && tk[i + 2].cap && /^[mn]$/.test(G[w(i + 2)] || "") && !/^[A-ZÄÖÜ]/.test((tk[i + 3] || {}).o || "")) {
      x = b === "der" ? "dem" : b.slice(0, -1) + "m";
      c.marca(i, 3, "caso", t.o + " " + x + " " + tk[i + 2].o, "*" + a + "* pide dativo, y *" + tk[i + 2].o + "* es " + (G[w(i + 2)] === "m" ? "masculino" : "neutro") + ": *" + x + "*."); return true;
    }
    // trotz dem Regen, wegen den Problemen
    if (/^(?:trotz|wegen)$/.test(a) && /^(?:dem|den|einem|meinem|seinem|ihrem)$/.test(b) && tk[i + 2]) {
      x = b === "den" ? "der" : b === "dem" ? "des" : b.slice(0, -1) + "s";
      c.marca(i, 2, "caso", t.o + " " + x, "Por escrito, *" + a + "* pide genitivo: *" + a + " " + x + " …*" + (x !== "der" ? ", y el sustantivo toma *-s* o *-es*." : ".")); return true;
    }
    // ich habe vergessen das Buch
    if (HABEN.test(a)) {
      for (k = i + 1; k < i + 5 && w(k); k++) if (PART.test(w(k)) && !tk[k].cap && /^(?:das|den|die|ein|eine|einen|mein|meine|meinen|viel|viele)$/.test(w(k + 1)) && tk[k + 2] && tk[k + 2].cap && !tk[k + 1].cita && (!w(k + 3) || /^(?:und|oder)$/.test(w(k + 3)))) {
        c.marca(k, 3, "orden", tk[k + 1].o + " " + tk[k + 2].o + " " + tk[k].o, "El participio va al final: todo lo demás queda antes."); return true;
      }
    }
    // die Leute ist
    if (/^(?:leute|eltern|ferien|geschwister)$/.test(a) && (t.start || /^(?:die|meine|deine|seine|ihre|unsere)$/.test(w(i - 1))) && /^(?:ist|hat|war|hatte|kommt|geht|macht|will|kann|muss)$/.test(b)) {
      x = { ist: "sind", hat: "haben", war: "waren", hatte: "hatten", kommt: "kommen", geht: "gehen", macht: "machen", will: "wollen", kann: "können", muss: "müssen" }[b];
      c.marca(i + 1, 1, "conjugacion", x, "*" + t.o + "* es siempre plural."); return true;
    }
    // warten für, träumen mit…
    if (VERBPREP[a]) for (k = i + 1; k < i + 4 && w(k); k++) if (w(k) === VERBPREP[a][0] && w(k + 1) && !tk[k + 1].p) {
      if (a === "glaube" && !/^(?:gott|dich|die|den|das)$/.test(w(k + 1)) || a === "hängt" && w(i + 1) !== "an" || /^interessiert?$/.test(a) && k > i + 2) break;
      if (a === "hängt" && !/^(?:ab)$/.test(w(k + 3)) && !/^(?:ab)$/.test(w(k + 4))) break;
      c.marca(k, 1, "preposicion", VERBPREP[a][1], "Este verbo lleva *" + VERBPREP[a][1] + "*, no lo que se traduce del castellano."); return true;
    }
    // größer als mir
    if (a === "als" && NOMI[b] && /er$|^(?:mehr|weniger)$/.test(w(i - 1)) && /^(?:ist|sind|bin|bist|war|waren|viel|noch)$/.test(w(i - 2)) && !w(i + 2)) {
      c.marca(i, 2, "caso", "als " + NOMI[b], "Se compara con el sujeto: *als ich*, *als du* (en castellano, «que yo»)."); return true;
    }
    // es gibt ein Mann
    if (a === "gibt" && (b === "es" || w(i - 1) === "es")) {
      k = b === "es" ? i + 2 : i + 1;
      if (/^(?:ein|der|kein)$/.test(w(k)) && G[w(k + 1)] === "m" && tk[k + 1].cap && !tk[k + 1].cita) { x = w(k) === "der" ? "den" : w(k) + "en"; c.marca(k, 1, "caso", x, "*Es gibt* lleva acusativo."); return true; }
    }
    // ich muss zu gehen
    if (/^(?:kann|kannst|können|muss|musst|müssen|will|willst|wollen|soll|sollst|sollen|darf|darfst|dürfen|möchte|möchten)$/.test(a) && b === "zu" && /en$/.test(w(i + 2)) && !tk[i + 2].cap && !w(i + 3)) {
      c.marca(i + 1, 2, "verbo", tk[i + 2].o, "Con *können, müssen, wollen…* el infinitivo va solo, sin *zu*."); return true;
    }
    // um zu lernen Deutsch
    if (a === "um" && b === "zu" && /e?n$/.test(w(i + 2)) && !tk[i + 2].cap && w(i + 3) && !/^(?:und|oder|als)$/.test(w(i + 3))) {
      c.marca(i, 4, "orden", t.o + " " + tk[i + 3].o + " … zu " + tk[i + 2].o, "En *um … zu*, el infinitivo va al final y lo demás queda en el medio."); return true;
    }
    // der Mann, der ich kenne
    if (a === "der" && tk[i - 1] && tk[i - 1].p === "," && /^(?:ich|du|wir)$/.test(b) && G[w(i - 2)] === "m") {
      c.marca(i, 1, "caso", "den", "En la relativa, el que hace la acción es *" + b + "*: *" + tk[i - 2].o + "* es el objeto, *den*."); return true;
    }
    // «Seit drei Jahren ich lerne»: el verbo, segundo
    if (t.start && ARRANCA.test(a) && !(ADV.test(a) && SUJ.test(b) && FIN.test(w(i + 2)))) {
      for (k = i + 1; k < i + 7 && w(k); k++) {
        if (/^(?:\p{L}+(?:e|t|st|te|ten))$/u.test(w(k)) && !tk[k].cap && !/^(?:heute|letzte|nächste|erste|zweite|beste|ganze|meine|deine|eine|diese|jede|seine|ihre|alte|kurze|viele|nicht|recht|fast|jetzt|oft|zuletzt)$/.test(w(k)) || FINC.test(w(k)) || SUB.test(w(k)) || /^(?:als|wo|was|wer|die|das|der)$/.test(w(k)) && k > i + 1) break;
        if (!CORTO.test(w(k))) continue;
        if (k === i + 1 && !/^(?:heute|gestern|morgen|jetzt|dann|danach|deshalb|trotzdem|früher|zuerst|außerdem|leider|vielleicht|manchmal|oft)$/.test(a)) break;
        x = w(k + 1);
        if (x && !tk[k + 1].cap && (FINC.test(x) || w(k) === "ich" && /[^aeiou]e$/.test(x) && !/^(?:heute|gerne|alle|keine|meine|eine|diese|müde|beide|bitte)$/.test(x) || w(k) === "wir" && /en$/.test(x) && c.lex.forma[x] || /^(?:er|es|man)$/.test(w(k)) && /[^aeiou]t$/.test(x) && !/^(?:nicht|jetzt|oft|fast|recht|selbst|dort|erst|sonst)$/.test(x))) {
          c.marca(k, 2, "orden", tk[k + 1].o + " " + tk[k].o, "El verbo va segundo: lo del principio cuenta como lo primero, y el sujeto pasa detrás."); return true;
        }
        break;
      }
    }
    return false;
  }
  function tratoDe(c, tk, w) {
    if (!/(?<!\p{L})Sehr geehrte/u.test(c.text) || /(?:^|\n)\s*(?:Lieber?|Hallo) /.test(c.text)) return;   // varias cartas: puede pasar de Sie a du
    for (var i = 0; i < tk.length; i++) if (/^(?:du|dich|dir|dein|deine|deinen|deinem|deiner)$/.test(w(i))) {
      c.marca(i, 1, "registro", { du: "Sie", dich: "Sie", dir: "Ihnen" }[w(i)] || "Ihr" + w(i).slice(4), "Una carta que empieza con *Sehr geehrte…* va de *Sie* hasta el final."); return;
    }
  }

  function reglas(c) {
    var tk = c.toks, G = c.lex.generos || {}, w = function (i) { return tk[i] && tk[i].w || ""; }, i;
    tratoDe(c, tk, w);
    var finOracion = function (k) { return !tk[k] || !!tk[k].p; };
    for (i = 0; i < tk.length; i++) {
      var t = tk[i], a = w(i), b = w(i + 1);
      if (!a) continue;
      if (reglas2(c, i, tk, w, G)) continue;
      // castellano metido
      if (Object.prototype.hasOwnProperty.call(ES, a) && !t.cap && (a === "y" ? !!w(i - 1) && !!b : !c.lex.forma[a])) { c.marca(i, 1, "espanol", ES[a], "Es castellano."); continue; }
      // ß de antes de 1996
      if (/^(?:daß|muß|mußt|mußte|wußte|gewußt|bißchen|läßt|häßlich)$/.test(a)) { c.marca(i, 1, "ortografia", t.o.replace("ß", "ss"), "Después de vocal corta va *ss*: la *ß* quedó para las largas (*Straße, heißen*)."); continue; }
      // un sustantivo en minúscula: en el curso solo aparece con mayúscula
      var f = c.lex.forma[a];
      if (!t.cap && f && G[a] && !f[a]) { var S = a.charAt(0).toUpperCase() + a.slice(1); c.marca(i, 1, "mayuscula", S, "Es un sustantivo: siempre con mayúscula, en cualquier lugar de la oración."); continue; }
      // el verbo, segundo
      if (t.start && ADV.test(a) && SUJ.test(b) && FIN.test(w(i + 2))) {
        c.marca(i, 3, "orden", t.o + " " + w(i + 2) + " " + b, "El verbo va segundo: si la oración empieza con *" + t.o + "*, el sujeto pasa detrás del verbo."); continue;
      }
      // weil / dass / obwohl + sujeto + verbo + algo más
      if (/^(?:weil|dass|obwohl)$/.test(a) && SUJ.test(b) && FIN.test(w(i + 2)) && !finOracion(i + 3) && !/^(?:und|oder|aber|kann|muss|will|soll|würde|haben|sein|werden)$/.test(w(i + 3))) {
        c.marca(i + 2, 1, "orden", null, "Detrás de *" + a + "* el verbo conjugado va al final de la oración: *" + a + " " + b + " … " + w(i + 2) + "*."); continue;
      }
      // la persona del verbo, pegado a su pronombre
      if (!/^(?:und|oder)$/.test(w(i - 1)) || t.start) {
        var M = a === "ich" ? MAL_ICH : a === "er" ? MAL_ER : a === "wir" ? MAL_WIR : null;
        if (M && M[b] && !(b === "habe" && c.week >= 35) && !(a === "ich" && finOracion(i + 2) && /en$/.test(b)) && !/^(?:und|oder|als|wie|weil|dass|wenn|ob|was|wo|warum|wann)$/.test(w(i - 1))) {
          c.marca(i + 1, 1, "conjugacion", M[b], "Con *" + a + "*, *" + M[b] + "*."); continue;
        }
      }
      // haben con un verbo de movimiento
      if (HABEN.test(a)) {
        for (var j = i + 1; j < tk.length && !tk[j].p && !HABEN.test(w(j)) && !SEIN.test(w(j)); j++) {
          if (/^(?:gegangen|gekommen|geblieben|aufgestanden|umgezogen|angekommen|ausgestiegen|eingestiegen|gewesen|gestorben|eingeschlafen)$/.test(w(j)) || /^(?:gefahren|geflogen|gereist|gelaufen)$/.test(w(j)) && /^(?:nach|zum|zur|zu)$/.test(w(j - 2)) && !/^(?:den|das|die|ihn|es|sie|mein|meine|meinen)$/.test(w(i + 1))) {
            var AU = { habe: "bin", hab: "bin", hast: "bist", hat: "ist", haben: "sind", habt: "seid" };
            c.marca(i, 1, "auxiliar", AU[a], "*" + tk[j].o + "* va con *sein*: moverse, quedarse o cambiar de estado."); break;
          }
        }
        if (/^(?:habe|hab)$/.test(a) && /^\d+$/.test((tk[i + 1] || {}).o || "") && w(i + 2) === "jahre") { c.marca(i, 3, "espanol", "bin " + tk[i + 1].o + " Jahre alt", "La edad va con *sein*: «soy de tantos años»."); continue; }
      }
      // preposición y caso
      if (DAT_NO[a] && A_DAT[b] && !(a === "nach" && w(i - 1) === "je") && !(b === "ein") && !(b === "die" && a === "von" && /^(?:sich)$/.test(w(i + 2)))) {
        var n2 = (tk[i + 2] || {}).o || "", g = G[n2.toLowerCase()];
        var bien = b === "die" ? (g === "pl" ? "den" : g === "f" ? "der" : "der / den") : A_DAT[b];
        c.marca(i, 2, "caso", t.o + " " + bien, "*" + a + "* pide siempre dativo."); continue;
      }
      if (AKK_NO[a] && A_AKK[b] && !(a === "ohne" && b === "dem")) { c.marca(i, 2, "caso", t.o + " " + A_AKK[b], "*" + a + "* pide siempre acusativo."); continue; }
      // artículo y género, solo donde la forma no deja dudas
      var sig = tk[i + 1];
      if (sig && sig.cap && !sig.cita && G[b] && b !== "uhr" && !(tk[i - 1] && tk[i - 1].p === ",")) {
        var gg = G[b], quien = gg === "m" ? "masculino" : gg === "f" ? "femenino" : "neutro";
        if (a === "ein" && gg === "f") { c.marca(i, 2, "genero", (t.cap ? "Eine " : "eine ") + sig.o, "*" + sig.o + "* es femenino."); continue; }
        if (a === "eine" && (gg === "m" || gg === "n")) { c.marca(i, 2, "genero", (t.cap ? "Ein " : "ein ") + sig.o, "*" + sig.o + "* es " + quien + (gg === "m" ? " (*einen* si es el objeto)" : "") + "."); continue; }
        if (a === "einen" && (gg === "f" || gg === "n") && !/^deutschen$/.test(b)) { c.marca(i, 2, "genero", (gg === "f" ? "eine " : "ein ") + sig.o, "*" + sig.o + "* es " + quien + ": *einen* es solo del masculino."); continue; }
        if (a === "das" && (gg === "m" || gg === "f" && !/e$/.test(b)) && !/^(?:ist|sind|war|waren)$/.test(w(i - 1))) { c.marca(i, 2, "genero", (t.cap ? (gg === "m" ? "Der " : "Die ") : (gg === "m" ? "der " : "die ")) + sig.o, "*" + sig.o + "* es " + quien + "."); continue; }
      }
      // nach Hause / zu Hause
      if (a === "zu" && b === "hause" && /^(?:gehe|gehst|geht|gehen|fahre|fährt|fahren|komme|kommt|kommen|gegangen|gefahren|gekommen)$/.test(w(i + 2))) { c.marca(i, 2, "preposicion", "nach Hause", "Adónde: *nach Hause*. *Zu Hause* es dónde."); continue; }
      if (/^(?:bin|bist|ist|sind|bleibe|bleibt|bleiben|war|waren)$/.test(a) && b === "nach" && w(i + 2) === "hause" && finOracion(i + 3)) { c.marca(i + 1, 2, "preposicion", "zu Hause", "Dónde: *zu Hause*. *Nach Hause* es adónde."); continue; }
      if (/^(?:wann|wenn)$/.test(a) && b === "ich" && /^(?:klein|jung)$/.test(w(i + 2)) && w(i + 3) === "war") { c.marca(i, 1, "lexico", t.cap ? "Als" : "als", "Un «cuando» del pasado, una sola vez en la vida: *als*."); continue; }
      if (a === "es" && b === "macht" && /^(?:kalt|warm|heiß)$/.test(w(i + 2))) { c.marca(i + 1, 1, "espanol", "ist", "«Hace frío» es *es ist kalt*."); continue; }
    }
  }

  var AI_TYPES = {
    genero: "género del sustantivo (der, die, das)", articulo: "artículo (forma, falta o sobra)",
    caso: "caso (nominativo, acusativo, dativo, genitivo)", declinacion: "terminación del adjetivo",
    plural: "plural del sustantivo", mayuscula: "mayúscula de los sustantivos",
    orden: "orden de las palabras (verbo en segundo lugar, verbo al final)", separable: "verbo separable",
    preposicion: "preposición (o el caso que pide)", pronombre: "pronombre (ich/mich/mir, Sie/du)",
    sujeto: "falta el sujeto", kein: "kein / nicht", conjugacion: "conjugación (persona o número)",
    tiempo: "tiempo verbal (Perfekt, Präteritum)", auxiliar: "auxiliar haben / sein", participio: "participio (ge-…-t, ge-…-en)",
    konjunktiv: "Konjunktiv II (würde, hätte, wäre, könnte)", modal: "verbo modal",
    umlaut: "diéresis (ä, ö, ü) o ß", ortografia: "ortografía", espanol: "palabra o construcción del castellano",
    falso_amigo: "falso amigo", lexico: "palabra equivocada", registro: "registro (du / Sie)",
    faltante: "falta una palabra", sobrante: "sobra una palabra",
    estilo: "correcto pero poco natural (sugerencia, no error)"
  };

  // The tenses the learner knows, by level (the German course has no conjugator yet).
  function tensesOf(ctx) {
    if (ctx && ctx.tenses) return ctx.tenses;
    var lv = (ctx && ctx.level) || "A1";
    return lv === "A1" ? "presente (Präsens) y, si hace falta, Perfekt muy simple" :
           lv === "A2" ? "Präsens, Perfekt, Präteritum de sein, haben y los modales" :
           lv === "B1" ? "Präsens, Perfekt, Präteritum, futuro con werden y Konjunktiv II (würde, hätte, wäre, könnte)" :
           "todos los tiempos, Konjunktiv I y II y la voz pasiva";
  }
  function wordsOf(ctx) {
    var w = (ctx && ctx.words) || [];
    return w.length ? " El alumno conoce, entre otras, estas palabras: " + w.slice(0, 100).join(", ") + "." : "";
  }

  // German first: the vocabulary list is a preference, never a reason to write broken German.
  var DEUTSCH_ZUERST = "Tu alemán tiene que ser SIEMPRE correcto y natural, alemán estándar de Alemania: género, caso y terminación de los adjetivos " +
    "bien, sustantivos con mayúscula, el verbo conjugado en segundo lugar y el infinitivo o participio al final, «Sie» si la situación es formal y «du» si es entre amigos. " +
    "Preferí palabras simples y frecuentes y oraciones cortas, pero nunca sacrifiques la gramática ni el sentido.";

  /* ------------------------------------------------------------ Sprechen
     Role-play with a goal (Wang et al. 2025; Dugan et al. 2026): hard,
     measurable rules instead of a persona; one recast and at most one note
     per turn. */
  function parlaScenarioPrompt(ctx) {
    return "Diseñá un role-play breve en alemán para un hispanohablante rioplatense de nivel " + ctx.level + " (semana " + ctx.week +
      " de 52). Función de la semana: «" + ctx.fare + "». Tema: «" + ctx.tema + "». La situación pasa en Alemania " +
      "(una panadería, el U-Bahn, la oficina de Bürgeramt, un Biergarten, una WG, el trabajo…).\n" +
      "Reglas: el alumno tiene que conseguir TRES objetivos comunicativos concretos y verificables hablando con vos. " +
      "Vos hacés un personaje con un rol claro (panadero, vecina, compañero de piso, empleado…), no un profesor. Frases de máximo " + ctx.maxWords + " palabras. " +
      "Usá solo estos tiempos verbales: " + tensesOf(ctx) + ". " + DEUTSCH_ZUERST + wordsOf(ctx) + "\n" +
      "Respondé SOLO con JSON, con estos nombres de campo tal cual (sin traducirlos ni envolverlos en otro objeto): {\"titolo\": \"título corto en alemán\", \"ruolo_ia\": \"quién sos, en alemán\", " +
      "\"situazione_es\": \"la situación explicada al alumno en castellano, 2 oraciones\", " +
      "\"obiettivi\": [\"objetivo 1 en castellano\", \"objetivo 2\", \"objetivo 3\"], " +
      "\"apertura\": \"tu primera frase en alemán, en personaje\", \"parole_utili\": [\"6 palabras o expresiones alemanas útiles, los sustantivos con artículo\"]}";
  }
  function parlaTurnPrompt(scen, history, userText, ctx, done) {
    var pending = scen.obiettivi.map(function (o, i) { return (done || []).indexOf(i + 1) < 0 ? (i + 1) + ") " + o : null; }).filter(Boolean);
    return "Seguís un role-play en alemán con un alumno hispanohablante de nivel " + ctx.level + ". Tu personaje: " + scen.ruolo_ia +
      ". Situación: " + String(scen.situazione_es || "").replace(/\.\s*$/, "") + ". Objetivos del alumno: " + scen.obiettivi.map(function (o, i) { return (i + 1) + ") " + o; }).join(" ") +
      (pending.length ? ". Todavía le faltan: " + pending.join(" ") : "") + "\n" +
      "Cómo conversar: respondé primero a lo que el alumno acaba de decir o preguntar (si te pregunta algo, contestalo en personaje, con un dato concreto); " +
      "no repitas lo que ya dijiste antes; mantené el hilo de la situación; terminá con UNA pregunta simple que lo acerque a un objetivo pendiente. " +
      "Si el alumno escribe algo raro, en castellano o fuera de tema, reaccioná con naturalidad en alemán y volvé a la situación.\n" +
      "Reglas: en personaje, en alemán, máximo " + ctx.maxWords + " palabras, solo estos tiempos: " + tensesOf(ctx) + ". " + DEUTSCH_ZUERST + wordsOf(ctx) + "\n" +
      "No corrijas dentro del diálogo. En \"recast\" dá la frase del alumno corregida con el cambio mínimo (o \"\" si estaba bien): fijate en el orden " +
      "(verbo en segundo lugar, verbo al final en las subordinadas), el caso después de las preposiciones, el género, las mayúsculas y las palabras del castellano. " +
      "En \"nota_es\", UNA observación breve en castellano sobre el error más importante (o vacío); no inventes reglas.\n" +
      "Objetivos: un objetivo está cumplido si el alumno lo logró de forma comprensible, aunque sea con errores.\n" +
      "Conversación hasta ahora:\n" + history.map(function (h) { return (h[0] === "ia" ? "Personaje: " : "Alumno: ") + h[1]; }).join("\n") +
      "\nAlumno: " + userText + "\n\n" +
      "Respondé SOLO con JSON: {\"risposta\": \"tu turno en alemán\", \"recast\": \"la frase del alumno corregida, o \\\"\\\" si estaba bien\", " +
      "\"nota_es\": \"una observación o vacío\", \"obiettivi_raggiunti\": [números de TODOS los objetivos cumplidos por el alumno hasta ahora], \"fine\": true si los tres objetivos están cumplidos}";
  }
  // Only the hard words, by simpler synonyms: the sentence stays German.
  function parlaRewritePrompt(reply, miss) {
    return "Schreib diesen Satz in einfachem Deutsch neu und ersetze nur diese schwierigen Wörter durch häufigere Synonyme: " + miss.join(", ") +
      ". Gleicher Sinn, vollständiger und grammatisch korrekter Satz (Kasus, Genus, Wortstellung, Großschreibung), höchstens 25 Wörter. " +
      "Satz: «" + reply + "». Antworte NUR mit JSON: {\"risposta\": \"...\"}";
  }
  function parlaReviewPrompt(scen, history) {
    var mine = history.map(function (h, i) { return h[0] === "me" ? i : -1; }).filter(function (i) { return i >= 0; });
    return "Sos profesor de alemán. Un alumno hispanohablante escribió estas frases en un role-play (situación: " + scen.situazione_es + ").\n" +
      "Conversación:\n" + history.map(function (h, i) { return (h[0] === "ia" ? "Personaje: " : "Alumno [" + i + "]: ") + h[1]; }).join("\n") + "\n\n" +
      "Revisá cada frase del alumno. Corrección mínima: cambiá solo lo que está mal, no reescribas lo que ya es correcto. Mirá el orden de las palabras " +
      "(verbo en segundo lugar, verbo al final en las subordinadas, separables), el caso, el género y las terminaciones, las mayúsculas, las diéresis y ß, " +
      "y el castellano metido. Lo coloquial correcto (Ich hab, gibt's) no es error. Si la frase está bien, \"ok\": true. No inventes reglas.\n" +
      "Respondé SOLO con JSON: {\"frasi\": [{\"i\": número de la frase, \"ok\": true o false, \"corretta\": \"la frase corregida\", " +
      "\"nota\": \"una observación breve en castellano rioplatense, o vacío\", \"tipo\": \"el tipo del error principal, uno de: " + Object.keys(AI_TYPES).join(", ") + "\"}]} con una entrada para cada una de estas frases: " + mine.join(", ");
  }
  /* The turn as a chat: the rules in the system message, the conversation as
     real turns, and the format with the learner's message. */
  function parlaTurnChat(scen, history, userText, ctx, done) {
    var full = parlaTurnPrompt(scen, [], "", ctx, done);
    var cut = full.indexOf("Conversación hasta ahora:"), at = full.indexOf("Respondé SOLO con JSON");
    var rules = cut > 0 ? full.slice(0, cut).trim() : full, fmt = at > 0 ? full.slice(at) : "";
    var msgs = [{ role: "user", content: "(Empieza el role-play.)" }];
    history.forEach(function (h) {
      var text = String(h[1] || "");
      if (h[0] === "ia" && /^\(/.test(text)) return;                 // avisos de la app, no del personaje
      var role = h[0] === "ia" ? "assistant" : "user", last = msgs[msgs.length - 1];
      if (last.role === role) last.content += "\n" + text; else msgs.push({ role: role, content: text });
    });
    if (msgs[msgs.length - 1].role === "user") msgs[msgs.length - 1].content += "\n" + userText; else msgs.push({ role: "user", content: userText });
    fmt = fmt.replace('{\"risposta\"', '{\"capito\": \"en castellano y en pocas palabras, qué dijo, pidió o preguntó el alumno en su ÚLTIMO mensaje\", \"risposta\"');
    return { system: rules + "\nCada mensaje del alumno llega como un turno. Tu \"risposta\" responde a ESE mensaje: si pregunta, contestá con un dato concreto; si pide algo, dáselo o negocialo en personaje; si cuenta algo, reaccioná a eso. Nunca sigas un guion propio ignorando lo que escribió.\n" + fmt, messages: msgs };
  }
  function parlaGoalsPrompt(scen, history) {
    return "Sos profesor de alemán. Un alumno hispanohablante hace un role-play escrito. Situación: " + String(scen.situazione_es || "") + "\n" +
      "Sus objetivos:\n" + scen.obiettivi.map(function (o, i) { return (i + 1) + ") " + o; }).join("\n") + "\n\n" +
      "Conversación:\n" + history.map(function (h) { return (h[0] === "ia" ? "Personaje: " : "Alumno: ") + h[1]; }).join("\n") + "\n\n" +
      "¿Qué objetivos ya cumplió el alumno con lo que ÉL escribió? Un objetivo está cumplido si lo intentó de forma comprensible, aunque tenga errores de " +
      "gramática o use palabras del castellano; no hace falta que use palabras exactas. No cuenta lo que dijo el personaje.\n" +
      "Respondé SOLO con JSON: {\"cumplidos\": [números], \"motivo\": \"una frase en castellano\"}";
  }

  // Every request goes through the core client (js/ia.js).
  function llm(prompt, keys, done, opts) {
    var C = root.IA || IA;
    if (!C) return done(new Error("sin cliente de IA"));
    return C.llm(prompt, keys, done, opts);
  }
  function parlaGoals(scen, history, keys, done) { llm(parlaGoalsPrompt(scen, history), keys, done, { max: 200 }); }
  function parlaStart(ctx, keys, done) { llm(parlaScenarioPrompt(ctx), keys, done, { max: 900 }); }
  // opts.stream: the character's line as it is being written (the app shows it live).
  function parlaTurn(scen, history, userText, ctx, keys, done, reached, opts) {
    opts = opts || {};
    llm(parlaTurnChat(scen, history, userText, ctx, reached), keys, done, { stream: opts.stream, max: 600, hedge: opts.hedge || 8000, temperature: 0.5 });
  }
  function parlaRewrite(reply, miss, keys, done) { llm(parlaRewritePrompt(reply, miss), keys, done, { max: 300 }); }
  function parlaReview(scen, history, keys, done) { llm(parlaReviewPrompt(scen, history), keys, done, { think: "low" }); }

  var C = Corrector.crear({
    TASKS: TASKS, AI_TYPES: AI_TYPES, lengua: "alemán", lt: "de-DE", letras: "a-zäöüß", rasgos: RASGOS, reglas: reglas,
    mira: "caso, género, terminación del adjetivo, posición del verbo, separables, auxiliar, mayúsculas de los sustantivos, preposiciones y su caso, léxico, falsos amigos, castellano metido",
    // the gender of each noun of the course (course.json: genders)
    aprende: function (d, LEX) { LEX.generos = {}; Object.keys(d.genders || {}).forEach(function (k) { if (k.length > 2) LEX.generos[k.toLowerCase()] = d.genders[k]; }); }
  });

  var api = { TASKS: TASKS, AI_TYPES: AI_TYPES, llm: llm,
              parlaStart: parlaStart, parlaTurn: parlaTurn, parlaRewrite: parlaRewrite, parlaReview: parlaReview, parlaGoals: parlaGoals,
              parlaScenarioPrompt: parlaScenarioPrompt, parlaTurnPrompt: parlaTurnPrompt, parlaTurnChat: parlaTurnChat,
              parlaRewritePrompt: parlaRewritePrompt, parlaReviewPrompt: parlaReviewPrompt, parlaGoalsPrompt: parlaGoalsPrompt };
  Object.keys(C).forEach(function (k) { if (!(k in api)) api[k] = C[k]; });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Scrivi = api;
})(typeof window !== "undefined" ? window : globalThis);
