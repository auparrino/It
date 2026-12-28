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
  /* «Kauf Brot!», «Schreib mir», «Warte!», «Nehmen Sie den Bus»: at the beginning of what is said,
     the verb without its person (the table of verbs is below). */
  var ORDENES = null;
  function ordenes() {
    if (ORDENES) return ORDENES;
    ORDENES = Object.create(null);
    Object.keys(CONJ).forEach(function (inf) {
      if (/^(?:können|müssen|wollen|sollen|dürfen|mögen|werden|wissen|haben|sein|kosten|regnen|schneien|passieren|gehören|dauern|gefallen)$/.test(inf)) return;
      var ra = inf.replace(/e?n$/, ""), er = CONJ[inf].p[3], t = er.replace(/t$/, "");
      // nimm, lies, iss, gib: the change of e to i stays; fahr, schlaf: the one of a to ä does not
      if (/^[^aeiouäöü]*(?:e|ge|ver.*e|emp.*e)/.test(ra) && /i/.test(t) && !/i/.test(ra)) { ORDENES[/tt$/.test(er) ? t : t] = 1; return; }
      ORDENES[ra + "e"] = 2;
      if (!/[td]$|[^aeiourlhmn][mn]$|[^aeiou]el$/.test(ra)) ORDENES[ra] = 1;
    });
    "hilf iss lies nimm gib sieh sprich triff wirf vergiss versprich empfiehl bieg steig sei sag hab frag".split(" ").forEach(function (x) { ORDENES[x] = 1; });
    return ORDENES;
  }
  function befehle(text, tk) {
    var n = 0, O = ordenes();
    tk.forEach(function (t, i) {
      if (!t.w) return;
      var p = tk[i - 1], nx = tk[i + 1], abre = t.start || !p || (p.p && !t.cap) || (/^(?:und|bitte|dann|also|oder|aber|danach|zuerst|erst|dort|hier|da)$/.test(p.w || "") && !t.cap);
      if (!abre) return;
      for (var k = i; k < tk.length && !(tk[k].p && /[.!?]/.test(tk[k].p)); k++);
      if (tk[k] && tk[k].p === "?") return;
      if (nx && nx.o === "Sie" ? INF[t.w] : O[t.w] === 1 && !(nx && /^(?:ich|er|sie|es)$/.test(nx.w || "")) || O[t.w] === 2 && t.start && !(nx && /^(?:ich|sie|er|es)$/.test(nx.w || ""))) n++;
    });
    return n;
  }
  // «eine blaue Jacke», «rote Schuhe», «ein schönes, altes Haus»
  var DELANTE = /^(?:der|die|das|den|dem|des|(?:ein|kein|mein|dein|sein|ihr|unser|eur|dies|jed|welch|all)(?:e|en|em|er|es)?|euer|zwei|drei|vier|fünf|sechs|viele|einige|mehrere|im|am|zum|zur|beim|vom|ins|ans|mit|ohne|für)$/;
  var COLOR = /^(?:rot|blau|grün|gelb|weiß|schwarz|braun|grau|groß|klein|alt|neu|schön|gut|warm|kalt|lang|kurz|frisch|nett|teur|günstig|billig|bequem|hell|dunkl|modern|toll|leicht|schwer|jung|dick|dünn|breit|eng|rund|weich|lecker|süß|heiß|deutsch|spanisch|italienisch|argentinisch|bunt|elegant|gemütlich|ruhig|freundlich|interessant|wichtig|hoh|link|recht|ganz|einfach|praktisch|gestreift)(?:e|en|er|es|em)$/;
  function adjetivos(text, tk) {
    var n = 0, antes = -9;
    tk.forEach(function (t, i) {
      if (!t.w || t.cap && !t.start || !/(?:e|en|er|es|em)$/.test(t.w) || t.w.length < 4 || (DELANTE.test(t.w)) || V[t.w] && !COLOR.test(t.w)) return;
      var j = i + 1; while (tk[j] && (tk[j].p === "," || (tk[j].w && !tk[j].cap && (tk[j].w === "und" || COLOR.test(tk[j].w))))) j++;
      if (!tk[j] || !tk[j].cap || /^(?:Sie|Ihnen|Ihr\p{L}*)$/u.test(tk[j].o)) return;
      var p = tk[i - 1] && tk[i - 1].w || "";
      if (COLOR.test(t.w) || (j === i + 1 && (DELANTE.test(p) || antes === i - 1) && !/^(?:oder|über|unter|unser\p{L}*|euer|aber|wieder|immer|gestern|gegen|neben|zwischen|sieben|hinter)$/u.test(t.w))) { n++; antes = i; }
    });
    return n;
  }
  var RASGOS = {
    gruss: /(?<!\p{L})(?:hallo|hi|hey|guten (?:tag|morgen|abend)|tschüss?|auf wieder(?:sehen|hören)|bis (?:bald|morgen|später|dann|gleich|heute|\p{L}+tag|zum \p{L}+)|gute nacht|(?:viele|liebe|schöne|herzliche|beste) grüße|lieber?(?= \p{L}+[,!])|mach's gut)(?!\p{L})/giu,
    ich: /(?<!\p{L})ich(?!\p{L})/giu, frage: /\?/g,
    artikel: /(?<!\p{L})(?:der|die|das|ein|eine|einen)(?!\p{L})/giu, kein: /(?<!\p{L})kein(?:e|en)?(?!\p{L})/giu,
    haben: /(?<!\p{L})(?:habe|hast|hat|haben|habt)(?!\p{L})/giu, akk: /(?<!\p{L})(?:einen|keinen|den|meinen|deinen|seinen|ihren|unseren)(?!\p{L})/giu,
    zahl: /(?<!\p{L})(?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|\p{L}*zehn|\p{L}*zig|hundert)(?!\p{L})/giu,
    uhr: /(?<!\p{L})um (?:halb |viertel (?:vor|nach) )?(?:\p{L}+|\d+)(?: uhr)?/giu,
    modal: /(?<!\p{L})(?:kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|dürft|soll|sollst|sollen|möchte|möchtest|möchten)(?!\p{L})/giu,
    trennbar: /(?<!\p{L})(?:auf|an|ein|ab|mit|aus|vor|zu|fern|zurück|vorbei|um)(?=\s*(?:[.!?,;]|und(?!\p{L})|$))/gimu,
    befehl: befehle,
    weg: /(?<!\p{L})(?:links|rechts|geradeaus|zu fuß|an der ecke|an der ampel)(?!\p{L})/giu,
    poss: /(?<!\p{L})(?:mein|dein|sein|ihr|unser|euer|eur)(?:e|en|em|er|es)?(?=\s+\p{L})/giu,
    perfekt: perfekt(false), perfektSein: perfekt(true),
    dativ: /(?<!\p{L})(?:mir|dir|ihm|ihr|ihnen|uns|euch|dem|einem|einer|meinem|meiner|deinem|deiner|ihrem|ihrer|seinem|seiner|den|zum|zur|beim|vom)(?!\p{L})/giu,
    wohin: /(?<!\p{L})(?:ins|ans|aufs|(?:in|an|auf|unter|über|neben|hinter|vor) (?:den|die|das|einen|eine))(?!\p{L})/giu,
    wo: /(?<!\p{L})(?:im|am|(?:in|an|auf|unter|über|neben|hinter|vor) (?:dem|der|einem|einer))(?!\p{L})/giu,
    adj: adjetivos,
    komparativ: /(?<!\p{L})(?:\p{Ll}{3,}er als|[Aa]m (?:\p{Ll}+sten|größten)|(?:schneller|langsamer|teurer|kleiner|ruhiger|lauter|gemütlicher|günstiger|moderner|heller|dunkler|interessanter|wichtiger|netter|praktischer|bequemer|gesünder|frischer|leichter|schwerer|stärker|näher|früher|später|öfter|weniger|kürzer|breiter|einfacher|schlechter|freundlicher)(?! \p{Lu})|besser|lieber|mehr|höher|wärmer|kälter|länger|größer|billiger|leerer|schöner|heißer|älter|jünger)(?!\p{L})/gu,
    krank: /(?<!\p{L})(?:fieber|hals|kopf|bauch|rücken|husten|arzt|ärztin|tabletten?|\p{L}*schmerzen|krank|gesund|erkältet|erkältung|wehgetan|weh)(?!\p{L})/giu,
    neben: /(?<!\p{L})(?:weil|dass|wenn|obwohl|damit|ob|bevor|nachdem)(?!\p{L})/giu,
    sie: /(?<!\p{L})(?:Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)(?!\p{L})/gu,
    praep: /(?<!\p{L})(?:für|mit|seit|bei|beim|ohne|nach|von|vom|zu|zum|zur|aus|gegen|um|durch)(?!\p{L})/giu,
    praet: /(?<!\p{L})(?:war|waren|hatte|hatten|konnte|konnten|musste|mussten|wollte|wollten|durfte|durften|ging|gingen|kam|kamen|sah|sahen|gab|gaben|nahm|nahmen|fand|fanden|blieb|blieben|lief|liefen|fuhr|fuhren|schrieb|sprach|trank|saß|saßen|stand|standen|wusste|dachte|brachte|rief|schlief|aß|las|\p{Ll}{3,}(?:te|ten))(?!\p{L})/gu,
    als: /(?<!\p{L})als (?:ich|er|sie|wir|es|mein|meine|der|die|das)(?!\p{L})/giu,
    verbprep: /(?<!\p{L})(?:warte\p{Ll}*|gewartet|freu\p{Ll}*|gefreut|ärger\p{Ll}*|geärgert|interessier\p{Ll}*|erinner\p{Ll}*|träum\p{Ll}*|denk\p{Ll}*|gedacht|sorgen|sprech\p{Ll}*|achte\p{Ll}*|worauf|darauf|darüber|daran|dafür|wofür|worüber)(?!\p{L})/giu,
    futur: /(?<!\p{L})(?:werde|wirst|wird|werden|werdet)(?!\p{L})/giu, zu: /(?<!\p{L})(?:zu \p{Ll}+(?:en|n)|(?:auf|an|ein|ab|mit|aus|vor|zu|fern|zurück|vorbei|um|weg|los|her|hin|nach|teil|statt|kennen)zu\p{Ll}{2,}(?:en|n))(?!\p{L})/gu,
    relativ: /, (?:(?:in|mit|von|auf|für|an|bei|zu|aus) )?(?:der|die|das|den|dem|denen|dessen|deren) \p{L}/gu,
    konj: /(?<!\p{L})(?:würde|würdest|würden|würdet|wäre|wärst|wären|hätte|hättest|hätten|könnte|könntest|könnten|müsste|müsstest|solltest|sollten|dürfte)(?!\p{L})/giu,
    genitiv: /(?<!\p{L})(?:wegen|trotz|während) (?:des|der|eines|einer|meines|meiner|\p{L}+)(?!\p{L})/giu
  };

  /* ------------------------------------------------------------- reglas
     Cada regla mira una palabra (la i) con lo que tiene alrededor y marca, o
     no.  Van en orden: la primera que marca una palabra se la queda.  Se
     midieron contra todo el alemán de la app y contra las oraciones alemanas
     de Tatoeba: lo que daba una falsa alarma se achicó o se sacó. */
  function set(s) { var o = Object.create(null); s.split(/\s+/).forEach(function (x) { if (x) o[x] = 1; }); return o; }

  /* Los verbos: el infinitivo, él, el pasado y el participio; una s si va con
     sein y una x si va con los dos. */
  var STARK = "gehen geht ging gegangen s|kommen kommt kam gekommen s|fahren fährt fuhr gefahren x|laufen läuft lief gelaufen x|fliegen fliegt flog geflogen x|bleiben bleibt blieb geblieben s|" +
    "sehen sieht sah gesehen|lesen liest las gelesen|essen isst aß gegessen|trinken trinkt trank getrunken|nehmen nimmt nahm genommen|geben gibt gab gegeben|sprechen spricht sprach gesprochen|" +
    "schreiben schreibt schrieb geschrieben|schlafen schläft schlief geschlafen|finden findet fand gefunden|helfen hilft half geholfen|treffen trifft traf getroffen|tragen trägt trug getragen|" +
    "waschen wäscht wusch gewaschen|vergessen vergisst vergaß vergessen|verlieren verliert verlor verloren|verstehen versteht verstand verstanden|stehen steht stand gestanden|sitzen sitzt saß gesessen|" +
    "liegen liegt lag gelegen|beginnen beginnt begann begonnen|gewinnen gewinnt gewann gewonnen|denken denkt dachte gedacht|bringen bringt brachte gebracht|kennen kennt kannte gekannt|" +
    "singen singt sang gesungen|schwimmen schwimmt schwamm geschwommen x|springen springt sprang gesprungen s|rufen ruft rief gerufen|bekommen bekommt bekam bekommen|heißen heißt hieß geheißen|" +
    "gefallen gefällt gefiel gefallen|fallen fällt fiel gefallen s|lassen lässt ließ gelassen|halten hält hielt gehalten|ziehen zieht zog gezogen x|schließen schließt schloss geschlossen|" +
    "bieten bietet bot geboten|bitten bittet bat gebeten|steigen steigt stieg gestiegen s|sterben stirbt starb gestorben s|werfen wirft warf geworfen|empfehlen empfiehlt empfahl empfohlen|" +
    "brechen bricht brach gebrochen x|schneiden schneidet schnitt geschnitten|entscheiden entscheidet entschied entschieden|tun tut tat getan|verbringen verbringt verbrachte verbracht|" +
    "vergleichen vergleicht verglich verglichen|versprechen verspricht versprach versprochen|beschreiben beschreibt beschrieb beschrieben|erhalten erhält erhielt erhalten|" +
    "genießen genießt genoss genossen|wachsen wächst wuchs gewachsen s|streiten streitet stritt gestritten|leihen leiht lieh geliehen|laden lädt lud geladen|schlagen schlägt schlug geschlagen|" +
    "backen backt backte gebacken|fangen fängt fing gefangen|raten rät riet geraten|brennen brennt brannte gebrannt|verlassen verlässt verließ verlassen|vermeiden vermeidet vermied vermieden|verschwinden verschwindet verschwand verschwunden s|reiten reitet ritt geritten x";
  var SCHWACH = "machen spielen lernen wohnen arbeiten kaufen kochen fragen sagen leben lieben hören suchen warten tanzen reisen:s besuchen brauchen glauben hoffen erzählen bezahlen verkaufen putzen " +
    "öffnen antworten lachen weinen zeigen schenken schicken träumen legen stellen setzen hängen studieren telefonieren diskutieren reparieren probieren passieren:s interessieren informieren " +
    "fühlen freuen duschen frühstücken rauchen zahlen kosten dauern gehören wünschen danken bestellen erklären benutzen verdienen übernachten überlegen übersetzen unterrichten wiederholen " +
    "versuchen bemerken erreichen gehorchen folgen:x wandern:x feiern ändern erinnern ärgern kümmern mieten vermieten regnen schneien rechnen zeichnen malen drücken holen führen meinen " +
    "merken nutzen planen reden retten sammeln schauen gucken schmecken schmerzen sparen stören teilen trainieren üben vermissen verbessern wechseln klettern:x landen:x organisieren fotografieren " +
    "heiraten joggen:x parken küssen kämpfen wachen klingeln klopfen lächeln leisten packen reagieren reservieren schaffen spülen stimmen surfen tippen umarmen untersuchen unterschreiben verpassen verwenden " +
    "wecken zählen zerstören entwickeln entspannen beantworten bedeuten begleiten beschweren entschuldigen verabschieden erledigen existieren funktionieren gratulieren kontrollieren kritisieren";
  var SEP = "aufstehen anrufen einkaufen ankommen abholen mitkommen mitbringen anfangen aufhören aufmachen zumachen ausgehen einladen vorbereiten einschlafen aufwachen umziehen zurückkommen zurückgehen " +
    "weggehen abfahren einsteigen aussteigen umsteigen anziehen ausziehen aufräumen vorstellen teilnehmen stattfinden kennenlernen mitnehmen ausgeben zuhören anmachen ausmachen aussehen abgeben anbieten aufpassen " +
    "ausfüllen vorschlagen nachdenken weitermachen einziehen abnehmen zunehmen anschauen ansehen anmelden aufschreiben auswählen ausschlafen losgehen mitmachen herunterladen fernsehen hinfahren zurückgeben wegfahren";
  var CONJ = Object.create(null), V = Object.create(null), INF = Object.create(null), PARTS = Object.create(null), SEPF = Object.create(null);
  function forma(f, inf, p, t) { var e = V[f] || (V[f] = { inf: inf, p: "", t: t }); if (e.p.indexOf(p) < 0) e.p += p; }
  function verbo(inf, er, pr, pa, aux) {
    var ra = inf.replace(/e?n$/, ""), ich = /[^aeiou]el$/.test(ra) ? ra.replace(/el$/, "le") : ra + "e", ihr = ra + (/[td]$|[^aeiourlhmn][mn]$/.test(ra) ? "et" : "t");
    er = er || ihr;
    var du = /(?:ß|s|z)t$/.test(er) ? er : /et$/.test(er) ? er.replace(/t$/, "st") : /^(?:hält|erhält|rät|tritt|gilt)$/.test(er) ? er + "st" : er.replace(/d?t$/, function (z) { return (z === "dt" ? "d" : "") + "st"; });
    pr = pr || ihr + "e";
    CONJ[inf] = { p: { 1: ich, 2: du, 3: er, 4: inf, 5: ihr }, t: { 1: pr, 3: pr, 4: /e$/.test(pr) ? pr + "n" : pr + "en" } };
    forma(ich, inf, "1", "p"); forma(du, inf, "2", "p"); forma(er, inf, "3", "p"); forma(inf, inf, "4", "p"); forma(ihr, inf, "5", "p");
    forma(pr, inf, "1", "t"); forma(pr, inf, "3", "t"); forma(CONJ[inf].t[4], inf, "4", "t");
    INF[inf] = 1; PARTS[pa] = aux || "h";
  }
  STARK.split("|").forEach(function (l) { var p = l.split(" "); verbo(p[0], p[1], p[2], p[3], p[4]); });
  SCHWACH.split(" ").forEach(function (l) {
    var p = l.split(":"), ra = p[0].replace(/e?n$/, ""), t = ra + (/[td]$|[^aeiourlhmn][mn]$/.test(ra) ? "et" : "t");
    verbo(p[0], null, null, (/ieren$|^(?:be|ver|er|ent|zer|ge|über|unter|wiederh|umarm)/.test(p[0]) && !/^(?:reden|erben)$/.test(p[0]) ? "" : "ge") + t, p[1]);
  });
  // los que no siguen a nadie
  [["sein", "bin bist ist sind seid", "war warst war waren", "gewesen", "s"], ["haben", "habe hast hat haben habt", "hatte hattest hatte hatten", "gehabt", "h"], ["werden", "werde wirst wird werden werdet", "wurde wurdest wurde wurden", "geworden", "s"],
   ["wissen", "weiß weißt weiß wissen wisst", "wusste wusstest wusste wussten", "gewusst", "h"], ["können", "kann kannst kann können könnt", "konnte konntest konnte konnten", "gekonnt", "h"], ["müssen", "muss musst muss müssen müsst", "musste musstest musste mussten", "gemusst", "h"],
   ["wollen", "will willst will wollen wollt", "wollte wolltest wollte wollten", "gewollt", "h"], ["sollen", "soll sollst soll sollen sollt", "sollte solltest sollte sollten", "gesollt", "h"], ["dürfen", "darf darfst darf dürfen dürft", "durfte durftest durfte durften", "gedurft", "h"],
   ["mögen", "mag magst mag mögen mögt", "mochte mochtest mochte mochten", "gemocht", "h"], ["möchten", "möchte möchtest möchte möchten möchtet", "möchte möchtest möchte möchten", "", "h"]].forEach(function (l) {
    var p = l[1].split(" "), t = l[2].split(" "), k;
    CONJ[l[0]] = { p: { 1: p[0], 2: p[1], 3: p[2], 4: p[3], 5: p[4] }, t: { 1: t[0], 2: t[1], 3: t[2], 4: t[3] } };
    for (k = 1; k < 6; k++) { delete V[p[k - 1]]; }
    for (k = 1; k < 6; k++) forma(p[k - 1], l[0], String(k), "p");
    for (k = 1; k < 5; k++) if (l[0] !== "möchten") forma(t[k - 1], l[0], String(k), "t");
    INF[l[0]] = 1; if (l[3]) PARTS[l[3]] = l[4];
  });
  // el irreal de los más usados
  "werden würde|sein wäre|haben hätte|können könnte|müssen müsste|dürfen dürfte|wissen wüsste|kommen käme|gehen ginge|geben gäbe|brauchen bräuchte|lassen ließe|finden fände".split("|").forEach(function (l) {
    var p = l.split(" "), n = p[1] + "n";
    CONJ[p[0]].k = { 1: p[1], 2: p[1] + "st", 3: p[1], 4: n, 5: p[1] + "t" };
    forma(p[1], p[0], "1", "k"); forma(p[1], p[0], "3", "k"); forma(n, p[0], "4", "k"); forma(p[1] + "st", p[0], "2", "k");
  });
  PARTS.worden = "s";
  var PREFI = /^(?:zurück|kennen|zusammen|herunter|statt|weiter|nach|fern|teil|auf|aus|ein|mit|vor|weg|los|hin|um|an|ab|zu)/;
  SEP.split(" ").forEach(function (s) {
    var pre = PREFI.exec(s)[0], base = s.slice(pre.length), c = CONJ[base];
    INF[s] = 1;
    if (!c) { var ra = base.replace(/en$/, ""); if (base === "fangen") c = { p: { 1: "fange", 2: "fängst", 3: "fängt", 4: "fangen", 5: "fangt" } }; else c = { p: { 1: ra + "e", 2: ra + "st", 3: ra + "t", 4: base, 5: ra + "t" } }; }
    [1, 2, 3].forEach(function (k) { SEPF[pre + c.p[k]] = [c.p[k], pre, k]; });
    Object.keys(PARTS).forEach(function (q) { if (V[base] && CONJ[base] && q === (base === "stehen" ? "gestanden" : null)) PARTS[pre + q] = pre === "auf" ? "s" : "h"; });
  });
  "aufgestanden:s angerufen:h eingekauft:h angekommen:s abgeholt:h mitgekommen:s mitgebracht:h angefangen:h aufgehört:h aufgemacht:h zugemacht:h ausgegangen:s eingeladen:h vorbereitet:h eingeschlafen:s aufgewacht:s umgezogen:s zurückgekommen:s zurückgegangen:s weggegangen:s abgefahren:s eingestiegen:s ausgestiegen:s umgestiegen:s angezogen:h ausgezogen:x aufgeräumt:h vorgestellt:h teilgenommen:h stattgefunden:h kennengelernt:h mitgenommen:h ausgegeben:h zugehört:h ferngesehen:h gestorben:s passiert:s geboren:s verreist:s spaziert:s"
    .split(" ").forEach(function (x) { var p = x.split(":"); PARTS[p[0]] = p[1]; });

  var MODAL = set("kann kannst können könnt muss musst müssen müsst will willst wollen wollt soll sollst sollen sollt darf darfst dürfen dürft möchte möchtest möchten konnte konnten musste mussten wollte wollten sollte sollten durfte durften könnte könntest könnten");
  var SUJ = /^(?:ich|du|er|wir|man|es)$/, SUJP = /^(?:ich|du|er|wir|man|es|sie)$/;
  var PERSONA = { ich: "1", du: "2", er: "3", man: "3", es: "3", wir: "4" };
  // Terminaciones: lo que va según el caso y el género
  var FDER = { m: ["der", "den", "dem", "des"], n: ["das", "das", "dem", "des"], f: ["die", "die", "der", "der"], pl: ["die", "die", "den", "der"] };
  var FEIN = { m: ["", "en", "em", "es"], n: ["", "", "em", "es"], f: ["e", "e", "er", "er"], pl: ["e", "e", "en", "er"] };
  var FDIES = { m: ["er", "en", "em", "es"], n: ["es", "es", "em", "es"], f: ["e", "e", "er", "er"], pl: ["e", "e", "en", "er"] };
  function det(x) {
    if (/^(?:der|die|das|den|dem|des)$/.test(x)) return ["der", x];
    var m = /^(ein|kein|mein|dein|sein|ihr|unser|eur|euer)(e|en|em|er|es|)$/.exec(x);
    if (m) return ["ein", m[2], m[1]];
    m = /^(dies|jed|welch|jen)(e|en|em|er|es)$/.exec(x);
    return m ? ["dies", m[2], m[1]] : null;
  }
  // caso: 0 el que hace, 1 acusativo, 2 dativo, 3 genitivo
  function pon(d, caso, g) { return d[0] === "der" ? FDER[g][caso] : d[0] === "ein" ? (d[2] === "ein" && g === "pl" ? null : (d[2] === "euer" && FEIN[g][caso] ? "eur" : d[2]) + FEIN[g][caso]) : d[2] + FDIES[g][caso]; }
  function como(m, x) { return m && m.charAt(0) !== m.charAt(0).toLowerCase() ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
  // un adjetivo delante de su cosa, con la terminación que lleva: [forma corta, terminación, raíz]
  function decl(x) {
    if (DECL[x]) return DECL[x];
    if (x.length < 6 || NODECL.test(x) || V[x] || INF[x]) return null;
    var m = /^(\p{L}{3,}(?:ig|lich|isch|bar|sam|los|haft|end|iert|reich|voll|tet|gt|cht|ckt|llt|hrt|nt|ndert|ßt|st|r|nn|ff|m|ell|iv|al|ent|ant))(e|en|es|er|em)$/u.exec(x);
    return m && !/(?:er|en|el)$/.test(m[1]) ? [m[1], m[2], m[1]] : null;
  }
  var NODECL = /^(?:unsr|voller|unser|euer|dies|jed|jen|welch|solch|manch|ein|kein|mein|dein|sein|ihr|all|viel|wenig|einig|etlich|mehrer|beid|sämtlich|ander|unter|über|hinter|immer|wieder|leider|lieber|besser|außer|aber|oder|gerne|heute|gestern|morgen|ohne|neben|gegen|zwischen|zusammen|sowie|sonder|einander|weder|entweder|selber|derer|ihrer|denen|deren|dessen|jemand|niemand|teilweise|möglicherweise|übrigen|eigen|dritten|fast|selbst|erst|jetzt|sonst|nicht|recht|\p{L}+(?:zig|ßig)er$)/u;
  function mayus(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  var QUE = { m: "masculino (*der*)", f: "femenino (*die*)", n: "neutro (*das*)", pl: "plural" };
  // sustantivos con dos géneros, o que el curso trae con uno solo de los dos
  var DOBLE = set("gehalt viertel teil see leiter steuer schild band kiefer tor erbe verdienst moment bund golf hut kunde mark ekel flur taube messer otto pony cola joghurt laptop blog email mail service event keks radio meter liter dotter filter virus bonbon tuch " +
    "berliner wiener hamburger frankfurter spanische deutsche deutsch englisch spanisch italienisch französisch essen leben laden arbeiten lernen lesen schreiben gehen machen sein tun nein ja mal wort paar kleine große alte neue junge schöne gute mitte zehn acht sieben vier drei zwei eins hundert tausend " +
    "abends morgens jeans unsinn kunst wind berg schwerpunkt verhalten vergnügen vertrauen wissen reichtum irrtum gefallen heide bauer junge weise laster harz mangel flut pack stift tau tom wien berlin hamburg freitag null");
  // cosas que se cuentan, con su plural: las que no pueden ir sin artículo ni en singular detrás de un número
  var CONTAR = {};
  ("Hund Hunde|Katze Katzen|Buch Bücher|Auto Autos|Haus Häuser|Kind Kinder|Mann Männer|Frau Frauen|Bruder Brüder|Schwester Schwestern|Freund Freunde|Freundin Freundinnen|Tisch Tische|Stuhl Stühle|Lampe Lampen|Tasche Taschen|Wohnung Wohnungen|" +
   "Fahrrad Fahrräder|Handy Handys|Computer Computer|Zimmer Zimmer|Bild Bilder|Brief Briefe|Schlüssel Schlüssel|Koffer Koffer|Stadt Städte|Land Länder|Sprache Sprachen|Frage Fragen|Problem Probleme|Idee Ideen|Film Filme|Foto Fotos|Freundschaft Freundschaften|" +
   "Lehrer Lehrer|Lehrerin Lehrerinnen|Student Studenten|Studentin Studentinnen|Schüler Schüler|Kollege Kollegen|Kollegin Kolleginnen|Baum Bäume|Garten Gärten|Zug Züge|Bus Busse|Straße Straßen|Schule Schulen|Restaurant Restaurants|Hotel Hotels|" +
   "Tag Tage|Woche Wochen|Monat Monate|Jahr Jahre|Stunde Stunden|Minute Minuten|Nacht Nächte|Hemd Hemden|Hose Hosen|Jacke Jacken|Kleid Kleider|Schuh Schuhe|Apfel Äpfel|Ei Eier|Kuchen Kuchen|Flasche Flaschen|Zeitung Zeitungen|Lied Lieder|Spiel Spiele|" +
   "Sohn Söhne|Tochter Töchter|Mädchen Mädchen|Junge Jungen|Geschenk Geschenke|Termin Termine|Fenster Fenster|Tür Türen|Bett Betten|Schrank Schränke|Tier Tiere|Vogel Vögel|Pferd Pferde|Karte Karten|Reise Reisen|Übung Übungen|Text Texte|Satz Sätze|Kurs Kurse|" +
   "Prüfung Prüfungen|Fehler Fehler|Nachbar Nachbarn|Nachbarin Nachbarinnen|Person Personen|Gast Gäste|Arzt Ärzte|Ärztin Ärztinnen|Firma Firmen|Stelle Stellen|Museum Museen|Park Parks|Kino Kinos|Laden Läden|Platz Plätze|Mensch Menschen|Familie Familien|Mutter Mütter|Vater Väter|Gitarre Gitarren|Pizza Pizzas|Pullover Pullover|Rechnung Rechnungen")
    .split("|").forEach(function (l) { var p = l.split(" "); CONTAR[p[0].toLowerCase()] = p[1]; });
  var MEDIDA = set("mann stück glas uhr platz teil satz bild person");
  // adjetivos de todos los días, en su forma corta
  var ADJ = set("groß klein gut schlecht schön neu alt jung kurz warm kalt heiß teuer billig interessant langweilig wichtig richtig falsch schwer einfach leicht glücklich traurig freundlich nett krank gesund müde hungrig durstig reich arm stark schwach schnell langsam " +
    "sauber schmutzig hell dunkel laut ruhig lustig ernst fleißig faul intelligent dumm klug hübsch hässlich dick dünn breit eng voll leer hoch tief nah weit rot blau grün gelb schwarz weiß braun grau bunt modern wunderbar toll super prima lecker süß salzig bitter " +
    "möglich nötig bekannt berühmt beliebt zufrieden nervös gefährlich sicher frei besetzt offen geschlossen deutsch spanisch englisch argentinisch französisch italienisch bequem gemütlich praktisch schrecklich schlimm böse lieb süß frisch gemeinsam zusammen angenehm komisch seltsam besonder");
  // solo delante de la cosa
  var ADJ2 = "ganz letzt nächst erst zweit dritt best halb verschieden fremd wunderschön eigen einzig größt klein beliebt bestellt gebraucht jüngst ältest schnellst schönst".split(" ");
  var DECL = {};                                             // forma declinada → [forma corta, terminación]
  Object.keys(ADJ).forEach(function (a) {
    if (/^(?:super|prima|zusammen|lila|rosa)$/.test(a)) return;
    var ra = a === "hoch" ? "hoh" : a === "teuer" ? "teur" : a === "dunkel" ? "dunkl" : a === "sauber" ? "sauber" : a.replace(/e$/, "");
    ["e", "en", "er", "es", "em"].forEach(function (t) { DECL[ra + t] = [a, t, ra]; });
  });
  ADJ2.forEach(function (a) { ["e", "en", "er", "es", "em"].forEach(function (t) { if (!DECL[a + t]) DECL[a + t] = [a, t, a]; }); });
  // comparativo de los más usados, sin terminación
  var COMP = { groß: "größer", klein: "kleiner", alt: "älter", jung: "jünger", kurz: "kürzer", lang: "länger", warm: "wärmer", kalt: "kälter", hoch: "höher", gut: "besser", stark: "stärker", schwach: "schwächer", arm: "ärmer", dunkel: "dunkler", teuer: "teurer", gesund: "gesünder", klug: "klüger", dumm: "dümmer" };
  Object.keys(ADJ).forEach(function (a) { if (!COMP[a] && /^(?:schlecht|schön|neu|heiß|billig|interessant|langweilig|wichtig|schwer|einfach|modern|leicht|glücklich|traurig|freundlich|nett|müde|reich|schnell|langsam|ruhig|lustig|fleißig|intelligent|hübsch|hässlich|dick|dünn|bekannt|berühmt|gefährlich|bequem|gemütlich|schlimm|sauber|laut|hell)$/.test(a)) COMP[a] = a.replace(/e$/, "") + "er"; });
  COMP.viel = "mehr";
  var ESCOMP = {}; Object.keys(COMP).forEach(function (a) { ESCOMP[COMP[a]] = 1; });
  var NUM = /^(?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwanzig|dreißig|vierzig|fünfzig|hundert|\d+)$/;
  var MES = /^(?:januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)$/;
  var DIA = /^(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|sonnabend|wochenende|abend|nachmittag|vormittag)$/;
  var PAIS = /^(?:deutschland|österreich|argentinien|spanien|italien|frankreich|england|brasilien|europa|amerika|berlin|hamburg|münchen|wien|köln|frankfurt|leipzig|dresden|paris|london|rom|madrid|chile|uruguay|mexiko|japan|china|polen|portugal|griechenland)$/;

  /* Lo que cada regla usa para mirar alrededor de una palabra. */
  function mirador(c) {
    var tk = c.toks, G = c.lex.generos || {}, src = c.text.replace(/[’‘`´]/g, "'"), cut = [], guion = [];
    tk.forEach(function (t, k) {
      var p = tk[k - 1], h = p ? src.slice(p.at + (p.len || 1), t.at) : "";
      cut[k] = /[«»„“”‚"()\[\]–—…\/\n|*]| - /.test(h);
      if (t.w && (/-$/.test(h) || /^(?:['’_*-]|:\p{Ll})/u.test(src.slice(t.at + t.len)) || /'$/.test(h))) guion[k] = 1;
    });
    var x = { c: c, tk: tk, week: c.week, text: c.text, marca: c.marca, lex: c.lex };
    var w = x.w = function (k) { return tk[k] && tk[k].w || ""; };
    x.o = function (k) { return tk[k] && tk[k].o || ""; };
    x.C = function (k) { return !!(tk[k] && tk[k].cap); };
    var fin = x.fin = function (k) { return !tk[k] || !!tk[k].p || cut[k]; };                    // la oración terminó antes de la k
    x.pre = function (k) { return k <= 0 || !tk[k - 1] || !!tk[k - 1].p || cut[k]; };                         // la k abre una oración
    x.ini = function (k) { return !!(tk[k] && tk[k].start) || k > 0 && cut[k] && x.C(k); };
    x.punto = function (k) { return !tk[k] || /[.!?;]/.test(tk[k].p || ""); };                   // terminó de verdad, no con una coma
    x.hasta = function (k) { while (!fin(k + 1)) k++; return k + 1; };                           // dónde termina la oración de la k
    x.desde = function (k) { while (!x.pre(k)) k--; return k; };
    x.hay = function (a, b, re) { for (var k = a; k < b; k++) if (w(k) && re.test(w(k))) return k || true; return false; };
    x.pregunta = function (k) { while (tk[k] && !/[.!?;]/.test(tk[k].p || "")) k++; return !!(tk[k] && tk[k].p === "?"); };
    x.suelto = function (k) { return !guion[k]; };
    // el género de un sustantivo, si no deja dudas
    x.g = function (k) { var t = tk[k]; return t && t.cap && !guion[k] && !DOBLE[t.w] && !(tk[k + 1] && tk[k + 1].cap && !fin(k + 1)) ? G[t.w] || null : null; };
    x.v = function (k) { return tk[k] && !tk[k].cap && !guion[k] ? V[tk[k].w] || null : null; };
    x.G = G;
    return x;
  }
  var HABER = { habe: "bin", hab: "bin", hast: "bist", hat: "ist", haben: "sind", habt: "seid", hatte: "war", hattest: "warst", hatten: "waren", "hätte": "wäre", "hätten": "wären", "hättest": "wärst" };
  var AHABER = { bin: "habe", bist: "hast", ist: "hat", sind: "haben", seid: "habt", war: "hatte", waren: "hatten" };
  var W = /^(?:wo|woher|wohin|wie|wann|warum|was|wer|wen|wem|welche|welcher|welches|wieso|weshalb)$/;
  var TIEMPO = /^(?:heute|gestern|morgen|vorgestern|übermorgen|dann|danach|jetzt|deshalb|deswegen|trotzdem|außerdem|leider|vielleicht|manchmal|normalerweise|später|hier|dort|zuerst|plötzlich|natürlich|darum|daher|früher|oft|zuletzt|endlich|hoffentlich|dennoch|häufig|andererseits|einerseits|zusammenfassend|schließlich|folglich|infolgedessen|stattdessen|anschließend|momentan|derzeit|heutzutage|eigentlich|tatsächlich|damals|bald|abends|morgens|nachts|nachmittags|meistens|jeweils|zurzeit|wahrscheinlich|inzwischen)$/;
  var PREP = /^(?:in|im|ins|am|an|auf|nach|vor|mit|bei|beim|für|ohne|seit|um|zu|zum|zur|von|vom|aus|gegen|unter|über|neben|zwischen|hinter|wegen|trotz|während|durch)$/;
  // lo que abre una oración sin ser el que hace la acción: devuelve dónde sigue, o 0
  function frente(x, i) {
    var a = x.w(i), k;
    if (TIEMPO.test(a)) {
      k = i + 1;
      if (/^(?:heute|gestern|morgen)$/.test(a) && /^(?:abend|morgen|früh|mittag|nachmittag|nacht|vormittag)$/.test(x.w(k))) k++;
      return x.fin(k) ? 0 : k;
    }
    if (a === "meiner" && x.w(i + 1) === "meinung" && x.w(i + 2) === "nach") return x.fin(i + 3) ? 0 : i + 3;
    if (/^(?:letzte|nächste|letztes|nächstes|letzten|nächsten|jeden|jedes|jede|diese|dieses|diesen)$/.test(a) && /^(?:woche|jahr|monat|sommer|winter|tag|morgen|abend|mal|nacht|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende)$/.test(x.w(i + 1)) && !/^(?:die|der|das|den)$/.test(x.w(i - 1))) return x.fin(i + 2) ? 0 : i + 2;
    if (!PREP.test(a)) return 0;
    for (k = i + 1; k < i + 5 && !x.fin(k); k++) {
      if (x.C(k)) return x.fin(k + 1) || x.C(k + 1) ? 0 : k + 1;
      if (/^welch/.test(x.w(k))) return 0;
      if (!det(x.w(k)) && !NUM.test(x.w(k)) && !DECL[x.w(k)] && !/^(?:letzte|letzten|letzter|nächsten|nächster|ersten|ganzen|paar|vielen|einigen|wenigen)$/.test(x.w(k))) return 0;
    }
    return 0;
  }
  function persona(x, k, p) { var v = x.v(k); return v && (p === "sie" ? /[34]/.test(v.p) : v.p.indexOf(PERSONA[p]) >= 0) ? v : null; }
  function formaDe(e, p) {
    var c = CONJ[e.inf], f = c && c[e.t][p];
    if (!f && c && e.t === "t") { f = c.t[1]; f = p === "2" ? (/[td]$/.test(f) ? f + "est" : f + "st") : null; }
    return f || null;
  }
  var CAB = /^(?:weil|dass|obwohl|wenn|ob|bevor|nachdem|sobald|solange|falls|sodass|damit|bis|seit)$/;
  var CASADOS = set("freund freundin mann frau kollegen kollegin nachbarn nachbarin");
  var DAT = set("mit von aus bei nach zu seit"), AKK = set("für ohne gegen durch");
  // el orden de los pronombres después de una preposición
  var PDAT = { mich: "mir", dich: "dir", ihn: "ihm", ich: "mir", du: "dir", er: "ihm", wir: "uns" }, PAKK = { mir: "mich", dir: "dich", ihm: "ihn", ihnen: "sie", ich: "mich", du: "dich", er: "ihn", wir: "uns" };
  var igualPl = function (n) { return CONTAR[n] ? CONTAR[n].toLowerCase() === n : /(?:er|en|el|chen|lein)$/.test(n); };
  // los que toman -n o -en apenas dejan de ser el que hace la acción
  var DEBIL = { herr: "Herrn", student: "Studenten", kollege: "Kollegen", mensch: "Menschen", junge: "Jungen", kunde: "Kunden", polizist: "Polizisten", tourist: "Touristen", "präsident": "Präsidenten", kandidat: "Kandidaten",
    neffe: "Neffen", "löwe": "Löwen", affe: "Affen", journalist: "Journalisten", patient: "Patienten", franzose: "Franzosen", russe: "Russen", grieche: "Griechen", experte: "Experten", zeuge: "Zeugen", architekt: "Architekten", soldat: "Soldaten", philosoph: "Philosophen", name: "Namen", gedanke: "Gedanken" };
  var PLUR = {}; Object.keys(CONTAR).forEach(function (s) { PLUR[CONTAR[s].toLowerCase()] = s; });
  // ge- donde no va, o el participio de un irregular armado como si fuera regular
  var MALPART = {};
  ("gegeht gegangen|gekommt gekommen|gesprecht gesprochen|geschreibt geschrieben|gelest gelesen|geliest gelesen|geesst gegessen|geessen gegessen|getrinkt getrunken|geseht gesehen|gefahrt gefahren|gefliegt geflogen|gebleibt geblieben|gefindet gefunden|" +
   "gestudiert studiert|gestudieren studiert|getelefoniert telefoniert|gebesucht besucht|geverkauft verkauft|gebekommen bekommen|gevergessen vergessen|geversteht verstanden|geverstanden verstanden|gebezahlt bezahlt|geerzählt erzählt|gereserviert reserviert|" +
   "gerepariert repariert|gefotografiert fotografiert|gediskutiert diskutiert|geprobiert probiert|gepassiert passiert|geschlaft geschlafen|gelauft gelaufen|geruft gerufen|angeruft angerufen|gehelft geholfen|getrefft getroffen|genehmt genommen|gegebt gegeben|" +
   "gebringt gebracht|gebrungen gebracht|gekennt gekannt|geschwimmt geschwommen|gesingt gesungen|geverloren verloren|geverliert verloren|aufgesteht aufgestanden|aufgestehen aufgestanden|geaufstanden aufgestanden|geeinkauft eingekauft|geeinkaufen eingekauft|" +
   "gekaufen gekauft|gemachen gemacht|gespielen gespielt|gelernen gelernt|gesagen gesagt|gekochen gekocht|gebeginnt begonnen|gebegonnen begonnen|gewerden geworden|gewerdet geworden|gehaben gehabt|gehat gehabt|gesein gewesen|gesitzt gesessen|gesteht gestanden|" +
   "geliegt gelegen|gewasscht gewaschen|gewascht gewaschen|gebenutzt benutzt|gevermisst vermisst|geversucht versucht|geheiße geheißen|gestorbt gestorben|gesterbt gestorben|geleiht geliehen|gezieht gezogen|umgezieht umgezogen|angekommt angekommen|eingeschlaft eingeschlafen|" +
   "ausgegeht ausgegangen|mitgebringt mitgebracht|gebrecht gebrochen|geschneidet geschnitten|geschenken geschenkt|geabholt abgeholt|geaufgeräumt aufgeräumt|geanruft angerufen|geanrufen angerufen|geangefangen angefangen|geankommen angekommen|gemitbracht mitgebracht|gevorbereitet vorbereitet|geeinladen eingeladen|geausgegangen ausgegangen|gestellen gestellt")
    .split("|").forEach(function (l) { var p = l.split(" "); MALPART[p[0]] = p[1]; });
  delete MALPART.gesteht;                                    // «er gesteht»: confiesa
  // formas de du que no existen: la vocal cambia
  var NOFORMA = { fahrst: "fährst", schlafst: "schläfst", sprechst: "sprichst", nehmst: "nimmst", gebst: "gibst", sehst: "siehst", helfst: "hilfst", tragst: "trägst", laufst: "läufst", "müssst": "musst", "könnst": "kannst", "dürfst": "darfst", wollst: "willst",
    arbeitst: "arbeitest", findst: "findest", wartst: "wartest", "heißst": "heißt", kannt: "kann", willt: "will", seie: "sei", vergessst: "vergisst", treffst: "triffst", empfehlst: "empfiehlst", werdst: "wirst", wissst: "weißt", weisst: "weißt" };
  var SS = {};
  "heissen heissst heisst heisse strasse strassen gross grosse grossen grosser grosses grösser weiss weisse weisses dreissig fuss füsse aussen ausser ausserdem draussen schliessen schliesst schliesslich grüsse gruss spass süss süsse fleissig heiss giessen geniessen regelmässig massnahme mässig gemäss schiessen blumenstrauss"
    .split(" ").forEach(function (s) { SS[s] = s.replace(/ss/, "ß"); });
  var SZ = {};
  ("daß dass|muß muss|mußt musst|müßen müssen|mußte musste|mußten mussten|wußte wusste|wußten wussten|gewußt gewusst|wißen wissen|bißchen bisschen|läßt lässt|laßen lassen|häßlich hässlich|kuß kuss|küßen küssen|fluß fluss|schluß schluss|schloß schloss|prozeß prozess|paß pass|naß nass|blaß blass|" +
   "gewiß gewiss|haß hass|nuß nuss|faß fass|ißt isst|vergißt vergisst|vergeßen vergessen|paßt passt|paßiert passiert|eßen essen|beßer besser|waßer wasser|klaße klasse|intereßant interessant|intereßiert interessiert|taße tasse|adreße adresse|schlüßel schlüssel|entschloßen entschlossen|geschloßen geschlossen|mißverständnis missverständnis|bewußt bewusst|streß stress|kongreß kongress")
    .split("|").forEach(function (l) { var p = l.split(" "); SZ[p[0]] = p[1]; });
  // sin la diéresis: solo las que así no son ninguna palabra
  var UML = {};
  ("für über können müssen dürfen wünschen wünsche grün grüne fünf zwölf früh früher frühstück frühstücken mädchen tür natürlich glücklich glück zurück hören höre gehören öffnen öffnet während später nächste nächsten nächstes nächster gefährlich täglich universität schläfst " +
   "müde möglich möglichkeit bücher städte häuser schüler schülerin österreich köln süß süße böse übung übungen gemüse schlüssel brötchen käse märz gemütlich fröhlich höflich ähnlich " +
   "überraschung überall übermorgen ungefähr plötzlich völlig persönlich persönlichkeit nämlich hübsch bürgermeister geschäft geschäfte getränk getränke gepäck fähig unterstützen unterstützung erklären erklärt erzählen erzählt gefühl dünn")
    .split(" ").forEach(function (s) { if (!/_/.test(s)) UML[s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")] = s; });

  /* Las reglas.  Cada una: [nombre, función(x, i, a, b)], con a la palabra que
     mira y b la que sigue; devuelve true si marcó. */
  var REGLAS = [
    /* --- escritura --- */
    ["castellano", function (x, i, a, b) {
      if (!Object.prototype.hasOwnProperty.call(ES, a) || x.C(i) && !x.ini(i) || !x.suelto(i)) return;
      if (a === "y" ? !x.w(i - 1) || !b || !/ y \p{L}$/u.test(x.text.slice(Math.max(0, x.tk[i].at - 1), x.tk[i].at + 3)) || x.fin(i) || x.fin(i + 1) : x.lex.forma[a]) return;
      if (x.C(i) && /^(?:el|la|los|las|una|como|con|por|que)$/.test(a)) return;   // «La Paz», «El País»
      if (/^(?:la|el|los|las|que|por|con)$/.test(a) && (x.C(i + 1) || x.C(i - 1) && !x.ini(i - 1))) return;
      return x.marca(i, 1, "espanol", ES[a] && como(x.o(i), ES[a]), "Es castellano."), true;
    }],
    ["signos", function (x, i) {
      if (/[¿¡]\s*["«„“]?$/.test(x.text.slice(0, x.tk[i].at))) return x.marca(i, 1, "puntuacion", null, "En alemán no hay signo al principio: se escribe solo el del final (*?* o *!*)."), true;
    }],
    ["ss por ß", function (x, i, a) {
      if (SZ[a]) return x.marca(i, 1, "ortografia", como(x.o(i), SZ[a]), "Después de una vocal corta va *ss*. La *ß* queda para las largas: *Straße, heißen*."), true;
    }],
    ["ß por ss", function (x, i, a) {
      if (SS[a] && !(x.C(i) && !x.ini(i) && /^(?:weiss|gross|fuss|heiss)$/.test(a) && a !== "fuss")) return x.marca(i, 1, "ortografia", x.o(i).replace("ss", "ß"), "Después de una vocal larga (o de *ei, ie, au, eu*) va *ß*, no *ss*."), true;
    }],
    ["diéresis", function (x, i, a) {
      if (UML[a] && x.suelto(i) && !x.lex.forma[a] && (!x.C(i) || x.ini(i) || UML[a].length > 3 && x.lex.forma[UML[a]] && !/^(?:hauser|schuler|bucher|bose|wunsche|hore|horen|uber)$/.test(a)) && !(a === "gluck" && !/^(?:viel|kein|zum|dein|mein|das)$/.test(x.w(i - 1)))) return x.marca(i, 1, "umlaut", como(x.o(i), UML[a]), "Le faltan los puntitos: con *ä, ö, ü* es otra letra y suena distinto. Si tu teclado no los tiene, se escribe *ae, oe, ue*."), true;
    }],
    ["sustantivo con mayúscula", function (x, i, a) {
      var t = x.tk[i], f = x.lex.forma[a];
      if (t.cap || !f || !x.G[a] || !x.suelto(i) || /[@._]$/.test(x.text.slice(0, t.at)) || x.text.charAt(t.at + t.len) === "@" || f[a] || MINUS[a] && !(x.fin(i + 1) && /^(?:keine|keinen|meine|deine|viel|habe)$/.test(x.w(i - 1)) && /^(?:angst|zeit|hunger|kraft|mühe)$/.test(a)) || V[a] || PARTS[a] || ADJ[a] || DECL[a]) return;
      return x.marca(i, 1, "mayuscula", mayus(a), "Es el nombre de una cosa, una persona o una idea: en alemán va siempre con mayúscula, en cualquier lugar de la oración."), true;
    }],
    ["yo sin mayúscula", function (x, i, a, b) {
      if (a !== "ich" || !x.C(i) || x.ini(i) || x.tk[i].cita || !x.suelto(i) || x.w(i - 1).length < 2 || det(x.w(i - 1)) || DECL[x.w(i - 1)] || /^(?:im|am|vom|beim|zum|ins|alter|über|super|\p{L}+es|\p{L}+e|\p{L}+en|\p{L}+er|zweites|wahres|sein|dein|mein)$/u.test(x.w(i - 1)) || x.o(i) === "ICH") return;
      if (V[b] && !x.C(i + 1)) return x.marca(i, 1, "mayuscula", "ich", "*Ich* va con minúscula, salvo al principio de la oración."), true;
    }],
    ["verbo sin mayúscula", function (x, i, a, b) {
      if (!SUJ.test(a) || !x.C(i + 1) || x.fin(i + 1) || !x.suelto(i + 1) || !(x.ini(i) || /^(?:und|aber|weil|dass|wenn)$/.test(x.w(i - 1))) || /^[A-ZÄÖÜ]{2,}$/.test(x.o(i + 1)) || !/^(?:bin|habe|hat|hast|ist|bist|sind|haben|kann|muss|will|möchte|wohne|heiße|komme|gehe|mache|lerne|arbeite|spreche|spiele|mag|war|hatte|wohnt|heißt|kommt|geht)$/.test(b) || V[b].p.indexOf(PERSONA[a]) < 0) return;
      return x.marca(i + 1, 1, "mayuscula", b, "Con mayúscula van los nombres de las cosas. Los verbos, con minúscula."), true;
    }],
    ["idioma con mayúscula", function (x, i, a, b) {
      if (/^(?:deutsch|spanisch|englisch|französisch|italienisch|portugiesisch)$/.test(b) && !x.C(i + 1) && !x.C(i + 2) && (/^(?:lerne|lernst|lernt|lernen|gelernt|studiere)$/.test(a) || a === "auf") && (x.fin(i + 2) || /^(?:und|in|seit|im|an|mit|bei)$/.test(x.w(i + 2)))) return x.marca(i + 1, 1, "mayuscula", mayus(b), "El nombre de un idioma va con mayúscula: *Deutsch*, *auf Deutsch*."), true;
    }],

    /* --- saludos y trato --- */
    ["saludos", function (x, i, a, b) {
      var c2 = x.w(i + 2), k;
      if (!x.ini(i)) {
        if (a === "freundlichen" && b === "grüße" && x.w(i - 1) === "mit" || a === "besten" && b === "grüße" && x.w(i - 1) === "mit" || a === "lieben" && b === "grüße" && x.w(i - 1) === "mit") return x.marca(i, 2, "caso", x.o(i) + " Grüßen", "Después de *mit*, el plural termina en *-n*: *mit freundlichen Grüßen*."), true;
        return;
      }
      if (a === "guten" && b === "nacht") return x.marca(i, 2, "genero", "Gute Nacht", "*Nacht* es de *die*: *gute Nacht*. *Guten* va con los de *der*: *guten Tag, guten Abend*."), true;
      if (/^(?:gute|guter)$/.test(a) && /^(?:morgen|tag|abend|appetit)$/.test(b) && (x.fin(i + 2) || !V[c2])) return x.marca(i, 2, "caso", "Guten " + mayus(b), "Es «te deseo un buen día»: *" + mayus(b) + "* es de *der* y ahí va *guten*."), true;
      if (/^(?:viel|viele|vielen|vielem)$/.test(a) && /^(?:dank|danke)$/.test(b) && !(a === "vielen" && b === "dank")) return x.marca(i, 2, "caso", "Vielen Dank", "La fórmula es fija: *Vielen Dank*."), true;
      if (a === "viele" && /^(?:grüßen|gruß)$/.test(b) || a === "vielen" && b === "grüße") return x.marca(i, 2, "caso", "Viele Grüße", "La fórmula es fija: *Viele Grüße*."), true;
      if (/^(?:sehr|liebe|lieber|geehrte|geehrter)$/.test(a)) {
        k = a === "sehr" ? i + 1 : i;
        if (/^(?:liebe|geehrte)$/.test(x.w(k)) && /^herrn?$/.test(x.w(k + 1)) && !(x.w(k + 1) === "herrn" && x.w(k + 2) === "und")) return x.marca(k, 2, "genero", x.o(k) + "r Herr", "A un hombre se le escribe *" + x.w(k) + "r Herr…*; a una mujer, *" + x.w(k) + " Frau…*."), true;
        if (/^(?:lieber|geehrter)$/.test(x.w(k)) && x.w(k + 1) === "frau") return x.marca(k, 2, "genero", x.o(k).slice(0, -1) + " Frau", "A una mujer se le escribe *" + x.w(k).slice(0, -1) + " Frau…*; a un hombre, *" + x.w(k) + " Herr…*."), true;
        if (/^(?:lieber|geehrter)$/.test(x.w(k)) && x.w(k + 1) === "herrn") return x.marca(k + 1, 1, "caso", "Herr", "En el saludo va *Herr*. *Herrn* es para después de una preposición: *an Herrn Klein*."), true;
      }
    }],
    ["du y Sie mezclados", function (x, i, a) {
      if (i) return;
      var t = x.text, tk = x.tk, k, formal = /^\s*Sehr geehrte|^\s*(?:Lieber?|Guten (?:Tag|Morgen|Abend),?) (?:Herr|Frau) \p{Lu}/u.test(t), amigo = /^\s*(?:Liebe[rs]?|Hallo|Hi|Hey) (?!Herr|Frau|Damen)\p{Lu}\p{L}+/u.test(t);
      if ((t.match(/(?<!\p{L})(?:Sehr geehrte|Lieber?|Hallo) /gu) || []).length !== 1 || /[«„“"]| [–—-] /.test(t)) return;       // varias cartas o un diálogo: puede cambiar
      for (k = 0; k < tk.length; k++) {
        if (formal && /^(?:du|dich|dir|dein|deine|deinen|deinem|deiner)$/.test(tk[k].w || "")) { x.marca(k, 1, "registro", como(tk[k].o, { du: "Sie", dich: "Sie", dir: "Ihnen" }[tk[k].w] || "Ihr" + tk[k].w.slice(4)), "Empezaste de usted (*" + (/^\s*Sehr/.test(t) ? "Sehr geehrte…" : "Herr, Frau") + "*): va *Sie* hasta el final. Fijate también el verbo."); return; }
        if (amigo && /^(?:Sie|Ihnen)$/.test(tk[k].o || "") && !x.ini(k) && /(?<!\p{L})(?:du|dich|dir|deine?)(?!\p{L})/iu.test(t)) { x.marca(k, 1, "registro", tk[k].o === "Sie" ? "du / dich" : "dir", "Le estás hablando de vos (*du*): *" + tk[k].o + "* con mayúscula es «usted»."); return; }
      }
    }],

    /* --- el lugar del verbo --- */
    ["verbo segundo", function (x, i, a) {
      var k = 0, tras = /^(?:und|aber|oder)$/.test(x.w(i - 1)) || i > 0 && x.tk[i - 1].p === ",";
      if (x.ini(i)) k = frente(x, i);
      else if (tras && /^(?:dann|danach|deshalb|deswegen|trotzdem|darum|außerdem|dennoch|andererseits|stattdessen|folglich)$/.test(a)) k = i + 1;
      if (!k || x.fin(k) || x.fin(k + 1)) return;
      if (!x.C(k) && SUJP.test(x.w(k)) && x.v(k + 1) && !(x.w(k) !== "sie" && /[45]/.test(x.v(k + 1).p) && INF[x.w(k + 1)] && x.w(k) !== "wir")) return (k === i + 1 ? x.marca(i, 3, "orden", x.o(i) + " " + x.o(k + 1) + " " + x.o(k), "El verbo va segundo. *" + x.o(i) + "* ya ocupa el primer lugar, así que *" + x.o(k) + "* pasa detrás del verbo.") : x.marca(k, 2, "orden", x.o(k + 1) + " " + x.o(k), "El verbo va segundo. Lo que pusiste al principio ya ocupa el primer lugar, así que *" + x.o(k) + "* pasa detrás del verbo.")), true;
      // «Heute mein Bruder kommt»
      if (x.ini(i) && /^(?:mein|meine|dein|deine|der|die|das|unser|unsere)$/.test(x.w(k)) && x.g(k + 1) && !(x.w(k) === "der" && (x.g(k + 1) !== "m" || !CONTAR[x.w(k + 1)] || igualPl(x.w(k + 1)))) && x.v(k + 2) && /[34]/.test(x.v(k + 2).p) && (!INF[x.w(k + 2)]) && !x.fin(k + 3) && (!V[x.w(k + 3)] || PARTS[x.w(k + 3)])) return x.marca(k, 3, "orden", x.o(k + 2) + " " + x.o(k) + " " + x.o(k + 1), "El verbo va segundo: lo que pusiste al principio ya ocupa el primer lugar, y el que hace la acción pasa detrás del verbo."), true;
    }],
    ["verbo segundo tras la subordinada", function (x, i, a) {
      if (!x.ini(i) || !/^(?:wenn|als|weil|obwohl|nachdem|bevor|sobald|falls|seitdem|um|ohne|anstatt|statt|nach|in|zu)$/.test(a)) return;
      var k = i + 1; while (x.tk[k] && !x.tk[k].p && !(x.fin(k) && k > i)) k++;
      if (!x.tk[k] || x.tk[k].p !== "," || !V[x.w(k - 1)] && !INF[x.w(k - 1)] && !PARTS[x.w(k - 1)] || k - i < 3 || x.C(k + 1)) return;
      if (/^(?:um|ohne|anstatt|statt)$/.test(a) && !(x.w(k - 2) === "zu" && !x.hay(i, k, /^kurz$/) && !/^(?:sein|sagen|fassen|bleiben|geben|kommen|sprechen)$/.test(x.w(k - 1))) || /^(?:in|zu|nach)$/.test(a) && x.w(k - 1) !== "angekommen") return;
      if (x.hay(i, k, /^(?:denk|glaub|sag|mein|fühl|gefühl|erklär|behaupt|gesagt|hoff|find|bemerk)\p{L}*$/u) && x.hay(i, k, /^(?:denkst|denkt|denke|glaubst|glaubt|glauben|sagst|sagt|sage|sagen|sagte|sagten|sagtest|fühlst|gefühl|erklärte|behauptet|gesagt|hoffst|bemerkt|meinst|findest|glaube)$/)) return;
      if (/^(?:als|nachdem|weil|obwohl|bevor|sobald|seitdem)$/.test(a) && /^(?:mein|meine|der|die|das|unser|unsere)$/.test(x.w(k + 1)) && x.g(k + 2) && x.v(k + 3) && /[34]/.test(x.v(k + 3).p) && !INF[x.w(k + 3)] && !(x.fin(k + 4) && x.tk[k + 4] && x.tk[k + 4].p === ",")) return x.marca(k + 1, 3, "orden", x.o(k + 3) + " " + x.o(k + 1) + " " + x.o(k + 2), "Todo lo que va antes de la coma cuenta como lo primero, así que enseguida viene el verbo: *…, " + x.o(k + 3) + " " + x.o(k + 1) + " " + x.o(k + 2) + "*."), true;
      if (!SUJP.test(x.w(k + 1)) || !persona(x, k + 2, x.w(k + 1)) || x.fin(k + 3) && x.tk[k + 3] && x.tk[k + 3].p === ",") return;
      if (/^(?:wenn|falls)$/.test(a) && x.hay(i, k, /^(?:willst|wollen|möchtest|möchten|brauchst|brauchen|fragst|fragen|fragt|suchst|suchen|interessiert|ehrlich|richtig|recht|weißt|wissen|erinnere)$/)) return;
      return x.marca(k + 1, 2, "orden", x.o(k + 2) + " " + x.o(k + 1), "Todo lo que va antes de la coma cuenta como lo primero, así que enseguida viene el verbo: *…, " + x.o(k + 2) + " " + x.o(k + 1) + " …*."), true;
    }],
    ["verbo segundo con nicht, gern, immer", function (x, i, a, b) {
      if (!x.ini(i) || !/^(?:ich|du|er|wir)$/.test(a) || !/^(?:nicht|gern|gerne|immer|auch|oft|manchmal|nie|normalerweise|jetzt|heute|gestern|morgen|noch|schon|nein|kein)$/.test(b) || !persona(x, i + 2, a) || x.fin(i + 2) || a === "wir" && x.w(i + 2) !== "sind" && b === "nicht" && x.fin(i + 3)) return;
      var ad = /^(?:nein|kein)$/.test(b) ? "nicht" : x.o(i + 1);
      return x.marca(i + 1, 2, /^(?:nein|kein)$/.test(b) ? "kein" : "orden", x.o(i + 2) + " … " + ad, "El verbo va segundo, pegado a *" + a + "*, y *" + ad + "* queda detrás: *" + a + " " + x.o(i + 2) + " … " + ad + "*."), true;
    }],
    ["orden de la pregunta", function (x, i, a, b) {
      if (!x.ini(i) || !W.test(a) || !SUJP.test(b) && b !== "ihr" || !x.pregunta(i)) return;
      var v = b === "ihr" ? x.v(i + 2) && x.v(i + 2).p.indexOf("5") >= 0 : persona(x, i + 2, b);
      if (!v || x.fin(i + 2)) return;
      if (x.fin(i + 3) ? !(/^(?:wo|woher|wie|wohin)$/.test(a) && /^(?:du|sie)$/.test(b) && /^(?:heißt|heißen|kommst|kommen|wohnst|wohnen|gehst)$/.test(x.w(i + 2)) && x.tk[i + 3] && x.tk[i + 3].p === "?" && i === 0) : (V[x.w(i + 3)] || /^(?:und|oder|zu|als|wie)$/.test(x.w(i + 3)) || PARTS[x.w(x.hasta(i) - 1)] === undefined && V[x.w(x.hasta(i) - 1)] && !MODAL[x.w(i + 2)])) return;
      return x.marca(i + 1, 2, "orden", x.o(i + 2) + " " + x.o(i + 1), "En la pregunta, el verbo va pegado a *" + x.o(i) + "* y la persona viene después."), true;
    }],
    ["verbo al final", function (x, i, a, b) {
      if (!(CAB.test(a) || a === "als" && x.ini(i)) || /^(?:bis|seit|damit)$/.test(a) && !SUJP.test(b) || a === "damit" && !x.pre(i) && x.w(i - 1) !== "und") return;
      var k, fn = x.hasta(i), n, j;
      if (/^(?:ich|du|er|wir|man|es|sie)$/.test(b) && !x.C(i + 1)) { k = i + 2; if (!persona(x, k, b) || /^(?:meine|meinen)$/.test(x.w(k))) return; }
      else if (a !== "als" && !/^(?:bis|seit|damit)$/.test(a)) {
        k = det(b) && /^(?:der|die|das|ein|eine|mein|meine|dein|deine|sein|seine|ihr|ihre|unser|unsere|kein|keine|dieser|diese|dieses)$/.test(b) ? (DECL[x.w(i + 2)] && !x.C(i + 2) ? i + 3 : i + 2) : i + 1;
        if (!x.C(k) || x.fin(k)) return;
        k++;
        if (!x.v(k) || !/[34]/.test(x.v(k).p) || INF[x.w(k)] && !/^(?:sind|haben)$/.test(x.w(k)) || x.w(k) === "haben") return;
      } else return;
      if (a === "als" && !/^(?:war|hatte|bin|wohnte)$/.test(x.w(k))) return;
      if (x.fin(k) || x.fin(k + 1)) return;
      var s = x.w(k + 1), u = x.w(fn - 1);
      if (V[u] && !INF[u] && !PARTS[u] && !(x.C(fn - 1)) || KONJ1.test(u) || x.hay(k + 1, fn, KONJ1) || W.test(s) || /^\p{L}{2,}zu\p{L}+n$/u.test(u) || x.w(k) === "weiß" && !SUJP.test(b)) return;
      if (/^(?:und|oder|als|wie|aber|sondern|weil|dass|ob|denn|bis|zu|wenn|statt|außer|um|ohne|bevor|damit)$/.test(s) || PARTS[x.w(k)] && (!V[x.w(k)] || x.hay(k + 1, fn, /^(?:worden|wird|wurde|werden|wurden|hat|habe|haben|hatte|ist|sind|war|waren|würde|kann|soll|sollte)$/))) return;
      if (x.hay(k + 1, fn, /^(?:zu|und|oder|sondern|aber)$/) && !MODAL[x.w(k)] && !/^(?:ist|bin|sind|hat|habe|war)$/.test(x.w(k))) fn = x.hay(k + 1, fn, /^(?:zu|und|oder|sondern|aber)$/);
      if (x.w(fn) === "zu" || x.hay(k + 1, x.hasta(i), /^(?:zu)$/) && INF[u]) return;
      for (n = 0, j = k + 1; j < fn; j++) if (INF[x.w(j)] && !x.C(j) || /en$/.test(x.w(j)) && !x.C(j) && !PARTS[x.w(j)] && !DECL[x.w(j)] && !det(x.w(j)) && j >= fn - 2) n++;
      if (/^(?:hätte|hätten|würde|würden|sollte|konnte|musste)$/.test(x.w(k)) && !/^(?:nicht|k?ein|k?eine|k?einen|zeit|geld|viel)$/.test(s) && n) return;
      if (/^hätte/.test(x.w(k)) && n) return;
      if (MODAL[x.w(k)] || /^(?:habe|hast|hat|haben|hatte|hatten|werde|wird|werden|wirst|sind|ist|bin|war)$/.test(x.w(k))) { if (n >= 2) return; }
      else if (x.v(k + 1) || INF[s]) return;
      if (x.v(k + 1) && !INF[s] && !PARTS[s]) return;
      if (/^(?:ich|du|er|wir|sie|man)$/.test(s) || s === "es" && (x.fin(k + 2) || V[x.w(k + 2)]) || INF[x.w(k)] && PARTS[s]) return;
      return x.marca(k, 1, "orden", null, "Detrás de *" + a + "* el verbo que cambia con la persona va al final: *" + a + " … " + x.o(fn - 1) + " " + x.o(k) + "*."), true;
    }],
    ["pregunta adentro de otra oración", function (x, i, a, b) {
      if (!/^(?:wo|wie|wann|warum|woher|wohin|was|wer)$/.test(a) || !i || x.tk[i - 1].p !== "," || !x.v(i + 1) || /^(?:meine|meinen|liebe)$/.test(b) || INF[b] && b !== "sind" || x.fin(i + 2)) return;
      if (/^(?:wer|was)$/.test(a) && b !== "ist" && b !== "bist" || !(det(x.w(i + 2)) && (x.C(i + 3) || decl(x.w(i + 3)) && x.C(i + 4)) || SUJP.test(x.w(i + 2)) || x.C(i + 2)) || !x.punto(x.hasta(i))) return;
      var d = x.desde(i - 2);
      if (x.pregunta(i) && !(/^(?:weißt|wissen|können|könnten|kannst)$/.test(x.w(d)) && x.hay(d, i - 1, /^(?:weißt|wissen|sagen)$/)) || !x.pregunta(i) && x.hay(d, i - 1, /^(?:kannst|können)$/)) return;
      if (!x.hay(d, i - 1, /^(?:weiß|weißt|wissen|wusste|frage|fragt|fragte|ahnung|sagen|sag|erklären)$/) || /^(?:wer|was)$/.test(a) && !SUJP.test(x.w(i + 2)) || x.w(d) === "sag" && !x.hay(d, i - 1, /^(?:mir|uns)$/)) return;
      if (V[x.w(x.hasta(i) - 1)] && !INF[x.w(x.hasta(i) - 1)] && !PARTS[x.w(x.hasta(i) - 1)] || x.hasta(i) === i + 2) return;
      return x.marca(i + 1, 1, "orden", null, "Es una pregunta metida adentro de otra oración, y ahí el verbo va al final: *…, " + a + " … " + b + "*."), true;
    }],
    ["denn no manda el verbo al final", function (x, i, a, b) {
      if (a !== "denn" || !i || x.tk[i - 1].p !== "," || !SUJ.test(b) || x.fin(i + 2) || V[x.w(i + 2)] || /^(?:selbst|allein|auch|nur|aber|sagte|jeder|alle|beide)$/.test(x.w(i + 2))) return;
      var u = x.hasta(i) - 1, m;
      if (u < i + 3 || !persona(x, u, b) || INF[x.w(u)] && b !== "wir" || PARTS[x.w(u)] || x.hay(i + 2, u, /^(?:ist|bin|hat|habe|sind|haben|war|kann|muss|will|und|oder)$/)) return;
      m = "Detrás de *denn* el orden es el de siempre, con el verbo segundo: *denn " + b + " " + x.o(u) + " …*. El que manda el verbo al final es *weil*.";
      return x.marca(u, 1, "orden", null, m), true;
    }],
    ["participio al final", function (x, i, a) {
      if (!HABER[a] && !AHABER[a] || x.C(i) && !x.ini(i)) return;
      for (var k = i + 1; k < i + 6 && !x.fin(k); k++) {
        if (/^(?:und|oder|aber|zu|als|wie)$/.test(x.w(k)) || HABER[x.w(k)] || AHABER[x.w(k)]) return;
        if (x.C(k) || !PARTS[x.w(k)] || x.fin(k + 1) || !x.suelto(k)) continue;
        if (/^(?:gesagt|gesprochen|genommen|ausgedrückt|formuliert|betrachtet)$/.test(x.w(k)) && /^(?:ehrlich|offen|genau|genauer|anders|kurz|wie|besser|richtig|streng|grob|einfach|so)$/.test(x.w(k - 1))) continue;      // «ehrlich gesagt»: fórmula
        if (V[x.w(k)] && x.w(k) !== "besucht" && x.w(k) !== "vergessen" && x.w(k) !== "bekommen") return;
        var s = x.w(k + 1), z = x.fin(k + 2), que = "Lo que va después de *" + x.o(i) + "* queda en el medio, y *" + x.o(k) + "* cierra la oración.";
        if (HABER[a] && /^(?:das|den|die|ein|eine|einen|mein|meine|meinen|viel|viele|kein|keine|keinen)$/.test(s) && x.C(k + 2) && !x.fin(k + 2) && x.fin(k + 3)) return x.marca(k, 3, "orden", x.o(k + 1) + " " + x.o(k + 2) + " " + x.o(k), que), true;
        if (HABER[a] && x.C(k + 1) && z && x.G[s] && x.tk[k + 1].at) return x.marca(k, 2, "orden", x.o(k + 1) + " " + x.o(k), que), true;
        if (/^(?:gut|viel|nicht|schlecht)$/.test(s) && z) return x.marca(k, 2, "orden", x.o(k + 1) + " " + x.o(k), que), true;
        if (AHABER[a] && /^(?:gegangen|gefahren|gekommen|geflogen)$/.test(x.w(k)) && (s === "nach" && (x.w(k + 2) === "hause" || PAIS.test(x.w(k + 2))) || /^(?:ins|zum|zur)$/.test(s) && x.C(k + 2)) && x.fin(k + 3)) return x.marca(k, 3, "orden", x.o(k + 1) + " " + x.o(k + 2) + " " + x.o(k), que), true;
        return;
      }
    }],
    ["infinitivo al final", function (x, i, a) {
      if (!MODAL[a]) return;
      for (var k = i + 1; k < i + 5 && !x.fin(k); k++) {
        if (x.C(k) || !INF[x.w(k)] || x.w(k) === "sein" || det(x.w(k))) { if (/^(?:und|oder|zu|sein)$/.test(x.w(k)) || x.C(k)) return; continue; }
        if (x.fin(k + 1)) return;
        var s = x.w(k + 1), que = "Con *" + a + "*, el otro verbo va al final de todo: lo demás queda en el medio.";
        if (/^(?:das|den|die|ein|eine|einen|mein|meine|meinen)$/.test(s) && x.C(k + 2) && !x.fin(k + 2) && x.fin(k + 3)) return x.marca(k, 3, "orden", x.o(k + 1) + " " + x.o(k + 2) + " " + x.o(k), que), true;
        if (x.fin(k + 2) && (s === "nicht" && a !== "möchte" || s === "deutsch" && x.C(k + 1) || x.C(k + 1) && x.G[s] && !V[s] && x.suelto(k + 1))) return x.marca(k, 2, "orden", x.o(k + 1) + " " + x.o(k), que), true;
        return;
      }
    }],
    ["um … zu, el infinitivo al final", function (x, i, a, b) {
      if (!/^(?:um|ohne)$/.test(a) || b !== "zu" || !INF[x.w(i + 2)] || x.C(i + 2) || x.fin(i + 3)) return;
      var k = i + 3; if (det(x.w(k))) k++;
      if (!x.C(k) || !x.fin(k + 1)) return;
      return x.marca(i, k - i + 1, "orden", x.o(i) + " " + x.text.slice(x.tk[i + 3].at, x.tk[k].at + x.tk[k].len) + " zu " + x.o(i + 2), "En *um … zu*, el *zu* y el verbo van juntos al final. Lo demás queda en el medio."), true;
    }],
    ["verbo que se parte", function (x, i, a, b) {
      var f, k = i;
      if (SUJ.test(a) && x.ini(i) && SEPF[b] && !x.C(i + 1)) { f = SEPF[b]; k = i + 1; if (String(f[2]) !== PERSONA[a]) return; }
      else if (SEPF[a] && !x.C(i) && SUJ.test(b) && String(SEPF[a][2]) === PERSONA[b] && !x.pre(i) && !x.hay(x.desde(i), i, /^(?:wenn|weil|dass|ob|als|der|die|das|den|dem|was|wo|wie|wann|bis|sobald|bevor|nachdem|obwohl)$/)) f = SEPF[a];
      else return;
      return x.marca(k, 1, "separable", f[0] + " … " + f[1], "Es un verbo que se parte: *" + f[1] + "* se despega y va al final. *Ich stehe um sieben auf.*"), true;
    }],
    ["zu adentro del verbo que se parte", function (x, i, a, b) {
      if (a !== "zu" || x.C(i + 1) || !INF[b] || !PREFI.test(b) || CONJ[b] || !x.fin(i + 2) && !/^(?:und|oder)$/.test(x.w(i + 2))) return;
      var p = PREFI.exec(b)[0];
      return x.marca(i, 2, "separable", p + "zu" + b.slice(p.length), "Si el verbo se parte, *zu* se mete en el medio y todo se escribe junto."), true;
    }],

    /* --- la persona del verbo --- */
    ["forma que no existe", function (x, i, a) {
      if (NOFORMA[a] && !x.C(i) && x.suelto(i)) return x.marca(i, 1, "conjugacion", NOFORMA[a], "La forma de *du* es *" + NOFORMA[a] + "*."), true;
    }],
    ["la persona del verbo", function (x, i, a, b) {
      if (!SUJ.test(a) || x.C(i) && !x.ini(i) || x.fin(i + 1)) return;
      var v = x.v(i + 1), p = PERSONA[a], pr = x.w(i - 1), bien, ab = x.pre(i);
      if (b === "sein" && ab && /^(?:ich|du|wir)$/.test(a) && !x.C(i + 2) && !x.fin(i + 2)) return x.marca(i + 1, 1, "conjugacion", { ich: "bin", du: "bist", wir: "sind" }[a], "Con *" + a + "*, *" + { ich: "bin", du: "bist", wir: "sind" }[a] + "*."), true;
      if (!v || v.p.indexOf(p) >= 0 || /^(?:meine|liebe|bitte|rede|warte|teile|reise|frage|folge|weiß|achte|danke|weine|wiederholt|wollt|sollt)$/.test(b) || b === "möchte" && p === "3" || PARTS[b] && x.w(i + 2) && !x.fin(i + 2) && V[x.w(x.hasta(i) - 1)]) return;
      if (!ab && !/^(?:weil|dass|wenn|ob|obwohl|denn|aber|bevor|nachdem|und)$/.test(pr) || pr === "und" && !ab && (x.C(i - 2) || SUJP.test(x.w(i - 2)))) return;
      if (x.w(i + 1) && x.w(i - 1) === "und" && /^(?:ich|du|er|wir)$/.test(a) && v.p.indexOf("4") >= 0) return;
      if (a === "ich" && x.w(i + 1) === "und") return;
      if (/^(?:und|oder|sondern|auch|sowie)$/.test(pr) && !ab && pr !== "und") return;
      if (a === "es" && v.p !== "5" && !/^(?:habe|habt|gehe|gibst|gebe|geben)$/.test(b)) return;
      if (a === "es" && b === "geben" && (!ab || x.fin(i + 2) || x.w(i + 2) === "sich")) return;
      if (/^(?:er|man|es)$/.test(a) && v.p.indexOf("1") >= 0 && v.t === "p" && (x.week >= 34 || a === "man" || x.hay(0, i, /^(?:sagt|sagte|sagten|meint|meinte|behauptet|behauptete|erklärt|erklärte|schreibt|schrieb|antwortet|antwortete)$/))) return;       // «er komme»: lo que dijo otro
      if (INF[b] && a !== "wir" && a !== "es") {                                                                         // «ich gehen» solo si no hay otro verbo
        if (!x.ini(i) || x.fin(i + 2) || x.hay(i + 2, x.hasta(i), /^(?:und|oder)$/)) return;
        for (var k = i + 2; k < x.hasta(i); k++) if (x.v(k) && !PARTS[x.w(k)]) return;
      }
      if (x.week >= 34 && /[1]/.test(v.p) && v.t === "p" && a !== "wir" && a !== "du") return;
      bien = formaDe(v, p);
      if (!bien || bien === b) return;
      return x.marca(i + 1, 1, "conjugacion", bien, "Con *" + a + "* va *" + bien + "*."), true;
    }],
    ["la persona, con el verbo adelante", function (x, i, a, b) {
      if (!SUJ.test(b) || b === "es" || x.C(i + 1) || x.fin(i + 1) || x.C(i) && !x.ini(i) || /^(?:und|oder)$/.test(x.w(i + 2))) return;
      var v = V[a], p = PERSONA[b], bien;
      if (!v || !x.suelto(i) || v.p.indexOf(p) >= 0 || /^(?:meine|liebe|bitte|warte|weiß|möge|lebe|sagen)$/.test(a) || INF[a] && x.pre(i) || a === "möchte" || b === "du" && /e$/.test(a) && v.p.indexOf("1") >= 0 && !W.test(x.w(i - 1)) && v.t === "p") return;
      if (x.pre(i) ? !x.pregunta(i) || /^(?:er|man)$/.test(b) && /e$/.test(a) : /^(?:er|man)$/.test(b) && /[^t]e$/.test(a) && x.week >= 34 || !(x.ini(i - 1) && (W.test(x.w(i - 1)) && x.pregunta(i) || TIEMPO.test(x.w(i - 1))))) return;
      if (INF[a] && x.pre(i) || /^(?:wer|was)$/.test(x.w(i - 1)) && (b === "ich" || !x.pregunta(i) || INF[a])) return;
      bien = formaDe(v, p);
      if (!bien || bien === a) return;
      return x.marca(i, 1, "conjugacion", como(x.o(i), bien), "Con *" + b + "* va *" + bien + "*, esté antes o después."), true;
    }],
    ["la persona, con un sustantivo", function (x, i, a, b) {
      var n = x.w(i + 1), v = x.v(i + 2), g = x.g(i + 1), sg, k, fn, bien;
      if (!x.ini(i) || !v || !x.C(i + 1) || x.fin(i + 2) || x.fin(i + 3) && !/^(?:spielt|schläft|kommt|schlaft)$/.test(x.w(i + 2)) || x.C(i + 3) && !x.fin(i + 3)) return;
      fn = x.hasta(i);
      if (x.hay(i + 3, fn, /^(?:ich|du|er|sie|es|wir|ihr|man|wer|niemand|jemand|keiner|jeder|alle|der|die|das|ein|eine|kein|mein|meine|dein|deine|sein|seine|ihre|unser|unsere)$/)) return;
      if (/^(?:die|meine|deine|unsere|diese|viele)$/.test(a) && (PLUR[n] && !igualPl(PLUR[n]) && PLUR[n] !== n || /^(?:leute|eltern|geschwister|ferien)$/.test(n))) {
        if (v.p.indexOf("4") >= 0 || v.p.indexOf("3") < 0 || !/^(?:ist|hat|war|hatte|kann|muss|will|darf|soll|geht|kommt|spielt|wohnt|arbeitet|lernt|macht|schläft)$/.test(x.w(i + 2))) return;
        for (k = i + 3; k < fn; k++) if (x.C(k) && !PREP.test(x.w(k - 1)) && !det(x.w(k - 1)) && !DECL[x.w(k - 1)] && !NUM.test(x.w(k - 1)) && x.w(k - 1) !== "viel") return;
        bien = formaDe(v, "4");
        return x.marca(i + 2, 1, "conjugacion", bien, "*" + x.o(i + 1) + "* son varios: va *" + bien + "*."), true;
      }
      if (/^(?:der|ein|mein|dein|unser|dieser|die|das|eine|meine|deine|unsere)$/.test(a) && CONTAR[n] && !igualPl(n) && /^[mfn]$/.test(g || "") && v.p.indexOf("3") < 0) {
        if (g !== "m" && !/^(?:sind|habe|bin|bist|hast)$/.test(x.w(i + 2)) && !(x.w(i + 2) === "haben" && /^(?:frau|mutter|schwester|tochter|freundin|lehrerin|kind|mädchen)$/.test(n))) return;
        if (NUMTODO.test(x.w(i + 3)) && x.w(i + 2) === "sind") return;
        if (g === "m" && !/^(?:der|ein|mein|dein|unser|dieser)$/.test(a) || INF[x.w(i + 2)] && x.fin(i + 3)) return;
        for (k = i + 3; k < fn; k++) if (x.v(k) && !PARTS[x.w(k)]) return;
        bien = formaDe(v, "3");
        if (x.week >= 34 && v.p.indexOf("1") >= 0) return;
        return bien ? (x.marca(i + 2, 1, "conjugacion", bien, "*" + x.o(i + 1) + "* es uno solo: va *" + bien + "*, como con *er* o *sie*."), true) : undefined;
      }
    }],

    /* --- el pasado: haben, sein y el participio --- */
    ["participio mal armado", function (x, i, a) {
      if (MALPART[a] && !x.C(i) && x.suelto(i)) return x.marca(i, 1, "participio", MALPART[a], /^ge/.test(a) && !/^ge/.test(MALPART[a]) ? "En el pasado, este verbo va sin *ge-* adelante: *" + MALPART[a] + "*." : "Es un verbo irregular: después de *habe* o *bin* va *" + MALPART[a] + "*, y hay que saberlo de memoria."), true;
    }],
    ["haben por sein", function (x, i, a, b) {
      if (!HABER[a] || x.C(i) && !x.ini(i)) return;
      var j, k, fijo = /^(?:gegangen|gekommen|geblieben|aufgestanden|angekommen|ausgestiegen|eingestiegen|umgestiegen|gewesen|gestorben|eingeschlafen|aufgewacht|passiert|zurückgekommen|zurückgegangen|weggegangen|mitgekommen|ausgegangen|umgezogen|gewachsen|verschwunden|geboren)$/;
      if (x.w(i - 1) && !x.pre(i) && x.fin(i + 1) && /^(?:gegangen|gekommen|geblieben|aufgestanden|angekommen|gewesen|eingeschlafen|aufgewacht)$/.test(x.w(i - 1))) return x.marca(i, 1, "auxiliar", HABER[a], "*" + x.o(i - 1) + "* va con *sein*: es moverse, quedarse o cambiar de estado."), true;
      for (j = i + 1; !x.fin(j); j++) {
        if (HABER[x.w(j)] || AHABER[x.w(j)] || /^(?:und|oder|aber)$/.test(x.w(j))) return;
        if (fijo.test(x.w(j)) || /^(?:gefahren|geflogen|gereist|gelaufen)$/.test(x.w(j)) && (/^(?:nach|zum|zur|zu|ins)$/.test(x.w(j - 2)))) {
          if (/^gef|^gel|^ger/.test(x.w(j))) { for (k = i + 1; k < j; k++) if (x.C(k) && !PREP.test(x.w(k - 1)) && !(det(x.w(k - 1)) && PREP.test(x.w(k - 2))) && x.o(k) !== "Sie") return; if (x.w(j - 1) === "schrott" || b === "sie" && SUJP.test(x.w(i - 1)) || x.hay(i + 1, j, /^(?:die|mein|meine|dein|sein|seinen|ihr|ihre)$/)) return; }
          if (/^(?:sein|werden|worden)$/.test(x.w(j + 1)) || x.w(j) === "geboren" && !(/^(?:in|am|im)$/.test(b) || /^(?:in|am|im)$/.test(x.w(i + 2)) && SUJ.test(b))) return;
          for (k = i + 1; k < j; k++) if (/^(?:mich|dich|ihn|uns|euch|sich|den|einen|meinen|das|ein|eine|keine|sie|kind|sohn|tochter)$/.test(x.w(k)) && !(/^(?:den|das|einen|meinen|ein|eine|keine)$/.test(x.w(k)) && PREP.test(x.w(k - 1))) && !(/^ein$/.test(x.w(k)) && /^(?:jahr|monat|bisschen|paar)$/.test(x.w(k + 1))) && !(x.w(k) === "sie" && k === i + 1) && !(/^(?:den|einen)$/.test(x.w(k)) && /^(?:ganzen|tag|monat)$/.test(x.w(k + 1)))) return;
          return x.marca(i, 1, "auxiliar", como(x.o(i), HABER[a]), "*" + x.o(j) + "* va con *sein*: es moverse de un lugar a otro, quedarse o cambiar de estado."), true;
        }
      }
    }],
    ["sein por haben", function (x, i, a, b) {
      if (!AHABER[a] || x.C(i) && !x.ini(i)) return;
      var s = SUJ.test(b) ? b : !x.pre(i) ? x.w(i - 1) : "", u = x.hasta(i) - 1, p = x.w(u);
      if (!/^(?:ich|du|er|wir)$/.test(s) || s === x.w(i - 1) && !x.pre(i - 1) || u < i + 1) return;
      if (/^(?:gemacht|gesagt|gedacht)$/.test(p) && x.hay(i, u, /^(?:für|aus|dafür|offen|ehrlich|kurz|dazu)$/)) return;
      if (/^(?:war|waren)$/.test(a) || x.hay(i + 1, u, /^(?:und|oder|aber|denn|als|wie|worden|zu)$/)) return;
      if (!(/^(?:gearbeitet|getanzt|geschlafen|gelacht|geweint|telefoniert|gefrühstückt|gewartet|gelebt|geraucht|gedacht|getrunken|gehabt|gesungen|geduscht)$/.test(p) || s !== "er" && /^(?:gelernt|gespielt|gekocht|gegessen|gelesen|gekauft|gesprochen|geschrieben|studiert|gehört|gesagt|gemacht|getan|gefeiert)$/.test(p))) return;
      return x.marca(i, 1, "auxiliar", como(x.o(i), AHABER[a]), "*" + x.o(u) + "* va con *haben*. Con *sein* van solo moverse, quedarse o cambiar de estado."), true;
    }],
    ["worden, no geworden", function (x, i, a) {
      if (a === "worden" && x.C(i - 1) && !x.pre(i) && x.fin(i + 1) && x.hay(x.desde(i), i, /^(?:ist|bin|sind|bist)$/)) return x.marca(i, 1, "participio", "geworden", "«Se hizo médica», «se volvió…» es *geworden*. *Worden* va solo detrás de otro participio: *ist gebaut worden*."), true;
      if (a !== "geworden" || !(/^ge/.test(x.w(i - 1)) && PARTS[x.w(i - 1)] === "h" || /^(?:repariert|operiert|renoviert|eingeführt|verkauft|bezahlt|abgeholt|eröffnet|organisiert|entdeckt|erfunden|veröffentlicht)$/.test(x.w(i - 1))) || x.pre(i) || !x.hay(x.desde(i), x.hasta(i), /^(?:ist|sind|bin|war|waren|wurde|wurden)$/)) return;
      return x.marca(i, 1, "participio", "worden", "Detrás de otro participio va *worden*, sin *ge-*: *ist " + x.w(i - 1) + " worden* (fue …)."), true;
    }],

    /* --- la preposición y lo que pide --- */
    ["preposición con dem, der, den", function (x, i, a, b) {
      if (!DAT[a] || x.C(i) && !x.ini(i) || x.fin(i + 1) || x.tk[i + 1].cita) return;
      if (a === "mit" && x.hay(x.desde(i), i, /^(?:teil|teile|teilst|teilt|teilte|teilten)$/)) return;
      var pr = x.w(i - 1), d = det(b), k = i + 2, g, bien, n;
      if (a === "aus" && x.hay(x.desde(i), i, /^(?:von|vom)$/) || i > 0 && x.tk[i - 1].p === "," && b === "der") return;
      if (/^(?:ich|du|er|wir)$/.test(b) && !x.fin(i + 2)) return;
      if (a === "nach" && !x.pre(i) && (x.C(i - 1) || /^(?:und|je|der|deiner|meiner|denkt|denken|denke)$/.test(pr)) || a === "zu" && (pr === "und" || pr === "ab" || x.C(i + 1)) || x.C(i + 1)) return;
      if (PDAT[b] && !x.hay(i + 1, x.hasta(i), /^zu$/)) {
        if (/^(?:ich|du|er|wir)$/.test(b) && (a === "seit" || V[x.w(i + 2)] && !x.fin(i + 2)) || a === "seit" || a === "zu" && /^(?:ich|du|er|wir)$/.test(b)) return;
        return x.marca(i, 2, "caso", x.o(i) + " " + PDAT[b], "Después de *" + a + "* van siempre las formas *mir, dir, ihm, ihr…* (el dativo)."), true;
      }
      if (!d || b === "der" && /^(?:von|mit|nach|zu)$/.test(a) && !x.C(i + 2) && !DECL[x.w(i + 2)] ||  b === "ihr" || b === "sein" && !x.C(i + 2)) return;
      if (DECL[x.w(k)] && !x.C(k)) k++;
      if (!x.C(k) || x.fin(k) || x.tk[k].cita) return;
      n = x.w(k); g = x.g(k);
      if (NOMBRE.test(n) || n === "uhr" || b === "das" && /ste$/.test(x.w(i + 2))) return;
      if (b === "den" && g === "m" && CONTAR[n] && !igualPl(n) && !PLUR[n] && !DEBIL[n]) return x.marca(i, 2, "caso", x.o(i) + " dem", "Después de *" + a + "* va siempre el dativo, y *" + x.o(k) + "* es de *der*: *" + a + " dem " + x.o(k) + "*. (*Den* sería para varios.)"), true;
      if (a === "nach" && b === "die" && /^(?:schweiz|türkei|usa|niederlande|ukraine|slowakei)$/.test(n)) return x.marca(i, 2, "preposicion", "in die", "Los países que llevan artículo van con *in*: *in die Schweiz, in die Türkei*."), true;
      if (a === "seit" && !x.fin(k + 1) && !(/^(?:bin|habe|ist|sind|haben|wohne|lerne|arbeite|lebe|hat)$/.test(x.w(k + 1)) && !x.fin(k + 2) && SUJP.test(x.w(k + 2)))) return;       // «seit die Firma … ist»: desde que
      if (/^(?:das|einen|eine|ein|kein|keine|keinen|mein|dein|sein|unser|meine|deine|seine|ihre|unsere|dieses|diese|diesen|die)$/.test(b)) {
        if (/^(?:ein|kein)$/.test(b) && /^(?:paar|bisschen|wenig)$/.test(x.w(i + 2))) return;
        if (/n$/.test(b) && /^(?:meinen|deinen|seinen|ihren|unseren|keinen|diesen)$/.test(b)) { if (g !== "m" || PLUR[n] || igualPl(n) || /n$/.test(n)) return; }
        if (b === "ein" && !x.C(i + 2)) return;
        if (!g || (igualPl(n) && !/^(?:das|ein|einen|eine)$/.test(b)) ) {
          if (/^(?:das|einen)$/.test(b)) return x.marca(i, 2, "caso", x.o(i) + " " + { das: "dem", einen: "einem" }[b], "Después de *" + a + "* va siempre *dem, der* o *den* (el dativo)."), true;
          if (b === "die" && !(x.C(k) && x.w(k + 1) && x.C(k + 1))) return x.marca(i, 2, "caso", x.o(i) + " der / den", "Después de *" + a + "*, *die* cambia: *der* si es una sola, *den* si son varios (el dativo)."), true;
          return;
        }
        bien = pon(d, 2, g);
        if (!bien || bien === b) return;
        return x.marca(i, 2, "caso", x.o(i) + " " + bien, "Después de *" + a + "* va siempre el dativo: *dem* o *einem* para los de *der* y *das*, *der* o *einer* para los de *die*, *den* para varios. *" + x.o(k) + "* es " + QUE[g] + "."), true;
      }
      if (/^(?:der|einer|meiner|deiner|seiner|ihrer|unserer|keiner|dieser)$/.test(b) && (g === "m" || g === "n") && !igualPl(n) && !(a === "seit" && b === "der")) {
        bien = pon(d, 2, g);
        return x.marca(i, 2, "caso", x.o(i) + " " + bien, "Después de *" + a + "*, los de *der* y *das* llevan *dem, einem, meinem* (el dativo). *" + x.o(k) + "* es " + QUE[g] + "."), true;
      }
    }],
    ["preposición con den, die, das", function (x, i, a, b) {
      if (!AKK[a] || x.C(i) && !x.ini(i) || x.fin(i + 1) || x.C(i + 1) || x.tk[i + 1].cita || x.hay(x.desde(i), i, /^was$/)) return;
      var d = det(b), k = i + 2, g, bien;
      if (a === "ohne" && x.hay(i + 1, x.hasta(i), /^(?:zu|\p{L}+zu\p{L}+n)$/u)) return;
      if (PAKK[b]) {
        if (/^(?:ich|du|er|wir)$/.test(b) && V[x.w(i + 2)] && !x.fin(i + 2)) return;
        return x.marca(i, 2, "caso", x.o(i) + " " + PAKK[b], "Después de *" + a + "* van siempre las formas *mich, dich, ihn, sie…* (el acusativo)."), true;
      }
      if (!d || /^ihr$/.test(b) && !x.C(i + 2)) return;
      if (DECL[x.w(k)] && !x.C(k)) k++;
      if (!x.C(k) || x.fin(k) || x.tk[k].cita) return;
      g = x.g(k);
      if (/^(?:dem|einem|meinem|deinem|seinem|ihrem|unserem|keinem|diesem)$/.test(b)) {
        bien = g && /^[mn]$/.test(g) ? pon(d, 1, g) : { dem: "den / das", einem: "einen / ein" }[b] || b.slice(0, -2) + "en / " + b.slice(0, -2);
        return x.marca(i, 2, "caso", x.o(i) + " " + bien, "Después de *" + a + "* va siempre *den, die* o *das* (el acusativo), nunca *dem*."), true;
      }
      if (!g || igualPl(x.w(k)) && g !== "f") return;
      if (/^(?:der|einer|meiner|deiner|seiner|ihrer|unserer|keiner)$/.test(b) || g === "m" && /^(?:ein|kein|mein|dein|sein|ihr|unser)$/.test(b) && k === i + 2) {
        bien = pon(d, 1, g);
        if (!bien || bien === b || g === "pl" && b === "der") return;
        return x.marca(i, 2, "caso", x.o(i) + " " + bien, "Después de *" + a + "* va siempre el acusativo: *den, einen, meinen* para los de *der*. *" + x.o(k) + "* es " + QUE[g] + "."), true;
      }
    }],
    ["wegen y trotz con des", function (x, i, a, b) {
      if (!/^(?:trotz|wegen|während|aufgrund)$/.test(a) || !/^(?:dem|den|einem|meinem|seinem|ihrem)$/.test(b) || !x.C(i + 2) && !DECL[x.w(i + 2)] || x.fin(i + 2) || x.fin(i + 1) || x.C(i) && !x.ini(i)) return;
      if (a === "während" && V[x.w(x.hasta(i) - 1)] || x.C(i - 1) && !x.pre(i) && /(?:er|es)$/.test(x.w(i - 2)) && det(x.w(i - 2))) return;
      if (a !== "während" && !x.G[x.w(i + 2)] && !DECL[x.w(i + 2)]) return;
      var y = b === "den" ? "der" : b === "dem" ? "des" : b.slice(0, -1) + "s";
      return x.marca(i, 2, "caso", x.o(i) + " " + y, "Hablando se oye, pero por escrito *" + a + "* va con *" + (y === "der" ? "der" : "des, eines") + "* (el genitivo)" + (y === "der" ? "." : ", y la cosa toma *-s* o *-es* al final: *wegen des Regens*.")), true;
    }],
    ["von die Römer", function (x, i, a, b) {
      if (a !== "von" || b !== "die" || x.fin(i + 1) || !x.C(i + 2) || x.G[x.w(i + 2)] || x.tk[i + 2].cita || x.C(i + 3)) return;
      return x.marca(i, 2, "caso", x.o(i) + " der / den", "Después de *von*, *die* cambia: *der* si es una sola, *den* si son varios (el dativo)."), true;
    }],
    ["estar en: in der, im", function (x, i, a) {
      if (!/^(?:wohne|wohnst|wohnt|wohnen|lebe|lebst|lebt|leben|bin|bleibe|bleiben|bleibt)$/.test(a) || x.C(i) && !x.ini(i)) return;
      for (var k = i + 1; k < i + 4 && !x.fin(k); k++) if (!/^(?:nicht|jetzt|heute|gern|gerne|noch|auch|immer|oft|ich|er|wir|du|sie|in|ins|auf|allein|hier|schon)$/.test(x.w(k))) return; else if (x.w(k) === "in" || x.w(k) === "ins" || x.w(k) === "auf" && !/^bi/.test(a)) break;
      if (x.fin(k) || !/^(?:in|ins|auf)$/.test(x.w(k))) return;
      var p = x.w(k), b = p === "ins" ? "ins" : x.w(k + 1), n = p === "ins" ? k + 1 : k + 2, g, d, bien;
      if (DECL[x.w(n)] && !x.C(n)) n++;
      if (!x.C(n) || !x.fin(n + 1) || x.fin(n)) return;
      g = x.g(n); if (!g || x.w(n) === "jahre") return;
      if (p === "ins") return g === "n" ? (x.marca(k, 1, "caso", "im", "Estar en un lugar (*wo?*) va con *im*. *Ins* es para ir hacia adentro (*wohin?*)."), true) : undefined;
      d = det(b);
      if (!d || !/^(?:das|die|den|ein|eine|einen|mein|meine|meinen)$/.test(b) || g === "pl" || igualPl(x.w(n)) && g !== "f" && b !== "ein" && b !== "das" || b === "die" && g !== "f" || b === "den" && g !== "m") return;
      bien = pon(d, 2, g);
      return x.marca(k, 2, "caso", x.o(k) + " " + bien, "Estás en un lugar (*wo?*), no vas hacia él: ahí va *dem, der, einem, einer* (el dativo)" + (b === "das" || b === "den" ? ", y *in dem* se junta en *im*." : ".")), true;
    }],
    ["ir a: ins, in die", function (x, i, a) {
      if (!/^(?:gehe|gehst|geht|gehen)$/.test(a)) return;
      for (var k = i + 1; k < i + 5 && !x.fin(k); k++) if (x.w(k) === "im" || x.w(k) === "in" && x.w(k + 1) === "der") break;
      if (x.fin(k) || x.hay(i + 1, k, /^(?:es|s|das|gut|schlecht)$/) || !(x.w(k) === "im" || x.w(k) === "in" && x.w(k + 1) === "der")) return;
      if (x.w(k) === "im" && /^(?:kino|theater|restaurant|bett|büro|konzert|museum|schwimmbad|krankenhaus|café)$/.test(x.w(k + 1)) && x.fin(k + 2)) return x.marca(k, 1, "caso", "ins", "Vas hacia adentro (*wohin?*): *ins*. *Im* es estar ya ahí (*wo?*)."), true;
      if (x.w(k) === "im" && x.w(k + 1) === "supermarkt" && x.fin(k + 2)) return x.marca(k, 1, "caso", "in den", "Vas hacia adentro (*wohin?*): *in den*. *Im* es estar ya ahí (*wo?*)."), true;
      if (x.w(k) === "in" && /^(?:schule|kirche|bibliothek|disco|uni|küche|bar|kneipe|oper)$/.test(x.w(k + 2)) && x.fin(k + 3)) return x.marca(k, 2, "caso", "in die", "Vas hacia adentro (*wohin?*): *in die*. *In der* es estar ya ahí (*wo?*)."), true;
    }],
    ["país con nach", function (x, i, a, b) {
      var mov = /^(?:fahre|fährst|fährt|fahren|fliege|fliegst|fliegt|fliegen|reise|reist|reisen|gehe|geht|gehen|gefahren|geflogen|gereist|gegangen)$/;
      if (a === "zu" && PAIS.test(b) && x.C(i + 1) && x.hay(x.desde(i), x.hasta(i), mov) && !x.hay(i + 2, x.hasta(i), /^(?:und)$/)) return x.marca(i, 2, "preposicion", "nach " + x.o(i + 1), "A una ciudad o un país se va *nach*: *nach " + x.o(i + 1) + "*. *Zu* es para personas y lugares de la ciudad: *zu Anna, zum Bahnhof*."), true;
      if (/^(?:in|nach|aus)$/.test(a) && /^(?:schweiz|türkei|ukraine|slowakei|usa)$/.test(b) && x.C(i + 1) && x.suelto(i + 1) && !x.C(i + 2)) {
        var pl = b === "usa";
        return x.marca(i, 2, "articulo", a === "aus" ? x.o(i) + (pl ? " den " : " der ") + x.o(i + 1) : a === "nach" ? "in die " + x.o(i + 1) : x.o(i) + (pl ? " den / die " : " der / die ") + x.o(i + 1), "Este país lleva artículo: *" + (pl ? "die USA" : "die " + x.o(i + 1)) + "*. Ir es *in die*, estar es *in " + (pl ? "den" : "der") + "*, venir es *aus " + (pl ? "den" : "der") + "*."), true;
      }
      if (/^(?:bin|bist|komme|kommst|kommt)$/.test(a)) {
        var k = SUJP.test(b) ? i + 2 : i + 1;
        if (x.w(k) === "von" && /^(?:deutschland|österreich|argentinien|spanien|italien|frankreich|chile|uruguay|mexiko|brasilien|portugal|griechenland)$/.test(x.w(k + 1)) && x.fin(k + 2)) return x.marca(k, 1, "preposicion", "aus", "De dónde sos: *aus*. *Ich komme aus Argentinien.*"), true;
      }
    }],
    ["nach Hause, zu Hause", function (x, i, a, b) {
      var ir = /^(?:gehe|gehst|geht|gehen|fahre|fährst|fährt|fahren|komme|kommst|kommt|kommen|gegangen|gefahren|gekommen|ging|gingen|fuhr|laufe|laufen)$/, n = b === "hause";
      if (!n) return;
      if (a === "zu" && x.w(i - 1) !== "von" && (ir.test(x.w(i + 2)) && x.fin(i + 3) || ir.test(x.w(i + 2)) && /^(?:und|oder)$/.test(x.w(i + 3)) || x.fin(i + 2) && (ir.test(x.w(i - 1)) || ir.test(x.w(i - 2)) && (SUJP.test(x.w(i - 1)) || /^(?:jetzt|heute|dann|schnell|spät|früh)$/.test(x.w(i - 1)))) && !x.hay(x.desde(i), i, /^(?:es|das|alles)$/))) return x.marca(i, 2, "preposicion", como(x.o(i), "nach") + " Hause", "Ir a casa es *nach Hause*. *Zu Hause* es estar en casa."), true;
      if (a === "nach" && /^(?:bin|bist|ist|sind|bleibe|bleibt|bleiben|war|waren|bleibst|arbeite|arbeitet)$/.test(x.w(i - 1)) && x.fin(i + 2)) return x.marca(i, 2, "preposicion", como(x.o(i), "zu") + " Hause", "Estar en casa es *zu Hause*. *Nach Hause* es ir a casa."), true;
    }],
    ["cuándo: am, im, um", function (x, i, a, b) {
      if (!/^(?:am|im|in|an|bei|zu|um|auf)$/.test(a) || x.C(i) && !x.ini(i) || x.fin(i + 1) || x.tk[i + 1].cita) return;
      if (/^(?:am|an|in|im|zu)$/.test(a) && /^\d{1,2}$/.test(b) && x.w(i + 2) === "uhr") return a === "am" && x.week > 90 ? undefined : (x.marca(i, 1, "preposicion", como(x.o(i), "um"), "La hora va con *um*: *um acht Uhr*."), true);
      if (!x.C(i + 1) || !x.suelto(i + 1) || x.C(i + 2) && !x.fin(i + 2)) return;
      if (/^(?:am|in|an|auf)$/.test(a) && MES.test(b) && a !== "auf" && !(a === "an") && b !== "august" + (a === "in" ? "" : "x")) return x.marca(i, 1, "preposicion", como(x.o(i), "im"), "Los meses van con *im*: *im " + x.o(i + 1) + "*. *Am* es para los días."), true;
      if (/^(?:im|in|um)$/.test(a) && DIA.test(b)) return x.marca(i, 1, "preposicion", como(x.o(i), "am"), "Los días y sus partes van con *am*: *am " + x.o(i + 1) + "*. Los meses y las estaciones, con *im*."), true;
      if (a === "am" && b === "nacht" || a === "im" && b === "nacht") return x.marca(i, 2, "preposicion", como(x.o(i), "in") + " der Nacht", "«A la noche» es *in der Nacht*. Con *am* van *Morgen, Mittag, Abend*."), true;
      if (/^(?:am|in|an)$/.test(a) && /^(?:sommer|winter|herbst|frühling)$/.test(b) && (a !== "am" || x.ini(i) && x.v(i + 2) && !x.hay(i + 2, x.hasta(i), /^(?:mag|magst|liebe|liebst|liebt|gefällt|schätze|schön|schönsten|besten|stört|hasse|ist)$/))) return x.marca(i, 1, "preposicion", como(x.o(i), "im"), "Las estaciones del año van con *im*: *im " + x.o(i + 1) + "*."), true;
    }],
    ["el año va solo", function (x, i, a, b) {
      if (!/^(?:in|im|am)$/.test(a) || !/^(?:1[89]\d\d|20[0-4]\d)$/.test(b) || x.C(i + 2) && !x.fin(i + 2) || /^(?:er|ern)$/.test(x.w(i + 2)) || !x.suelto(i + 1)) return;
      return x.marca(i, 2, "espanol", x.ini(i) ? "Im Jahr " + b : b, "El año va sin preposición: *" + b + "*, o bien *im Jahr " + b + "*."), true;
    }],
    ["hace, desde hace: vor y seit", function (x, i, a, b) {
      if (a === "seit" && b === "vor" && !x.fin(i + 2)) return x.marca(i, 2, "preposicion", x.o(i), "«Desde hace» es *seit* solo: *seit drei Jahren*."), true;
      if (a !== "vor" || x.w(i - 1) === "von" || !(NUM.test(b) || /^(?:einem|einer|wenigen|vielen|einigen)$/.test(b)) || !/^(?:jahren|jahr|monaten|monat|wochen|woche|tagen)$/.test(x.w(i + 2))) return;
      var d = x.desde(i), f = x.hasta(i), v = x.hay(d, i, /^(?:wohne|wohnst|wohnt|lerne|lernst|lernt|arbeite|arbeitest|arbeitet|studiere|studiert|kenne|kennst|kennt)$/);
      if (v === false || x.hay(d, f, /^(?:bis|habe|hat|haben|bin|ist|war|noch|kurz|wie|als)$/) || v !== d + 1 && v !== d) return;
      return x.marca(i, 1, "preposicion", "seit", "Empezó antes y sigue ahora: *seit* (desde hace). *Vor* es para algo que ya terminó: *vor drei Jahren war ich da*."), true;
    }],
    ["vor zwei Jahren, con n", function (x, i, a, b) {
      if (!/^(?:vor|seit|nach|in)$/.test(a) || x.C(i) && !x.ini(i)) return;
      var k = i + 1; if (/^(?:den|ein|diesen)$/.test(b)) k++;
      if (!(NUM.test(x.w(k)) || /^(?:letzten|nächsten|ersten|vielen|einigen|wenigen|paar|mehreren)$/.test(x.w(k)))) return;
      if (/^(?:letzten|nächsten|ersten)$/.test(x.w(k)) && NUM.test(x.w(k + 1))) k++;
      var n = x.w(k + 1);
      if (!/^(?:jahre|monate|tage)$/.test(n) || !x.C(k + 1) || /^(?:lang|lange|alte|alten|altes|alter|langen|langem|langer|später|zuvor)$/.test(x.w(k + 2)) || x.hay(x.desde(i), x.hasta(i), /^(?:einteilen|aufteilen|eingeteilt|aufgeteilt|unterteilt|unterteilen|geteilt|teilen|eingetreten)$/)) return;
      if (a === "in" && b === "ein") return;
      return x.marca(k + 1, 1, "caso", x.o(k + 1) + "n", "Después de *" + a + "* con un tiempo, el plural termina en *-n*: *" + a + " zwei " + x.o(k + 1) + "n*."), true;
    }],
    ["seit, no seid", function (x, i, a, b) {
      if (a === "seid" && (b === "wann" && x.ini(i) || b === "langem" || NUM.test(b) && /^(?:jahren|monaten|tagen)$/.test(x.w(i + 2)) || /^(?:einem|einer)$/.test(b) && /^(?:jahr|monat|woche|stunde)$/.test(x.w(i + 2)))) return x.marca(i, 1, "ortografia", como(x.o(i), "seit"), "Con el tiempo, *seit* con *t*. *Seid* es de *sein*: *ihr seid*."), true;
      if (a === "seit" && b === "ihr" && x.ini(i - 1) && W.test(x.w(i - 1)) && !x.pre(i) && x.pregunta(i) && !V[x.w(x.hasta(i) - 1)]) return x.marca(i, 1, "ortografia", "seid", "Con *ihr*, *seid* con *d*, que es de *sein*. *Seit* es «desde»."), true;
    }],
    ["wider, no: wieder", function (x, i, a, b) {
      if (a === "wider" && !x.C(i) && x.w(i - 1) === "immer") return x.marca(i, 1, "ortografia", "wieder", "«De nuevo» es *wieder*, con *ie*. *Wider* es «contra»."), true;
    }],
    ["wer es: mir, dir, ihm", function (x, i, a, b) {
      var A = { mich: "mir", dich: "dir", ihn: "ihm" };
      if (A[b] && /^(?:gefällt|gefallen|gefiel|hilf|hilft|hilfst|helfe|half|danke|gehört|antworte|antwortet|antwortest|gratuliere|schmeckt|folge)$/.test(a) && !(x.C(i) && !x.ini(i)) && !x.hay(i + 2, x.hasta(i), /^(?:dass|zu)$/) && !(/^(?:gehört|gefallen|helfe)$/.test(a) && (HABER[x.w(i - 1)] || x.hay(x.desde(i), i, /^(?:habe|hat|hast|haben)$/))) && x.w(i + 2) !== "betreffend") return x.marca(i + 1, 1, "pronombre", A[b], "Con este verbo va *" + A[b] + "*: es «a quién», como en *es gefällt mir, ich helfe dir*."), true;
      if (A[a] && b === "helfen" && x.fin(i + 2) && !x.hay(x.desde(i), i, /^(?:lassen|lässt|zu)$/) && x.hay(x.desde(i), i, /^(?:kann|kannst|können|könnt|könnte|könnten|könntest|will|willst|möchte|muss|soll|würde)$/)) return x.marca(i, 1, "pronombre", A[a], "*Helfen* va con *mir, dir, ihm*: le das ayuda «a alguien»."), true;
      if (A[a] && b === "bitte" && x.w(i + 2) === "helfen" && x.fin(i + 3)) return x.marca(i, 1, "pronombre", A[a], "*Helfen* va con *mir, dir, ihm*: le das ayuda «a alguien»."), true;
      var B = { mir: "mich", dir: "dich", ihm: "ihn", ihnen: "sie" };
      if (B[b] && /^(?:frage|fragst|fragt|fragte|liebe|liebst|liebt|kenne|kennst|kennt|besuche|besuchst|besucht|verstehe|verstehst|treffe)$/.test(a) && !(x.C(i) && !x.ini(i)) && (x.fin(i + 2) || /^(?:nicht|oft|immer|sehr|morgen|heute|gut)$/.test(x.w(i + 2)) && x.fin(i + 3)) && (/^(?:ich|du|er|wir)$/.test(x.w(i - 1)) && x.pre(i - 1))) return x.marca(i + 1, 1, "pronombre", B[b], "Con este verbo va *" + B[b] + "*, aunque en castellano digas «le»: *ich frage ihn, ich liebe dich*."), true;
      if (/^(?:mir|dir|ihm)$/.test(b) && /^(?:rufe|rufst|ruft)$/.test(a) && x.w(x.hasta(i) - 1) === "an" && x.hasta(i) < i + 6 && !x.C(i + 2)) return x.marca(i + 1, 1, "pronombre", B[b], "*Anrufen* va con *mich, dich, ihn*: *ich rufe dich an*."), true;
      if (a === "zwischen" && /^(?:du|ich)$/.test(b) && x.w(i + 2) === "und" && /^(?:ich|du)$/.test(x.w(i + 3))) return x.marca(i, 4, "caso", x.o(i) + (b === "du" ? " dir und mir" : " mir und dir"), "Después de *zwischen* van *mir* y *dir*."), true;
    }],
    ["gefallen, varias cosas", function (x, i, a, b) {
      if (!/^(?:gefällt|schmeckt)$/.test(a)) return;
      var k = /^(?:mir|dir|ihm|ihr|uns|ihnen)$/.test(b) ? i + 2 : i + 1;
      while (/^(?:nicht|sehr|auch)$/.test(x.w(k))) k++;
      if (!/^(?:die|deine|meine|seine|diese|ihre)$/.test(x.w(k)) || !PLUR[x.w(k + 1)] || igualPl(x.w(k + 1)) || !x.C(k + 1) || x.C(k + 2) && !x.fin(k + 2) || !(k === i + 2 || /^(?:mir|dir|ihm|ihr|uns)$/.test(x.w(i - 1)) || /^(?:mir|dir|ihm|ihr|uns)$/.test(b))) return;
      return x.marca(i, 1, "conjugacion", a === "gefällt" ? "gefallen" : "schmecken", "Lo que gusta es *" + x.o(k + 1) + "*, que son varios: el verbo va en plural, como «me gustan»."), true;
    }],

    /* --- der, die, das --- */
    ["es gibt con einen", function (x, i, a, b) {
      if (!/^(?:gibt|gab)$/.test(a) || !(b === "es" || x.w(i - 1) === "es")) return;
      var k = b === "es" ? i + 2 : i + 1, y;
      while (/^(?:auch|hier|dort|noch|heute|nur|da|nicht)$/.test(x.w(k))) k++;
      if (!/^(?:ein|der|kein)$/.test(x.w(k)) || x.g(k + 1) !== "m" || x.tk[k + 1].cita || x.w(k) === "der" && (igualPl(x.w(k + 1)) || x.w(k + 1) === "herr")) return;
      y = x.w(k) === "der" ? "den" : x.w(k) + "en";
      return x.marca(k, 1, "caso", y, "Con *es gibt* va *einen, keinen, den* si la cosa es de *der*."), true;
    }],
    ["lo que tenés o comprás: einen", function (x, i, a, b) {
      var tr = /^(?:habe|hast|hat|haben|habt|hatte|hatten|brauche|brauchst|braucht|brauchen|kaufe|kaufst|kauft|kaufen|suche|suchst|sucht|suchen|sehe|siehst|sieht|sehen|nehme|nimmst|nimmt|nehmen|trinke|trinkst|trinkt|trinken|esse|isst|essen|möchte|möchtest|möchten|will|willst|wollen|finde|findest|kenne|kennst|lese|liest|mache|bestelle|muss|kann|kannst|können)$/;
      if (!tr.test(a) || x.C(i) && !x.ini(i)) return;
      var k = i + 1, s, g, d, y, fn = x.hasta(i);
      if (SUJP.test(b) && b !== "es" || b === "ihr" && a === "habt") k = i + 2; else if (!(SUJP.test(x.w(i - 1)) && x.w(i - 1) !== "es" && !/^(?:sie)$/.test(x.w(i - 1)) || x.w(i - 1) === "sie" && x.pre(i - 1)) || x.pre(i)) return;
      while (/^(?:auch|noch|nicht|jetzt|heute|gern|gerne|hier|nur|leider|bitte|schon|morgen)$/.test(x.w(k))) k++;
      s = x.w(k); d = det(s);
      if (!d || !/^(?:ein|kein|mein|dein|unser|der|dieser)$/.test(s)) return;
      if (DECL[x.w(k + 1)] && !x.C(k + 1) && DECL[x.w(k + 1)][1] === "er") k++;
      g = x.g(k + 1);
      if (g !== "m" || x.tk[k + 1].cita || s === "der" && igualPl(x.w(k + 1)) || V[x.w(k + 2)] && !INF[x.w(k + 2)] && !PARTS[x.w(k + 2)] || x.hay(k + 2, fn, /^(?:sein|werden|bleiben|geworden|gewesen)$/) || x.w(k + 2) === "und" && !det(x.w(k + 3)) || x.w(k + 1) === "tag" && s === "der") return;
      y = pon(d, 1, "m");
      if (!x.C(k)) { if (det(x.w(k))) return x.marca(k, 1, "caso", y, "*" + x.o(k + 1) + "* es de *der*, y es lo que " + (/^(?:hab|has|hat)/.test(a) ? "tenés" : "recibe la acción") + ": ahí *" + s + "* pasa a *" + y + "* (el acusativo)."), true;
        return x.marca(k - 1, 2, "caso", y + " " + DECL[x.w(k)][2] + "en", "*" + x.o(k + 1) + "* es de *der*, y es lo que recibe la acción: ahí va *" + y + " …en* (el acusativo)."), true; }
    }],
    ["das ist ein, no einen", function (x, i, a, b) {
      if (!/^(?:ist|sind|war)$/.test(a) || !/^(?:einen|den|meinen|deinen|keinen)$/.test(b) || x.g(i + 2) !== "m" || !CONTAR[x.w(i + 2)] || /^(?:tag|monat)$/.test(x.w(i + 2)) || !x.fin(i + 3)) return;
      if (!(/^(?:das|hier|wo|dies)$/.test(x.w(i - 1)) && x.ini(i - 1))) return;
      var y = b === "den" ? "der" : b.slice(0, -2);
      return x.marca(i + 1, 1, "caso", y, "Con *ist* no hay nadie que reciba la acción: va la forma de base, *" + y + "*."), true;
    }],
    ["los de n: den Studenten", function (x, i, a, b) {
      if (x.C(i + 1) && DEBIL[b] && x.suelto(i + 1) && !x.C(i + 2)) {
        if (/^(?:den|dem|des|einen|einem|eines|meinen|meinem|deinen|deinem|seinen|seinem|ihren|ihrem|unseren|unserem|diesen|diesem|jeden|jedem|keinen|keinem)$/.test(a)) return x.marca(i + 1, 1, "declinacion", DEBIL[b] + (/^(?:name|gedanke)$/.test(b) && /s$/.test(a) ? "s" : ""), "*" + x.o(i + 1) + "* es de los que toman *-n* o *-en* siempre, menos cuando es el que hace la acción: *der " + x.o(i + 1) + "*, pero *" + a + " " + DEBIL[b] + "*."), true;
      }
      if (b === "herr" && x.C(i + 1) && x.C(i + 2) && !x.fin(i + 2) && /^(?:für|mit|von|an|bei|zu|gegen|ohne|über)$/.test(a) && !x.C(i) && x.w(i + 2) !== "der") return x.marca(i + 1, 1, "declinacion", "Herrn", "Después de una preposición, *Herr* pasa a *Herrn*: *mit Herrn Klein*."), true;
    }],
    ["mit den Kindern, con n", function (x, i, a, b) {
      if (!/^(?:mit|von|bei|aus|zu|nach|seit)$/.test(a) || !/^(?:den|meinen|deinen|seinen|ihren|unseren|keinen|diesen)$/.test(b)) return;
      var k = i + 2; if (DECL[x.w(k)] && !x.C(k)) k++;
      var n = x.w(k);
      if (!x.C(k) || !PLUR[n] || /[ns]$/.test(n) || !x.suelto(k) || x.C(k + 1) && !x.fin(k + 1)) return;
      return x.marca(k, 1, "caso", x.o(k) + "n", "Después de *" + a + "*, el plural lleva una *-n* más: *" + a + " " + b + " " + x.o(k) + "n*."), true;
    }],
    ["des Vaters, con s", function (x, i, a, b) {
      if (!/^(?:des|eines|meines|deines|seines|unseres)$/.test(a) || !x.C(i + 1) || !x.suelto(i + 1) || DEBIL[b] || !(CONTAR[b] && /^[mn]$/.test(x.G[b] || "") || /^(?:regen|wetter|krieg|verkehr|unterricht|leben|geld|stress|problem|sturm|schnee)$/.test(b)) || /[sßzx]$/.test(b) || x.C(i + 2) && !x.fin(i + 2) || /^nachbar$/.test(b) || SUJ.test(x.w(i + 2))) return;
      return x.marca(i + 1, 1, "caso", x.o(i + 1) + (/^(?:mann|kind|jahr|tag|buch|land|freund|haus|bild|hund|baum|sohn|tisch|brief|zug|film|krieg|sturm|kleid|hemd)$/.test(b) && !/^(?:film|sturm)$/.test(b) ? "es" : "s"), "Detrás de *" + a + "* (de quién, de qué), los de *der* y *das* toman *-s* o *-es*."), true;
    }],
    ["artículo y género", function (x, i, a, b) {
      var d = det(a), g = x.g(i + 1), n = b, C = x.o(i + 1), y, ultima;
      if (!d || !g || x.fin(i + 1) || x.tk[i + 1].cita || !x.suelto(i) || x.C(i) && !x.ini(i) || i > 0 && x.tk[i - 1].p === "," || PREP.test(x.w(i - 1)) || /^(?:wegen|trotz|je|pro)$/.test(x.w(i - 1))) return;
      if (a === "ein" && g === "f" && !/^(?:drittel|uhr)$/.test(b)) return x.marca(i, 2, "genero", como(x.o(i), "eine ") + C, "*" + C + "* es de *die*: *eine*."), true;
      if (/^(?:mein|dein|kein|unser)$/.test(a) && (g === "f" || g === "pl" && !/^(?:deutschen)$/.test(b) && (PLUR[n] && !igualPl(n) || /^(?:leute|eltern|geschwister|ferien)$/.test(n)))) return x.marca(i, 2, "genero", x.o(i) + "e " + C, "*" + C + "* es " + (g === "f" ? "de *die*" : "plural") + ": *" + a + "e*."), true;
      if (/^(?:der|das|die|den|dem|dieser|diesen|dieses|einer|einem|jeder|welche|welcher|welches)$/.test(x.w(i - 1)) || /^(?:und|oder)$/.test(x.w(i + 2)) && /^(?:die|das|der)$/.test(a) && !x.ini(i) || a === "dem" && b === "rechnung") return;
      if (a === "das" && g === "f" && /(?:ung|heit|keit|schaft|tion|tät)$/.test(b) && !V[x.w(i - 1)] && !/^(?:dass|ob|wenn|weil|als|wie|nennt)$/.test(x.w(i - 1))) return x.marca(i, 2, "genero", como(x.o(i), "die ") + C, "Las palabras formadas con *-ung, -heit, -keit, -schaft, -tion, -tät* son de *die*."), true;
      if (!CONTAR[n]) return;
      if (/^(?:das|der|die|den|dem|dieses|diese)$/.test(a) && /^[mn]$/.test(g) && igualPl(n)) return;
      if (a === "eine" && g !== "f") return x.marca(i, 2, "genero", como(x.o(i), "ein ") + C, "*" + C + "* es de *" + (g === "m" ? "der*: *ein* (o *einen*, si es lo que recibe la acción)." : "das*: *ein*.")), true;
      if (a === "einen" && g !== "m") return x.marca(i, 2, "genero", como(x.o(i), g === "f" ? "eine " : "ein ") + C, "*Einen* es solo para los de *der*, y *" + C + "* es de *" + (g === "f" ? "die*: *eine*." : "das*: *ein*.")), true;
      if (/^(?:meine|deine|keine|unsere)$/.test(a) && g !== "f" && !igualPl(n)) return x.marca(i, 2, "genero", x.o(i).slice(0, -1) + (g === "m" ? " / " + a + "n " : " ") + C, "*" + C + "* es de *" + (g === "m" ? "der*: *" + a.slice(0, -1) + "* si hace la acción, *" + a + "n* si la recibe." : "das*: *" + a.slice(0, -1) + "*, sin nada.")), true;
      if (/^(?:meinen|deinen|keinen|unseren)$/.test(a) && g !== "m") return x.marca(i, 2, "genero", x.o(i).slice(0, g === "f" ? -1 : -2) + " " + C, "Con *-en* van los de *der*, y *" + C + "* es de *" + (g === "f" ? "die*." : "das*.")), true;
      if (a === "einem" && g === "f") return x.marca(i, 2, "genero", como(x.o(i), "einer ") + C, "*" + C + "* es de *die*, y ahí *einem* es *einer*."), true;
      y = g === "m" ? "der " : g === "f" ? "die " : "das ";
      ultima = "*" + C + "* es de *" + y.trim() + "*.";
      if (a === "das" && g !== "n" && !(V[x.w(i - 1)] && x.pregunta(i)) && !/^(?:ist|sind|war|waren|wird|bleibt|heißt|hat|dass|ob|wenn|weil|nennt|nennen|als|wie)$/.test(x.w(i - 1)) && !/^(?:jahr|nacht)$/.test(b)) return x.marca(i, 2, "genero", como(x.o(i), g === "m" && !x.ini(i) ? "der / den " : y) + C, ultima), true;
      if (a === "der" && g === "n") return x.marca(i, 2, "genero", como(x.o(i), "das ") + C, ultima), true;
      if (a === "der" && g === "f" && x.ini(i) && (x.w(i + 2) === "ist" && x.fin(i + 4) && /^(?:groß|schön|klein|alt|neu|interessant|teuer|kaputt|nett|modern|billig|sauber|hell)$/.test(x.w(i + 3)) || /^(?:heißt|wohnt|arbeitet|spricht)$/.test(x.w(i + 2)) && !x.hay(i + 3, x.hasta(i), /^(?:der|die|das|er|sie|es|ein|eine|mein|ich|niemand)$/))) return x.marca(i, 2, "genero", como(x.o(i), "die ") + C, ultima), true;
      if (a === "die" && (g === "m" || g === "n")) return x.marca(i, 2, "genero", como(x.o(i), g === "m" && !x.ini(i) ? "der / den " : y) + C, ultima), true;
      if (a === "den" && (g === "f" || g === "n")) return x.marca(i, 2, "genero", como(x.o(i), y) + C, ultima + " *Den* es solo de los de *der* (o de varios, con *-n* al final)."), true;
      if (a === "dem" && g === "f") return x.marca(i, 2, "genero", como(x.o(i), "der ") + C, "*" + C + "* es de *die*, y ahí la forma es *der*, no *dem*."), true;
    }],
    ["la terminación del adjetivo", function (x, i, a, b) {
      var d = det(a), j = decl(b), g = x.g(i + 2), casos, ok = {}, lista = [], pl;
      if (!d || !j || !g || x.C(i + 1) || x.fin(i + 1) || x.fin(i + 2) || !x.suelto(i) || i > 0 && x.tk[i - 1].p === "," || x.C(i) && !x.ini(i) || /^(?:den|dem)$/.test(a) && x.w(i - 1) === "von" || /^(?:keiner|einer|jeder|jener)$/.test(a) && g === "pl" || NOMBRE.test(x.w(i + 2)) || x.w(i + 2) === "angst" || a === "jeder" && g !== "m" || i > 1 && x.tk[i - 2].p === "," && PREP.test(x.w(i - 1)) || /^welch/.test(a) && PREP.test(x.w(i - 1))) return;
      if (a === "ihr" && !x.ini(i) || a === "sein" && !PREP.test(x.w(i - 1)) || /^(?:halb|viel)/.test(b) || b === "voller") return;
      if (a === "das" && (V[x.w(i - 1)] || x.pre(i) && x.pregunta(i))) return;
      if (a === "der" && g === "f" && x.ini(i)) return;
      function mira(gg) {
        for (var c = 0; c < 4; c++) if (pon(d, c, gg) === a) {
          var t = d[0] === "ein" && d[1] === "" ? (gg === "m" ? "er" : gg === "n" ? "es" : "e") : c === 0 && gg !== "pl" || c === 1 && (gg === "f" || gg === "n") ? "e" : "en";
          if (!ok[t]) { ok[t] = 1; lista.push(j[2] + t); }
        }
      }
      mira(g);
      if (g === "pl" || /^[mn]$/.test(g) && igualPl(x.w(i + 2))) { if (g !== "pl") mira("pl"); pl = 1; }
      if (g !== "pl" && /(?:e|n|s|er)$/.test(x.w(i + 2)) && !CONTAR[x.w(i + 2)] && (x.G[x.w(i + 2).slice(0, -1)] || x.G[x.w(i + 2).slice(0, -2)] || PLUR[x.w(i + 2)])) mira("pl");                                        // «der neuen Chefs»
      if (!lista.length || ok[j[1]]) return;
      if (pl && g !== "pl" && !PLUR[x.w(i + 2)] && !CONTAR[x.w(i + 2)]) return;
      return x.marca(i + 1, 1, "declinacion", lista.join(" / "), d[1] || d[0] === "der" ? "Entre *" + a + "* y *" + x.o(i + 2) + "* va *" + lista.join("* o *") + "*: " + (ok.e ? "*" + a + "* ya muestra de qué género es, y al adjetivo le alcanza con *-e*." : "ahí el adjetivo termina siempre en *-en*.") : "*" + como("a", a) + "* no muestra el género, así que lo muestra el adjetivo: *" + a + " " + lista[0] + " " + x.o(i + 2) + "*."), true;
    }],
    ["adjetivo sin terminación", function (x, i, a, b) {
      if (!/^(?:ein|eine|einen|kein|keine|keinen|mein|meine|meinen)$/.test(a) || !ADJ[b] || x.C(i + 1) || /^(?:super|prima|toll|müde|böse|zusammen|lecker|leer|frei|voll|weiß|gut|lieb)$/.test(b) || !CONTAR[x.w(i + 2)] || !x.C(i + 2) || !x.suelto(i + 2) || !x.suelto(i + 1) || x.C(i + 3) && !x.fin(i + 3)) return;
      var g = x.g(i + 2), ra = Object.keys(DECL).length && (b === "hoch" ? "hoh" : b === "teuer" ? "teur" : b === "dunkel" ? "dunkl" : b), t = /n$/.test(a) && a !== "ein" && a !== "kein" && a !== "mein" ? "en" : /e$/.test(a) ? (g === "f" ? "e" : "en") : g === "n" ? "es" : g === "m" ? "er" : null;
      if (!t) return;
      return x.marca(i + 1, 1, "declinacion", ra + t, "Delante de la cosa, el adjetivo siempre lleva terminación: *" + a + " " + ra + t + " " + x.o(i + 2) + "*. Suelto, no: *es ist " + b + "*."), true;
    }],
    ["adjetivo suelto, sin terminación", function (x, i, a) {
      if (!/^(?:ist|sind|bin|bist|war|waren)$/.test(a)) return;
      var k = i + 1; while (/^(?:sehr|zu|so|nicht|auch|ganz|er|sie|es|ich|du|wir)$/.test(x.w(k))) k++;
      var j = DECL[x.w(k)];
      if (!j || x.C(k) || INF[x.w(k)] || j[1] === "er" || j[0] === x.w(k) || /^(?:nah|weit|offen|frei|besonder|gemeinsam|ernst)$/.test(j[0]) || !x.punto(k + 1) && !/^(?:und|aber)$/.test(x.w(k + 1)) || x.fin(k) || x.hay(k + 1, x.hasta(k), /./) && /^(?:und)$/.test(x.w(k + 1)) && !x.punto(k + 3)) return;
      if (/^(?:und|aber)$/.test(x.w(k + 1)) && x.C(k + 3) || x.hay(x.desde(i), i, /^(?:welche|welcher|welches|alles|meine|deine|unsere|seine)$/) && x.pre(i - 1)) return;
      return x.marca(k, 1, "declinacion", j[0], "Suelto, detrás de *" + a + "*, el adjetivo no cambia nunca: *" + j[0] + "*. La terminación aparece solo delante de la cosa."), true;
    }],
    ["die beiden, die vielen", function (x, i, a, b) {
      if (/^(?:die|meine|deine|unsere|diese)$/.test(a) && /^(?:beide|viele)$/.test(b) && x.C(i + 2) && x.G[x.w(i + 2)] === "pl" && !(i > 0 && x.tk[i - 1].p === ",") && !x.fin(i + 2)) return x.marca(i + 1, 1, "declinacion", b + "n", "Detrás de *" + a + "* va *" + b + "n*: *die beiden Kinder, die vielen Leute*."), true;
    }],
    ["la relativa: den, no der", function (x, i, a, b) {
      if (!i || x.tk[i - 1].p !== "," || x.fin(i + 1)) return;
      var g = x.G[x.w(i - 2)], u = x.w(x.hasta(i) - 1), k = i - 2;
      if (!x.C(k) || !x.suelto(k)) return;
      if (a === "der" && g === "m" && (det(x.w(k - 1)) || decl(x.w(k - 1))) && !/^lieb/.test(x.w(k - 1)) && /^(?:ich|du|wir)$/.test(b) && !/^(?:bin|bist|sind|war|waren|warst|wurde|werde|sein|werden|gebe|helfe|danke|vertraue|gehöre|folge|begegnet|geholfen|schreibe|glaube|geworden|bleibe)$/.test(u) && V[u] && !PARTS[u]) return x.marca(i, 1, "caso", "den", "Ahí la acción la hace *" + b + "*, y *" + x.o(k) + "* la recibe: *den*. *Der* sería «el que» hace."), true;
      if (a === "das" && DEMO.test(x.w(k - 1)) && (g === "m" && !igualPl(x.w(k)) || g === "f") && CONTAR[x.w(k)] && /^(?:ich|du|er|wir|mir|dir|man)$/.test(b) && !V[x.w(i + 2)] && V[u] && !(function () { for (var q = x.desde(k); q < k; q++) if (x.C(q) && (x.G[x.w(q)] === "n" || /(?:ste|es|ige)$/.test(x.w(q))) || /^(?:etwas|alles|nichts|viel)$/.test(x.w(q))) return true; return false; })()) {
        return x.marca(i, 1, "genero", g === "f" ? "die" : /^(?:mir|dir)$/.test(b) ? "der" : "den", "«Que» copia el género de lo que está antes de la coma, y *" + x.o(k) + "* es de *" + (g === "f" ? "die" : "der") + "*."), true;
      }
    }],

    /* --- más de lo de todos los días --- */
    ["er isst, er schläft: cambia la vocal", function (x, i, a, b) {
      var k = x.C(i) && x.ini(i) && !det(a) && x.suelto(i) ? i + 1 : det(a) && x.ini(i) && x.C(i + 1) && !/^(?:die|meine|deine)$/.test(a) ? i + 2 : det(a) && x.ini(i) && x.g(i + 1) === "f" ? i + 2 : 0, v = k && x.v(k), n = x.w(k - 1);
      if (!v || v.p !== "5" || v.t !== "p" || !CONJ[v.inf] || PLUR[n] || igualPl(n) && k === i + 2 && /^(?:die|keine|meine)$/.test(a) || x.G[n] === "pl" && !NOMBRE.test(n) || SUJP.test(n) || /^(?:ihr|kinder|leute|freunde|und|bitte|jetzt|dann|was|wo|wie|wer|wann|warum)$/.test(n) || TIEMPO.test(n) || W.test(n) || V[n] && k === i + 1 || PREP.test(n)) return;
      if (CONJ[v.inf].p[3] === CONJ[v.inf].p[5] || x.hay(k + 1, x.hasta(k), /^ihr$/) || k === i + 1 && !NOMBRE.test(n)) return;
      return x.marca(k, 1, "conjugacion", CONJ[v.inf].p[3], "A este verbo le cambia la vocal con *du* y con *er, sie*: *" + CONJ[v.inf].p[2] + "*, *" + CONJ[v.inf].p[3] + "*."), true;
    }],
    ["was kosten die Äpfel", function (x, i, a, b) {
      if (!x.ini(i) || !/^(?:was|wie|wo)$/.test(a) || !/^(?:kostet|kosten|ist|sind)$/.test(b) || !x.pregunta(i)) return;
      var d = x.w(i + 2), n = x.w(i + 3);
      if (/^(?:ist|kostet)$/.test(b) && (b === "kostet" || a !== "was") && /^(?:die|deine|meine)$/.test(d) && x.C(i + 3) && x.fin(i + 4) && (PLUR[n] && PLUR[n] !== n && !igualPl(PLUR[n]) || n === "leute")) return x.marca(i + 1, 1, "conjugacion", b === "ist" ? "sind" : "kosten", "*" + x.o(i + 3) + "* son varios: va *" + (b === "ist" ? "sind" : "kosten") + "*."), true;
      if (/^(?:sind|kosten)$/.test(b) && /^(?:das|der|ein|eine|mein)$/.test(d) && x.C(i + 3) && x.g(i + 3) && x.g(i + 3) !== "pl" && x.fin(i + 4)) return x.marca(i + 1, 1, "conjugacion", b === "sind" ? "ist" : "kostet", "Es una sola cosa: va *" + (b === "sind" ? "ist" : "kostet") + "*."), true;
    }],
    ["es ist drei Uhr", function (x, i, a, b) {
      if (a === "sind" && (x.w(i - 1) === "es" && NUMTODO.test(b) && x.w(i + 2) === "uhr" || b === "es" && NUMTODO.test(x.w(i + 2)) && x.w(i + 3) === "uhr")) return x.marca(i, 1, "espanol", como(x.o(i), "ist"), "La hora va en singular aunque sean las tres: *es ist drei Uhr*."), true;
      if (NUM.test(a) && /^(?:kilos|kilogramms|grads|prozents)$/.test(b) && x.C(i + 1)) return x.marca(i + 1, 1, "plural", { kilos: "Kilo", kilogramms: "Kilogramm", grads: "Grad", prozents: "Prozent" }[b], "Las medidas no van en plural detrás de un número: *zwei Kilo Äpfel*."), true;
      if (/^(?:kilo|glas|stück|flasche|tasse|liter|gramm|paar|teller|päckchen)$/.test(a) && x.C(i) && b === "von" && x.C(i + 2) && x.G[x.w(i + 2)] && !NOMBRE.test(x.w(i + 2)) && x.fin(i + 3) && !x.pre(i) && (NUM.test(x.w(i - 1)) || /^(?:ein|eine|einen)$/.test(x.w(i - 1)))) return x.marca(i + 1, 1, "sobrante", "(nada)", "La cantidad va pegada a la cosa, sin nuestro «de»: *ein " + x.o(i) + " " + x.o(i + 2) + "*."), true;
    }],
    ["el segundo verbo no se conjuga", function (x, i, a, b) {
      if (!MODAL[a] || !(x.pre(i - 1) || x.pre(i - 2)) || x.pre(i) && !x.pregunta(i) || /^(?:möchte|möchtest|möchten)$/.test(a) && 0) return;
      var u = x.hasta(i) - 1, p = x.w(u), v = x.v(u), q = x.w(u - 1), inf;
      if (u < i + 2 && !(u === i + 1 && !SUJP.test(x.w(i + 1))) || !v || INF[p] || /^(?:heute|gern|gerne|bitte|meine|recht|nicht|fest|laut|leise|weiß|liebe|reise|sage|frage|möchte|achte)$/.test(p) || MODAL[p] || x.hay(i + 1, u, /^(?:und|oder|als|wie|dass|was|der|die|das|wer|wenn)$/) && !x.C(x.hay(i + 1, u, /^(?:der|die|das)$/) + 1) || W.test(x.w(x.desde(i))) || x.hay(x.desde(i), i, /^(?:wenn|weil|dass|was|der|die|das|ob|als|wie|wer)$/) && !x.C(x.desde(i) + 1)) return;
      if (PARTS[q] && /^(?:wird|hat|ist|habe)$/.test(p)) inf = { wird: "werden", hat: "haben", ist: "sein", habe: "haben" }[p];
      else if (PARTS[p] || v.t !== "p" || !/[23]/.test(v.p) || v.p === "13") return;
      else { inf = v.inf; if (/^(?:sein|haben|werden)$/.test(inf) && !x.fin(u + 1)) return; }
      if (V[q] && !PARTS[q] || INF[q]) return;
      return x.marca(u, 1, "conjugacion", inf, "Con *" + a + "* ya está conjugado el primer verbo. El otro va al final y en su forma de diccionario: *" + inf + "*."), true;
    }],
    ["anrufen, junto al final", function (x, i, a, b) {
      if (!INF[a] || !CONJ[a] || x.C(i) || !/^(?:an|auf|aus|ein|ab|mit|zu|vor|zurück|um)$/.test(b) || !x.fin(i + 2) || !INF[b + a] || CONJ[b + a] || !x.hay(x.desde(i), i, /^(?:kann|kannst|können|könnt|muss|musst|müssen|will|willst|wollen|möchte|möchtest|soll|sollst|sollen|darf|darfst|werde|wirst|wird|würde|könntest|könnten)$/)) return;
      return x.marca(i, 2, "separable", b + a, "Después de *können, müssen, wollen…* el verbo queda entero, con su parte adelante: *" + b + a + "*."), true;
    }],
    ["imperativo", function (x, i, a, b) {
      var I = { gehst: "Geh", kommst: "Komm", gibst: "Gib", rufst: "Ruf", steigst: "Steig", nimmst: "Nimm", "fährst": "Fahr", wartest: "Warte", hilfst: "Hilf", sprichst: "Sprich" }, k = i;
      if (!I[a] || !x.ini(i)) return;
      while (x.tk[k] && !/[.!?]/.test(x.tk[k].p || "")) { if (x.w(k) === "du") return; k++; }
      if (x.tk[k] && x.tk[k].p === "!") return x.marca(i, 1, "conjugacion", I[a], "Para pedir algo a uno, se saca el *-st* y no se dice *du*: *" + I[a] + "!*"), true;
    }],
    ["zu Fuß", function (x, i, a, b) {
      if (/^(?:mit|auf|bei|am|an)$/.test(a) && /^(?:fuß|füßen)$/.test(b) && x.fin(i + 2) && x.hay(x.desde(i), i, /^(?:gehe|gehst|geht|gehen|laufe|komme|kommt|kommen|bin|sind)$/)) return x.marca(i, 2, "preposicion", "zu Fuß", "«A pie» es una fórmula fija: *zu Fuß*."), true;
      if (a === "zu" && b === "füße") return x.marca(i + 1, 1, "plural", "Fuß", "«A pie» es una fórmula fija: *zu Fuß*, en singular."), true;
    }],
    ["zum, zur, im: el género", function (x, i, a, b) {
      if (!x.C(i + 1) || !x.suelto(i + 1) || x.C(i) && !x.ini(i) || x.C(i + 2) && !x.fin(i + 2) || !CONTAR[b] && !/^(?:apotheke|post|bank|bibliothek|universität|haltestelle|küche|kirche|arbeit|bahnhof|supermarkt|flughafen|strand|büro|krankenhaus|theater|restaurant|toilette|party)$/.test(b)) return;
      var g = x.g(i + 1), M = { zum: "zur", im: "in der", beim: "bei der", vom: "von der", am: "an der" };
      if (M[a] && g === "f") return x.marca(i, 1, "genero", como(x.o(i), M[a]), "*" + x.o(i + 1) + "* es de *die*: *" + M[a] + "*. *" + mayus(a) + "* lleva adentro un *dem*, que es para los de *der* y *das*."), true;
      if (a === "zur" && /^[mn]$/.test(g || "")) return x.marca(i, 1, "genero", como(x.o(i), "zum"), "*" + x.o(i + 1) + "* es de *" + (g === "m" ? "der" : "das") + "*: *zum*. *Zur* lleva adentro un *der*, que es para los de *die*."), true;
      if (a === "ins" && (g === "f" || g === "m") && !igualPl(b)) return x.marca(i, 1, "genero", como(x.o(i), g === "f" ? "in die" : "in den"), "*" + x.o(i + 1) + "* es de *" + (g === "f" ? "die*: *in die" : "der*: *in den") + "*. *Ins* es *in das*."), true;
    }],
    ["gestern war ich", function (x, i, a, b) {
      if (a !== "gestern" || !x.ini(i) || !/^(?:bin|ist|sind)$/.test(b) || !SUJP.test(x.w(i + 2)) || x.w(i + 2) === "es") return;
      var u = x.hasta(i) - 1;
      if (!x.punto(u + 1) || !(x.C(u) && PREP.test(x.w(u - 1)) || /^(?:krank|müde|traurig|glücklich|hier|zufrieden)$/.test(x.w(u)) || x.w(u) === "hause" && x.w(u - 1) === "zu") || x.hay(i + 2, u, /(?:t|en)$/) && PARTS[x.w(u - 1)]) return;
      return x.marca(i + 1, 1, "tiempo", b === "sind" ? "waren" : "war", "Con *gestern*, «estar» y «ser» van en pasado: *war*."), true;
    }],
    ["a quién: dem, der, den", function (x, i, a, b) {
      var solo = /^(?:helfe|hilfst|hilft|helfen|danke|dankst|dankt|danken|antworte|antwortest|antwortet|antworten|gratuliere|gratuliert|gratulieren|folge|folgst|folgt|widerspreche)$/, da = /^(?:gebe|gibst|gibt|geben|schenke|schenkst|schenkt|schenken|zeige|zeigst|zeigt|zeigen|erzähle|erzählt|schicke|schickt|bringe|bringt|sage|sagt)$/, k = i + 1, d, g, n, bien, PER = /^(?:mann|vater|bruder|freund|lehrer|sohn|nachbar|kollege|chef|arzt|junge|student|hund|frau|mutter|schwester|freundin|lehrerin|tochter|kind|mädchen|großvater|onkel|oma|opa|tante)$/;
      if (!solo.test(a) && !da.test(a) || x.C(i)) return;
      if (!(/^(?:ich|er|wir|du)$/.test(x.w(i - 1)) && x.pre(i - 1) || x.w(i - 1) === "sie" && x.pre(i - 1) || NOMBRE.test(x.w(i - 1)) && x.pre(i - 1))) return;
      d = det(x.w(k)); if (!d) return; n = x.w(k + 1); g = x.g(k + 1); if (!g || !x.C(k + 1)) return;
      if (solo.test(a)) {
        if (/^(?:den|meinen|deinen|unseren)$/.test(x.w(k)) && PLUR[n] && !/[ns]$/.test(n)) return x.marca(k + 1, 1, "caso", x.o(k + 1) + "n", "Con *" + a + "* va «a quién»: varios llevan *den* y una *-n* al final."), true;
        if (!PER.test(n) || !x.fin(k + 2)) return;
        bien = pon(d, 2, g);
        if (bien === x.w(k) || /^(?:dem|einem|meinem|deinem|unserem)$/.test(x.w(k)) || x.w(k) === "der" && g === "f") return;
        return x.marca(k, 1, "caso", bien, "Con *" + a + "* va «a quién», y eso lleva *dem, der, meinem, meiner* (el dativo): *" + a + " " + bien + " " + x.o(k + 1) + "*."), true;
      }
      if (!PER.test(n) || x.fin(k + 2) || !det(x.w(k + 2)) && !x.C(k + 2)) return;
      bien = pon(d, 2, g);
      if (bien === x.w(k) || g === "f" && x.w(k) === "der" || /m$/.test(x.w(k)) || g === "pl") return;
      return x.marca(k, 1, "caso", bien, "«A quién» le " + (/^(?:sag|erz)/.test(a) ? "decís" : "das") + " algo va con *dem, der, meinem, meiner* (el dativo): *" + bien + " " + x.o(k + 1) + "*."), true;
    }],
    ["me duele, me lavo las manos", function (x, i, a, b) {
      var A = { mich: "mir", dich: "dir" };
      if (!A[a]) return;
      if (/^(?:tut|tun|tat)$/.test(x.w(i - 1)) && x.w(x.hasta(i) - 1) === "weh" || /^(?:tut|tun|tat)$/.test(b) && x.w(x.hasta(i) - 1) === "weh") return x.marca(i, 1, "pronombre", como(x.o(i), A[a]), "«Me duele» es *mir tut … weh*: le duele «a mí», *mir*."), true;
      if (/^(?:wasche|wäschst|putze|putzt|kämme|breche|gebrochen)$/.test(x.w(i - 1)) && /^(?:die|das|den)$/.test(b) && /^(?:hände|zähne|haare|gesicht|füße|bein|arm|hals|nase)$/.test(x.w(i + 2))) return x.marca(i, 1, "pronombre", A[a], "Si nombrás la parte del cuerpo, va *" + A[a] + "*: *ich wasche mir die Hände*. Sin nombrarla, *ich wasche mich*."), true;
      if (/^(?:drücke|drückt)$/.test(x.w(i - 1)) && b === "die" && x.w(i + 2) === "daumen" || /^(?:gebe|gibt|sage|schenke|schreibe)$/.test(x.w(i - 1)) && x.w(i - 2) !== "" && a === "dich" && x.w(i - 1) !== "gibt" && (x.C(i + 1) || det(b) && x.C(i + 2) || /^(?:morgen|heute|noch|dann)$/.test(b) && (x.C(i + 2) || det(x.w(i + 2))))) return x.marca(i, 1, "pronombre", A[a], "Es «a vos», no «a vos mismo»: el que recibe algo va con *" + A[a] + "*."), true;
    }],
    ["ich fühle mich heute gut", function (x, i, a, b) {
      var u = x.hasta(i) - 1;
      if (a !== "fühle" || !(x.w(i - 1) === "ich" || b === "ich") || !/^(?:gut|schlecht|müde|krank|wohl|besser|allein|glücklich|traurig)$/.test(x.w(u)) || x.hay(i, u, /^(?:mich|das|es|den|die|ihn)$/)) return;
      for (var k = i + 1; k < u; k++) if (x.C(k)) return;
      return x.marca(i, b === "ich" ? 2 : 1, "faltante", x.o(i) + (b === "ich" ? " ich" : "") + " mich", "«Me siento bien» es *ich fühle mich gut*: el *mich* no se puede sacar."), true;
    }],
    ["am schönsten, con n", function (x, i, a, b) {
      if (a === "am" && !x.C(i + 1) && /^\p{L}{3,}ste$/u.test(b) && !V[b] && !x.fin(i + 1)) return x.marca(i + 1, 1, "declinacion", x.o(i + 1) + "n", "Después de *am* siempre termina en *-n*: *am schönsten, am ersten Tag*."), true;
      var S = { "großer": "größer", alter: "älter", junger: "jünger", langer: "länger", kalter: "kälter", warmer: "wärmer", starker: "stärker", hocher: "höher", kurzer: "kürzer", guter: "besser", gesunder: "gesünder", armer: "ärmer" };
      if (S[a] && b === "als" && /^(?:ist|sind|bin|bist|war|waren|viel|noch|etwas)$/.test(x.w(i - 1))) return x.marca(i, 1, "umlaut", S[a], "Al comparar, este adjetivo cambia: *" + S[a] + " als*."), true;
    }],
    ["ob, no wenn", function (x, i, a, b) {
      if (a !== "wenn" || !i || x.tk[i - 1].p !== "," || !x.punto(x.hasta(i)) || !(SUJP.test(b) || det(b)) || !V[x.w(x.hasta(i) - 1)]) return;
      var d = x.desde(i - 2);
      if (/^(?:nicht)$/.test(x.w(i - 2)) && /^(?:weiß|weißt|wissen)$/.test(x.w(i - 3)) && /^(?:ich|du|wir|er)$/.test(x.w(i - 4)) || /^(?:fragt|fragte|frage)$/.test(x.w(i - 2)) && !x.C(i - 2) && !x.hay(d, i - 1, /^(?:nicht|nie|immer)$/) || /^(?:mich|dich|ihn|uns)$/.test(x.w(i - 2)) && /^(?:frage|fragt|fragte)$/.test(x.w(i - 3))) return x.marca(i, 1, "lexico", "ob", "Este «si» es una pregunta de sí o no metida en la oración: *ob*. *Wenn* pone una condición."), true;
    }],
    ["ob, dass y el verbo pegado", function (x, i, a, b) {
      if (a === "dass" && /^(?:ist|war|muss|kann|hat|hätte|will|macht|geht)$/.test(b) && !(x.fin(i + 2)) && !(V[x.w(x.hasta(i) - 1)] && !PARTS[x.w(x.hasta(i) - 1)] && !INF[x.w(x.hasta(i) - 1)])) return x.marca(i, 1, "ortografia", x.C(i) ? "Das" : "das", "Con el verbo pegado es «eso»: *das*, con una sola *s*. *Dass* es el «que» que une dos oraciones, y manda el verbo al final."), true;
      if (!/^(?:ob|weil)$/.test(a) || !/^(?:ist|hat|kann|muss|war|habe|bin|sind|kommt|geht)$/.test(b) || !(SUJP.test(x.w(i + 2)) || det(x.w(i + 2)) && x.C(i + 3)) || x.w(i - 1) === "als" || x.fin(i + 3) && !SUJP.test(x.w(i + 2)) || V[x.w(x.hasta(i) - 1)] && !PARTS[x.w(x.hasta(i) - 1)]) return;
      return x.marca(i + 1, 1, "orden", null, "Detrás de *" + a + "* viene primero quién hace la acción, y el verbo va al final: *" + a + " … " + b + "*."), true;
    }],
    ["bevor, nachdem", function (x, i, a, b) {
      if (x.ini(i) && /^(?:vor|nach)$/.test(a) && /^(?:ich|du|er|wir)$/.test(b) && !x.C(i + 1) && !x.fin(i + 2)) return x.marca(i, 1, "lexico", a === "vor" ? "Bevor" : "Nachdem", "Delante de una oración con su verbo va *" + (a === "vor" ? "bevor" : "nachdem") + "*. *" + mayus(a) + "* va delante de una cosa: *" + a + " dem Essen*."), true;
    }],
    ["je … desto", function (x, i, a, b) {
      if (!/^(?:desto|umso)$/.test(a) || x.ini(i) || !(ESCOMP[b] || /er$/.test(b)) || !SUJP.test(x.w(i + 2)) || !persona(x, i + 3, x.w(i + 2)) || x.fin(i + 2)) return;
      return x.marca(i + 2, 2, "orden", x.o(i + 3) + " " + x.o(i + 2), "Detrás de *desto " + x.o(i + 1) + "* viene enseguida el verbo: *desto " + x.o(i + 1) + " " + x.o(i + 3) + " " + x.o(i + 2) + " …*."), true;
    }],
    ["ni … ni, no solo … sino", function (x, i, a, b) {
      if (a === "weder") {
        var k = x.hay(i + 1, x.hasta(i), /^(?:kein|keine|keinen|nicht)$/);
        if (k && k !== true && k <= i + 1) return x.marca(k, 1, "sobrante", "(nada)", "*Weder … noch* ya dice que no: no lleva *kein* ni *nicht*."), true;
        if (!x.hay(i, x.hasta(i), /^noch$/) && x.punto(x.hasta(i))) { k = x.hay(i + 1, x.hasta(i), /^(?:oder|und)$/); if (k && x.fin(k + 2)) return x.marca(k, 1, "lexico", "noch", "«Ni … ni» es *weder … noch*."), true; }
      }
      if (a === "noch" && /^(?:kein|keine|keinen)$/.test(b) && x.hay(x.desde(i), i, /^weder$/)) return x.marca(i + 1, 1, "sobrante", "(nada)", "*Weder … noch* ya dice que no: no lleva *kein*."), true;
      if (a === "sowohl" && !x.hay(i, x.hasta(i), /^als$/)) { k = x.hay(i + 1, x.hasta(i), /^und$/); if (k && x.w(k + 1) === "auch") return x.marca(k, 1, "lexico", "als", "«Tanto … como» es *sowohl … als auch*."), true; }
      if (a === "aber" && b === "auch" && i > 2 && x.tk[i - 1].p === "," && x.hay(x.desde(i - 2), i - 1, /^nur$/) && x.w(x.hay(x.desde(i - 2), i - 1, /^nur$/) - 1) === "nicht" && !x.fin(i + 2) && x.fin(i + 3)) return x.marca(i, 1, "lexico", "sondern", "«No solo … sino también» es *nicht nur …, sondern auch*."), true;
    }],
    ["können, no gekonnt", function (x, i, a, b) {
      var M = { gemusst: "müssen", gekonnt: "können", gewollt: "wollen", gesollt: "sollen", gedurft: "dürfen" };
      if (M[a] && INF[x.w(i - 1)] && !x.C(i - 1) && x.fin(i + 1) && !x.pre(i)) return x.marca(i, 1, "participio", M[a], "Si ya hay otro verbo pegado, este va como en el diccionario: *hat … " + x.w(i - 1) + " " + M[a] + "*."), true;
      if (/^(?:hätte|hätten|hat|habe|haben)$/.test(a) && /^(?:sollen|müssen|können|wollen|dürfen)$/.test(x.w(i - 1)) && INF[x.w(i - 2)] && x.fin(i + 1) && !x.C(i - 2)) return x.marca(i - 2, 3, "orden", x.o(i) + " " + x.o(i - 2) + " " + x.o(i - 1), "Con dos infinitivos al final, *" + a + "* se adelanta: *… " + a + " " + x.o(i - 2) + " " + x.o(i - 1) + "*."), true;
      if (a === "werden" && /^(?:können|müssen|sollen|dürfen)$/.test(x.w(i - 1)) && PARTS[x.w(i - 2)] === "h" && x.fin(i + 1) && x.hay(x.desde(i), i - 2, /^(?:hätte|hätten|hat|haben)$/)) return x.marca(i - 1, 2, "orden", "werden " + x.o(i - 1), "El último es el que manda: *… werden " + x.o(i - 1) + "*."), true;
      if (a === "worden" && x.fin(i + 1) && PARTS[x.w(i - 1)] === "h" && x.hay(x.desde(i), i, /^(?:muss|kann|soll|darf|müssen|können|sollen)$/)) return x.marca(i, 1, "conjugacion", "werden", "Con *müssen, können, sollen…* la pasiva termina en *werden*: *muss repariert werden*."), true;
    }],
    ["scheinen con zu", function (x, i, a, b) {
      if (a === "sein" && x.fin(i + 1) && x.w(i - 1) !== "zu" && !x.pre(i) && !x.C(i) && x.hay(x.desde(i), i, /^(?:scheint|scheinst|scheinen)$/) && !x.hay(x.desde(i), i, /^(?:zu|kann|muss|soll)$/)) return x.marca(i, 1, "faltante", "zu sein", "*Scheinen* lleva *zu*: *sie scheint krank zu sein*."), true;
      if (a === "zu" && INF[b] && x.fin(i + 2) && !x.C(i + 1) && /^(?:lasse|lässt|lassen)$/.test(x.w(x.desde(i) + 1)) && !x.hay(x.desde(i), i, /^(?:und|oder|ab|nicht|mir|dir|sich|zeit|es|das|nichts)$/) && x.w(i - 1) !== "lassen") return x.marca(i, 2, "sobrante", x.o(i + 1), "Con *lassen* el otro verbo va sin *zu*: *wir lassen die Wohnung streichen*."), true;
    }],
    ["darauf, dass", function (x, i, a, b) {
      var D = { auf: "darauf", an: "daran", "über": "darüber" }, k = x.tk[i + 1] && x.tk[i + 1].p === "," ? i + 2 : i + 1;
      if (!D[a] || x.w(k) !== "dass" || x.pre(i)) return;
      if (/^(?:mich|dich|sich|uns|stolz)$/.test(x.w(i - 1)) && (x.w(i - 1) === "stolz" || /^(?:freue|freust|freut|freuen|erinnere|erinnerst|erinnert|erinnern|ärgere|ärgert|gefreut)$/.test(x.w(i - 2)))) return x.marca(i, 1, "preposicion", D[a] + (k === i + 1 ? "," : ""), "Si después de *" + a + "* viene una oración con *dass*, la preposición necesita un *da-*: *" + D[a] + ", dass …*."), true;
    }],
    ["la relativa con el verbo al final", function (x, i, a, b) {
      if (!/^(?:der|die|das|den|dem)$/.test(a) || i < 2 || x.tk[i - 1].p !== "," || !x.C(i - 2) || !x.v(i + 1) || !/[34]/.test(x.v(i + 1).p) || INF[b] && b !== "sind" || x.fin(i + 2)) return;
      var f = x.hasta(i), u = x.w(f - 1);
      if (!x.tk[f] || x.tk[f].p !== "," || !x.v(f + 1) || !/^(?:ist|sind|hat|haben|war|waren|kann|muss|heißt|wohnt|kommt|arbeitet|spricht|will)$/.test(x.w(f + 1)) || x.fin(f + 2) || SUJP.test(x.w(f + 2)) || !x.ini(i - 3) || !det(x.w(i - 3)) || V[u] && !PARTS[u] && !INF[u]) return;
      return x.marca(i + 1, 1, "orden", null, "En la parte que describe a *" + x.o(i - 2) + "* (entre comas), el verbo va al final: *…, " + a + " … " + b + ", …*."), true;
    }],
    ["alles, was", function (x, i, a, b) {
      if (a === "das" && i > 1 && x.tk[i - 1].p === "," && x.w(i - 2) === "alles" && (SUJP.test(b) || det(b)) && V[x.w(x.hasta(i) - 1)] && (i + 2 === x.hasta(i) - 1 || !V[x.w(i + 2)])) return x.marca(i, 1, "lexico", "was", "Detrás de *alles*, «lo que» es *was*: *alles, was ich weiß*."), true;
    }],
    ["wurde y würde", function (x, i, a, b) {
      if (a === "wurde" && /^(?:ich|er|sie|es)$/.test(b) && x.w(i - 1) === "stelle" && /^(?:deiner|ihrer|seiner|eurer)$/.test(x.w(i - 2)) && x.w(i - 3) === "an") return x.marca(i, 1, "konjunktiv", "würde", "«Yo en tu lugar haría»: es algo imaginado, *würde* con *ü*. *Wurde* es pasado."), true;
      if (a === "würde" && !x.C(i) && x.hay(i + 1, x.hasta(i), /^(?:1[0-9]\d\d|gestern)$/) && PARTS[x.w(x.hasta(i) - 1)] === "h" && x.punto(x.hasta(i)) && !x.hay(x.desde(i), i, /^(?:wenn|ich|du|wir)$/)) return x.marca(i, 1, "ortografia", "wurde", "Pasó de verdad: *wurde* (fue …), con *u*. *Würde* es «sería»."), true;
      if (/^(?:könnte|würde)$/.test(a) && x.w(i - 2) === "als" && x.w(i - 1) === "kind" && b === "ich") return x.marca(i, 1, "tiempo", a === "könnte" ? "konnte" : "habe / war", "Hablás de cuando eras chico, algo que pasó: *konnte*, sin diéresis. *Könnte* es «podría»."), true;
    }],
    ["pedir y preguntar: mich", function (x, i, a, b) {
      var u = x.hasta(i) - 1;
      if (/^(?:mir|dir|ihm)$/.test(a) && /^(?:gebeten|besucht|gefragt|angerufen|eingeladen|abgeholt)$/.test(x.w(u)) && /^(?:hat|habe|haben|hast)$/.test(x.w(i - 1)) && (u === i + 1 || u === i + 2 && /^(?:gestern|heute|nicht|oft|schon)$/.test(b))) return x.marca(i, 1, "pronombre", { mir: "mich", dir: "dich", ihm: "ihn" }[a], "Con *" + x.w(u) + "* va *mich, dich, ihn*, aunque en castellano digas «me» o «le»."), true;
      if (a === "für" && /^(?:hilfe|entschuldigung|verzeihung|rat)$/.test(b) && /^(?:gebeten|bitten)$/.test(x.w(i + 2)) && x.fin(i + 3)) return x.marca(i, 1, "preposicion", "um", "Pedir algo es *um etwas bitten*: *um Hilfe bitten*."), true;
      if (a === "von" && b === "der" && x.w(i + 2) === "meinung" && /^(?:bin|bist|ist|sind)$/.test(x.w(i - 1))) return x.marca(i, 2, "sobrante", "der", "«Soy de la opinión» va sin *von*: *ich bin der Meinung, dass …*."), true;
      if (a === "trotzdem" && /^(?:dem|des|der|den)$/.test(b) && x.C(i + 2) && !V[x.w(i + 3)] === false && x.G[x.w(i + 2)] && b !== "der") return x.marca(i, 1, "lexico", como(x.o(i), "trotz"), "«A pesar de» una cosa es *trotz*. *Trotzdem* es «igual», «de todos modos», y va solo."), true;
      if (/^(?:eifersüchtig|neidisch)$/.test(a) && b === "von" && !x.fin(i + 2)) return x.marca(i + 1, 1, "preposicion", "auf", "Celoso o envidioso «de» alguien es *" + a + " auf*."), true;
      if (a === "nämlich" && x.ini(i) && (SUJP.test(b) || x.v(i + 1)) && !x.fin(i + 2)) return x.marca(i, 1, "orden", null, "*Nämlich* nunca abre la oración: va detrás del verbo, *ich hatte nämlich keine Zeit*."), true;
    }],
    ["heiße ich", function (x, i, a, b) {
      if (a === "heiße" && x.ini(i) && x.C(i) && b === "ich" && x.C(i + 2) && x.fin(i + 3) && !x.pregunta(i) && x.punto(i + 3)) return x.marca(i, 2, "orden", "Ich heiße", "Con el verbo adelante es una pregunta. Para contar algo, primero *ich* y después el verbo."), true;
      if (/^(?:lerne|wohne|arbeite|lebe|kenne|lernt|wohnt|arbeitet|lebt)$/.test(a)) {
        var k = x.hay(i + 1, x.hasta(i), /^für$/);
        if (k && k !== true && x.w(k - 1) === "schon" && NUM.test(x.w(k + 1)) && /^(?:jahre|monate|wochen)$/.test(x.w(k + 2))) return x.marca(k, 1, "preposicion", "seit", "Empezó antes y sigue ahora: *seit*, y detrás *Jahren, Monaten* con *-n*. *Für* no va con este tiempo."), true;
      }
      if (a === "ein" || a === "eine") if (/^(?:ist|bin|bist)$/.test(x.w(i - 1)) && x.C(i + 1) && x.w(i + 2) === "von" && x.w(i + 3) === "beruf") return x.marca(i, 2, "articulo", x.o(i + 1), "La profesión va sola, sin *ein*: *sie ist Köchin von Beruf*."), true;
      if (a === "für" && i > 1 && x.tk[i - 1].p === "," && x.w(x.hasta(i) - 2) === "zu" && INF[x.w(x.hasta(i) - 1)] && x.punto(x.hasta(i)) && (PREP.test(b) || det(b) && x.C(i + 2) && x.hasta(i) === i + 5 && /^(?:kaufen|besuchen|sehen|finden|bekommen)$/.test(x.w(i + 4)))) return x.marca(i, 1, "espanol", "um", "«Para» hacer algo es *um … zu*. *Für* va con cosas y personas: *für dich*."), true;
    }],

    /* --- cuántos --- */
    ["dos libros, en plural", function (x, i, a, b) {
      if (!(NUM.test(a) && !/^\d{3,}$|^0?1$/.test(a) || /^(?:viele|einige|mehrere)$/.test(a)) || !CONTAR[b] || !x.C(i + 1) || MEDIDA[b] || b === "junge" || x.w(i - 1) === "uhr" || !x.suelto(i + 1) || CONTAR[b].toLowerCase() === b || x.C(i + 2) && !x.fin(i + 2) || /^(?:um|gegen|nummer|kapitel|seite|kurz|halb|jahr|am|im|bis|von|ab|vor|nach|nummer|punkt)$/.test(x.w(i - 1)) && !/^(?:von|nach)$/.test(x.w(i - 1)) || /^(?:von|bis)$/.test(x.w(i - 2)) || !x.pre(i) && /^\d+$/.test(x.w(i - 1)) || x.C(i) && !x.ini(i) || i > 0 && x.tk[i - 1].p && /\d$/.test(x.text.slice(0, x.tk[i - 1].at))) return;
      return x.marca(i + 1, 1, "plural", CONTAR[b], "Son varios: el plural de *" + x.o(i + 1) + "* es *" + CONTAR[b] + "*."), true;
    }],
    ["viele, viel, sehr", function (x, i, a, b) {
      var MASA = /^(?:geld|zeit|wasser|glück|milch|brot|obst|gemüse|musik|hunger|durst|regen|fleisch|schnee|energie|geduld)$/, n = x.w(i + 1);
      if (x.C(i) && !x.ini(i) || x.fin(i + 1)) return;
      if (a === "viel" && !/^(?:wie|so|ziemlich|unheimlich|halb|zu|sehr|unglaublich)$/.test(x.w(i - 1)) && x.C(i + 1) && x.suelto(i + 1) && (PLUR[n] && !igualPl(PLUR[n]) && !igualPl(n) && x.G[n] === "pl" || n === "leute" || n === "kinder" || n === "bücher") && !(x.C(i + 2) && !x.fin(i + 2))) return x.marca(i, 1, "plural", x.o(i) + "e", "Son varios y se pueden contar: *viele " + x.o(i + 1) + "*. *Viel* es para lo que no se cuenta: *viel Zeit*."), true;
      if (/^(?:viele|vielen)$/.test(a) && MASA.test(n) && x.C(i + 1) && x.suelto(i + 1) && (x.fin(i + 2) || !x.C(i + 2)) && !/^(?:die|der|den|das|dem|meine|deine)$/.test(x.w(i - 1))) return x.marca(i, 1, "plural", como(x.o(i), "viel"), "*" + x.o(i + 1) + "* no se cuenta de a uno: va *viel*, sin *-e*."), true;
      if (a === "viel" && ADJ[b] && !x.C(i + 1) && !/^(?:möglich|bekannt|nötig|falsch|richtig|frei|offen|neu|gut|schlecht|kaputt|zusammen|gemeinsam|wichtig|alt|klein|sicher|weit|lieb|arm|kalt|warm|schön|frisch)$/.test(b) === false && /^(?:müde|schön|wichtig|kalt|warm|gut|alt|klein)$/.test(b) && x.punto(i + 2) && /^(?:ist|bin|sind|bist|war)$/.test(x.w(i - 1)) && !/^(?:es|das|da|hier)$/.test(x.w(i - 2)) || a === "viel" && !x.C(i + 1) && /^(?:müde|interessant|teuer|glücklich|groß|traurig|schwer|freundlich|nett|hübsch|langweilig|gefährlich|hungrig)$/.test(b) && x.punto(i + 2) && /^(?:ist|bin|sind|bist|war)$/.test(x.w(i - 1)) && x.w(i - 2)) return x.marca(i, 1, "lexico", "sehr", "«Muy» es *sehr*. *Viel* es «mucho» y no va delante de un adjetivo: *sehr " + b + "*."), true;
      if (a === "sehr" && x.C(i + 1) && /^(?:geld|zeit|arbeit|freunde|leute|bücher|wasser|kinder)$/.test(n) && x.fin(i + 2) && x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben|gibt|brauche|trinke)$/)) return x.marca(i, 1, "lexico", /^(?:freunde|leute|bücher|kinder)$/.test(n) ? "viele" : "viel", "«Mucho» delante de una cosa es *viel* (*viele*, si son varias). *Sehr* es «muy»."), true;
    }],
    ["alle, no alles", function (x, i, a, b) {
      if (a === "alles" && x.ini(i) && x.C(i + 1) && /^(?:leute|menschen|kinder|freunde|schüler|studenten|frauen|männer)$/.test(b) && x.v(i + 2) && x.v(i + 2).p.indexOf("4") >= 0) return x.marca(i, 1, "plural", "Alle", "«Todos los…» es *alle*, sin artículo: *alle " + x.o(i + 1) + "*. *Alles* es «todo»."), true;
      if (a === "alle" && b === "die" && !(x.tk[i + 3] && x.tk[i + 3].p === ",") && x.C(i + 2) && x.G[x.w(i + 2)] === "pl" && PLUR[x.w(i + 2)]) return x.marca(i, 2, "sobrante", x.o(i), "«Todos los…» es *alle* solo, sin artículo: *alle " + x.o(i + 2) + "*."), true;
    }],

    /* --- decir que no --- */
    ["kein, no nicht ein", function (x, i, a, b) {
      if (a !== "nicht") return;
      var y;
      if (/^(?:ein|eine|einen)$/.test(b) && /^(?:auto|hund|katze|bruder|schwester|haus|handy|fahrrad|computer|wohnung|tisch|stuhl|buch|lampe|garten|tasche)$/.test(x.w(i + 2)) && x.C(i + 2) && x.punto(i + 3) && !x.pregunta(i) && x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben|ist|brauche|kaufe|sehe)$/)) return x.marca(i, 2, "kein", "k" + b, "*Nicht* + *" + b + "* se junta en una sola palabra: *k" + b + "*."), true;
      if (/^(?:zeit|geld|hunger|durst|geschwister|kinder|freunde|probleme|fragen|ahnung)$/.test(b) && x.C(i + 1) && x.punto(i + 2) && x.tk[i + 2] && x.tk[i + 2].p !== ";" && /^(?:habe|hast|hat|haben|ich|du|er|wir|sie|brauche|leider|heute)$/.test(x.w(i - 1)) && x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben|brauche)$/)) {
        y = /^(?:hunger|durst)$/.test(b) ? "keinen" : b === "geld" ? "kein" : "keine";
        return x.marca(i, 1, "kein", y, "Para decir que no tenés una cosa se usa *" + y + "*, pegado a ella: *" + y + " " + x.o(i + 1) + "*."), true;
      }
    }],
    ["nicht, no kein", function (x, i, a, b) {
      if (a !== "kein" || x.C(i + 1) || x.fin(i + 1) || !x.fin(i + 2) || x.C(i)) return;
      if (PARTS[b] && b !== "gekannt" || /^(?:müde|krank|gut|gern|gerne|hier|heute|teuer|schön|groß|hungrig|verheiratet|glücklich|viel|kalt|interessant|da|verstehe|fertig)$/.test(b)) return x.marca(i, 1, "kein", "nicht", "*Kein* va solo delante de una cosa (*kein Auto*). Para negar lo demás, *nicht*."), true;
    }],
    ["un solo no", function (x, i, a, b) {
      if (!/^(?:nicht|nie|niemand|niemanden|nichts)$/.test(a) || x.fin(i + 1)) return;
      if (a === "nicht" ? !/^(?:nichts|niemand|niemanden|nie)$/.test(b) : a === "nie" ? !/^(?:nichts|niemand|niemanden|nicht)$/.test(b) : !/^(?:nicht|nichts|nie|niemanden)$/.test(b)) return;
      if (x.hay(x.desde(i), x.hasta(i), /^(?:ist|war|sein|wäre|sind|waren|heißt|bedeutet|wenn|kann|gibt)$/) && !(PARTS[x.w(x.hasta(i) - 1)] && x.w(i - 1) === "ist" && a === "nicht") || !x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben|sehe|kenne|weiß|verstehe|esse|will|möchte|sage|mache|ist)$/) && a !== "nichts") return;
      if (a === "nichts" && b !== "nicht" || a === "nichts" && !x.fin(i + 2)) return;
      return x.marca(i, 2, "sobrante", a === "nicht" || b === "nicht" ? (a === "nicht" ? b : a) : /^nie$/.test(a) ? "nie " + { nichts: "etwas", niemand: "jemand", niemanden: "jemanden" }[b] : a, "En alemán alcanza con un solo «no»: *nichts, nie, niemand* ya niegan toda la oración."), true;
    }],

    /* --- el verbo y su preposición --- */
    ["el verbo con su preposición", function (x, i, a) {
      if (x.C(i) && !x.ini(i)) return;
      var r = null, k, n;
      for (n = 0; n < VPREP.length; n++) if (VPREP[n][0].test(a)) { r = VPREP[n]; if (prueba(r)) return true; }
      function prueba(r) {
        for (k = i + 1; k < i + (r[4] || 4) && !x.fin(k); k++) {
          if (!r[1].test(x.w(k)) || x.C(k)) { if (/^(?:und|oder|aber|zu|dass)$/.test(x.w(k)) || r[2] === x.w(k)) return; continue; }
          if (x.fin(k + 1)) return;
          if (r[3] && !r[3](x, i, k) || x.hay(k + 1, x.hasta(i), new RegExp("^(?:" + r[2] + "|dar?" + r[2] + ")$")) || x.w(k + 1) === "zeit") return;
          x.marca(k, 1, "preposicion", r[2], "*" + r[5] + "* va con *" + r[2] + "*, no con lo que se traduce del castellano: el verbo y su preposición se aprenden juntos.");
          return true;
        }
      }
    }],
    ["falta la preposición", function (x, i, a, b) {
      if (/^(?:warte|wartest|wartet|gewartet)$/.test(a) && /^(?:mich|dich|ihn|euch)$/.test(b) && x.fin(i + 2) && !(x.C(i) && !x.ini(i))) return x.marca(i + 1, 1, "preposicion", "auf " + b, "«Te espero» lleva *auf*: *ich warte auf dich*."), true;
      if (/^(?:warte|wartest|warten)$/.test(a) && (SUJP.test(x.w(i - 1)) || /^(?:du|sie|wir)$/.test(b)) && /^(?:den|die|das)$/.test(b) && /^(?:bus|zug|taxi|antwort|straßenbahn)$/.test(x.w(i + 2)) && x.fin(i + 3)) return x.marca(i + 1, 1, "preposicion", "auf " + b, "«Esperar algo» lleva *auf*: *ich warte auf den Bus*."), true;
      if (/^(?:mich|dich|uns)$/.test(a) && /^(?:erinnere|erinnerst|erinnern)$/.test(x.w(i - 1)) && (a === "mich" ? x.w(i - 2) === "ich" : a === "dich" ? x.w(i - 2) === "du" : x.w(i - 2) === "wir") && !x.fin(i + 1) && (/^(?:den|die|das|meinen|meine|mein|dich|ihn|sie)$/.test(b) && (x.C(i + 2) || x.fin(i + 2) || x.w(i + 2) === "nicht"))) return x.marca(i + 1, 1, "preposicion", "an " + b, "Acordarse «de» algo es *sich erinnern an*: *ich erinnere mich an den Tag*."), true;
      if (/^(?:telefoniere|telefonierst|telefoniert)$/.test(a) && /^(?:dich|ihn|meinen|meine|den)$/.test(b) && (x.fin(i + 2) || x.C(i + 2) && x.fin(i + 3))) return x.marca(i + 1, 1, "preposicion", "mit …", "*Telefonieren* es hablar por teléfono «con» alguien: *mit meinem Freund*. Para «llamar a alguien», *anrufen*."), true;
      if (a === "mit" && /^(?:mir|dir|ihm|ihr)$/.test(b) && /^(?:geheiratet|heiraten)$/.test(x.w(i + 2)) && x.fin(i + 3)) return x.marca(i, 2, "preposicion", { mir: "mich", dir: "dich", ihm: "ihn", ihr: "sie" }[b], "En alemán te casás «a alguien», sin «con»: *sie hat ihn geheiratet*."), true;
      if (/^(?:heirate|heiratest|heiratet|heiratete)$/.test(a) && b === "mit" && (/^(?:mir|dir|ihm|ihr)$/.test(x.w(i + 2)) || det(x.w(i + 2)) && /^(?:freund|freundin|mann|frau|kollegen|kollegin|nachbarn|nachbarin|arzt)$/.test(x.w(i + 3)))) return x.marca(i + 1, 1, "preposicion", null, "En alemán te casás «a alguien», sin «con»: *ich heirate ihn, ich heirate meinen Freund*."), true;
    }],
    ["miedo a: Angst vor", function (x, i, a, b) {
      if (a === "angst" && x.C(i) && /^(?:von|an|zu)$/.test(b) && !x.fin(i + 2) && (b !== "zu" || det(x.w(i + 2))) && x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben|hatte)$/) && !x.fin(i + 1)) return x.marca(i + 1, 1, "preposicion", "vor", "Tener miedo «de» o «a» algo es *Angst haben vor*: *Angst vor Hunden*."), true;
      if (a === "stolz" && b === "von" && !x.C(i) && !x.hay(i + 2, x.hasta(i), /^(?:zu|\p{L}+zu\p{L}+n)$/u) && x.hay(x.desde(i), i, /^(?:bin|bist|ist|sind|seid|war|waren)$/) && !x.fin(i + 2) && !x.fin(i + 1)) return x.marca(i + 1, 1, "preposicion", "auf", "Orgulloso «de» es *stolz auf*: *ich bin stolz auf dich*."), true;
      if (a === "zufrieden" && b === "von" && !x.fin(i + 1)) return x.marca(i + 1, 1, "preposicion", "mit", "Contento «con» o «de» algo es *zufrieden mit*."), true;
      if (a === "zu" && /^\d+$/.test(b) && x.w(i + 2) === "uhr" && /^(?:\d+)$/.test(x.w(i - 1)) && x.w(i - 2) === "von") return x.marca(i, 1, "preposicion", "bis", "«De 9 a 17» es *von 9 bis 17 Uhr*."), true;
    }],
    ["falta mich, dich, sich", function (x, i, a, b) {
      if (x.C(i) && !x.ini(i)) return;
      var R = { freue: "mich", beeile: "mich", bedanke: "mich", bewerbe: "mich", weigere: "mich", schäme: "mich", kümmere: "mich", erkälte: "mich", interessiere: "mich", entschuldige: "mich", verabschiede: "mich" }, s, k = i, refl = /^(?:mich|dich|sich|uns|euch|mir)$/, y;
      s = x.w(i - 1) === "ich" ? i - 1 : b === "ich" ? i + 1 : -1;
      if (R[a] && s >= 0) {
        if (x.hay(i + 1, x.hasta(i), refl) || x.hay(x.desde(i), i, refl) || /^(?:entschuldige|bewerbe|verabschiede)$/.test(a) && !x.hay(i + 1, x.hasta(i), /^(?:für|um|von)$/) || a === "interessiere" && !x.hay(i + 1, x.hasta(i), /^(?:für)$/)) return;
        y = b === "ich" ? i + 1 : i;
        return x.marca(k, y - k + 1, "faltante", x.o(i) + (y > i ? " " + x.o(y) : "") + " mich", "Este verbo va siempre con *mich, dich, sich…*: *ich " + a + " mich*. En alemán no se puede sacar."), true;
      }
      if (/^(?:fühle)$/.test(a) && x.w(i - 1) === "ich" && x.pre(i - 1) && /^(?:sehr |)(?:gut|schlecht|müde|krank|wohl|besser|allein|glücklich|traurig)$/.test(b) && x.fin(i + 2)) return x.marca(i, 1, "faltante", x.o(i) + " mich", "«Me siento bien» es *ich fühle mich gut*: el *mich* no se puede sacar."), true;
      if (/^(?:freut|interessiert)$/.test(a) && /^(?:er|man)$/.test(x.w(i - 1)) && (a === "freut" ? b === "auf" || b === "über" : b === "für") && x.pre(i - 1)) return x.marca(i, 1, "faltante", x.o(i) + " sich", "Este verbo va con *sich*: *er " + a + " sich " + b + " …*."), true;
      if (/^(?:freuen|interessieren|bedanken|beeilen|kümmern)$/.test(a) && x.w(i - 1) === "wir" && x.pre(i - 1) && !x.hay(i, x.hasta(i), refl) && (/^(?:auf|über|für|um)$/.test(b) || /^(?:beeilen|bedanken)$/.test(a))) return x.marca(i, 1, "faltante", x.o(i) + " uns", "Este verbo va con *uns*: *wir " + a + " uns*."), true;
    }],
    ["sobra mich", function (x, i, a) {
      if (!/^(?:mich|dich|uns)$/.test(a)) return;
      var P = { mich: "ich", dich: "du", uns: "wir" }[a], v = x.w(i - 1), s = x.w(i - 2), u = x.hasta(i) - 1;
      if (s !== P && !(v === P && x.w(i - 2))) return;
      if (v === P) v = x.w(i - 2);
      if (/^(?:bleibe|bleibst|bleiben|heiße|heißt|heißen|wache|wachst|frühstücke)$/.test(v) || /^(?:stehe|stehst|stehen)$/.test(v) && x.w(u) === "auf" || /^(?:schlafe|schläfst)$/.test(v) && x.w(u) === "ein" || /^(?:gehe|gehst|gehen)$/.test(v) && (x.fin(i + 1) || x.w(i + 1) === "nach" && x.fin(i + 3)) || /^(?:bin|habe|bist|hast)$/.test(v) && /^(?:aufgestanden|gegangen|geblieben|eingeschlafen|aufgewacht)$/.test(x.w(u)) && s !== "" && !x.hay(i + 1, u, /^(?:und|lassen|schlecht|gut|gefühlt)$/)) {
        if (/^wach/.test(v) && x.w(u) !== "auf") return;
        return x.marca(i, 1, "sobrante", "(nada)", "En castellano lleva «me», en alemán no: *ich stehe auf, ich bleibe, ich heiße, ich gehe*."), true;
      }
    }],

    /* --- comparar --- */
    ["más que: als", function (x, i, a, b) {
      var k, base;
      if (a === "wie" && ESCOMP[x.w(i - 1)] && x.w(i - 1) !== "mehr" && !x.pre(i) && !/^(?:nicht|kein|nie|umso|je|desto|immer)$/.test(x.w(i - 2)) && (/^(?:ich|du|er|wir|sie|mein|meine|dein|deine|der|die|das|gestern|früher|im|in)$/.test(b) || x.C(i + 1)) && !x.fin(i + 1) && !V[x.w(i + 2)] && !V[x.w(x.hasta(i) - 1)]) return x.marca(i, 1, "lexico", "als", "Cuando uno es más que el otro (*" + x.w(i - 1) + "*), «que» es *als*. *Wie* es para los iguales: *so groß wie*."), true;
      if (a === "als" && ADJ[x.w(i - 1)] && /^(?:so|genauso|ebenso)$/.test(x.w(i - 2)) && !x.pre(i) && !x.pre(i - 1) && !/^(?:doppelt|zweimal|dreimal|halb|noch|nicht)$/.test(x.w(i - 3)) && (/^(?:ich|du|er|wir|sie|mein|meine|dein|deine|der|die|das)$/.test(b) || x.C(i + 1)) && !x.fin(i + 1) && !V[x.w(x.hasta(i) - 1)]) return x.marca(i, 1, "lexico", "wie", "Cuando son iguales (*so " + x.w(i - 1) + "*), «como» es *wie*. *Als* es para más o menos: *größer als*."), true;
      if (a === "mehr" && !x.C(i) && !x.fin(i + 1) && !x.C(i + 1)) {
        base = COMP[b];
        if (ESCOMP[b] && b !== "mehr" && b !== "besser" + "x" && (x.w(i + 2) === "als" || x.fin(i + 2)) && !x.hay(x.desde(i), i, /^(?:nicht|kein|keine|nie|nichts|niemand|viel|noch|und|immer)$/)) return x.marca(i, 2, "sobrante", x.o(i + 1), "*" + x.o(i + 1) + "* ya dice «más». Con las dos cosas sería «más mejor»."), true;
        if (base && b !== "viel" && b !== "schlecht" && x.w(i + 2) === "als" && (det(x.w(i + 3)) || SUJP.test(x.w(i + 3)) || x.C(i + 3) || /^(?:gestern|früher|vorher)$/.test(x.w(i + 3))) && !x.fin(i + 3) && !x.hay(x.desde(i), i, /^(?:nicht|kein|keine|nie)$/)) return x.marca(i, 2, "espanol", base, "«Más " + "…» no va con *mehr*: el adjetivo toma *-er*, *" + base + "*."), true;
        if (base && b !== "viel" && !x.w(i + 2) && /^(?:ist|sind|bin)$/.test(x.w(i - 1)) && x.punto(i + 2)) return x.marca(i, 2, "espanol", base, "«Más …» no va con *mehr*: el adjetivo toma *-er*, *" + base + "*."), true;
      }
      if (a === "als" && NOMI[b] && ESCOMP[x.w(i - 1)] && x.fin(i + 2) && x.hay(x.desde(i), i, /^(?:ist|sind|bin|bist|war|waren)$/) && !x.hay(x.desde(i), i, /^(?:mir|dir|ihm|mich|dich|ihn|es)$/)) return x.marca(i, 2, "caso", x.o(i) + " " + NOMI[b], "Después de *als* va el que se compara, en su forma de base: *größer als ich*, «más alto que yo»."), true;
      if (a === "wie" && NOMI[b] && ADJ[x.w(i - 1)] && !/^(?:warm|kalt|heiß|schlecht|angenehm|recht|wichtig|peinlich|egal|klar|bekannt|fremd)$/.test(x.w(i - 1)) && !x.hay(x.desde(i), i, /^(?:meinem|deinem|seinem|ihrem|meiner|deiner)$/) && /^(?:so|genauso)$/.test(x.w(i - 2)) && x.fin(i + 2) && x.hay(x.desde(i), i, /^(?:ist|sind|bin|bist|war)$/) && !x.hay(x.desde(i), i, /^(?:mir|dir|ihm|mich|dich|ihn|es)$/)) return x.marca(i, 2, "caso", x.o(i) + " " + NOMI[b], "Después de *wie* va el que se compara, en su forma de base: *so groß wie ich*, «como yo»."), true;
    }],

    /* --- calcos del castellano --- */
    ["la edad", function (x, i, a, b) {
      var k = SUJP.test(b) ? i + 2 : i + 1; if (/^(?:erst|schon|nur|fast)$/.test(x.w(k))) k++;
      if (!NUMTODO.test(x.w(k)) || x.w(k + 1) !== "jahre" || !(k > i + 1 && SUJP.test(b) || /^(?:ich|du|er|sie|wir)$/.test(x.w(i - 1)) || x.C(i - 1) && !x.pre(i) && x.pre(i - 1))) return;
      if (HABER[a] && /^h/.test(a) && !/^hatt/.test(a) && x.punto(k + 2)) return x.marca(i, k + 2 - i, "espanol", HABER[a] + (k > i + 1 ? " " + x.text.slice(x.tk[i + 1].at, x.tk[k - 1].at + x.tk[k - 1].len) : "") + " " + x.o(k) + " Jahre alt", "La edad no se «tiene», se «es»: *ich bin " + x.o(k) + " Jahre alt*."), true;
      if (AHABER[a] && x.punto(k + 2) && !/^(?:es|das)$/.test(x.w(i - 1)) && b !== "es" && !(x.tk[k + 2] && x.tk[k + 2].p === ";")) return x.marca(k + 1, 1, "faltante", "Jahre alt", "Con la edad hace falta *alt*: *30 Jahre alt*. (O el número solo: *ich bin 30*.)"), true;
    }],
    ["frío, hambre, sueño", function (x, i, a, b) {
      var s = SUJ.test(b) ? b : x.w(i - 1), D = { ich: "mir", du: "dir", er: "ihm", wir: "uns" }, k = SUJ.test(b) ? i + 2 : i + 1; while (/^(?:sehr|zu|nicht|so|immer)$/.test(x.w(k))) k++;
      if (!D[s] && s !== "sie" || !x.punto(k + 1)) return;
      if (/^(?:habe|hast|hat|haben)$/.test(a) && /^(?:kalt|warm|heiß)$/.test(x.w(k)) && D[s] && !x.C(k)) return x.marca(k, 1, "espanol", null, "«Tengo frío» se dice al revés, «me es frío»: *" + D[s] + " ist " + x.w(k) + "*."), true;
      if (/^(?:habe|hast|hat|haben)$/.test(a) && /^(?:hungrig|durstig|müde)$/.test(x.w(k))) return x.marca(i, 1, "espanol", como(x.o(i), HABER[a]), "*" + x.w(k) + "* es un adjetivo («con hambre», «cansado»): va con *sein*. Con *haben* va la cosa: *ich habe Hunger*."), true;
      if (/^(?:bin|bist|ist|sind)$/.test(a) && /^(?:hunger|durst|angst)$/.test(x.w(k)) && x.C(k)) return x.marca(i, 1, "espanol", como(x.o(i), AHABER[a]), "*" + x.o(k) + "* es una cosa que se tiene: *ich habe " + x.o(k) + "*."), true;
    }],
    ["hace frío", function (x, i, a, b) {
      if (a !== "macht" || !(b === "es" && (x.pre(i) || TIEMPO.test(x.w(i - 1))) || x.w(i - 1) === "es" && x.pre(i - 1) && b !== "es")) return;
      var k = b === "es" ? i + 2 : i + 1; while (/^(?:sehr|heute|hier|viel|so|jetzt)$/.test(x.w(k))) k++;
      if (/^(?:kalt|warm|heiß)$/.test(x.w(k)) && (x.fin(k + 1) || !INF[x.w(k + 1)])) return x.marca(i, 1, "espanol", como(x.o(i), "ist"), "«Hace frío» es *es ist kalt*: con *ist*, no con *machen*."), true;
      if (/^(?:sonne|wind)$/.test(x.w(k)) && x.C(k) && x.fin(k + 1)) return x.marca(i, 1, "espanol", null, "El tiempo no «hace» nada en alemán: *die Sonne scheint, es ist windig*."), true;
    }],
    ["con su verbo: stellen, treffen", function (x, i, a, b) {
      var k = x.hasta(i) - 1, n, d;
      if (/^(?:mache|machst|macht|machen|gemacht|nehme|nimmst|nimmt|nehmen|genommen|passiert)$/.test(a)) {
        if (/^(?:gemacht|machen|genommen|nehmen|passiert)$/.test(a) && x.fin(i + 1)) { n = i - 1; d = x.w(i - 2); }
        else if (x.C(k) && k > i && k < i + 6) { n = k; d = x.w(k - 1); }
        else return;
        if (!x.C(n) || !x.suelto(n)) return;
        var N = x.w(n), mach = /mach/.test(a), par = /^gemacht|genommen$/.test(a);
        if (mach && /^(?:frage|fragen)$/.test(N) && /^(?:eine|viele|ein|paar|die|deine|meine|zwei|einige)$/.test(d)) return x.marca(i, 1, "lexico", { mache: "stelle", machst: "stellst", macht: "stellt", machen: "stellen", gemacht: "gestellt" }[a], "Una pregunta no se «hace»: se «pone», *eine Frage stellen*."), true;
        if (!/^passiert$/.test(a) && /^(?:entscheidung)$/.test(N) && /^(?:eine|die|diese|meine)$/.test(d)) return x.marca(i, 1, "lexico", par ? "getroffen" : /en$/.test(a) ? "treffen" : /t$/.test(a) ? "trifft" : /st$/.test(a) ? "triffst" : "treffe", "Una decisión se «encuentra»: *eine Entscheidung treffen*."), true;
        if (/nehm|nimm|genomm/.test(a) && /^(?:foto|fotos)$/.test(N) && /^(?:ein|viele|paar|zwei|einige)$/.test(d)) return x.marca(i, 1, "lexico", par ? "gemacht" : /en$/.test(a) ? "machen" : /t$/.test(a) ? "macht" : "mache", "Una foto se «hace»: *ein Foto machen*."), true;
        if (a === "gemacht" && N === "freunde" && /^(?:neue|viele|gute)$/.test(d) && !x.hay(x.desde(i), i, /^(?:mir|dir|sich|uns|euch)$/)) return x.marca(i, 1, "lexico", "gefunden", "Hacerse amigos es *Freunde finden*: *ich habe neue Freunde gefunden*."), true;
        if (a === "passiert" && N === "zeit" && x.hay(x.desde(i), i, /^(?:habe|hast|haben|hat)$/)) return x.marca(i, 1, "falso_amigo", "verbracht", "Pasar el tiempo es *Zeit verbringen*. *Passieren* es «ocurrir»."), true;
      }
      if (/^(?:bekomme|bekommst|bekommt|bekommen)$/.test(a) && x.punto(i + 2) && !x.fin(i + 1) && /^(?:müde|krank|nervös|alt|traurig|hungrig|reich|berühmt)$/.test(b) && /^(?:ich|du|er|sie|wir|man)$/.test(x.w(i - 1))) return x.marca(i, 1, "falso_amigo", formaDe({ inf: "werden", t: "p" }, PERSONA[x.w(i - 1)] || (a === "bekommt" ? "3" : "4")), "«Ponerse» o «volverse» es *werden*. *Bekommen* es «recibir»."), true;
      if (a === "heißt" && x.w(i - 1) === "name" && /^(?:mein|dein|sein|ihr)$/.test(x.w(i - 2)) && x.C(i + 1)) return x.marca(i, 1, "lexico", "ist", "O *ich heiße …*, o *mein Name ist …*: las dos cosas juntas, no."), true;
    }],
    ["cómo te va: con es", function (x, i, a, b) {
      if (a !== "geht" || x.C(i)) return;
      var d = /^(?:mir|dir|ihm|ihr|uns|ihnen)$/, fn = x.hasta(i), k = i + 1;
      if (x.hay(x.desde(i), fn, /^(?:es|s|das|alles|er|sie)$/) || x.hay(i, fn, /^(?:ihr)$/) && 0) return;
      if (d.test(x.w(i - 1)) && x.ini(i - 1)) { while (/^(?:sehr|auch|heute|nicht|so)$/.test(x.w(k))) k++; if (/^(?:gut|schlecht|besser|super|prima)$/.test(x.w(k)) && x.fin(k + 1)) return x.marca(i, 1, "sujeto", "geht es", "Falta *es*: en alemán el verbo no puede quedar sin nadie delante o detrás. *Mir geht es gut.*"), true; }
      if (x.w(i - 1) === "wie" && x.ini(i - 1) && d.test(b) && x.fin(i + 2)) return x.marca(i, 1, "sujeto", "geht es", "Falta *es*: *wie geht es dir?*"), true;
    }],
    ["falta es", function (x, i, a, b) {
      if (/^(?:regnet|schneit|regnete|schneite)$/.test(a) && !x.C(i) && !x.pre(i) && b !== "es" && /^(?:weil|wenn|ob|dass|heute|morgen|hier|jetzt|oft|immer|gestern|draußen|obwohl)$/.test(x.w(i - 1)) && !x.hay(x.desde(i), x.hasta(i), /^(?:es|s)$/) && (x.fin(i + 1) || /^(?:viel|nicht|oft|stark|sehr|heute|immer)$/.test(b) && x.fin(i + 2))) {
        var sub = /^(?:weil|wenn|ob|dass|obwohl)$/.test(x.w(i - 1));
        return x.marca(i, 1, "sujeto", sub ? "es " + x.o(i) : x.o(i) + " es", "«Llueve» necesita *es*: *es regnet*. El verbo alemán nunca va sin alguien que haga la acción, aunque sea *es*."), true;
      }
      if (a === "ist" && x.ini(i) && x.C(i) && /^(?:wichtig|möglich|besser|notwendig|nötig|schwer|leicht|schön|gut|schade|klar|gesund)$/.test(b) && x.tk[i + 2] && x.tk[i + 2].p === "," && !x.pregunta(i) && (x.w(i + 3) === "dass" || x.w(i + 3) === "wenn")) return x.marca(i, 1, "sujeto", "Es ist", "Falta *es*: «es importante» es *es ist wichtig*."), true;
      if (a === "gibt" && !x.C(i) && /^(?:hier|dort|heute|da)$/.test(x.w(i - 1)) && x.ini(i - 1) && /^(?:viele|keine|kein|keinen|einen)$/.test(b) && x.C(i + 2) && x.fin(i + 3)) return x.marca(i, 1, "sujeto", "gibt es", "«Hay» es *es gibt*, siempre con *es*, aunque quede detrás: *hier gibt es …*."), true;
      if (a === "gibt" && !x.C(i) && x.C(i - 1) && /^(?:in|im)$/.test(x.w(i - 2)) && x.ini(i - 2) && /^(?:viele|keine|kein|keinen)$/.test(b) && x.C(i + 2) && x.fin(i + 3)) return x.marca(i, 1, "sujeto", "gibt es", "«Hay» es *es gibt*, siempre con *es*, aunque quede detrás: *in Berlin gibt es …*."), true;
    }],

    /* --- palabras que se confunden --- */
    ["cuando: als, wenn, wann", function (x, i, a, b) {
      var k;
      if (/^(?:wann|wenn)$/.test(a) && /^(?:ich|er|sie|wir)$/.test(b)) {
        k = i + 2; if (/^(?:noch|ein|sehr|\d+|sechs|sieben|acht|neun|zehn|fünf|zwölf)$/.test(x.w(k))) k++; if (x.w(k) === "sehr" || x.w(k) === "jahre") k++;
        if (/^(?:klein|jung|kind|alt)$/.test(x.w(k)) && /^(?:war|waren)$/.test(x.w(k + 1)) && x.fin(k + 2)) return x.marca(i, 1, "lexico", como(x.o(i), "als"), "Un «cuando» del pasado que fue una sola vez en la vida es *als*. *Wenn* es cada vez, o lo que todavía no pasó."), true;
      }
      if (a !== "wann" || !x.ini(i) || !/^(?:ich|wir|du|er|sie|es)$/.test(b)) return;
      k = x.hasta(i);
      if (!x.tk[k] || x.tk[k].p !== "," || !V[x.w(k - 1)] || !x.v(k + 1) || !SUJP.test(x.w(k + 2)) || x.hay(k + 1, x.hasta(k + 1), /^(?:weiß|weißt|wissen|sagt|sage|sagen|frage|fragt|erfahre|erfahren|verrate|hängt|ist|entscheide|entscheiden|egal|steht|vergessen|sehen|bestimme|bestimmen|kann|will|möchte|habe|hat)$/)) return;
      return x.marca(i, 1, "lexico", "Wenn", "*Wann* es para preguntar la hora o el día. El «cuando» que une dos oraciones es *wenn*."), true;
    }],
    ["wissen y kennen", function (x, i, a, b) {
      var K = { weiß: "kenne", weißt: "kennst", wissen: "kennen" }, S = { kenne: "weiß", kennst: "weißt", kennt: "weiß", kennen: "wissen" }, k = i + 1;
      if (S[a] && !x.C(i) && !(a === "kennen" && !/^wir$/.test(x.w(i - 1)))) { if (x.w(k) === "nicht") k++; if (x.tk[k] && x.tk[k].p === "," && /^(?:dass|ob|wo|wie|warum|wann|woher)$/.test(x.w(k + 1)) && !(x.w(k + 1) === "wie" && 0) && SUJP.test(x.w(i - 1))) return x.marca(i, 1, "lexico", S[a], "Saber un dato es *wissen*: *ich weiß, dass …*. *Kennen* es conocer a alguien o un lugar."), true; }
      if (/^(?:weiß|weißt)$/.test(a) && !x.C(i)) {
        if (/^(?:dich|ihn|sie|deutschland|berlin|deinen|meinen|deine|meine)$/.test(b) && (x.w(i - 1) === "ich" || x.w(i - 1) === "du") && x.pre(i - 1) && (/^(?:dich|ihn|sie)$/.test(b) ? 1 : 1)) {
          k = /^(?:deinen|meinen|deine|meine)$/.test(b) ? (/^(?:bruder|schwester|freund|freundin|mutter|vater|eltern|frau|mann|lehrer|lehrerin)$/.test(x.w(i + 2)) ? i + 3 : 0) : i + 2;
          if (k && x.w(k) === "nicht" || k && x.w(k) === "gut") k++;
          if (k && x.punto(k) && !(b === "sie" && x.w(k - 1) === "nicht")) return x.marca(i, 1, "lexico", K[a], "A una persona o un lugar se los conoce: *kennen*. *Wissen* es saber un dato."), true;
        }
        if (/^(?:deutsch|englisch|spanisch|französisch)$/.test(b) && x.punto(i + 2) || INF[b] && !x.C(i + 1) && /^(?:schwimmen|kochen|tanzen|fahren|singen|spielen|sprechen|lesen)$/.test(b) && x.punto(i + 2)) return x.marca(i, 1, "lexico", a === "weiß" ? "kann" : "kannst", "Saber hacer algo, o saber un idioma, es *können*: *ich kann schwimmen, ich kann Deutsch*."), true;
      }
    }],
    ["das y dass", function (x, i, a, b) {
      var d, k;
      if (a === "das" && i > 1 && x.tk[i - 1].p === "," && /^(?:ich|du|er|wir|man|es)$/.test(b)) {
        d = x.desde(i - 2);
        if (/^(?:glaube|glaubst|glaubt|denke|denkst|hoffe|weiß|weißt|finde|meine|wusste|dachte|sagt|sage|gesagt|sicher|nicht|froh|schade|wichtig|schön|gut|klar)$/.test(x.w(i - 2)) && !x.C(i - 2) && x.hay(d, i - 1, /^(?:glaube|glaubst|glaubt|denke|denkst|hoffe|weiß|weißt|finde|meine|wusste|dachte|sagt|sage|gesagt|bin|ist)$/) && !V[x.w(i + 2)] && V[x.w(x.hasta(i) - 1)] && !(function () { for (var q = d; q < i - 1; q++) if (x.C(q) && x.G[x.w(q)] === "n" || q > d && x.w(q) === "das" || /^(?:etwas|nichts|alles|viel)$/.test(x.w(q))) return true; return false; })()) return x.marca(i, 1, "ortografia", "dass", "El «que» que une dos oraciones es *dass*, con dos *s*. *Das* es «el», «eso» o «lo que»."), true;
      }
      if (a === "dass" && x.G[b] === "n" && x.C(i + 1) && CONTAR[b] && !igualPl(b) && x.ini(i) && x.v(i + 2) && x.v(i + 2).p.indexOf("3") >= 0 && !x.fin(i + 3) && !V[x.w(x.hasta(i) - 1)]) return x.marca(i, 1, "ortografia", "Das", "El artículo es *das*, con una sola *s*. *Dass* es el «que» que une dos oraciones."), true;
      if (a === "dass" && i > 2 && x.tk[i - 1].p === "," && /^(?:buch|auto|haus|kind|foto|bild|geschenk|kleid|hemd|handy|fahrrad|zimmer|lied|spiel|restaurant|hotel|mädchen)$/.test(x.w(i - 2)) && x.C(i - 2) && /^(?:das|ein)$/.test(x.w(i - 3)) && (x.ini(i - 3) || /^(?:ist|war)$/.test(x.w(i - 4)) && /^(?:das|hier|es)$/.test(x.w(i - 5))) && /^(?:ich|du|er|wir|mir|dir|sie)$/.test(b)) return x.marca(i, 1, "ortografia", "das", "Acá «que» habla de *" + x.o(i - 2) + "*, que es de *das*: con una sola *s*."), true;
    }],
    ["man y Mann", function (x, i, a, b) {
      if (a === "mann" && x.C(i) && x.ini(i) && /^(?:kann|muss|darf|soll|sagt|braucht|sieht|spricht|isst|trinkt|lernt)$/.test(b) && !x.fin(i + 2)) return x.marca(i, 1, "ortografia", "Man", "«Uno», «la gente», es *man*, con una *n*. *Der Mann* es «el hombre»."), true;
      if (a === "man" && !x.C(i) && /^(?:ein|mein|dieser|kein|junger|alter)$/.test(x.w(i - 1)) && !x.pre(i)) return x.marca(i, 1, "ortografia", "Mann", "«Hombre» es *Mann*, con mayúscula y dos *n*. *Man* es «uno», «la gente»."), true;
    }],

    /* --- el artículo que falta --- */
    ["zum, zur, im, ins", function (x, i, a, b) {
      if (!/^(?:zu|in|mit)$/.test(a) || x.C(i) && !x.ini(i) || !x.C(i + 1) || !x.suelto(i + 1) || x.w(i - 1) === b || a === "mit" && x.C(i - 1) || !x.punto(i + 2) && !/^(?:gehen|gehe|gegangen|fahren|fahre|gefahren|kommen|gekommen|ist|bin)$/.test(x.w(i + 2))) return;
      if (a === "zu" && /^(?:arzt|bahnhof|supermarkt|flughafen|strand|friseur|zahnarzt|bäcker|unterricht|kurs)$/.test(b)) return x.marca(i, 1, "articulo", "zum", "Falta el artículo: *zu* + *dem* se juntan en *zum*."), true;
      if (a === "zu" && /^(?:schule|post|bank|uni|universität|apotheke|haltestelle)$/.test(b)) return x.marca(i, 1, "articulo", "zur", "Falta el artículo: *zu* + *der* se juntan en *zur*."), true;
      if (a === "in" && /^(?:kino|park|supermarkt|restaurant|büro|garten|zentrum|krankenhaus|museum|theater|hotel)$/.test(b)) return x.marca(i, 1, "articulo", /^(?:park|supermarkt|garten)$/.test(b) ? "im / in den" : "im / ins", "Falta el artículo: *im* si estás ahí, *" + (/^(?:park|supermarkt|garten)$/.test(b) ? "in den" : "ins") + "* si vas."), true;
      if (a === "in" && /^(?:schule|stadt|küche|kirche|bibliothek|universität|bank)$/.test(b)) return x.marca(i, 1, "articulo", "in der / in die", "Falta el artículo: *in der* si estás ahí, *in die* si vas."), true;
      if (a === "mit" && /^(?:auto|bus|zug|fahrrad|taxi|flugzeug|schiff)$/.test(b) && x.hay(x.desde(i), x.hasta(i), /^(?:fahre|fährst|fährt|fahren|gefahren|komme|kommst|kommt|kommen|reise|reisen|fliege)$/)) return x.marca(i, 1, "articulo", "mit dem", "El medio en que viajás lleva artículo: *mit dem " + x.o(i + 1) + "*."), true;
    }],
    ["einen Hund, con artículo", function (x, i, a, b) {
      var k = SUJ.test(b) ? i + 2 : i + 1, g = x.G[x.w(k)], n = x.w(k);
      if (!x.C(k) || !x.fin(k + 1) || !x.punto(k + 1) || !x.suelto(k) || !x.tk[k + 1]) return;
      if (/^(?:habe|hast|hat|haben|brauche|brauchst|kaufe|suche|möchte|will)$/.test(a) && (SUJ.test(b) || SUJ.test(x.w(i - 1))) && /^(?:hund|katze|auto|haus|wohnung|bruder|schwester|fahrrad|handy|tisch|stuhl|lampe|tasche|buch|garten|hemd|jacke|idee|frage|freundin)$/.test(n)) return x.marca(k, 1, "articulo", { m: "einen ", f: "eine ", n: "ein " }[g] + x.o(k), "Una cosa que se puede contar no va sola: hace falta *ein, eine, einen* (o *kein*)."), true;
      if (/^(?:ist|war)$/.test(a) && /^(?:das|hier)$/.test(x.w(i - 1)) && x.ini(i - 1) && /^(?:hund|katze|auto|haus|tisch|stuhl|lampe|tasche|fahrrad|handy|computer|schlüssel|buch|stadt|problem)$/.test(n)) return x.marca(k, 1, "articulo", { m: "ein ", f: "eine ", n: "ein " }[g] + x.o(k), "Falta el artículo: *das ist " + { m: "ein ", f: "eine ", n: "ein " }[g] + x.o(k) + "*."), true;
    }],
    ["soy profesor, sin ein", function (x, i, a, b) {
      if (!/^(?:ein|eine)$/.test(b) || !/^(?:bin|bist)$/.test(a) || !/^(?:lehrer|lehrerin|arzt|ärztin|student|studentin|kellner|kellnerin|ingenieur|ingenieurin|koch|köchin|journalist|journalistin|verkäufer|verkäuferin|architekt|architektin|anwalt|anwältin)$/.test(x.w(i + 2)) || !x.C(i + 2) || !x.punto(i + 3) || !/^(?:ich|du)$/.test(x.w(i - 1))) return;
      return x.marca(i + 1, 2, "articulo", x.o(i + 2), "Para decir qué hacés, la profesión va sola, como en castellano: *ich bin " + x.o(i + 2) + "*.", true), true;
    }],
    ["cada día: jeden Tag", function (x, i, a, b) {
      if (/^(?:jeder|letzter|nächster)$/.test(a) && /^(?:tag|morgen|abend|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|sommer|winter|monat)$/.test(b) && x.C(i + 1) && (x.ini(i) && x.v(i + 2) && SUJ.test(x.w(i + 3)) && x.w(i + 3) !== "es" || !x.ini(i) && (x.w(i - 1) === "ich" || x.w(i - 1) === "wir" || /^(?:ich|wir)$/.test(x.w(i - 2))) && x.fin(i + 2) && x.w(i - 1) !== "wie")) return x.marca(i, 1, "caso", como(x.o(i), a.slice(0, -1) + "n"), "Cuando dice «cuándo», va *" + a.slice(0, -1) + "n*: *" + a.slice(0, -1) + "n " + x.o(i + 1) + "*."), true;
      if (a === "der" && b === "ganze" && x.w(i + 2) === "tag" && !x.pre(i) && x.hay(x.desde(i), i, /^(?:ich|wir|du|er)$/) && x.hay(x.desde(i), i, /^(?:arbeite|arbeitet|arbeiten|schlafe|lerne|lernt|habe|bin|spiele|spielen|bleibe)$/)) return x.marca(i, 2, "caso", "den ganzen", "Cuánto dura algo va con *den*: *den ganzen Tag*."), true;
    }],

    /* --- zu --- */
    ["zu que sobra", function (x, i, a, b) {
      if (a !== "zu" || !INF[b] || x.C(i + 1) || !x.fin(i + 2) || x.pre(i)) return;
      for (var k = i - 1; k >= x.desde(i); k--) { if (MODAL[x.w(k)] && !(x.C(k) && !x.ini(k))) break; if (!/^(?:ich|du|er|sie|wir|man|es|nicht|heute|morgen|jetzt|gut|hier|auch|gern|gerne|bitte|lange|früh|spät)$/.test(x.w(k))) return; }
      if (k < x.desde(i) || !x.pre(k) && !x.pre(k - 1) && !x.pre(k - 2) || INF[x.w(k - 1)] || /^(?:essen|trinken)$/.test(b) && !x.hay(k, i, /^nicht$/) || x.hay(x.desde(i), k, /^(?:was|warum|weil|der|die|das|dass|wenn|wo)$/)) return;
      if (k < x.desde(i) || x.w(k) === "gut" || x.hay(k, i, /^(?:gut)$/) && !/^(?:schwimmen|kochen|tanzen|singen|spielen|sprechen)$/.test(b)) return;
      if (x.fin(i + 2) && x.tk[i + 2] && x.tk[i + 2].p === "," && x.w(i + 3) === "um") return;
      return x.marca(i, 2, "sobrante", x.o(i + 1), "Con *können, müssen, wollen, möchten…* el otro verbo va solo, sin *zu*."), true;
    }],
    ["zu que falta", function (x, i, a, b) {
      var k = -1, u, j;
      if (/^(?:versuche|versuchst|versucht|vergessen|angefangen|beginne)$/.test(a) && !x.C(i) && (!/^(?:vergessen|angefangen)$/.test(a) || x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben)$/))) k = i + 1;
      else if (/^(?:lust|zeit)$/.test(a) && x.C(i) && /^(?:habe|hast|hat|haben|keine|viel|genug|mehr|noch|ich|du)$/.test(x.w(i - 1)) && x.hay(x.desde(i), i, /^(?:habe|hast|hat|haben)$/)) k = i + 1;
      else if (/^(?:wichtig|schwer|leicht|möglich|schwierig|gesund|schön|verboten|besser)$/.test(a) && !x.C(i) && x.w(i - 1) && /^(?:ist|es|sehr|nicht)$/.test(x.w(i - 1)) && x.hay(x.desde(i), i, /^es$/)) k = i + 1;
      if (k < 0 || !x.tk[k]) return;
      if (x.tk[k].p === ",") k++; else if (x.fin(k) || /^(?:wichtig|schwer|leicht|möglich|schwierig|gesund|schön|verboten|besser)$/.test(a)) return;
      if (x.fin(k)) return;
      u = x.hasta(k) - 1;
      if (PARTS[x.w(u)] || MODAL[x.w(u)] || /^(?:zum|genug)$/.test(x.w(k)) || /^(?:machen|lassen)$/.test(x.w(u)) && u === k || x.hay(x.desde(i), i, /^(?:sollte|solltest|sollten|könnte|könnten|kann|kannst|werden|können|müssen|musst|dürfen|nie|konnte|wollte|will|wurde)$/)) return;
      if (u - k > 5 || !INF[x.w(u)] || x.C(u) || !x.punto(u + 1) || /^(?:sein|werden|haben|lassen|leben|essen)$/.test(x.w(u)) && u === k && x.tk[k - 1].p !== ",") return;
      if (/^(?:dass|wenn|ob|wie|was|wo|weil|als|um|sie|wir|und|die|wer|warum)$/.test(x.w(k)) && !(x.w(k) === "die" && !x.C(k + 1) === false)) return;
      for (j = k; j < u; j++) if (/^(?:zu|und|oder|dass|wir|sie|\p{L}+zu\p{L}+en)$/u.test(x.w(j)) || x.v(j) && x.w(j) !== "gut" && !/^(?:meine|deine|essen)$/.test(x.w(j))) return;
      if (MODAL[x.w(x.desde(i))] || x.hay(x.desde(i), i, /^(?:kann|will|muss|möchte|soll|werde|wird|würde)$/)) return;
      return x.marca(u, 1, "faltante", !CONJ[x.w(u)] && PREFI.test(x.w(u)) ? PREFI.exec(x.w(u))[0] + "zu" + x.w(u).slice(PREFI.exec(x.w(u))[0].length) : "zu " + x.o(u), "Detrás de *" + x.o(i) + "* el otro verbo lleva *zu*. Sin *zu* va solo con *können, müssen, wollen…*."), true;
    }],
    ["para hacer algo: um … zu", function (x, i, a, b) {
      if (a !== "für" && a !== "ohne" || x.C(i + 1) || x.fin(i + 1) || /^(?:da|wo)$/.test(x.w(x.desde(i))) || x.hay(x.desde(i), i, /^da$/)) return;
      if (a === "für" && b === "zu" && INF[x.w(i + 2)] && !x.C(i + 2) && /^\S+\s+$/.test(x.text.slice(x.tk[i].at, x.tk[i + 1].at))) return x.marca(i, 3, "espanol", como(x.o(i), "um") + " … zu " + x.o(i + 2), "«Para» delante de un verbo es *um … zu*: *um Deutsch zu lernen*. *Für* va con cosas y personas."), true;
      if (a === "für" && INF[b] && !det(b) && (x.fin(i + 2) || x.C(i + 2) && x.fin(i + 3)) && !/^(?:sein|sieben)$/.test(b)) return x.marca(i, 2, "espanol", como(x.o(i), "um") + " … zu " + x.o(i + 1), "«Para» delante de un verbo es *um … zu*: *um Deutsch zu lernen*. *Für* va con cosas y personas."), true;
      if (a === "ohne" && INF[b] && x.fin(i + 2) && !/^(?:sein|sie)$/.test(b)) return x.marca(i, 2, "faltante", x.o(i) + " zu " + x.o(i + 1), "«Sin» hacer algo es *ohne … zu*."), true;
    }],

    /* --- la coma --- */
    ["coma antes de la subordinada", function (x, i, a, b) {
      var pr = x.w(i - 1);
      if (!/^(?:weil|dass|obwohl|ob)$/.test(a) || x.C(i) || x.pre(i) || !pr || x.tk[i].cita || ANTES_COMA.test(pr) || /^(?:da|hier|wo)\p{L}+$/u.test(pr) && !/^(?:das|damals|dabei)$/.test(pr)) return;
      if (a === "dass" && /^(?:dann|nicht)$/.test(b)) return;
      if (a === "ob" && !(SUJP.test(b) || /^(?:der|die|das|mein|meine|wir|ihr)$/.test(b) && V[x.w(x.hasta(i) - 1)]) || a === "ob" && x.C(i - 1)) return;
      if (a === "dass" && !(V[pr] || PARTS[pr] || INF[pr] || ADJ[pr] || x.C(i - 1) || /^(?:mir|dir|mich|dich|uns|ihm|ihr|froh|schade|klar|sagt|sagte|es)$/.test(pr)) || x.C(i - 1) && a === "dass" && x.pre(i - 1)) return;
      if (a !== "dass" && a !== "ob" && x.pre(i - 1) || x.hasta(i) < i + 3) return;
      return x.marca(i - 1, 2, "puntuacion", x.o(i - 1) + ", " + x.o(i), "Delante de *" + a + "* va siempre coma, aunque al hablar no haya pausa."), true;
    }],
    ["coma antes de aber, sondern, denn", function (x, i, a, b) {
      if (!/^(?:sondern|aber|denn)$/.test(a) || x.C(i) || x.pre(i) || x.tk[i].cita || !x.suelto(i) || !x.suelto(i - 1)) return;
      if (a === "sondern") { if (V[x.w(i + 1)] && x.fin(i + 2) || !x.hay(x.desde(i), i, /^(?:nicht|kein|keine|keinen|keinem|keiner|nie)$/)) return; }
      else if (!/^(?:ich|du|er|wir|sie|es)$/.test(b) || !persona(x, i + 2, b) || x.fin(i + 2) || !(function () { for (var q = x.desde(i); q < i; q++) if (x.v(q) && !(INF[x.w(q)])) return true; return false; })() || i - x.desde(i) < 3 || W.test(x.w(x.desde(i))) || /^(?:jetzt|nun|da|hier|dann|wenn|als|weil|dass|ob|sei|heute|dort|wo|was|wer|wie|noch|mehr|vielleicht|leider|und|es|gerade)$/.test(x.w(i - 1)) || V[x.w(i - 1)] && a === "denn" || x.pregunta(i) || CAB.test(x.w(x.desde(i))) || V[x.w(i - 1)] && x.v(i - 1) && !INF[x.w(i - 1)] && !PARTS[x.w(i - 1)] && i - x.desde(i) < 3) return;
      return x.marca(i - 1, 2, "puntuacion", x.o(i - 1) + ", " + x.o(i), "Delante de *" + a + "* va coma" + (a === "aber" || a === "denn" ? " cuando empieza otra oración, con su propio verbo." : ".")), true;
    }],
    ["coma que sobra", function (x, i, a, b) {
      if (!x.ini(i) || !x.tk[i + 1]) return;
      var k = /^(?:heute|gestern|morgen|dann|danach|deshalb|jetzt|trotzdem|später|deswegen)$/.test(a) ? i + 1 : /^(?:am|im)$/.test(a) && x.C(i + 1) && x.G[b] ? i + 2 : 0;
      if (!k || !x.tk[k] || x.tk[k].p !== "," || !x.v(k + 1) || x.C(k + 1) || !SUJP.test(x.w(k + 2)) || x.pregunta(i) || !x.punto(x.hasta(k + 1)) || x.fin(k + 3) || /^(?:sagte|sagt|meinte|glaube|denke|hoffe|finde|dachte|rief|wenn)$/.test(x.w(k + 1))) return;
      return x.marca(k - 1, 2, "puntuacion", x.o(k - 1), "Sin coma: lo que ponés al principio no se separa del verbo.", false), true;
    }],

    /* --- el tiempo --- */
    ["si tuviera: hätte, wäre", function (x, i, a) {
      if (a !== "wenn" || !x.ini(i)) return;
      var k = x.hasta(i), v = { hatte: "hätte", hatten: "hätten", war: "wäre", waren: "wären", konnte: "könnte", konnten: "könnten", habe: "hätte", bin: "wäre", ist: "wäre", hat: "hätte" }[x.w(k - 1)];
      if (!v || !x.tk[k] || x.tk[k].p !== "," || !/^(?:würde|würden|würdest|wäre|wären|hätte|hätten|könnte|könnten|könntest)$/.test(x.w(k + 1)) || PARTS[x.w(k - 2)] || INF[x.w(k - 2)] && !x.C(k - 2) && !/^(?:hatte|war|konnte|waren|hatten)$/.test("") && !/^konnte/.test(x.w(k - 1))) return;
      if (/^(?:habe|bin|ist|hat)$/.test(x.w(k - 1)) && !(/^(?:würde|würden|würdest)$/.test(x.w(k + 1)) && x.w(i + 1) === "ich" && x.w(k + 2) === "ich" && x.w(k - 1) !== "bin")) return;
      return x.marca(k - 1, 1, "konjunktiv", v, "Es algo imaginado, no algo que pasó: las dos partes van en irreal, *wenn ich Zeit hätte, würde ich …*."), true;
    }],
    ["ayer, en pasado", function (x, i, a) {
      if (a !== "gestern" || !x.ini(i) || !/^(?:gehe|mache|arbeite|kaufe|esse|spiele|lerne|sehe|fahre|besuche|koche|trinke|lese)$/.test(x.w(i + 1)) || x.w(i + 2) !== "ich" || !x.punto(x.hasta(i))) return;
      return x.marca(i + 1, 1, "tiempo", null, "Con *gestern* va el pasado: *gestern habe ich …* o *gestern bin ich …*."), true;
    }]
  ];
  var ES = { y: "und", el: null, la: null, los: null, las: null, pero: "aber", con: "mit", muy: "sehr", porque: "weil", "también": "auch", para: "für", cuando: "wenn", como: "wie", yo: "ich", una: "eine", gracias: "danke", que: "dass", por: null, "más": "mehr", hay: "es gibt", soy: "bin", tengo: "habe", mucho: "viel", muchas: "viele", hola: "hallo", pues: null, esta: null, "está": "ist", bueno: "gut", trabajo: "Arbeit", siempre: "immer", ahora: "jetzt", hoy: "heute" };
  var NOMI = { mir: "ich", mich: "ich", dir: "du", dich: "du", ihm: "er", ihn: "er" };
  var NUMTODO = /^(?:\d{1,2}|\p{L}*(?:zehn|zig|ßig)|elf|zwölf|acht|neun|sieben|sechs|fünf|vier|drei|zwei)$/u;
  var DEMO = /^(?:der|den|dem|ein|einen|einem|mein|meinen|die|eine|meine|einer|meiner)$/;
  // delante de weil, dass, ob: las palabras que se pegan a la subordinada y corren la coma, o la sacan
  var ANTES_COMA = /^(?:und|oder|aber|sondern|denn|auch|nur|so|als|erst|selbst|besonders|gerade|vor|allem|sogar|bis|ohne|außer|anstatt|statt|nicht|wie|weder|noch|zwar|insbesondere|immer|nachdem|kurz|lange|jahre|tage|wochen|monate|stunden|minuten|egal|vielleicht|gleich|entweder|was|wer|wo|sowie|etwa|zumal|vorausgesetzt|einzig|ferner|gleichviel|einfach|kaum|eben|bloß|allein|schon|nämlich|teils|vermutlich|wahrscheinlich|hauptsächlich|vorwiegend|wohl|doch|ja|nein|bzw|beziehungsweise|angenommen|gesetzt|ausgenommen|abgesehen|im|fall|falls|dass|ob|weil|also|zumindest|wenigstens|höchstens|genau|vielmehr|je|desto|er|der|die|das|zu|zum|zur)$/;
  // verbos con la preposición calcada: [el verbo, lo que se pone, lo que va, condición, hasta dónde mirar, cómo se llama]
  function pronAca(x, i, k) { return /^(?:mich|dich|ihn|sie|uns|euch|meine|meinen|deine|deinen)$/.test(x.w(k + 1)); }
  function conSe(x, i, k) { var p = { mich: "ich", dich: "du", uns: "wir", sich: "" }[x.w(i + 1)]; return p === "" ? /^(?:er|sie|man)$/.test(x.w(i - 1)) || x.C(i - 1) && !x.pre(i) : !!p && x.w(i - 1) === p || p !== undefined && p === x.w(i + 1 - 0) || SUJ.test(x.w(i + 1)) && /^(?:mich|dich|uns|sich)$/.test(x.w(i + 2)); }
  var VPREP = [
    [/^(?:warte|wartest|wartet|warten|gewartet)$/, /^für$/, "auf", function (x, i, k) { return !/^(?:heute|jetzt|immer)$/.test(x.w(k + 1)) && !/^(?:weile|moment|zeit|stunde|minuten|stunden|tag|jahre)$/.test(x.w(k + 2)); }, 4, "warten"],
    [/^(?:denke|denkst|denkt|denken|gedacht|denk)$/, /^in$/, "an", pronAca, 4, "denken"],
    [/^(?:träume|träumst|träumt|träumen|geträumt)$/, /^mit$/, "von", function (x, i, k) { return !/^(?:offenen|geschlossenen|offene|einem|einer)$/.test(x.w(k + 1)); }, 4, "träumen"],
    [/^(?:interessiere|interessierst|interessiert|interessieren)$/, /^(?:an|in|über)$/, "für", function (x, i, k) { return conSe(x, i, k) && k > i + 1 && !/^(?:der|erster|letzter)$/.test(x.w(k + 1)) || conSe(x, i, k) && x.w(k) === "an"; }, 5, "sich interessieren"],
    [/^(?:erinnere|erinnerst|erinnert|erinnern)$/, /^(?:von|über|auf)$/, "an", function (x, i, k) { return conSe(x, i, k); }, 5, "sich erinnern"],
    [/^(?:verliebt|verliebe|verlieben)$/, /^(?:von|mit)$/, "in", function (x, i) { return !x.hay(x.desde(i), x.hasta(i), /^(?:gesprochen|spricht|sprach|erzählt|erzählte|redet|geredet|schwärmt|geschwärmt)$/); }, 3, "verliebt"],
    [/^(?:hängt|hängen)$/, /^(?:an|auf)$/, "von", function (x, i, k) { return x.w(x.hasta(i) - 1) === "ab" && k === i + 1; }, 4, "abhängen"],
    [/^(?:glaube|glaubst|glaubt)$/, /^in$/, "an", function (x, i, k) { return /^(?:gott|dich|mich|den|die)$/.test(x.w(k + 1)) && (x.fin(k + 2) || x.C(k + 2) && x.fin(k + 3)); }, 3, "glauben"],
    [/^(?:bitte|bittet|bittest|bitten)$/, /^für$/, "um", function (x, i, k) { return /^(?:hilfe|entschuldigung|verzeihung|rat|geduld)$/.test(x.w(k + 1)) && (/^(?:dich|sie|euch|ihn)$/.test(x.w(k - 1)) || x.w(i - 1) === "ich"); }, 4, "bitten"],
    [/^(?:kümmere|kümmerst|kümmert|kümmern)$/, /^(?:für|von|über|an|mit)$/, "um", function (x, i, k) { return conSe(x, i, k); }, 5, "sich kümmern"],
    [/^(?:konzentriere|konzentrierst|konzentriert|konzentrieren)$/, /^(?:in|an|mit|für)$/, "auf", function (x, i, k) { return conSe(x, i, k) && k <= i + 2 && !(x.w(k) === "in" && x.w(k + 1) === "der"); }, 5, "sich konzentrieren"],
    [/^(?:gewöhne|gewöhnst|gewöhnt|gewöhnen)$/, /^(?:zu|mit|in)$/, "an", function (x, i, k) { return conSe(x, i, k) && !!det(x.w(k + 1)); }, 5, "sich gewöhnen"],
    [/^(?:nehme|nimmst|nimmt|nehmen)$/, /^(?:in|bei|zu)$/, "an", function (x, i, k) { return x.w(x.hasta(i) - 1) === "teil" && !x.hay(i, x.hasta(i), /^(?:an|am|daran)$/); }, 5, "teilnehmen"]
  ];
  // en minúscula también son otra palabra: un verbo, un adverbio, un adjetivo
  var KONJ1 = /^(?:sei|seien|seiest|könne|müsse|wolle|solle|dürfe|möge|werde|habe)$/;
  // nombres: ahí el artículo y las terminaciones no siguen el género de la lista del curso
  var NOMBRE = /^(?:strasse|maria|marie|anna|tom|lena|paul|eva|jonas|peter|hans|klaus|ann|toni|weber|klein|braun|müller|schmidt|roma|berlin|wien|mary|john|gott)$/;
  var MINUS = set("riss zwang fischen nerven stille spitze betrug elend vorgehen vermögen reifen anrufe französisch deutsch englisch nachkommen lehre spinnen vergnügen schimpfen zehnte eintritt pflege braut fass alters schritten mittagessen kreuzen dreh schrei schrecken schlag vergleich posten fische fülle summe haushalten tränen orten gnade faden abendessen weile sitz riesen pfiffen nerv medium listen hochdeutsch ding daten betrieb zustand ärger wand sonne nähe punkt schule schatten wein service job ferne grüße bezug versuch spiel preis pflanze unterschied widerstand schwächen lauf spalten grenzen mangels tagen strecke schere feind ernte wunde schal messe lokal licht knien durchschnitt chat blick anschreiben wüste wunder spinne herzog gründe besuch beitritt bau aufstieg zweifel strafe seiten schulen schein rat quellen presse mühe ehre betten bescheid aussage ausdrücke anfragen zimmern zeuge vereine spalte schnupfen sack reue rad quatsch plan nichte masse knie form druck feier fall blättern bauern arten anstieg anrede angaben ende beginn tod ziel tipp krieg kraft zeit angst glas stück mitte schweizer namens nachmittags vormittags mittags viertel abend morgen mittag nachmittag vormittag nacht wiedersehen unternehmen voraus verhalten griff gewissen armen positive dank baden jenseits versehen sorge schritt folge steuern rate laden grad ach lüge ideal dusche versagen schulden rücken regen misstrauen klage blasen zahl original not haut formen ferner bremsen zusammenleben zeugen weck schlaf rahmen proben pfeife lokale flucht decke bergen");

  /* Sin la coma entre dos oraciones, lo que mira la oración entera (el
     auxiliar, el verbo al final) junta las dos y puede decir un disparate:
     ahí se calla.  La coma la marca su propia regla. */
  var DEPENDEN = set("verbo_al_final participio_al_final infinitivo_al_final haben_por_sein sein_por_haben el_segundo_verbo_no_se_conjuga zu_que_falta zu_que_sobra " +
    "verbo_segundo verbo_segundo_tras_la_subordinada denn_no_manda_el_verbo_al_final worden,_no_geworden si_tuviera:_hätte,_wäre ob,_dass_y_el_verbo_pegado la_relativa_con_el_verbo_al_final");
  var JUNTA = /^(?:weil|dass|ob|wenn|obwohl|denn|bevor|nachdem|sobald|solange|falls|sodass|damit|bis|seit|während|als|wo|wohin|woher|warum|wann|wie|was|wer)$/;
  function sinComa(x, i) {
    var a = x.desde(i), z = x.hasta(i), k, w, verbos = 0, junta = false, sujetos = 0, y = false;
    for (k = a; k < z; k++) {
      w = x.w(k);
      if (JUNTA.test(w)) junta = true;
      if (/^(?:und|oder|aber|sondern)$/.test(w)) y = true;
      if (/^(?:ich|du|er|wir|man)$/.test(w)) sujetos++;
      if ((x.v(k) || x.ini(k) && V[w] || /^(?:nimm|gib|ruf|geh|komm|sag|schreib|mach|frag|bring|hol|lies|sieh|iss|fahr|bleib|warte|wärst)$/.test(w)) && (!INF[w] || MODAL[w]) && !/^(?:meine|liebe|sein|weiße)$/.test(w) && !det(w)) verbos++;
    }
    return verbos >= 2 && (junta || sujetos >= 2 && !y);
  }

  function reglas(c) {
    var x = mirador(c), n, i;
    for (i = 0; i < x.tk.length; i++) {
      if (!x.w(i)) continue;
      for (n = 0; n < REGLAS.length; n++) {
        if (DEPENDEN[REGLAS[n][0].replace(/ /g, "_")] && sinComa(x, i)) continue;
        if (REGLAS[n][1](x, i, x.w(i), x.w(i + 1)) === true) break;
      }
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
