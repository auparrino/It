/*
 * Cadenas de casos: una historia mínima donde el mismo grupo vuelve en
 * distintos casos (entre *asteriscos*).  Lo que se practica es la forma: el
 * que aprende ya sabe qué función cumple cada palabra (Kolioussi 2005).
 *
 * { id, week, t: el grupo, es: castellano, f: sus formas, text, why: por qué
 * en cada lugar, en orden; gloss: las palabras que su semana no enseñó }.
 * Lo controla tools/lib/check_expediente.js.
 */
(function (root) {
  "use strict";

  root.CADENA_DATA = [
    { id: "cd-01", week: 5, t: "der Hund", es: "el perro / un perro", f: ["der Hund", "den Hund", "ein Hund", "einen Hund"],
      text: "Frau Klein hat eine Katze und *einen Hund* (un perro). Aber heute ist *der Hund* (el perro) nicht da. Sie sucht *den Hund* (el perro) im Haus und im Café. Im Café sitzt ein Mann und trinkt Tee. «Ist hier *ein Hund* (un perro)?», fragt Frau Klein. «Ja», sagt der Mann, «hier ist *der Hund* (el perro). Ich möchte *den Hund* (el perro) kaufen. Was kostet er?»",
      gloss: { "Aber": "pero", "nicht da": "no está", "sitzt": "está sentado", "sagt": "dice" },
      why: ["«un», y es lo que ella tiene: objeto", "«el», y es el que no está: sujeto", "«el», y es lo que ella busca: objeto", "«un», y con *ist* no hay objeto: sujeto", "«el», y con *ist* no hay objeto: sujeto", "«el», y es lo que él quiere comprar: objeto"] },

    { id: "cd-02", week: 13, t: "mein Bruder", es: "mi hermano", f: ["mein Bruder", "meinen Bruder", "meinem Bruder"],
      text: "Morgen hat *mein Bruder* Geburtstag, und ich habe kein Geschenk. Was kann ich *meinem Bruder* schenken? Er hat alles. Meine Mutter kennt *meinen Bruder* gut und sagt: «Kauf ein Buch!» Aber *mein Bruder* liest nicht. Dann habe ich *meinen Bruder* gefragt. «Ich brauche nur Zeit», hat er gesagt. Also habe ich *meinem Bruder* meine Uhr geschenkt.",
      why: ["el que cumple años: sujeto", "a quién le regalo: dativo", "a quién conoce ella: acusativo", "el que no lee: sujeto", "*fragen* pide acusativo", "a quién se la regalé: dativo"] },

    { id: "cd-03", week: 14, t: "der Schrank", es: "el ropero", f: ["der Schrank", "den Schrank", "dem Schrank"],
      text: "Am Samstag sind wir umgezogen. Zuerst haben wir *den Schrank* in die Wohnung gebracht. Jetzt steht *der Schrank* im Flur, denn die Tür vom Schlafzimmer ist zu klein. Die Katze schläft auf *dem Schrank*, und mein Handy liegt hinter *dem Schrank*. Meine Hemden hänge ich trotzdem in *den Schrank*. Heute hat der Vermieter gefragt: «Wem gehört *der Schrank*?» Dem Flur, habe ich gesagt.",
      gloss: { "vom": "del", "Hemden": "camisas" },
      why: ["lo que llevamos: objeto", "el que está parado ahí: sujeto", "dónde duerme: dativo", "dónde está: dativo", "adónde las cuelgo: acusativo", "con *gehören*, la cosa es el sujeto"] },

    { id: "cd-04", week: 15, t: "der alte Mann", es: "el hombre viejo", f: ["der alte Mann", "den alten Mann", "dem alten Mann"],
      text: "Jeden Morgen sitzt *der alte Mann* vor dem Bahnhof. Alle kennen *den alten Mann*, aber niemand spricht mit *dem alten Mann*. Gestern hat ein Mädchen neben *dem alten Mann* gesessen und gefragt: «Was machen Sie hier?» Da hat *der alte Mann* seinen Hut genommen: «Endlich fragt jemand!» Heute suchen alle *den alten Mann*. Er frühstückt mit dem Mädchen im Café.",
      gloss: { "Hut": "sombrero", "Endlich": "por fin" },
      why: ["el que está sentado: sujeto", "a quién conocen: acusativo", "*mit* pide dativo", "dónde se sentó, al lado: dativo", "el que agarra el sombrero: sujeto", "a quién buscan: acusativo"] },

    { id: "cd-05", week: 17, t: "er", es: "él", f: ["er", "ihn", "ihm"],
      text: "Mein Großvater ist neunzig. Heute geht es *ihm* nicht gut, aber zum Arzt will *er* nicht. Der Kopf tut *ihm* weh, und wir haben *ihn* ins Bett gebracht. Am Nachmittag hat *ihn* der Arzt besucht. «Was hat *er* gestern gemacht?», hat der Arzt gefragt. Bis drei Uhr getanzt. Das Fest hat *ihm* sehr gut gefallen.",
      why: ["*es geht* + dativo", "el que no quiere: sujeto", "a quién le duele: dativo", "a quién llevamos: acusativo", "a quién visitó: acusativo; *der Arzt* es el sujeto", "el que hizo algo: sujeto", "*gefallen* pide dativo"] },

    { id: "cd-06", week: 19, t: "ein guter Freund", es: "un buen amigo", f: ["ein guter Freund", "einen guten Freund", "einem guten Freund"],
      text: "Ich habe viele Kollegen, aber nur *einen guten Freund*. Wenn du *einen guten Freund* hast, brauchst du keinen Arzt. Natürlich sagt dir *ein guter Freund* auch, dass du nicht recht hast. Und mit *einem guten Freund* musst du nicht immer sprechen: Ihr könnt auch ruhig sein. Das habe ich gestern *einem guten Freund* erklärt, zwei Stunden lang. Er hat gesagt: «Jetzt möchte *ein guter Freund* bitte ruhig sein.»",
      gloss: { "erklärt": "explicado", "Natürlich": "por supuesto" },
      why: ["lo que tengo: objeto", "lo que tenés: objeto", "el que te lo dice: sujeto", "*mit* pide dativo", "a quién se lo expliqué: dativo", "el que quiere: sujeto"] },

    { id: "cd-07", week: 20, t: "dieser Brief", es: "esta carta", f: ["dieser Brief", "diesen Brief", "diesem Brief"],
      text: "Heute ist *dieser Brief* gekommen. Auf *diesem Brief* steht mein Name, aber ich kenne die Adresse nicht. Wer hat *diesen Brief* geschrieben? Ich bin mit *diesem Brief* zur Post gegangen. «Ich kenne *diesen Brief*», hat die Frau am Schalter gesagt. «Er kommt jedes Jahr zurück, seit 1989.» Also habe ich ihn aufgemacht. In *diesem Brief* stehen nur vier Wörter: «Bist du noch da?»",
      gloss: { "Adresse": "dirección", "Wörter": "palabras" },
      why: ["la que llegó: sujeto", "dónde está el nombre: dativo", "lo que alguien escribió: objeto", "*mit* pide dativo", "lo que ella conoce: objeto", "dónde están las palabras: dativo"] },

    { id: "cd-08", week: 22, t: "der Nachbar", es: "el vecino", f: ["der Nachbar", "den Nachbarn", "dem Nachbarn"],
      text: "Jede Nacht geht *der Nachbar* über meinem Kopf hin und her. Ich ärgere mich über *den Nachbarn* und spreche mit der Vermieterin. «Über *den Nachbarn*? Oben wohnt seit Jahren niemand», sagt sie. Also schreibe ich *dem Nachbarn* einen Brief und lege ihn oben vor die Tür. In der Nacht träume ich von *dem Nachbarn*. Am Morgen liegt eine Antwort auf dem Boden. Es tut *dem Nachbarn* sehr leid: Er trägt ab heute keine Schuhe mehr.",
      why: ["el que camina: sujeto", "*sich ärgern über* + acusativo", "*sprechen über* + acusativo", "a quién le escribo: dativo, con *-n*", "*träumen von* + dativo", "*es tut … leid* + dativo"] },

    { id: "cd-09", week: 26, t: "der", es: "que, a quien, cuyo", f: ["der", "den", "dem", "dessen"],
      text: "Das ist die Geschichte von einem Mann, *der* nie Nein sagen konnte. Er war ein Mann, *den* jeder um Hilfe bat und *dem* nie jemand half. Ein Mann, *dessen* Telefon auch nachts klingelte und auf *den* alle warteten. Eines Tages bekam er einen Brief, in *dem* nur ein Wort stand: «Nein.» Es war der erste Brief, *den* er an sich selbst schrieb.",
      gloss: { "bat": "pedía", "half": "ayudaba", "klingelte": "sonaba", "Wort": "palabra", "an sich selbst": "a sí mismo" },
      why: ["él no podía: sujeto", "a él le pedían, *bitten* + acusativo", "a él nadie lo ayudaba: *helfen* + dativo", "el teléfono de él, «cuyo»: genitivo", "*warten auf* + acusativo", "dónde estaba la palabra: dativo", "lo que escribió: acusativo"] },

    { id: "cd-10", week: 28, t: "ein junger Mann", es: "un hombre joven", f: ["ein junger Mann", "einen jungen Mann", "einem jungen Mann", "eines jungen Mannes"],
      text: "1923 kam *ein junger Mann* ohne Koffer nach Buenos Aires. In den Hotels gab man *einem jungen Mann* ohne Geld kein Zimmer. Nur eine alte Frau stellte keine Fragen: Sie hatte im Krieg *einen jungen Mann* verloren. Er blieb vierzig Jahre bei ihr. Nachdem sie gestorben war, fand er in der Küche das Foto *eines jungen Mannes*. Hinten stand: «Wenn *ein junger Mann* ohne Koffer kommt, mach ihm die Tür auf.»",
      why: ["el que llegó: sujeto", "a quién no le daban: dativo", "a quién perdió: acusativo", "de quién es la foto: genitivo, con *-es*", "el que viene: sujeto"] },

    { id: "cd-11", week: 33, t: "der verlorene Sohn", es: "el hijo pródigo («perdido»)", f: ["der verlorene Sohn", "den verlorenen Sohn", "dem verlorenen Sohn", "des verlorenen Sohnes"],
      text: "Fast jeder kennt die Geschichte *des verlorenen Sohnes*. Er gibt sein ganzes Geld aus und kommt arm zurück. Der Vater sieht *den verlorenen Sohn* schon von Weitem, freut sich und schenkt *dem verlorenen Sohn* ein Fest. Nur der Bruder, der immer gearbeitet hat, bleibt draußen. Wegen *des verlorenen Sohnes* hat man vergessen, ihn zu rufen. Warum bekommt *der verlorene Sohn* alles? Vielleicht ist an diesem Abend der Bruder *der verlorene Sohn* geworden.",
      why: ["la historia de quién: genitivo", "a quién ve: acusativo", "a quién le regala la fiesta: dativo", "*wegen* + genitivo", "el que recibe todo, con *bekommen*: sujeto", "con *werden*, igual que con *sein*: nominativo"] },

    { id: "cd-12", week: 35, t: "der Zeuge", es: "el testigo", f: ["der Zeuge", "den Zeugen", "dem Zeugen", "des Zeugen"],
      text: "Nur *der Zeuge* hat das Auto gesehen. Der Richter fragt *den Zeugen*, welche Farbe es gehabt habe. Es sei blau gewesen, antwortet er. Dann zeigt man *dem Zeugen* ein Foto. «Genau, das blaue Auto!», ruft er. Auf dem Foto ist ein rotes Auto. Die Aussage *des Zeugen* ist jetzt nicht mehr viel wert. Man dankt *dem Zeugen* und sagt, er solle durch die blaue Tür hinausgehen. Da bleibt *der Zeuge* stehen: Vor ihm sind zwei Türen, eine rote und eine blaue.",
      gloss: { "Richter": "juez" },
      why: ["el que lo vio: sujeto", "*fragen* + acusativo, con *-n*", "a quién se la muestran: dativo", "la declaración de quién: genitivo, con *-n* y sin *-s*", "*danken* + dativo", "el que se queda parado: sujeto"] },

    { id: "cd-13", week: 38, t: "alte Briefe", es: "cartas viejas", f: ["alte Briefe", "alten Briefen", "alter Briefe"],
      text: "Andere Leute sammeln Briefmarken, ich sammle *alte Briefe*. In *alten Briefen* steht, was in keinem Geschichtsbuch steht: der Preis der Butter, ein Husten, ein Streit unter Geschwistern. Die Sprache *alter Briefe* ist höflich, auch wenn sie lügt. Natürlich sind *alte Briefe* keine wissenschaftlichen Beweise. Aber beim Lesen *alter Briefe* merkt man, dass niemand ahnte, was ein Jahr später passieren würde. Das lernt man nur aus *alten Briefen*.",
      gloss: { "sammle": "junto, colecciono", "wissenschaftlichen": "científicas", "Beweise": "pruebas", "ahnte": "sospechaba, se imaginaba" },
      why: ["lo que junto: acusativo plural", "dónde: dativo plural, con *-n* en los dos", "el lenguaje de qué: genitivo plural, sin artículo *-er*", "con *sind*, sujeto", "la lectura de qué: genitivo plural", "*aus* + dativo plural"] },

    { id: "cd-14", week: 45, t: "Ihr Schreiben", es: "su carta (formal)", f: ["Ihr Schreiben", "Ihrem Schreiben", "Ihres Schreibens"],
      text: "Sehr geehrter Herr K., gestern haben wir *Ihr Schreiben* vom 3. Mai erhalten. In *Ihrem Schreiben* fragen Sie, was Ihnen vorgeworfen wird. Leider kann der Inhalt *Ihres Schreibens* nicht geprüft werden, da *Ihr Schreiben* kein Aktenzeichen trägt. Ein Aktenzeichen erhalten Sie nach Prüfung *Ihres Schreibens*. Bitte legen Sie *Ihrem Schreiben* eine Kopie dieser Antwort bei. Mit freundlichen Grüßen",
      gloss: { "vorgeworfen": "reprocha", "Inhalt": "contenido" },
      why: ["lo que recibimos: acusativo, neutro sin terminación", "dónde: dativo", "el contenido de qué: genitivo, con *-s*", "la que no lleva número: sujeto", "la revisión de qué: genitivo", "a qué se agrega: *beilegen* + dativo"] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
