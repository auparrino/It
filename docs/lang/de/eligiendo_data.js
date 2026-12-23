/*
 * Leer eligiendo, en alemán: los lugares de cada lectura donde se elige la
 * forma (js/eligiendo.js).  Es la gramática de la semana de la lectura, donde
 * la oración a la vista decide.
 *
 *   id de la lectura: [["trozo copiado del texto con la *forma*", "la que compite", "por qué, en una línea"], …]
 */
(function (root) {
  "use strict";
  root.ELIGIENDO_DATA = {
    "w-02": [
      ["*Wer* ist das? Das ist Hannah", "Wo", "Contesta con una persona (*Hannah Arendt*): *wer* = quién. *wo* es dónde."],
      ["*Woher* kommt sie? Sie kommt aus", "Wo", "Con *kommen* preguntás de dónde (la respuesta es *aus Hannover*): *woher*. *wo* es dónde."],
      ["wohnt sie *in* Königsberg", "aus", "*wohnen in* = vivir en. *aus* va con *kommen*: de dónde sos."],
      ["*Wo* wohnt sie jetzt", "Woher", "La respuesta es *In Paris*, un lugar donde está: *wo*."],
      ["1961 *ist sie* in Jerusalem", "sie ist", "El verbo va segundo: si arranca el año, sigue *ist* y recién después *sie*."],
      ["Nein: *er ist* normal", "ist", "En alemán el pronombre no se omite: *er ist normal*, aunque digamos «es normal»."]
    ],
    "w-03": [
      ["Wittenberg ist *keine* große Stadt", "nicht", "Negás «una ciudad», un sustantivo que iría con *eine*: *keine*, no *nicht*."],
      ["*Das* Haus ist alt", "Die", "«La casa», pero *Haus* es neutro: *das Haus*."],
      ["Die Bibel ist *ein* Buch", "eine", "*ein* concuerda con *Buch* (*das*), no con *die Bibel*."],
      ["«Das ist *nicht* gut", "kein", "*gut* es un adjetivo: se niega con *nicht*. *kein* va con sustantivos."],
      ["Jetzt ist *sie* auf Deutsch", "es", "Habla de *die Bibel*: el pronombre sigue al artículo, *die → sie*."]
    ],
    "w-04": [
      ["1796 ist *der* Vater tot", "den", "*Vater* es el sujeto de *ist*: nominativo, *der*. *den* es para el objeto."],
      ["Sie haben *einen* Plan", "ein", "*der Plan* es el objeto de *haben*: en acusativo, *ein* pasa a *einen*."],
      ["machen die Brüder *ein* Buch", "einen", "*das Buch* es neutro: en acusativo no cambia. *einen* es solo para masculinos."],
      ["1838 *beginnen sie* ein", "sie beginnen", "El verbo va segundo: después del año viene *beginnen* y después el sujeto."],
      ["Wilhelm macht *den* Buchstaben D", "der", "La letra es lo que él hace, el objeto: masculino en acusativo, *den*."]
    ],
    "w-05": [
      ["Gutenberg hat *eine* Idee", "einen", "*die Idee* es femenino: en acusativo no cambia. *einen* es solo para masculinos."],
      ["und druckt *ein* Buch", "einen", "*das Buch* es neutro: en acusativo sigue *ein*."],
      ["hat zwei *Spalten*, eine", "Spalte", "Son dos, plural: *die Spalte → zwei Spalten*."],
      ["1455 *verliert Gutenberg* einen", "Gutenberg verliert", "El verbo va segundo: arranca el año, sigue *verliert* y después el sujeto."],
      ["Was *kostet* eine Bibel heute", "kosten", "Preguntás por una sola (*eine Bibel*): *kostet*. *Was kosten…?* es para varias cosas."]
    ],
    "w-06": [
      ["*Um* fünf Uhr ist die Nacht", "Am", "La hora va con *um*: *um fünf Uhr*. *am* es para los días y las partes del día."],
      ["aber er *isst* kein Frühstück", ["ist", "esst"], "*essen* cambia la vocal: *er isst*, con dos eses. *ist* es «es»; *esst* va con *ihr*."],
      ["er *liest* und schreibt", "lest", "*lesen* cambia *e → ie* con *er*: *er liest*. *lest* va con *ihr*."],
      ["und *spricht* dort über", "sprecht", "Sigue siendo Kant: *sprechen* cambia *e → i*, *er spricht*. *sprecht* va con *ihr*."],
      ["*Am* Nachmittag, um halb vier", "Im", "Las partes del día van con *am*: *am Nachmittag*. *im* es para los meses."],
      ["Um zehn Uhr *schläft er*", "er schläft", "Arranca la hora: el verbo sigue segundo y *er* va detrás."]
    ],
    "w-07": [
      ["ein Sonntag *im* April", "am", "Los meses van con *im*: *im April*. *am* es para los días: *am Sonntag*."],
      ["Hier *macht das Volk* die", "das Volk macht", "Arranca *hier*: el verbo va segundo y el sujeto, detrás."],
      ["Aber wer *darf* hier wählen", "dürfen", "*wer* lleva siempre el verbo en singular, aunque sean muchos: *wer darf*."],
      ["Ein Mann kann *den Degen mitbringen*", "mitbringen den Degen", "Con un modal (*kann*), el infinitivo se va al final de todo."],
      ["auf dem Platz, *dürfen* sie nicht wählen", "müssen", "Los hombres no quieren: está prohibido, *nicht dürfen*. *nicht müssen* = no hace falta."],
      ["1990 *muss* das Bundesgericht", "musst", "En los modales, *er/sie/es* no lleva *-t*: *das Gericht muss*. *musst* va con *du*."]
    ],
    "w-08": [
      ["fängt eine Pressekonferenz *an*.", "auf", "El verbo es *anfangen* (empezar): *an-* se separa y va al final."],
      ["und in der DDR *sehen viele* fern", "viele sehen", "*und* no cuenta. Arranca *in der DDR*, así que el verbo va segundo, antes de *viele*."],
      ["Schabowski einen Zettel *vor*: die", "an", "*vorlesen* = leer en voz alta: *liest … vor*, con el prefijo al final."],
      ["Die Soldaten dort haben *keinen* Befehl", ["nicht", "kein"], "*der Befehl* sin artículo se niega con *kein*, y es objeto de *haben*: *keinen*."],
      ["*Um* halb zwölf macht", "Am", "La hora va con *um*: *um halb zwölf* (a las once y media)."],
      ["Harald Jäger das Tor *auf*.", "zu", "La gente pasa y el muro queda abierto: *aufmachen*, abrir. *zumachen* es cerrar."]
    ],
    "w-09": [
      ["*Im* Dezember 1784", "Am", "Los meses van con *im*. *am* es para los días: *am Montag*."],
      ["Für Kant *denken viele* nicht", "viele denken", "Arranca *für Kant*: el verbo va segundo y el sujeto, detrás."],
      ["Frag! *Lies*!", ["Lest", "Liest"], "Le habla a *du*, como en *denk* y *frag*: *du liest → Lies!* *Lest!* es para varios."],
      ["zitiert ihn: «*Räsoniert*, so viel ihr", "Räsonier", "El rey les habla a varios (*ihr wollt*): el imperativo de *ihr* termina en *-t*."],
      ["Und Sie? *Antworten Sie* selbst", ["Antwortet", "Sie antworten"], "Con *Sie*, el imperativo es verbo + *Sie*, en ese orden. *Antwortet!* es para *ihr*."]
    ],
    "w-10": [
      ["*Sein* Haus ist groß", "Ihr", "El dueño es Goethe, un hombre: *sein*. *ihr* es «su» de ella o de ellos."],
      ["*Sein* Garten ist ruhig", "Seinen", "El jardín es el sujeto: nominativo, *sein Garten*. *seinen* es para el objeto."],
      ["es gibt *einen* Tisch", "ein", "*es gibt* lleva acusativo, y *der Tisch* es masculino: *einen*."],
      ["schreibt oft *in* der Nacht", "an", "*am Morgen, am Abend*, pero la noche es la excepción: *in der Nacht*."],
      ["*Seine* Frau Charlotte", "Ihre", "Manda el dueño, y es Schiller: *sein-*. La *-e* la pone *Frau*; «ihre Frau» sería la de ella."],
      ["Heute sind *ihre* Häuser", "seine", "Son las casas de los dos: «su» de ellos es *ihr-*. *seine* sería de uno solo."]
    ],
    "w-11": [
      ["Dann hat er *kein* Geld", "nicht", "*Geld* va sin artículo: un sustantivo así se niega con *kein*."],
      ["1878 hat er *ihre* Vereine", "seine", "Bismarck prohíbe las asociaciones de los socialdemócratas, de ellos: *ihre*."],
      ["Arbeiter haben *die Partei weiter gewählt*", "gewählt die Partei weiter", "En el Perfekt, el participio cierra la oración: el objeto va antes."],
      ["Dann *hat Bismarck* einen", "Bismarck hat", "Arranca *dann*: el auxiliar va segundo y el sujeto, detrás."],
      ["1883 hat *der* Reichstag", "den", "Es el que decide, el sujeto: *der Reichstag*, aunque vaya después del verbo."],
      ["Hat der Plan *funktioniert*", "funktionieren", "Con *hat* va el participio. Los de *-ieren* no llevan *ge-*: *funktioniert*."],
      ["haben weiter *gewonnen*. Aber", "gewinnen", "*haben* + participio: *gewinnen → gewonnen*. El infinitivo va con los modales."]
    ],
    "w-12": [
      ["Die Hanse war *kein* Staat", "nicht", "«No era un Estado»: el sustantivo iría con *ein*, y eso se niega con *kein*."],
      ["Sie *hatte* keinen König", "war", "*keinen* es acusativo, algo que se tiene: *hatte*, el pasado de *haben*."],
      ["Die Kaufleute *sind* weit", "haben", "*reisen* es ir de un lugar a otro: Perfekt con *sein*."],
      ["Aus Bergen *ist* Stockfisch", "hat", "*kommen* va siempre con *sein*, también si lo que llega es una cosa."],
      ["Lüneburg ist *über Lübeck nach Norden gegangen*", "gegangen über Lübeck nach Norden", "El participio va al final de todo, después de los lugares."],
      ["Danach *ist* die Hanse", "hat", "*verschwinden* (desaparecer) es un cambio de estado: Perfekt con *sein*."]
    ],
    "w-13": [
      ["gehören jetzt *seiner* Tochter", "seine", "*gehören* pide dativo: *die Tochter → seiner Tochter*."],
      ["Das gefällt *vielen* Fürsten", "viele", "*gefallen* pide dativo, y en plural es *-en*: *vielen Fürsten*."],
      ["die Ungarn helfen *ihr*, und", "sie", "*helfen* pide dativo: *sie → ihr*. En castellano «la ayudan», en alemán «le»."],
      ["Sie sucht *ihren* Töchtern", "ihre", "Les busca maridos a las hijas: el «a quién» es dativo plural, *ihren Töchtern*."],
      ["Er hat *keinen* Sohn", "kein", "*der Sohn* es el objeto de *haben*: acusativo, *keinen*."],
      ["1774 gibt sie *dem* Land", "das", "Le da algo al país: el «a quién» va en dativo, *das Land → dem Land*."],
      ["nicht nur *den* Reichen", "die", "*gehören* pide dativo; en plural, *die → den*."]
    ],
    "w-14": [
      ["In *die* Paulskirche", "der", "Contesta *wohin?*, adónde van: acusativo, *in die*."],
      ["Vor *die* Wand stellt", "der", "*stellen* = poner: la mesa va hacia ahí (*wohin?*), acusativo."],
      ["und über *den* Tisch hängt", "dem", "*hängt man ein Bild*: lo cuelgan, hay acción hacia un lugar. Acusativo, *den Tisch*."],
      ["Auf *der* Galerie sitzen", "die", "*sitzen* = estar sentado (*wo?*): dativo, *die → der*."],
      ["Und wo *sitzen* die", "setzen", "Pregunta *wo?*, dónde están: *sitzen*. *setzen* es sentar a alguien."],
      ["Am Abend gehen sie *ins* Gasthaus", "im", "Van hacia ahí (*wohin?*): *in das = ins*. *im* sería estar adentro."],
      ["das Parlament *dem* König", "den", "Le quiere dar la corona al rey: el «a quién» va en dativo, *dem König*."]
    ],
    "w-15": [
      ["gefällt *den* konservativen Kollegen", "die", "*gefallen* pide dativo: a los colegas, *den Kollegen*."],
      ["den *engen* Rock und", "enge", "Acusativo masculino: dos marcas, *den … -en*."],
      ["Die Nachbarin sieht das *neue* Kleid", "neuen", "*das Kleid*, neutro: en acusativo sigue con *-e*, *das neue Kleid*."],
      ["Sie kauft den *gleichen* Rock", "gleiche", "Con *den* (acusativo masculino) el adjetivo lleva *-en*."],
      ["Dann gefällt der *reichen* Frau", "reiche", "Este *der* es dativo femenino (*gefallen*): en dativo siempre *-en*."],
      ["sucht die *nächste* Mode", "nächsten", "Femenino singular en acusativo: no cambia nada, *-e*. *-en* sería plural."],
      ["*Welchen* Pullover trägst", "Welcher", "El que se pone algo es *du*; el pulóver es el objeto: *welchen*, como *den*."]
    ],
    "w-16": [
      ["Es ist der *größte* Ausbruch", "größere", "El más grande de toda la historia: superlativo, *-ste*. *der größere* compara solo dos."],
      ["kälter und nasser *als* normal", "wie", "Después de un comparativo (*kälter, nasser*) va *als*."],
      ["dreimal so viel *wie* 1815", "als", "Con *so* + adjetivo va *wie*, también en «tres veces más»: *dreimal so viel wie*."],
      ["kennt die *mächtigsten* Leute", "mächtigste", "*Leute* es plural: después de *die* plural, *-en*."],
      ["Zar Alexander ist *ihr* Bruder", "sein", "El hermano es de Katharina, de ella: *ihr*."],
      ["Die Bauern mit *den* schönsten", "die", "*mit* pide dativo: plural *den … Tieren*."],
      ["aber fast so alt *wie* das", "als", "*so* + adjetivo + *wie*: los dos tienen casi la misma edad. *als* va con *-er*."]
    ],
    "w-17": [
      ["viel mehr Mütter *als* in", "wie", "*mehr* es un comparativo: pide *als*."],
      ["möchten lieber in *die* zweite Klinik", "der", "Quieren ir a esa otra clínica (*wohin?*): acusativo, *in die*."],
      ["Semmelweis fragt *sich*: Was", "ihn", "Se pregunta a sí mismo: *sich*. *ihn* sería a otro."],
      ["bei einer Autopsie *einen* Arzt", "ein", "El estudiante lastima al médico: es el objeto, *einen Arzt*."],
      ["alle sollen *sich* die Hände", "ihnen", "Cada uno las suyas: con *alle*, el reflexivo es *sich*, también en dativo."],
      ["und wasch *dir* die Hände", "dich", "Ya hay un objeto, *die Hände*: el reflexivo pasa a dativo, *dir*."]
    ],
    "w-18": [
      ["der *bekannteste* Philosoph", "bekanntere", "El más conocido de todos: superlativo, *-ste*."],
      ["spricht, *ist der Saal* voll", "der Saal ist", "La subordinada con *wenn* ocupa el primer lugar: después de la coma, el verbo."],
      ["Er meint, *dass* Hegel", "das", "«Opina que…»: la conjunción es *dass*, con doble s, y manda *ist* al final."],
      ["wenn sie beide *vergleichen können*", "können vergleichen", "Con *wenn*, el verbo conjugado (*können*) va al final, detrás del infinitivo."],
      ["keine Vorlesung, *weil* zu", "denn", "*wollen* está al final: eso lo hace *weil*. *denn* no mueve el verbo."],
      ["braucht kein Gehalt, *denn* er", "weil", "*er hat Geld*: el verbo sigue segundo. Con *weil* iría al final."],
      ["Philosophie leben, *sondern* von", "aber", "*nicht … sondern*: corrige lo que se negó. «No de esto, sino de lo otro»."]
    ],
    "w-19": [
      ["wartet ein *junges* Publikum", "junge", "*ein* no muestra el género: lo muestra el adjetivo. *das Publikum → ein junges*."],
      ["suchen einen *neuen* Weg", "neuer", "Es el objeto: con *einen*, el adjetivo lleva *-en*. *neuer* sería el sujeto (*ein neuer Weg*)."],
      ["Ein *junger* Wissenschaftler", "junge", "Detrás de *ein*, el adjetivo toma la *-er* de *der*: *ein junger*. *der junge*, sí."],
      ["aber *festes* Gehalt", "feste", "*ein … Gehalt*: neutro, y *ein* no lo muestra. Lo muestra el adjetivo: *-es*."],
      ["auch mit *guter* Arbeit", "gute", "Sin artículo, el adjetivo toma su terminación: *mit der Arbeit → mit guter Arbeit*."],
      ["Er kann *den* Studenten", "die", "Les enseña algo a los estudiantes: el «a quién» es dativo plural, *den*."],
      ["gibt er einen *einfachen* Rat", "einfacher", "Acusativo masculino, *einen … -en*. *ein einfacher Rat* es el nominativo."]
    ],
    "w-20": [
      ["*Seit* ein paar Monaten ist", "Vor", "Sigue libre ahora (*ist*, presente): *seit*. *vor* es para algo que ya pasó."],
      ["Er wohnt bei *seiner* Schwester", "seine", "*bei* pide siempre dativo: *seine → seiner Schwester*."],
      ["Aber für *die* Polizei", "der", "*für* pide siempre acusativo, y el femenino no cambia: *die*."],
      ["fahren mit ihm *nach* Köpenick", "zu", "A un lugar con nombre propio y sin artículo se va con *nach*."],
      ["mit *einem* falschen Namen", "einen", "*mit* pide siempre dativo: *einem falschen Namen*."],
      ["Tage später findet *ihn* die", "ihm", "La policía lo encuentra: *finden* + acusativo, *ihn*. Y *die Polizei* es el sujeto, aunque vaya después."],
      ["1996 steht vor *dem* Rathaus", "das", "*stehen*: la estatua está ahí, quieta (*wo?*). Dativo."]
    ],
    "w-21": [
      ["*Als* Marie Juchacz ein", "Wenn", "La infancia pasó una sola vez: un período del pasado va con *als*."],
      ["In Preußen *durften* sie nicht", "mussten", "Lo tenían prohibido: *nicht dürfen*. *mussten nicht* = no hacía falta."],
      ["Ihre Familie *wohnte* in Landsberg und hatte", "wohnt", "Sigue *und hatte*: todo está en pasado. Präteritum regular, *-te*."],
      ["Parteien durften, *ging sie* in", "sie ging", "La subordinada ocupa el primer lugar: después de la coma, verbo y sujeto."],
      ["Die Frauen *mussten* der Regierung nicht", "durften", "No era un regalo: no hacía falta agradecer, *nicht müssen*. *durften nicht* = estaba prohibido."],
      ["Damals *saßen* 37 Frauen", "sitzen", "*damals* = en aquel entonces: Präteritum, *sitzen → saß*."],
      ["niemand mehr, *wenn* eine Frau", "als", "Cada vez que pasa, y hoy (*spricht*): *wenn*. *als* es una sola vez en el pasado."]
    ],
    "w-22": [
      ["1930 machte die Fabrik *zu*", "auf", "Después nadie tenía trabajo: la fábrica cerró, *zumachen*. *aufmachen* es abrir."],
      ["interessierten sich *für* eine", "über", "El verbo elige: *sich interessieren für* + acusativo."],
      ["Kümmern sie sich mehr *um* Politik", "für", "*sich kümmern um* = ocuparse de. La preposición es *um*, fija."],
      ["mit nach Hause *wie* früher", "als", "*halb so viele … wie*: con *so* va *wie*, aunque sean menos. *als* va con *-er*."],
      ["und achteten auf *die* Dorfstraße", "der", "*achten auf* pide acusativo, aunque no haya movimiento."],
      ["*Worauf* warteten sie", "Woran", "*warten auf*: para preguntar por una cosa, *wo + r + auf*. *woran* es de *denken an*."],
      ["Es erinnert uns *daran*, dass", "davon", "*erinnern an*: lo que recuerda viene con *dass*, y lo anuncia *daran*."]
    ],
    "w-23": [
      ["Philosophie jetzt nichts mehr *zu tun* gibt", "tun", "«Nada que hacer»: después de *nichts* el infinitivo va con *zu*."],
      ["Was wird er nun *machen*", "zu machen", "Futuro: *werden* + infinitivo solo. «Va **a** hacer», pero en alemán no hay *zu*."],
      ["*Um* in einer Volksschule", ["Damit", "Für"], "«Para» + infinitivo con el mismo sujeto: *um … zu*. *damit* pide otro sujeto y verbo conjugado."],
      ["*Damit* die Kinder besser", "Um", "El que escribe mejor no es él, son los chicos: otro sujeto, *damit*."],
      ["um noch einmal *anzufangen*", "anfangen", "Con *um* va siempre *zu*, y en los separables se mete en el medio: *an-zu-fangen*."],
      ["Ideen werden die Philosophie *verändern*", "verändert", "*werden* + infinitivo = futuro: las ideas van a cambiarla. Con participio no habría quién la cambie."]
    ],
    "w-24": [
      ["ein Soziologe, *den* lange", "der", "A él no lo conocía nadie: dentro de la relativa es el objeto, *den*."],
      ["In einem Buch, *das* Erasmus", ["dem", "dass"], "Erasmo escribió el libro: es el objeto, *das*. El dativo de *einem* queda afuera de la relativa."],
      ["auf dem Tisch, aus *der* alle", "die", "Es *die Schüssel*, y *aus* pide dativo: *aus der*."],
      ["eine Regel, *die zuerst von außen kam*", "die kam zuerst von außen", "En la relativa, el verbo conjugado (*kam*) va al final."],
      ["Das ist der Prozess, *dem* Elias", ["den", "der"], "Le puso un nombre al proceso: el «a qué» es dativo, *dem*."],
      ["ermordeten seine Mutter, *der* er", "die", "*helfen* pide dativo: *die Mutter, der er nicht helfen konnte*."],
      ["Erst das Taschenbuch, *das* 1976", "dass", "Se refiere al libro: relativo neutro, *das*, con una s."]
    ],
    "w-25": [
      ["Nietzsche in *den* Schweizer Bergen", "die", "Pasea estando ahí, en la montaña (*wo?*): dativo plural, *in den Bergen*."],
      ["Was *wäre*, wenn nachts", "würde", "«¿Qué **sería** si…?»: el condicional de *sein* es *wäre*. *würde* necesita un infinitivo."],
      ["und nicht nur einmal, *sondern* unendlich", "aber", "Corrige lo que se negó: no una vez, **sino** infinitas. Con *nicht* adelante, *sondern*."],
      ["jede Freude *würden* zurückkommen", "wären", "*zurückkommen* está en infinitivo: *würden* + infinitivo."],
      ["Oder könntest du *ihm* sagen", "ihn", "Decirle algo a alguien: la persona va en dativo, *ihm*."],
      ["zurückkommen würde, *hätte* jede", "hat", "*wenn* con *würde* imagina: la otra parte también va en Konjunktiv II."],
      ["Wenn deine Antwort Nein *wäre*", "würde", "«Si fuera no»: *sein* tiene su propia forma, *wäre*. No hay otro infinitivo para *würde*."]
    ],
    "w-26": [
      ["gegen die Regierung *der* jungen", "die", "«De la república»: genitivo, y el femenino *die* pasa a *der*."],
      ["fragten die Generäle, *ob* die", "wenn", "Es una pregunta de sí o no contada por otro: *ob*. *wenn* es la condición."],
      ["Kapp im Büro *des* Kanzlers", "dem", "«Del canciller», con *-s* en el sustantivo: genitivo, *des Kanzlers*."],
      ["*Während* des Streiks", "Trotz", "«Durante la huelga». Con *trotz* (a pesar de) tendrían que haber andado los trenes."],
      ["*Wegen* des Streiks", "Weil", "Sigue un sustantivo en genitivo: *wegen*. *weil* abre una oración con verbo."],
      ["*Trotz* der Soldaten", "Wegen", "Tenía soldados y perdió igual: *trotz*, a pesar de."],
      ["als die Macht *der* Arbeiter", "des", "Son muchos obreros: genitivo plural, *der*. Con *des* diría *Arbeiters*."]
    ],
    "w-27": [
      ["Flugblätter werden heimlich *gedruckt*", "drucken", "Los volantes no imprimen, los imprimen: pasiva, *werden* + participio."],
      ["werden schnell vor *die* Türen", "den", "*legen* = dejar en un lugar (*wohin?*): acusativo plural, *die Türen*."],
      ["Die Geschwister werden *von* ihm", "durch", "El que los agarra va con *von* + dativo (*ihm*). *durch* pide acusativo."],
      ["Die drei werden zum Tode *verurteilt*", "verurteilen", "A los tres los condenan: pasiva, con participio. Con infinitivo condenarían ellos."],
      ["Ein Flugblatt *wurde* aus", "hat", "El volante no contrabandea nada, a él lo sacan: pasiva en pasado, *wurde*."],
      ["Dort wurde *der* Text", "den", "En la pasiva, lo que se imprime pasa a ser el sujeto: nominativo, *der Text*."],
      ["zurück: *durch* die Luft", "von", "Por qué medio llegan: *durch* + acusativo. *von* pediría dativo, *der Luft*."]
    ],
    "w-28": [
      ["*Bevor* die Mauer kam", "Nachdem", "Cruzaban todos los días, o sea antes del muro: *bevor*. *nachdem* pediría *gekommen war*."],
      ["Herschel *war* noch 1961", "hatte", "*fliehen* es irse de un lugar a otro: va con *sein*, y su pasado anterior con *war*."],
      ["einen Keller gefunden *hatten*, begannen", "haben", "Lo encontraron antes de empezar (*begannen*): un paso más atrás, *hatten*."],
      ["*Während* oben die Soldaten", "Nachdem", "Las dos cosas pasan al mismo tiempo: *während* = mientras."],
      ["mussten warten, *bis* es weg", "bevor", "Esperar **hasta que** algo pase: *bis*. *bevor* es «antes de que»."],
      ["Nach zwei Tagen *waren* 29", "hatten", "*ankommen* va con *sein*: *waren angekommen*, habían llegado."],
      ["Heute erinnert eine Tafel in der Schönholzer Straße *an* den", "auf", "*erinnern an* + acusativo, aunque el verbo esté lejos."]
    ],
    "w-29": [
      ["aus Deutschland, *war* dort", "hatte", "*reich geworden*: *werden* es un cambio de estado y va con *sein*."],
      ["also sowohl Millionen *als* auch", "sondern", "*sowohl … als auch* = tanto … como. *sondern auch* va con *nicht nur*."],
      ["einen langen Plan, *aber* von", "sondern", "*zwar* anuncia un *aber*: es cierto que…, pero. *sondern* necesita una negación antes."],
      ["nicht nur Philosophen, *sondern* auch", ["aber", "als"], "*nicht nur … sondern auch* = no solo … sino también."],
      ["weder Brot *noch* Freiheit", ["oder", "und"], "*weder … noch* = ni … ni."],
      ["Sie konnten *entweder* fliehen", "weder", "Más adelante viene *oder*: *entweder … oder*. *weder* pediría *noch*."],
      ["beherrschen, *desto leichter beherrschen sie* auch", "desto leichter sie beherrschen", "En la parte de *je* el verbo va al final; después de *desto* + comparativo, enseguida."]
    ],
    "w-30": [
      ["aber Frankreich ließ *ihn* nicht", "ihm", "*lassen* pide acusativo: *ihn*. «No **lo** dejó irse»."],
      ["ein Manuskript, *das* bis heute", "dass", "Retoma *ein Manuskript*: relativo neutro, con una sola s."],
      ["die Polizei seit *diesem* Tag", "diesen", "*seit* pide siempre dativo: *diesem Tag*."],
      ["*Wäre* Benjamin einen Tag", ["Hätte", "Wenn"], "*kommen* va con *sein*: *wäre gekommen*. Con *wenn*, el auxiliar iría al final."],
      ["Dann *hätten* die Leute", "würden", "«Habrían oído»: con participio (*gehört*) va *hätten*. *würden* pide infinitivo."],
      ["und Benjamin *wäre* gar nicht", "würde", "«No habría salido»: hay participio (*losgegangen*), entonces *wäre*, no *würde*."],
      ["*Wäre* er in Amerika", "Hätte", "*werden* (llegar a ser) va con *sein*: *wäre geworden*."]
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
