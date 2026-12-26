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
    "w-02b": [
      ["aber heute *ist sie* in Berlin", "sie ist", "*heute* ocupa el primer lugar: después va el verbo y recién después *sie*."],
      ["Hier *sind* zwanzig Klingeln", "ist", "Son veinte: *sind*."],
      ["Ich bin hier. *Wie* heißt du?", "Wer", "«¿**Cómo** te llamás?»: *wie*. *wer* es quién."],
      ["Guten Tag! *Wer* sind Sie?»", "Wo", "Contesta con su nombre: preguntó quién, *wer*."],
      ["Und Sie? *Wohnen* Sie hier", "Wohnst", "Le habla de *Sie*: la forma en *-en*."]
    ],
    "w-03": [
      ["Wittenberg ist *keine* große Stadt", "nicht", "Negás «una ciudad», un sustantivo que iría con *eine*: *keine*, no *nicht*."],
      ["*Das* Haus ist alt", "Die", "«La casa», pero *Haus* es neutro: *das Haus*."],
      ["Die Bibel ist *ein* Buch", "eine", "*ein* concuerda con *Buch* (*das*), no con *die Bibel*."],
      ["«Das ist *nicht* gut", "kein", "*gut* es un adjetivo: se niega con *nicht*. *kein* va con sustantivos."],
      ["Jetzt ist *sie* auf Deutsch", "es", "Habla de *die Bibel*: el pronombre sigue al artículo, *die → sie*."]
    ],
    "w-03b": [
      ["Hier ist *ein* Tisch, und hier", "eine", "*der Tisch*: *ein*, sin *-e*."],
      ["Sie ist *eine* Freundin und", "ein", "*die Freundin* lleva *eine*."],
      ["«Das ist *eine* Tür.»", "ein", "*die Tür*: *eine*. En castellano también es femenina."],
      ["Zettel. Auch *die* Stühle, die", "der", "Son varias: en plural, siempre *die*."],
      ["Mozart ist *eine* Katze", "ein", "*die Katze*: las palabras en *-e* suelen ser femeninas."]
    ],
    "w-04": [
      ["1796 ist *der* Vater tot", "den", "*Vater* es el sujeto de *ist*: nominativo, *der*. *den* es para el objeto."],
      ["Sie haben *einen* Plan", "ein", "*der Plan* es el objeto de *haben*: en acusativo, *ein* pasa a *einen*."],
      ["machen die Brüder *ein* Buch", "einen", "*das Buch* es neutro: en acusativo no cambia. *einen* es solo para masculinos."],
      ["1838 *beginnen sie* ein", "sie beginnen", "El verbo va segundo: después del año viene *beginnen* y después el sujeto."],
      ["Wilhelm macht *den* Buchstaben D", "der", "La letra es lo que él hace, el objeto: masculino en acusativo, *den*."]
    ],
    "w-04b": [
      ["«Haben Sie *einen* Hund und", "ein", "*der Hund* es lo que tenés: *ein* pasa a *einen*."],
      ["Sie hat *eine* Schwester,", "einen", "*die Schwester* no cambia: *eine*."],
      ["Hund hat sie *nicht*. Die Wohnung", "kein", "El perro ya está dicho adelante, con *einen*: se niega el verbo, *nicht*."],
      ["hat *keine* Frau und", "nicht", "Negás «mujer», un sustantivo: *keine*."],
      ["Heute kennt Olga *ihn* gut", "er", "A él lo conoce: *er* pasa a *ihn*."]
    ],
    "w-05": [
      ["Gutenberg hat *eine* Idee", "einen", "*die Idee* es femenino: en acusativo no cambia. *einen* es solo para masculinos."],
      ["und druckt *ein* Buch", "einen", "*das Buch* es neutro: en acusativo sigue *ein*."],
      ["hat zwei *Spalten*, eine", "Spalte", "Son dos, plural: *die Spalte → zwei Spalten*."],
      ["1455 *verliert Gutenberg* einen", "Gutenberg verliert", "El verbo va segundo: arranca el año, sigue *verliert* y después el sujeto."],
      ["Was *kostet* eine Bibel heute", "kosten", "Preguntás por una sola (*eine Bibel*): *kostet*. *Was kosten…?* es para varias cosas."]
    ],
    "w-05b": [
      ["Julia kauft *eine* Flasche", "ein", "*die Flasche* no cambia: *eine*."],
      ["Die Flasche *kostet* auch", "kosten", "Una sola botella: *kostet*."],
      ["Vier Flaschen, *ein* Euro", "eine", "*der Euro*: *ein*."],
      ["Sie kauft *ein* Brot", "einen", "*das Brot* es neutro: en acusativo no cambia."],
      ["Deutschland *kein* Müll. Viele", "nicht", "Negás «basura», un sustantivo: *kein*."]
    ],
    "w-06": [
      ["*Um* fünf Uhr ist die Nacht", "Am", "La hora va con *um*: *um fünf Uhr*. *am* es para los días y las partes del día."],
      ["aber er *isst* kein Frühstück", ["ist", "esst"], "*essen* cambia la vocal: *er isst*, con dos eses. *ist* es «es»; *esst* va con *ihr*."],
      ["er *liest* und schreibt", "lest", "*lesen* cambia *e → ie* con *er*: *er liest*. *lest* va con *ihr*."],
      ["und *spricht* dort über", "sprecht", "Sigue siendo Kant: *sprechen* cambia *e → i*, *er spricht*. *sprecht* va con *ihr*."],
      ["*Am* Nachmittag, um halb vier", "Im", "Las partes del día van con *am*: *am Nachmittag*. *im* es para los meses."],
      ["Um zehn Uhr *schläft er*", "er schläft", "Arranca la hora: el verbo sigue segundo y *er* va detrás."]
    ],
    "w-06b": [
      ["*Um* Viertel nach zehn ist", "Am", "A una hora, *um*. *am* es para los días."],
      ["Er *spricht* leise", "sprecht", "*sprechen* cambia con *er*: *er spricht*."],
      ["sagt Carla, «*am* Montag arbeite", "um", "Los días llevan *am*."],
      ["Meine Frau *schläft* bis elf", "schlaft", "*schlafen* suma puntitos con *sie*: *schläft*."],
      ["Sie *liest* ein Buch", "lest", "*lesen* pasa a *ie* con *sie*: *liest*."],
      ["um zwei *fährt sie* Fahrrad", "sie fährt", "Abre la hora: el verbo va segundo."]
    ],
    "w-07": [
      ["ein Sonntag *im* April", "am", "Los meses van con *im*: *im April*. *am* es para los días: *am Sonntag*."],
      ["Hier *macht das Volk* die", "das Volk macht", "Arranca *hier*: el verbo va segundo y el sujeto, detrás."],
      ["Aber wer *darf* hier wählen", "dürfen", "*wer* lleva siempre el verbo en singular, aunque sean muchos: *wer darf*."],
      ["Ein Mann kann *den Degen mitbringen*", "mitbringen den Degen", "Con un modal (*kann*), el infinitivo se va al final de todo."],
      ["auf dem Platz, *dürfen* sie nicht wählen", "müssen", "Los hombres no quieren: está prohibido, *nicht dürfen*. *nicht müssen* = no hace falta."],
      ["1990 *muss* das Bundesgericht", "musst", "En los modales, *er/sie/es* no lleva *-t*: *das Gericht muss*. *musst* va con *du*."]
    ],
    "w-07b": [
      ["Aires und *will* nicht warten", "wollt", "*wollen* pasa a *will* con *er*."],
      ["«*Darf* ich gehen?»", "Muss", "Pide permiso: *darf ich*."],
      ["Bei Rot *muss* man warten", "darf", "Es una obligación: *muss*."],
      ["«Kinder *können* uns sehen»", "kann", "Los chicos son varios: *können*."],
      ["Jetzt *dürfen* Sie!»", "dürft", "A alguien de usted, *Sie dürfen*, y ahora está permitido."]
    ],
    "w-08": [
      ["fängt eine Pressekonferenz *an*.", "auf", "El verbo es *anfangen* (empezar): *an-* se separa y va al final."],
      ["und in der DDR *sehen viele* fern", "viele sehen", "*und* no cuenta. Arranca *in der DDR*, así que el verbo va segundo, antes de *viele*."],
      ["Schabowski einen Zettel *vor*: die", "an", "*vorlesen* = leer en voz alta: *liest … vor*, con el prefijo al final."],
      ["Die Soldaten dort haben *keinen* Befehl", ["nicht", "kein"], "*der Befehl* sin artículo se niega con *kein*, y es objeto de *haben*: *keinen*."],
      ["*Um* halb zwölf macht", "Am", "La hora va con *um*: *um halb zwölf* (a las once y media)."],
      ["Harald Jäger das Tor *auf*.", "zu", "La gente pasa y el muro queda abierto: *aufmachen*, abrir. *zumachen* es cerrar."]
    ],
    "w-08b": [
      ["Martín ruft Jonas *an*: «Ich", "auf", "Llamar por teléfono es *anrufen*: *an* al final."],
      ["Kommst du *mit*?»", "an", "Venir con alguien es *mitkommen*. *ankommen* es llegar."],
      ["Jonas macht den Kalender *auf*.", "zu", "*aufmachen* es abrir; *zumachen*, cerrar."],
      ["am Samstag *lädt meine Schwester* mich", "meine Schwester lädt", "Abre el día: el verbo va segundo, y después la hermana."],
      ["Martín zu Hause *fern*. Es ist", "an", "Mirar tele es *fernsehen*: *fern* al final."],
      ["Es ist *halb fünf*. Ich bringe", "halb vier", "Son las 16:30: *halb* mira la hora que viene, las cinco."]
    ],
    "w-09": [
      ["*Im* Dezember 1784", "Am", "Los meses van con *im*. *am* es para los días: *am Montag*."],
      ["Für Kant *denken viele* nicht", "viele denken", "Arranca *für Kant*: el verbo va segundo y el sujeto, detrás."],
      ["Frag! *Lies*!", ["Lest", "Liest"], "Le habla a *du*, como en *denk* y *frag*: *du liest → Lies!* *Lest!* es para varios."],
      ["zitiert ihn: «*Räsoniert*, so viel ihr", "Räsonier", "El rey les habla a varios (*ihr wollt*): el imperativo de *ihr* termina en *-t*."],
      ["Und Sie? *Antworten Sie* selbst", "Antwortet", "Con *Sie*, el imperativo es verbo + *Sie*. *Antwortet!* es para *ihr*."]
    ],
    "w-09b": [
      ["Nachbarn! *Machen* Sie bitte", "Macht", "Trata a todos de usted: *machen Sie*."],
      ["Schulz! *Seien* Sie bitte leise", "Seid", "De usted, *sein* da *seien Sie*. *seid* es para amigos."],
      ["Hallo, zweiter Stock! *Nehmt* eure", "Nimm", "Les habla a varios, *eure*: *nehmt*."],
      ["«Tom! *Lies* Zettel 2!", "Lest", "Tom es uno solo: *lies*."],
      ["«*Seid* doch nett", "Sei", "Le habla a todos los vecinos: *seid*."],
      ["*Gib* mir bitte das Rezept", "Gebt", "Le habla solo a Erika: *gib*."]
    ],
    "w-10": [
      ["*Sein* Haus ist groß", "Ihr", "El dueño es Goethe, un hombre: *sein*. *ihr* es «su» de ella o de ellos."],
      ["*Sein* Garten ist ruhig", "Seinen", "El jardín es el sujeto: nominativo, *sein Garten*. *seinen* es para el objeto."],
      ["es gibt *einen* Tisch", "ein", "*es gibt* lleva acusativo, y *der Tisch* es masculino: *einen*."],
      ["schreibt oft *in* der Nacht", "an", "*am Morgen, am Abend*, pero la noche es la excepción: *in der Nacht*."],
      ["*Seine* Frau Charlotte", "Ihre", "Manda el dueño, y es Schiller: *sein-*. La *-e* la pone *Frau*; «ihre Frau» sería la de ella."],
      ["Heute sind *ihre* Häuser", "seine", "Son las casas de los dos: «su» de ellos es *ihr-*. *seine* sería de uno solo."]
    ],
    "w-10b": [
      ["drei: Lena, *ihr* Hund und", "sein", "El perro es de Lena, una mujer: *ihr*."],
      ["Das ist *unsere* Küche", "unser", "*die Küche*: *unsere*, con *-e*."],
      ["aber gemütlich. *Dein* Zimmer", "Deine", "*das Zimmer*: *dein*, sin nada."],
      ["aber *keinen* Tisch", "kein", "*der Tisch*, y es lo que no hay: *keinen*."],
      ["das ist *dein* Regal. Das", "deine", "*das Regal*: *dein*, sin nada."],
      ["Der Hund sucht *seinen* Ball", "sein", "La pelota es de él y es lo que busca: *seinen*."]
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
    "w-11b": [
      ["Am Montag *hat der Postbote* geklingelt", "der Postbote hat", "Abre el día: el verbo va segundo."],
      ["sie einen Zettel *gefunden*: «Ihr", "finden", "*finden* → *gefunden*, y cierra la frase."],
      ["ersten Stock *gefragt*. Herr", "fragt", "Con *hat* va el participio: *gefragt*."],
      ["hat Olga viel *erzählt* und", "erzählen", "Con *hat* va el participio. *erzählen* no lleva *ge-*: *erzählt*."],
      ["ein Student Musik *gemacht*, und", "macht", "*machen* es regular: *gemacht*."],
      ["*Drei Jahre hat Clara* hier", "Drei Jahre Clara hat", "*Drei Jahre* ocupa el primer lugar: después, *hat*."]
    ],
    "w-12": [
      ["Die Hanse war *kein* Staat", "nicht", "«No era un Estado»: el sustantivo iría con *ein*, y eso se niega con *kein*."],
      ["Sie *hatte* keinen König", "war", "*keinen* es acusativo, algo que se tiene: *hatte*, el pasado de *haben*."],
      ["Die Kaufleute *sind* weit", "haben", "*reisen* es ir de un lugar a otro: Perfekt con *sein*."],
      ["Aus Bergen *ist* Stockfisch", "hat", "*kommen* va siempre con *sein*, también si lo que llega es una cosa."],
      ["Lüneburg ist *über Lübeck nach Norden gegangen*", "gegangen über Lübeck nach Norden", "El participio va al final de todo, después de los lugares."],
      ["Danach *ist* die Hanse", "hat", "*verschwinden* (desaparecer) es un cambio de estado: Perfekt con *sein*."]
    ],
    "w-12b": [
      ["Letztes Jahr *ist* Diego mit", "hat", "Viajó de un lugar a otro: *ist … gefahren*."],
      ["Der Zug *war* lang", "hatte", "«Era largo»: *war*."],
      ["Brötchen gegessen. Seine Tasche *ist* in Wagen", "hat", "*bleiben* va con *sein*, aunque no se mueva."],
      ["In Hamm ist etwas *passiert*: Aus", "passieren", "Con *ist* va el participio, y *passieren* no lleva *ge-*."],
      ["ausgestiegen und *hat* die Bahn", "ist", "Llamar no es moverse: *hat … angerufen*."],
      ["Eine Stunde später *ist Diego* in Köln", "Diego ist", "Abre el tiempo: el verbo va segundo."]
    ],
    "w-13": [
      ["gehören jetzt *seiner* Tochter", "seine", "*gehören* pide dativo: *die Tochter → seiner Tochter*."],
      ["Das gefällt *vielen* Fürsten", "viele", "*gefallen* pide dativo, y en plural es *-en*: *vielen Fürsten*."],
      ["die Ungarn helfen *ihr*, und", "sie", "*helfen* pide dativo: *sie → ihr*. En castellano «la ayudan», en alemán «le»."],
      ["Sie sucht *ihren* Töchtern", "ihre", "Les busca maridos a las hijas: el «a quién» es dativo plural, *ihren Töchtern*."],
      ["1774 gibt sie *dem* Land", "das", "Le da algo al país: el «a quién» va en dativo, *das Land → dem Land*."],
      ["nicht nur *den* Reichen", "die", "*gehören* pide dativo; en plural, *die → den*."]
    ],
    "w-13b": [
      ["Oma Inés schenkt *ihrer* Enkelin", "ihre", "La nieta recibe: *ihre* pasa a *ihrer*."],
      ["Clara schenkt *der* Tante", "die", "La tía recibe: *die Tante* pasa a *der Tante*."],
      ["sie die Vase *dem* Nachbarn", "den", "El vecino recibe: *dem*, y *Nachbarn* con *-n*."],
      ["schenkt sie *einem* Freund", "einen", "El amigo recibe: *einem*."],
      ["Alle gratulieren *ihr*. Ein", "sie", "*gratulieren* pide *ihr*."],
      ["Die gefällt *mir*! Genau", "mich", "*gefallen* va con *mir*, como «me gusta»."]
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
    "w-14b": [
      ["Um neun *stehen* acht Freunde", "stellen", "Ya están ahí, parados: *stehen*."],
      ["die Lampen *in den* Hof", "im", "Van hacia el patio: *in den*, con destino."],
      ["Jonas *legt* den Teppich", "liegt", "Lo está poniendo, y queda acostado: *legen*."],
      ["Er liegt nicht *in der* Jacke", "in die", "Pregunta dónde está: *in der*."],
      ["Morgen in *einen* Karton gelegt", "einem", "La metió ahí, fue hacia adentro: *einen*."],
      ["Lena den Schlüssel. Er *liegt* zwischen", "legt", "Ya está ahí, acostado: *liegen*."]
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
    "w-15b": [
      ["und die *grüne* Farbe steht", "grünen", "Detrás de *die*, una sola: *-e*."],
      ["Der schwarze Mantel ist zu *eng*", "enge", "Después de *ist* va sin terminación."],
      ["sieht sie den *grünen* Mantel", "grüne", "*den* pide *-en*."],
      ["«*Welche* Größe hat", "Welcher", "*die Größe*: *welche*."],
      ["in der *linken* Tasche", "linke", "Dónde está algo es dativo, y en dativo siempre *-en*."],
      ["bringt Clara dem *alten* Mann", "alte", "*dem* pide *-en*."],
      ["Aber die *alten* Karten", "alte", "En plural, detrás de *die*, *-en*."]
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
    "w-16b": [
      ["ist es schon *dunkel*", "dunkle", "Después de *ist*, el adjetivo va pelado."],
      ["nicht kälter *als* in den Bergen", "wie", "Con *-er*, siempre *als*."],
      ["so viele Leute spazieren *wie* im", "als", "Antes hay *so*: la pareja es *wie*."],
      ["Sie ist *teurer* als die Miete", "teuer", "Está *als*: hace falta el que compara, *teurer*."],
      ["An einem Dienstag *sind es* plötzlich", "es sind", "Abre el día: el verbo va segundo."]
    ],
    "w-17": [
      ["viel mehr Mütter *als* in", "wie", "*mehr* es un comparativo: pide *als*."],
      ["Semmelweis sagt, alle sollen *sich* die", "sie", "Cada uno se lava las manos: el reflexivo de *alle* es *sich*. *die Hände* ya es el objeto."],
      ["möchten lieber in *die* zweite Klinik", "der", "Quieren ir a esa otra clínica (*wohin?*): acusativo, *in die*."],
      ["Semmelweis fragt *sich*: Was", "ihn", "Se pregunta a sí mismo: *sich*. *ihn* sería a otro."],
      ["bei einer Autopsie *einen* Arzt", "ein", "El estudiante lastima al médico: es el objeto, *einen Arzt*."],
      ["Aber viele Kollegen ärgern *sich*. Sind", "ihnen", "*sich ärgern* = enojarse: el reflexivo de *sie* (ellos) es siempre *sich*."],
      ["und wasch *dir* die Hände", "dich", "Ya hay un objeto, *die Hände*: el reflexivo pasa a dativo, *dir*."]
    ],
    "w-17b": [
      ["Seit Montag fühlt *sich* Sofía", "sie", "Sentirse: con *sie* va *sich*."],
      ["ihr *ist* kalt", "hat", "«Tiene frío» es *ihr ist kalt*."],
      ["«Ich habe *mich* erkältet", "mir", "No dice qué parte: *mich*."],
      ["sagt, ich *soll* mich ins", "will", "Es lo que le mandó el médico: *soll*."],
      ["aber sie macht *sich* einen Tee", "ihr", "Se lo hace para ella misma: *sich*."]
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
    "w-18b": [
      ["Nico weiß nicht, was *er sagen soll*", "soll er sagen", "Es una pregunta metida en otra: el verbo va al final."],
      ["«Sie», *weil* sie älter ist", "denn", "*ist* está al final: *weil*. Con *denn* iría en su lugar normal."],
      ["bietet nur die *ältere* Person", "älterer", "Detrás de *die*, *-e*: *die ältere Person*."],
      ["das macht, *ist das* ein bisschen", "das ist", "La parte de *wenn* ocupa el primer lugar: después va el verbo."],
      ["Nico freut sich, *weil* er jetzt", "denn", "El verbo de esa parte va al final, *gehört*: *weil*, no *denn*."],
      ["ich hoffe, *dass* du morgen", "weil", "Dice qué espera: *dass*."]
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
    "w-19b": [
      ["Carla hat einen *neuen* Job", "neuer", "*einen* ya muestra el caso: *-en*."],
      ["Córdoba ist ein *guter* Mitarbeiter", "gute", "*der Mitarbeiter*: *ein* no muestra la *-r*, y la pone el adjetivo."],
      ["Carla eine *kurze* Pause", "kurzen", "*die Pause*: *eine kurze*."],
      ["Kollege mit einem *grauen* Bart", "grauem", "*einem* ya muestra el dativo: *-en*."],
      ["«Haben Sie ein *großes* Problem", "großer", "*das Problem*: la *-s* va en el adjetivo."],
      ["kein *gutes* Zeichen. Eine", "guter", "*das Zeichen*: *kein* se porta como *ein*, y la *-s* va en el adjetivo."],
      ["trinkt sie *kaltes* Bier", "kalte", "Sin artículo, el adjetivo toma la *-s* de *das Bier*."]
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
    "w-20b": [
      ["*Seit* zwei Wochen ist", "Vor", "Sigue ahí: *seit*, con el verbo en presente."],
      ["Also geht er *zur* Bank", "zum", "*die Bank*: *zu der* → *zur*."],
      ["bekommt man nur mit *einer* Wohnung", "eine", "*mit* pide dativo: *einer*."],
      ["Dann geht Martín *zum* Amt", "zur", "*das Amt*: *zu dem* → *zum*."],
      ["«Ohne ein Papier *von* Ihrem", "aus", "De parte de alguien: *von*."],
      ["Wohnen Sie einen Monat *bei* einem Freund", "zu", "Estar en la casa de alguien es *bei*; *zu* es ir."]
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
    "w-21b": [
      ["«*Als* ich sechs war»", "Wenn", "Una época que pasó una sola vez: *als*."],
      ["1947, und es *gab* fast nichts", "gibt", "Está contando 1947: *gab*, en pasado."],
      ["ihre Mutter fragte, *wurde die Mutter* still", "die Mutter wurde", "La parte de *als* ocupa el primer lugar: después, el verbo."],
      ["Elsa *ging* mit ihr", "gingen", "Es una sola nena: *ging*."],
      ["Lehrerin das sah, *lachte sie* und", "sie lachte", "Verbo, coma, verbo: *sah, lachte*."],
      ["Und immer *wenn* ein Enkel", "als", "Pasó muchas veces: *wenn*."]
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
    "w-22b": [
      ["wartet Ana im Café *auf* Felix", "für", "«Esperar» a alguien es *warten auf*."],
      ["hat sich Ana *über* jeden Fehler", "auf", "*sich ärgern über*: enojarse por."],
      ["*Worüber* sprechen sie", "Wovon", "Contesta *über alles*: preguntó *worüber*."],
      ["Felix interessiert sich *für* Fußball", "in", "«Interesarse por»: *sich interessieren für*."],
      ["Ana kümmert sich *um* die Artikel", "für", "«Ocuparse de»: *sich kümmern um*."],
      ["*Darauf* haben wir ein Jahr", "Dafür", "*warten auf*: *da* + *auf*, con una *r* en el medio."]
    ],
    "w-23": [
      ["Philosophie jetzt nichts mehr *zu tun* gibt", "tun", "«Nada que hacer»: después de *nichts* el infinitivo va con *zu*."],
      ["Was wird er nun *machen*", "zu machen", "Futuro: *werden* + infinitivo solo. «Va **a** hacer», pero en alemán no hay *zu*."],
      ["*Um* in einer Volksschule", ["Damit", "Für"], "«Para» + infinitivo con el mismo sujeto: *um … zu*. *damit* pide otro sujeto y verbo conjugado."],
      ["*Damit* die Kinder besser", "Um", "El que escribe mejor no es él, son los chicos: otro sujeto, *damit*."],
      ["um noch einmal *anzufangen*", "anfangen", "Con *um* va siempre *zu*, y en los separables se mete en el medio: *an-zu-fangen*."],
      ["Ideen werden die Philosophie *verändern*", "verändert", "*werden* + infinitivo = futuro: las ideas van a cambiarla. Con participio no habría quién la cambie."]
    ],
    "w-23b": [
      ["Um einen Schrebergarten *zu bekommen*, mussten", "bekommen", "*um* necesita el *zu* delante del infinitivo."],
      ["haben sofort *angefangen* zu", "anfangen", "Con *haben* va el participio: *angefangen*."],
      ["«Wir sind hier, *um* frei zu", "damit", "Son los mismos, *wir*: *um … zu*."],
      ["es Regeln. *Damit* alle frei", "Um", "Son otros, *alle*, y hay un verbo que cambia: *damit*."],
      ["August *werden* die Tomaten rot", "wird", "Los tomates son varios: *werden*."]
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
    "w-24b": [
      ["In der Straße, *in der* Clara", "in die", "Vive ahí, no va: dativo, *in der*."],
      ["ein Buch hat, *das* er nicht", "den", "*das Buch*: el «que» es *das*."],
      ["Wer eins sucht, das *ihm* gefällt", "ihn", "*gefallen* va con el que recibe: *ihm*."],
      ["einen Roman, *den* sie als Kind", "der", "La novela es lo que quería: *den*."],
      ["stand ein Satz, *der* sie neugierig", "das", "*der Satz*, y es la que la intriga: *der*."],
      ["Ein Student, *der* Prüfungen", "den", "El estudiante es el que tiene exámenes: *der*."],
      ["Ein Mann, *dem* das Ende", "der", "El final no le gustó **a él**: *dem*."]
    ],
    "w-25": [
      ["Nietzsche in *den* Schweizer Bergen", "die", "Pasea estando ahí, en la montaña (*wo?*): dativo plural, *in den Bergen*."],
      ["Was *wäre*, wenn nachts", "würde", "«¿Qué **sería** si…?»: el condicional de *sein* es *wäre*. *würde* necesita un infinitivo."],
      ["Er *würde* dir sagen", "wurde", "Es imaginado: *würde* + infinitivo, «diría». *wurde*, sin diéresis, es el pasado de *werden*."],
      ["und nicht nur einmal, *sondern* unendlich", "aber", "Corrige lo que se negó: no una vez, **sino** infinitas. Con *nicht* adelante, *sondern*."],
      ["jede Freude *würden* zurückkommen", "wären", "*zurückkommen* está en infinitivo: *würden* + infinitivo."],
      ["Oder könntest du *ihm* sagen", "ihn", "Decirle algo a alguien: la persona va en dativo, *ihm*."],
      ["zurückkommen würde, *hätte* jede", "hat", "*wenn* con *würde* imagina: la otra parte también va en Konjunktiv II."],
      ["Wenn deine Antwort Nein *wäre*", "würde", "«Si fuera no»: *sein* tiene su propia forma, *wäre*. No hay otro infinitivo para *würde*."]
    ],
    "w-25b": [
      ["eine Million *hätten*, würde", "haben", "El millón no lo tienen: *hätten*."],
      ["nicht arbeiten würdest, *wärst du* den", "du wärst", "La parte de *wenn* ocupa el primer lugar: después, el verbo."],
      ["«Das *wäre* mein Problem.»", "war", "Lo imagina: *wäre*, con puntitos."],
      ["«Wo *würde* das Pferd", "wurde", "«Dormiría»: *würde*, con puntitos. *wurde* es pasado."],
      ["«Wenn wir reich *wären*, hätten", "sind", "No son ricos: *wären*."],
      ["An eurer Stelle *würde ich* erst", "ich würde", "*An eurer Stelle* ocupa el primer lugar: después, *würde*."],
      ["Das Pferd *könnte* auch auf", "konnte", "«Podría», imaginado: *könnte*, con puntitos."]
    ],
    "w-26": [
      ["gegen die Regierung *der* jungen", "die", "«De la república»: genitivo, y el femenino *die* pasa a *der*."],
      ["fragten die Generäle, *ob* die", "wenn", "Es una pregunta de sí o no contada por otro: *ob*. *wenn* es la condición."],
      ["Kapp im Büro *des* Kanzlers", "dem", "«Del canciller», con *-s* en el sustantivo: genitivo, *des Kanzlers*."],
      ["*Während* des Streiks", "Trotz", "«Durante la huelga». Con *trotz* (a pesar de) tendrían que haber andado los trenes."],
      ["*Wegen* des Streiks", "Weil", "Sigue un sustantivo en genitivo: *wegen*. *weil* abre una oración con verbo."],
      ["aber wusste er auch, wie man *ein Land regiert*", "regiert ein Land", "Pregunta indirecta con *wie*: el verbo conjugado va al final."],
      ["als die Macht *der* Arbeiter", "des", "Son muchos obreros: genitivo plural, *der*. Con *des* diría *Arbeiters*."]
    ],
    "w-26b": [
      ["Niemand weiß, warum *er steht* und", "steht er", "Es una pregunta metida en otra: el verbo va al final."],
      ["Am Anfang *der* Reise", "die", "«Del viaje»: *die Reise* → *der Reise*."],
      ["«Wissen Sie, *ob* wir schon", "wenn", "Es una duda de sí o no: *ob*."],
      ["«Wegen *eines* Tieres", "einem", "*wegen* + genitivo: *eines Tieres*."],
      ["die Hälfte *ihres* Kuchens", "ihrem", "«De su torta»: *ihres Kuchens*, con *-s*."],
      ["Während *der* Pause", "die", "*während* + genitivo: *die Pause* → *der Pause*."],
      ["«Ich weiß nicht, *wann* ich", "wenn", "«Cuándo», de pregunta: *wann*."]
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
    "w-27b": [
      ["Freund zu Freund weitergegeben *wird*. Zehn", "ist", "Pasa cada vez, una y otra: es algo que se hace, *wird*."],
      ["Dann *wird er* jeden Tag", "er wird", "*Dann* ocupa el primer lugar: después, el verbo."],
      ["dass er *geteilt werden* muss", "werden geteilt", "Al final: participio, *werden* y último *muss*."],
      ["Die anderen drei *werden* verschenkt", "wird", "Son tres: *werden*."],
      ["Bald *wird* im ganzen Haus", "werden", "«Se hornea»: nadie manda en la frase, siempre *wird*."],
      ["der von allen unterschrieben *wurde*", "würde", "Ya pasó: *wurde*, sin puntitos."]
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
    "w-28b": [
      ["in Deutschland gelebt *hatte*, war er", "hat", "Pasó antes que lo otro, y lo otro ya es pasado: *hatte*."],
      ["schon weggestellt, *bevor* Martín", "vor", "Sigue una frase con verbo: *bevor*."],
      ["*Während* er im Bus", "Nachdem", "Las dos cosas a la vez: *während*."],
      ["Er wartete, *bis* die Uhr", "sobald", "Esperó hasta ese momento: *bis*."],
      ["*Sobald* die Tür aufging", "Bis", "En cuanto se abrió: *sobald*."]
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
    "w-29b": [
      ["Parkplatz frei? *Entweder* fuhr", "Weder", "Más adelante viene *oder*: su pareja es *entweder*."],
      ["Steuern *als auch* Versicherung", "und auch", "La pareja de *sowohl* es *als auch*."],
      ["Nowak ließ *weder* Benzin", "entweder", "Viene *noch*: ni una cosa ni la otra."],
      ["Schal im Auto, *sondern* auch", "aber", "Detrás de *nicht nur* va *sondern*."],
      ["*Je* früher man das Auto", "Desto", "La primera parte lleva *je*, con el verbo al final."],
      ["teilen, *desto weniger fahren sie*", "desto weniger sie fahren", "Detrás de *desto* y su comparativo va el verbo."]
    ],
    "w-30": [
      ["aber Frankreich ließ *ihn* nicht", "ihm", "*lassen* pide acusativo: *ihn*. «No **lo** dejó irse»."],
      ["ein Manuskript, *das* bis heute", "dass", "Retoma *ein Manuskript*: relativo neutro, con una sola s."],
      ["die Polizei seit *diesem* Tag", "diesen", "*seit* pide siempre dativo: *diesem Tag*."],
      ["*Wäre* Benjamin einen Tag", ["Hätte", "Wenn"], "*kommen* va con *sein*: *wäre gekommen*. Con *wenn*, el auxiliar iría al final."],
      ["Dann *hätten* die Leute", "würden", "«Habrían oído»: con participio (*gehört*) va *hätten*. *würden* pide infinitivo."],
      ["und Benjamin *wäre* gar nicht", "würde", "«No habría salido»: hay participio (*losgegangen*), entonces *wäre*, no *würde*."],
      ["Welche Bücher *hätte* Benjamin", "hatte", "Nunca llegó a escribirlos: *hätte geschrieben*, «habría escrito». *hatte* cuenta algo que sí pasó."],
    ],
    "w-30b": [
      ["«*Hätte* er doch vorher", "Hat", "Un lamento, «¡ojalá hubiera…!»: *hätte* abre la frase."],
      ["Wenn sie nicht so müde gewesen *wäre*, hätte", "hätte", "*sein* va con *sein*: *gewesen wäre*."],
      ["getrunken hätte, *wäre das* nicht", "das wäre", "La parte de *wenn* ocupa el primer lugar: después, el verbo."],
      ["als ob sie nichts gelesen *hätten*", "hätte", "Son todos los de la oficina: *hätten*."],
      ["«Du *warst* sehr mutig»", "wärst", "Esto sí pasó: *warst*, sin puntitos."],
      ["Ich hätte euch *fragen sollen*. Wenn", "gefragt sollen", "Con *sollen* al final van dos infinitivos."]
    ],
    "w-31": [
      ["müssen schnell gebaut *werden*, und", "worden", "Con un modal (*müssen*) la pasiva termina en infinitivo: participio + *werden*."],
      ["Für die Küche *wird* eine", "hat", "A la arquitecta la traen de Viena, ella no trae a nadie: pasiva, *wird … geholt*."],
      ["modernen Fabrik *geplant* werden", "planen", "El trabajo no planifica, se lo planifica: *kann* + participio + *werden*."],
      ["solche Küchen gebaut *worden*. Unsere", "geworden", "Ya hay otro participio (*gebaut*): en la pasiva, *worden*, sin *ge-*."],
      ["Aber die Küche *ist* auch", "hat", "Pasiva en Perfekt: siempre *sein* (*ist kritisiert worden*). *worden* te lo avisa."],
      ["konnten leicht *von* Kindern geöffnet", "durch", "*Kindern* está en dativo, y son los que abren: *von*. *durch* pide acusativo."],
      ["fast 103 Jahre alt *geworden*", "worden", "No hay otro participio: es *werden* solo, llegar a una edad. *geworden*."]
    ],
    "w-31b": [
      ["«Dieser Aufzug *ist* kaputt", "wird", "Dice cómo está: *ist kaputt*."],
      ["Ersatzteil muss bestellt *werden*. Der", "worden", "Detrás de *muss* va el infinitivo: *werden*."],
      ["Einkäufe bitte auch *repariert werden*? Elsa", "werden repariert", "Al final: participio y después *werden*."],
      ["«Das Ersatzteil *ist* geliefert worden", "hat", "Con *worden* va siempre *sein*."],
      ["Aufzug ist repariert *worden* und", "geworden", "Hay otro participio antes, *repariert*: *worden*."],
      ["Die Liste *wird* trotzdem nicht", "werden", "La lista es una sola: *wird*."]
    ],
    "w-32": [
      ["Ländern in Gang *bringen*", "kommen", "El tratado pone en marcha el diálogo (hay objeto): *in Gang bringen*. *kommen* = arrancar solo."],
      ["Vor dem Denkmal *lagen* schon", "legten", "Las flores ya están ahí (*vor dem*, dativo): *liegen → lagen*. *legten* sería ponerlas."],
      ["Er *traf* die Entscheidung", ["nahm", "machte"], "«Tomar una decisión» es *eine Entscheidung **treffen***: el verbo es fijo."],
      ["In Deutschland *stellten* viele", "machten", "«Hacer una pregunta» es *eine Frage **stellen***."],
      ["Und in Polen *kam* der Kniefall", "brachte", "*zur Sprache kommen* = ser tema. Con *bringen* haría falta alguien que lo plantee."],
      ["1972 *trat* der Vertrag in", "ging", "«Entrar en vigor» es *in Kraft **treten***."],
      ["die größere Rolle *gespielt*", "gemacht", "«Jugar un papel»: *eine Rolle **spielen***."]
    ],
    "w-32b": [
      ["Olga *bringt* das Thema", "kommt", "Alguien saca el tema: *zur Sprache bringen*. *kommen* sería solo."],
      ["Nowak *nimmt* sofort Stellung", "macht", "La pareja es *Stellung nehmen*."],
      ["Tom *macht* den Vorschlag, die", "stellt", "Una propuesta se *macht*; un pedido formal, *Antrag*, se *stellt*."],
      ["bitte eine Entscheidung *treffen*?»", "nehmen", "«Tomar» una decisión es *treffen*."],
      ["müssen *auf* die Nachbarn Rücksicht", "für", "*Rücksicht nehmen auf* + acusativo."],
      ["des Hauses eine wichtige *Rolle*. Und", "Regel", "La pareja de *spielen* es *eine Rolle*: tener importancia."]
    ],
    "w-33": [
      ["die Erlaubnis *seiner* Eltern", "seine", "«De sus padres»: genitivo plural, *seiner*."],
      ["Denkmal für den *gefallenen* Sohn", "fallenden", "Ya murió: Partizip II. *fallend* es algo que está cayendo ahora."],
      ["drei Figuren: einen *liegenden* Soldaten", "gelegten", "El soldado está acostado, nadie lo acostó: Partizip I de *liegen*."],
      ["Er blickt mit *geschlossenen* Lippen", "schließenden", "Los labios ya están cerrados: resultado, Partizip II."],
      ["Hier gibt es keine *kämpfenden* Helden", "gekämpften", "Héroes que luchan: Partizip I. *kämpfen* no tiene objeto y va con *haben*: no da un Partizip II así."],
      ["*Einer* Zeitung der Nazis", "Eine", "*gefallen* pide dativo: a un diario no le gustó. El dativo puede abrir la oración."],
      ["wie der *verlorene* Sohn", "verlierende", "Al hijo lo perdieron: pasivo y terminado, Partizip II."]
    ],
    "w-33b": [
      ["einem *getrockneten*, weißlichen", "getrocknete", "*einem* pide *-en*."],
      ["Für die Putzfrau war es eine *schmutzige* Wanne", "beschmutzende", "La batea está sucia, no ensucia a nadie."],
      ["Danach standen *erschrockene* Museumsleute", "erschrockenen", "En plural y sin artículo, *-e*."],
      ["Der *gemalte* Fleck", "malende", "A la mancha la pintaron: *gemalt*. *malend* sería el que pinta."],
      ["und viele *Lesende* lachten", "Gelesene", "Los que leen: *lesend*. *gelesen* es lo leído."],
      ["Eine *putzende* Frau", "geputzte", "Ella limpia: *putzend*. *geputzt* sería la limpiada."]
    ],
    "w-34": [
      ["*Obwohl* er kaum etwas versteht", "Trotzdem", "Las dos dicen «aunque / igual», pero el verbo está al final (*versteht*): *obwohl*."],
      ["*Deshalb* hatte die Regierung", "Trotzdem", "Faltaban obreros y por eso firman tratados: consecuencia, *deshalb*."],
      ["Folglich *dachte fast niemand* an", "fast niemand dachte", "*folglich* ocupa el primer lugar: el verbo va enseguida."],
      ["gingen zurück, *trotzdem* blieben", "obwohl", "*blieben* viene enseguida: es *trotzdem*. *obwohl* lo mandaría al final."],
      ["nach Portugal, *weil* seine", "denn", "*lebte* está al final: *weil*. Con *denn* sería *denn seine Familie lebte dort*."],
      ["Die Behandlung war so teuer, *dass*", ["als", "wie"], "«Tan cara que…»: *so* + adjetivo + *dass*."],
      ["Das Foto von 1964 *ist* trotzdem", "hat", "*bleiben* va con *sein*: *ist geblieben*, aunque nada se mueva."]
    ],
    "w-34b": [
      ["Zuerst war er *so* nervös", "zu", "Después viene *dass*: «tan… que», *so … dass*."],
      ["*Obwohl* er seit zehn Jahren", "Trotzdem", "El verbo de su parte va al final, *wohnte*: *obwohl*."],
      ["Er fand ihn trotzdem, *indem* er", "damit", "Dice cómo lo encontró, preguntando: *indem*."],
      ["über Pferde, *statt* Nachrichten", "um", "Una cosa en lugar de otra: *statt … zu*."],
      ["im Handy, *sodass* er bar", "obwohl", "Es la consecuencia: «así que», *sodass*."],
      ["Er zählte die Münzen, *ohne* sich", "um", "«Sin avergonzarse»: *ohne … zu*."]
    ],
    "w-35": [
      ["1937 hatten *ihm* die Nazis", "ihn", "Le sacaron el puesto: la persona va en dativo, *ihm*, y *die Stelle* es el objeto."],
      ["Deutsche sagen, sie *hätten* von", "habe", "Son varios: *sie haben* no se distinguiría, por eso *hätten*. *habe* es de él o ella."],
      ["Jaspers antwortet, beides *sei* zu", "seien", "*beides* (las dos cosas) lleva el verbo en singular: *beides sei*."],
      ["ein Gesetz gebrochen *habe*; darüber", "sei", "*ein Gesetz brechen* tiene objeto: va con *haben*, y en la cita, *habe*."],
      ["politische Schuld *müssten* alle", "müsse", "*alle Bürger* es plural: *sie müssen* no se distingue, entonces *müssten*."],
      ["andere ermordet worden *seien*", "hätten", "*worden*: pasiva en pasado, siempre con *sein*. Citado y en plural, *seien*."],
      ["manche lasen nur, *was* ihnen", "das", "«Solo lo que les gustaba»: sin sustantivo al que referirse, *was*."]
    ],
    "w-35b": [
      ["Er *habe* gerade schwimmen", "hat", "Lo dice él, no el diario: *habe*."],
      ["sagte, das Tier *sei* mindestens", "ist", "El diario cita sin asegurarlo: *sei*."],
      ["*Ob* er Angst habe", "Wenn", "Una pregunta de sí o no, contada: *ob*."],
      ["ein Krokodil *könne* in diesem", "kann", "El diario cita al experto sin asegurarlo: *könne*."],
      ["Eine Schülerin sagte, das *wisse* sie", "weiß", "El diario cita lo que dijo la alumna: *wisse*."],
      ["und es *bestehe* aus Holz", "besteht", "Sigue siendo lo que informó la policía: *bestehe*."]
    ],
    "w-36": [
      ["Der von ihm *gewählte* Titel", "wählende", "El título fue elegido (*von ihm* = por él): pasivo, Partizip II."],
      ["Eine vom Wind *getragene* Wolke", "tragende", "*vom Wind* = por el viento: la nube es llevada, Partizip II. *tragend* sería la que lleva algo."],
      ["viele Eltern fragen sich, *ob* ihre", "wenn", "Se hacen una pregunta de sí o no: *ob*. *wenn* sería una condición."],
      ["Viele von der Industrie *produzierte* Gefahren", "produzierende", "Los peligros no producen, los produce la industria: pasivo, Partizip II."],
      ["Autos und Fabriken *verschmutzte* Luft", "verschmutzende", "Al aire lo ensucian (*von Autos*): Partizip II. *verschmutzend* = que contamina."],
      ["direkt an der Autobahn *wohnende* Familie", "gewohnte", "La familia que vive ahí: activo, Partizip I. *gewohnt* es otra palabra: habitual."],
      ["wird das 1986 *erschienene* Buch", "erscheinende", "Salió en 1986 y se lee hasta hoy: ya pasó. *ist erschienen* → Partizip II."]
    ],
    "w-36b": [
      ["in einer lange nicht *geöffneten* Schublade", "öffnenden", "Al cajón no lo abrieron: *geöffnet*. *-nd* sería el que abre."],
      ["Tinte *geschriebenen* Seiten sahen", "geschriebene", "*die … Seiten* es plural: *-en*."],
      ["Freiwilligen *organisierte* Gruppe", "organisierende", "Al grupo lo organizan otros: *organisiert*."],
      ["Dachböden *gefundene* Briefe, in", "gefundenen", "En plural y sin artículo, *-e*."],
      ["Großmutter *gesammelten* Rezepte", "sammelnden", "La abuela las juntó; las recetas no juntan nada: *gesammelt*."],
      ["Die im Heft *stehende* Menge", "gestandene", "La cantidad figura ahí todavía: *stehend*."]
    ],
    "w-37": [
      ["Neugierige kommen, *um* ihn", "damit", "Vienen ellos y ven ellos, mismo sujeto: *um … zu*. *damit* llevaría sujeto y verbo conjugado."],
      ["Er *soll* der Prinz von", "will", "Es un rumor (*ein Gerücht*), lo dicen otros: *soll*. *will* sería lo que dice él."],
      ["maskierter Mann soll ihn verletzt *haben*", "sein", "*verletzen* tiene objeto (*ihn*): infinitivo perfecto con *haben*."],
      ["mit Bart soll es gewesen *sein*", "haben", "*gewesen* es de *sein*, que va con *sein*: *gewesen sein*."],
      ["Kaspar *dürfte* sich selbst", "darf", "Suposición, «probablemente»: solo la forma *dürfte*. *darf* es tener permiso."],
      ["Er *kann* nicht der Prinz", "konnte", "Descarta algo hoy: el modal queda en presente y el pasado va en *gewesen sein*."],
      ["Ein armer Junge war *ihnen* nicht", "sie", "No les alcanzaba a ellos: dativo, *ihnen*."]
    ],
    "w-37b": [
      ["«Er *muss* Künstler sein", "darf", "Olga está casi segura: *muss*."],
      ["Er *kann* keinen richtigen", "muss", "«No puede tener un trabajo»: con *kein-*, *kann*."],
      ["Der Mann *soll* früher beim", "will", "Es lo que se dice de él: *soll*."],
      ["«Er *dürfte* eine große Familie", "durfte", "«Probablemente tenga»: *dürfte*, con puntitos."],
      ["«Es *könnte* Gift gewesen", "konnte", "Solo una posibilidad: *könnte*, con puntitos."]
    ],
    "w-38": [
      ["*seit* dem Anschluss Österreichs", "seitdem", "Sigue un sustantivo: la preposición, *seit* + dativo. *seitdem* abre una oración con verbo."],
      ["*Nach* der Flucht über", "Nachdem", "Estilo nominal: con un sustantivo, *nach*. *nachdem* pide sujeto y verbo."],
      ["*Bei* einer Untersuchung", "Wenn", "No hay verbo en esa parte, solo *Untersuchung*: *bei* + dativo. *wenn* pide una oración."],
      ["die Lösung *des* Problems", "dem", "De *das Problem lösen*: el objeto pasa a genitivo, *des Problems*."],
      ["die Berechnung *der* Energie", "die", "De *die Energie berechnen*: el objeto pasa a genitivo, y el femenino es *der*."],
      ["*Trotz* ihrer Leistung", "Obwohl", "Sigue un sustantivo: *trotz* + genitivo. *obwohl* abre una oración con verbo."],
      ["Die Einladung *zum* Bau", "um", "«Para construir», pero con sustantivo: *zum Bau*. *um* pediría *zu* + infinitivo."]
    ],
    "w-38b": [
      ["*Bei* der Zählung geht", "Wenn", "Sigue un sustantivo: *bei*. *wenn* pediría un verbo."],
      ["*Während* der Beobachtung wird", "Als", "Con un sustantivo, «durante»: *während*."],
      ["*Nach* dem Ende der Stunde", "Nachdem", "Sigue un sustantivo: *nach*."],
      ["mit. *Trotz* der Kälte", "Obwohl", "Sigue un sustantivo, sin verbo: *trotz*."],
      ["*Vor* Beginn der Zählung", "Bevor", "Sigue un sustantivo: *vor*."],
      ["Die Auswertung *der* Daten", "die", "«De los datos»: en genitivo plural, *der*."]
    ],
    "w-39": [
      ["arm und fast *hoffnungslos*", "hoffnungsvoll", "Vencido y pobre: *-los* = sin, sin esperanza. *-voll* sería lleno de."],
      ["das kaum *machbar* scheint", "machtlos", "Algo que apenas **se puede** hacer: *-bar*. *machtlos* es de *die Macht*: sin poder."],
      ["ohne Abschluss *beendet*", "geendet", "Con objeto (*sein Studium*) va *beenden*, y *be-* no lleva *ge-*. *enden* es terminar solo."],
      ["das nie ganz *lösbar* ist", "löslich", "Un problema que se puede resolver: *-bar*. *löslich* es lo que se disuelve, como el azúcar."],
      ["nicht für alle *erreichbar*: Frauen", "unerreichbar", "Las mujeres no podían: *nicht … erreichbar*. Con *un-*, las dos negaciones dirían lo contrario."],
      ["Die Einsamkeit aber kennt *jeder*, der", "jeden", "El que conoce es *jeder*, el sujeto. *die Einsamkeit* es el objeto, aunque vaya primero."],
      ["vor einer leeren Seite *gesessen*", "gesetzt", "Estuvo sentado ahí (*einer*, dativo): *sitzen → gesessen*. *gesetzt* es de sentar."]
    ],
    "w-39b": [
      ["Sofía fand Deutsch *unlernbar*. Schuld", "lernbar", "Se queja: *un-*, no se puede aprender."],
      ["«Das Wort ist nicht *unlesbar*»", "ungelesen", "*-bar* es «que se puede»: *lesbar, unlesbar*."],
      ["Zuerst war es *hoffnungslos*. Dann", "hoffnungsvoll", "*-los* es «sin». Después mejora: al principio no tenía esperanza."],
      ["eine *Möglichkeit*, das Fahrrad", "Unmöglichkeit", "Es un lugar donde se puede dejar la bici: *Möglichkeit*."],
      ["Nach einem Monat *baute sie* selbst", "sie baute", "El tiempo ocupa el primer lugar: después, el verbo."],
      ["dass sie *Heimweh* habe", "Fernweh", "Extraña la casa, *Heim*. *Fernweh* es ganas de irse lejos."]
    ],
    "w-40": [
      ["Würde von Menschen *verletzen* lässt", "verletzt", "*sich lassen* va con infinitivo: *lässt sich verletzen* = se puede herir."],
      ["Der Staat *hat* die Würde", "ist", "El Estado **tiene que** proteger: *haben + zu* + infinitivo. Con *sein + zu* sería él el protegido."],
      ["Sie *lassen* sich auch", "können", "«No se pueden abolir»: *lassen sich* + infinitivo. «sich können» no sirve para decir «se puede»."],
      ["ein *entführtes* Flugzeug", "entführendes", "Al avión lo secuestraron: pasivo, Partizip II."],
      ["*Als* das Fernsehen 2016", "Wenn", "Pasó una sola vez, en 2016: *als*."],
      ["schon vorher steht, *wen* der", "wer", "El Estado sacrifica a alguien: ese alguien es el objeto, *wen*."]
    ],
    "w-40b": [
      ["Schrauben *sind* in die Schachtel", "haben", "Mandan los tornillos, «a poner»: *sein … zu*."],
      ["das Modell *sei* nicht reparierbar", "ist", "Lo dice el fabricante, no Felix: *sei*."],
      ["Werkzeug *öffnen lässt*. In", "lässt öffnen", "En la relativa, el que cambia va último: *lässt*."],
      ["Das *lässt sich* in fünf", "lässt", "«Se puede arreglar» lleva *sich*: *lässt sich*."],
      ["ein Radio nicht mehr *zu retten*, weil", "retten", "*sein* pide *zu*: «no se puede salvar»."],
      ["im letzten Jahr siebenundsechzig *zu retten*. Bei", "retten", "«Se podían salvar»: *waren … zu retten*."]
    ],
    "w-41": [
      ["Materiell geht es *den* meisten", "die", "*es geht* + dativo, como *wie geht es dir?*: *den meisten*."],
      ["zurück, in *der* er aufgewachsen", "die", "Creció ahí adentro (*wo?*): dativo, *in der*. *kehrt in die … zurück* es otra oración."],
      ["Infolge *dieses* Umbaus", "diesem", "*infolge* pide genitivo; te lo confirma la *-s* de *Umbaus*."],
      ["*Aufgrund* dieser Erfahrung", "Weil", "Sigue un sustantivo: *aufgrund* + genitivo. *weil* necesita una oración con verbo."],
      ["*Seiner* Analyse zufolge", "Seine", "*zufolge* va detrás, y con dativo: *seiner Analyse zufolge*."],
      ["am Ende schwer *geworden* war", "worden", "Ponerse difícil: *werden* solo, sin otro participio, *geworden*."],
      ["wollen statt *einer* Rechnung", "eine", "*statt* pide genitivo: *einer Rechnung*. Lo que quieren (*eine Geschichte*) sí va en acusativo."]
    ],
    "w-41b": [
      ["Infolge *der* Schließung", "die", "*infolge* + genitivo: *die Schließung* → *der*."],
      ["Statt *eines* Beschwerdebriefs", "einem", "*statt* + genitivo: *eines …briefs*, con *-s*."],
      ["am Wochenende, *ohne* eine Rechnung", "ohne dass", "Son los mismos los que trabajan: *ohne … zu*."],
      ["Er stirbt, *ohne dass* es jemand", "ohne", "Uno se muere y otro no se da cuenta: *ohne dass*."],
      ["*Einem* Bericht der Zeitung", "Eines", "*zufolge* va atrás y pide dativo: *einem Bericht*."]
    ],
    "w-42": [
      ["Die Gegner *hingegen* warnen", "wohingegen", "*warnen* sigue en su lugar: es el adverbio, *hingegen*. *wohingegen* mandaría el verbo al final."],
      ["Ob das Wort rassistisch ist, *hatte* das", "war", "«No tenía que decidir»: *haben + zu* + infinitivo. Con *sein + zu* sería lo que hay que decidir."],
      ["Außerdem *ärgerten sich Anwohner* über", "Anwohner ärgerten sich", "*außerdem* ocupa el primer lugar: el verbo va enseguida."],
      ["*Den* Philosophen Amo kannten", "Der", "Los que conocían son los especialistas; a él lo conocían: objeto adelante, *den*."],
      ["nur Spezialisten, *während* heute", "hingegen", "*eintippt* está al final: hace falta una conjunción, *während*. *hingegen* no mueve el verbo."],
      ["*Dennoch* wäre es naiv", "Obwohl", "*wäre* viene enseguida: adverbio, *dennoch*. *obwohl* lo mandaría al final."],
      ["erklärt nichts, *wohingegen* eine", "dagegen", "*kann* cierra la oración: conjunción, *wohingegen*. Con *dagegen* el verbo iría segundo."]
    ],
    "w-42b": [
      ["Meines *Erachtens* ist diese", "Meinung", "*Meines Erachtens* es fija. *Meinung* va con *nach*."],
      ["tun gern so, als *entstünde* Leistung", "entsteht", "«Hacer como si»: *so tun, als* + la forma de imaginar."],
      ["Darüber *hinaus* hätte ich", "hinein", "La fórmula es *darüber hinaus*, además."],
      ["*Einerseits* gönne ich jedem", "Andererseits", "Es la primera de las dos: *einerseits*."],
      ["*Während* eine Werbeagentur", "Hingegen", "El verbo de su parte va al final, *kann*: *während*, mientras que."],
      ["Ich frage mich *allerdings*, wer", "obwohl", "«Eso sí»: *allerdings*, adentro de la frase."],
      ["Halbjahr gab es *zwar* weniger", "denn", "Más adelante viene *aber*: lo prepara *zwar*."]
    ],
    "w-43": [
      ["eine alte Frau, *als wäre er* ein", "als er wäre", "Con *als* solo (sin *ob*), el verbo va pegado: *als wäre er*."],
      ["Aus seinen Notizen ließ sie ein Buch *machen*", "gemacht", "*lassen* + infinitivo = hacer que otro lo haga."],
      ["es wurde verkauft, *als* hätte", "als ob", "*hätte* viene enseguida: *als* solo. Con *als ob* iría al final."],
      ["hätte gerade sie wissen *müssen*", "gemusst", "Reproche: *hätte* + dos infinitivos. Con otro verbo al lado, nunca *gemusst*."],
      ["Sie klingt so, *als ob* Nietzsche", "als", "*wäre* está al final: *als ob*. Con *als* solo iría pegado: *als wäre Nietzsche…*"],
      ["So einfach ist es nicht, *es sei denn*", "als dass", "«A menos que uno lea solo la mitad»: *es sei denn*, y la oración sigue en orden normal."],
      ["zu widersprüchlich, *als dass* ihn", "sodass", "Demasiado … **como para que**: *zu* + adjetivo, *als dass* + Konjunktiv II."]
    ],
    "w-43b": [
      ["man mir auch *sagen sollen*.", "gesagt sollen", "Con *hätte* y un modal, al final van dos infinitivos."],
      ["gewartet, *als ob* gleich", "als", "El verbo va al final, *würde*: *als ob*. Con *als* iría enseguida."],
      ["mich an, *als wäre ich* von", "als ich wäre", "Sin *ob*, el verbo va pegado a *als*."],
      ["Man *hätte* mich warnen", "hatte", "No me avisaron: *hätte*, con puntitos."],
      ["beleidigt, *zu* höflich", "so", "Más adelante viene *als dass*: «demasiado… como para que»."],
      ["früh «Wie bitte?», *es sei denn*, man", "als ob", "«A menos que»: *es sei denn*, con el orden de siempre."]
    ],
    "w-44": [
      ["«Ich verstehe nur *Bahnhof*", "Spanisch", "*nur Bahnhof verstehen* = no entender nada. Por eso él busca los trenes por la ventana."],
      ["dass er Tomaten auf den *Augen* gehabt", "Ohren", "*übersehen* = no ver algo que está ahí: *Tomaten auf den Augen haben*."],
      ["Bei den Redewendungen *trifft* das", "schlägt", "«Dar en el clavo» es *den Nagel auf den Kopf **treffen***."],
      ["gratuliert, der *Schwein* gehabt", "Hunger", "Lo felicitan porque tuvo suerte: *Schwein haben*."],
      ["eine Schachtel, in *die* kein", "der", "*schauen in* + acusativo: la mirada va hacia adentro (*wohin?*)."],
      ["Manchen Lesern kommt das *spanisch* vor", "chinesisch", "Lo que nos suena raro, a ellos les parece español: *Das kommt mir spanisch vor*."],
      ["*Wer* Deutsch lernt, darf", "Wenn", "«El que aprende alemán»: *wer*, sin otro sujeto. Con *wenn* faltaría quién aprende."]
    ],
    "w-44b": [
      ["*Als* er mich zum", "Wenn", "Pasó una sola vez: *als*."],
      ["zu mir: «Ich drücke *dir* die", "dich", "La suerte es para él: *dir*."],
      ["«Der geht mir auf den *Keks*»", "Käse", "El modismo es fijo: *auf den Keks gehen*."],
      ["«Man kauft doch nicht die *Katze* im", "Hund", "Comprar a ciegas: *die Katze im Sack*."],
      ["mich an, *als wäre ich* unter", "als ob ich wäre", "Con *als* solo, el verbo va enseguida."],
      ["Er war voll ins *Fettnäpfchen* getreten", "Schlauch", "Meter la pata: *ins Fettnäpfchen treten*."]
    ],
    "w-45": [
      ["Herren, hiermit *beantrage ich* Einsicht", "ich beantrage", "*hiermit* ocupa el primer lugar: después va el verbo y recién ahí *ich*."],
      ["den Staat geschützt *zu haben*", "zu sein", "«Convencida de haber protegido»: *schützen* tiene objeto, va con *haben*."],
      ["ohne ihn *veröffentlicht* zu haben", "veröffentlichen", "«Sin haberlo publicado»: participio + *zu haben*."],
      ["*Den* Grund kann sie", "Der", "La ficha (*sie*) no puede comunicar el motivo: el objeto va adelante, *den Grund*."],
      ["eine Diktatur *sei* die Schweiz", "habe", "Cita en pasado: *gewesen* va con *sein*, y en Konjunktiv I es *sei*."],
      ["«Ich bitte *Sie*, mir", "Ihnen", "«Le pido», pero *bitten* lleva acusativo: *ich bitte Sie*."],
      ["Mit *freundlichen* Grüßen", "freundliche", "*mit* pide dativo; plural sin artículo, el adjetivo lleva *-en*."]
    ],
    "w-45b": [
      ["*hiermit* wende ich mich", "damit", "«Por la presente»: *hiermit*, y el verbo enseguida."],
      ["Ich bitte Sie, geeignete Maßnahmen *zu ergreifen* und", "ergreifen", "*bitten* + coma: *zu* delante del infinitivo."],
      ["Bezüglich *der* Uhrzeit", "die", "*bezüglich* + genitivo: *die Uhrzeit* → *der*."],
      ["Lösung *erhalten zu haben*. Sollte", "zu erhalten haben", "«No haber recibido»: participio, *zu* y *haben*."],
      ["Ich *wäre* Ihnen dankbar", "bin", "Un pedido cortés: *wäre*, y después *könnten*."]
    ],
    "w-46": [
      ["Was ist hier *eigentlich* los", "halt", "Una pregunta con curiosidad: *eigentlich*. *halt* es resignación, y va en afirmaciones."],
      ["Das klingt *ja* furchtbar", "denn", "Es una afirmación con sorpresa: *ja*. *denn* como partícula va en preguntas."],
      ["Moment mal, wer durfte *denn* da", "ja", "Pregunta con interés: *denn*. *ja* no va en preguntas."],
      ["Unfall gewesen, er *habe* zu", "sei", "*gehören* va con *haben*: en la cita, *er habe gehört*."],
      ["Plattform macht das *eben* meistens", "ruhig", "Es así y no hay vuelta: *eben*. *ruhig* da permiso, sobre todo en un imperativo."],
      ["Lesen Sie *doch mal* einen", "mal doch", "Las partículas tienen orden fijo: *doch* va antes que *mal*. Juntas hacen una invitación."],
      ["Und dann antworten Sie *ruhig*", "wohl", "Da permiso, «conteste tranquilo»: *ruhig*. *wohl* supone algo, no acompaña un imperativo."]
    ],
    "w-46b": [
      ["Ist *denn* was passiert", "halt", "En una pregunta con preocupación, *denn*."],
      ["«Du rufst *doch* sonst", "denn", "«Pero si siempre…»: *doch*. *denn* va en preguntas."],
      ["Regnet es bei euch *eigentlich* auch", "eben", "Cambia de tema: «che, ¿y…?», *eigentlich*."],
      ["«Ich bin *eben* müde", "etwa", "«Y bueno, estoy cansada»: *eben*."],
      ["Mach dir *doch mal* eine", "mal doch", "Una sugerencia, y el orden es fijo: *doch mal*."],
      ["«Du hast *eben* nie gefragt", "denn", "«Y bueno, nunca preguntaste»: *eben*. *denn* va en preguntas."]
    ],
    "w-47": [
      ["Geschrieben *hat ihn* Rosa Luxemburg", "ihn hat", "Antes del verbo entra un solo elemento, y ya está *geschrieben*."],
      ["ohne Hinweis, *wohin* sie gehört", "wo", "Indica a qué lugar va: «corresponderle un lugar» se dice con *wohin*, dirección."],
      ["Trotzdem macht sie *ihnen einen Vorwurf*", "einen Vorwurf ihnen", "Un pronombre y un sustantivo: el pronombre va primero."],
      ["dass sie *nicht die bürgerliche*, sondern", "die bürgerliche nicht", "Niega una sola parte y la corrige con *sondern*: *nicht* va justo adelante de esa parte."],
      ["*Den* Grund für die Freiheit", "Der", "La que nombra es ella (*sie selbst*); el motivo es el objeto, adelante para enlazar."],
      ["Beenden konnte Luxemburg *den Text nicht*", "nicht den Text", "Niega toda la oración: *nicht* va después del objeto. Adelante pediría un *sondern*."],
      ["*Einen besseren* Beweis", "Ein besserer", "La que no se lo podría inventar es *sie*: *Beweis* es el objeto, en acusativo."]
    ],
    "w-47b": [
      ["«*Den* Mann beißt der", "Der", "Al hombre lo muerden: *den*, aunque vaya primero."],
      ["wer *wen* beißt, sondern", "wem", "A quién muerde: acusativo, *wen*."],
      ["Er eröffnet ihn *noch nicht*, weil", "nicht noch", "«Todavía no» es *noch nicht*, en ese orden."],
      ["Und *auch sie selbst* war nicht", "nicht sie selbst", "Suma otro caso, la gata: *auch*. El *nicht* ya viene después."],
      ["dasselbe, *darf sie* gedruckt", "sie darf", "Lo de antes de la coma ocupa el primer lugar."],
      ["«Gelernt *habe ich* viel", "ich habe", "*Gelernt* ocupa el primer lugar: después, el verbo."]
    ],
    "w-48": [
      ["erschien ein Buch, *dessen* Titel", "deren", "«Cuyo título»: el dueño es *das Buch*, neutro, *dessen*. *deren* es para femenino o plural."],
      ["Westdeutschen so stolz *auf* ihre", "von", "«Orgulloso **de**», pero *stolz **auf*** + acusativo."],
      ["sie waren abhängig von *diesem* Gefühl", "dieses", "*von* pide siempre dativo: *diesem Gefühl*."],
      ["Die Überlebenden waren *darauf* angewiesen", "davon", "«Dependían **de** que…», pero *angewiesen **auf***: lo anuncia *darauf*."],
      ["Dann gedachte Weizsäcker *der* Toten", "die", "*gedenken* (recordar con respeto) pide genitivo: plural, *der Toten*."],
      ["sollte man sich *dessen* bewusst", "davon", "«Consciente **de**», pero *bewusst* lleva genitivo: *sich dessen bewusst sein*."],
      ["Das andere bedarf *einer* Frage", "eine", "*bedürfen* (necesitar, culto) pide genitivo: *einer Frage*."]
    ],
    "w-48b": [
      ["Diego Angst *vor* einer", "von", "«Miedo a» es *Angst vor*, con dativo."],
      ["zufrieden *mit* seiner Arbeit, aber", "von", "«Conforme con»: *zufrieden mit*."],
      ["Die Sehnsucht *nach* den", "von", "«Nostalgia de»: *Sehnsucht nach*."],
      ["*Ich bin mir* der Situation", "Ich bin mich", "«Soy consciente de»: *sich bewusst sein*, con *mir*."],
      ["Minuten lang war Diego überzeugt *davon*, dass", "darauf", "*überzeugt von*: delante de una frase, *davon*."],
      ["mit einer Ruhe, auf *die* er", "der", "*neidisch auf* + acusativo: *die Ruhe → auf die*."],
      ["ein wenig stolz *darauf*, dass", "davon", "*stolz auf*: delante de una frase, *darauf*."]
    ],
    "w-49": [
      ["Im Folgenden *wird* eine Frage", "es wird", "Si otra cosa ocupa el primer lugar, el *es* impersonal desaparece."],
      ["Auch *der* besten Kopie", "die", "*fehlen* pide dativo: a la copia le falta algo, *der besten Kopie*."],
      ["Es ist davon *auszugehen*, dass", "ausgegangen", "«Cabe suponer que»: *sein + zu* + infinitivo, y el *zu* se mete en el separable."],
      ["politische Schlüsse *gezogen*. Eine", "gemacht", "«Sacar conclusiones» es *Schlüsse **ziehen***."],
      ["*Es* handelt sich um das", "Das", "*sich handeln um* (tratarse de) tiene siempre el mismo sujeto: *es*."],
      ["die heute zu *lösende* Aufgabe", "gelöste", "«La tarea por resolver»: *zu* + Partizip I. Con el Partizip II ya estaría resuelta, y sin *zu*."],
      ["hier noch Anwendung *findet*", "macht", "*Anwendung **finden*** = aplicarse. El verbo es fijo."]
    ],
    "w-49b": [
      ["*Es wird* häufig behauptet", "Man wird", "Sin decir quién: *es wird behauptet*."],
      ["ist die einfache Rechnung *zu nennen*. Angenommen", "genannt", "«Hay que mencionar»: *ist … zu* + infinitivo."],
      ["Es handelt sich also nicht *um* Pech", "von", "«Se trata de»: *es handelt sich um*."],
      ["Es ist davon *auszugehen*, dass", "zu ausgehen", "En los que se parten, el *zu* va en el medio."],
      ["Es *zeigt sich* jedoch, dass", "zeigt", "«Se ve que»: *es zeigt sich*."],
      ["Einschränkend *sei* darauf", "ist", "La fórmula de los libros lleva *sei*: «cabe señalar»."]
    ],
    "w-50": [
      ["*Erstere* findet man", "Letztere", "La familia y el pueblo son la comunidad, *Gemeinschaft*, la primera de las dos: *Erstere*."],
      ["warmen Gemeinschaft, *womit* vor", "wodurch", "*etwas meinen **mit***: «con lo cual se quería decir», *womit*."],
      ["sein Inneres zeigen, *wodurch* er", "dadurch", "*wird* está al final: relativo, *wodurch* = por lo cual. *dadurch* empieza una oración nueva."],
      ["Plessner räumt *ein*, dass", "auf", "Admite un punto: *einräumen*. *aufräumen* es ordenar la casa."],
      ["jüdischen Familie, *weshalb* der", "deshalb", "*verlor* y *floh* van al final: *weshalb*. Con *deshalb* el verbo iría enseguida."],
      ["Demnach *hätte* Plessner recht", "wäre", "«Tener razón» es *recht **haben***: *hätte recht*, no con *sein*."],
      ["*Dies* ist vielleicht kein", "Dieser", "Retoma toda la idea anterior, no un sustantivo: neutro, *dies*."]
    ],
    "w-50b": [
      ["*Dies* galt für Gedichte", "Dieser", "Retoma toda la idea de antes: *dies*."],
      ["kam etwas, *womit* niemand", "was", "*rechnen mit*: *wo* + *mit*."],
      ["zusammenfassen, *und zwar* in", "sondern", "Agrega un detalle: *und zwar*."],
      ["*Letztere* merkten bald", "Letzterer", "Son varios, los que acortaron: *letztere*."],
      ["hieß in jeder Fassung anders, *was* peinlich", "das", "«Lo cual»: *was* retoma toda la idea."],
      ["Merkwürdiges übrig, *nämlich* genau", "denn", "Precisa qué quedó: *nämlich*, «a saber»."],
      ["*Im Gegensatz dazu* bekam", "Darüber hinaus", "Contrasta con el texto de Ana."]
    ],
    "w-51": [
      ["Kann man wegen *eines* Salats", "einem", "Por escrito *wegen* va con genitivo; lo confirma la *-s* de *Salats*."],
      ["Plakate kleben, auf *denen* stand", "den", "Relativo en dativo plural: *denen*. *den* es el artículo."],
      ["EU genauso viel *wie* die", "als", "Valen lo mismo: con *genauso* va *wie*. *als* necesita un comparativo, como *mehr*."],
      ["*Als ob* die Identität", "Als", "*wohnte* está al final: *als ob*. Con *als* solo, el verbo iría pegado."],
      ["möglichst nichts mehr mit *den* Deutschen", "die", "*mit* pide siempre dativo; en plural, *die → den*."],
      ["man nehme *den* Kindern", "die", "Les sacan algo a los chicos: la persona va en dativo plural, *den Kindern*."],
      ["Für ein Kind, *das* zu Hause", "dass", "Retoma *ein Kind*, «un chico **que** habla»: relativo neutro, con una sola s."]
    ],
    "w-51b": [
      ["die Firma *sei* schon da", "ist", "Cuenta lo que dijo el jefe: *sei*."],
      ["am Telefon, *wie hoch* seine", "wie viel", "Un importe se pregunta con *wie hoch*."],
      ["und verstand nicht, *warum* im Zimmer", "weil", "Es una pregunta metida en otra: *warum*."],
      ["Einmal schrieb *ihr* die Nachbarin", "sie", "Ella recibe el mensaje: *ihr*."],
      ["«Notiz: keine *Nachricht*. Nur", "Note", "*die Notiz* es un apunte; la noticia es *die Nachricht*."]
    ],
    "w-52": [
      ["höfliche Dankrede erwarten *können*", "gekonnt", "*hätte* + dos infinitivos: con otro verbo al lado, el modal no va en participio."],
      ["umgekehrt *werde* er von", "habe", "Es alentado por su público: pasiva, *werden* + participio, en Konjunktiv I."],
      ["Sie sagt nur, *man könne* sie", "dass man könne", "Sin *dass*, orden normal: el verbo va segundo. Con *dass* tendría que ir al final."],
      ["Ihr Vater *war* schon Jahre", "hatte", "*eintreten* (entrar) va con *sein*: *war eingetreten*."],
      ["Deutlicher lässt sich kaum *zeigen*", "gezeigt", "*lässt sich* + infinitivo = se puede mostrar. El participio iría con *werden*."],
      ["*Dennoch* ist dem Satz", "Obwohl", "*ist* viene enseguida: adverbio, *dennoch*. *obwohl* mandaría el verbo al final."],
      ["hätten Sie es nicht *gekonnt*", "können", "Sin otro verbo al lado, el modal sí va en participio: *gekonnt*."]
    ],
    "w-52b": [
      ["«Meines *Erachtens* überwiegen", "Meinung", "*Meines Erachtens* es fija."],
      ["*Hätte* man ihm damals", "Wenn", "El verbo está primero y no hay *wenn*: *hätte*."],
      ["dass er eines Tages freiwillig über Vor- und Nachteile von Selbstbedienungskassen sprechen *würde*, hätte", "wurde", "Lo imagina: *würde*, con puntitos."],
      ["Das Thema *wird* gezogen", "werden", "El tema es uno solo: *wird*."],
      ["Früher *wäre* er rot", "hätte", "*werden* va con *sein*: *wäre … geworden*."],
      ["Sie hat aufgehört *zu schreiben*.", "schreiben", "*aufhören* pide *zu*."]
    ],
    "i-02": [
      ["Helmut Simon *kommen* aus", "kommt", "Son dos, Erika y Helmut: *kommen*. *kommt* es para uno solo."],
      ["*Wer* ist das? Ist er", "Wo", "Enseguida pregunta si es un turista: quiere saber quién es, *wer*. *wo* es dónde."],
      ["*Wie* heißt er? Das", "Wer", "«¿**Cómo** se llama?»: *wie heißt er?* *wer* es quién."],
      ["*Woher* kommt Ötzi", "Wo", "Lo que sigue es *aus Österreich oder aus Italien*: pregunta de dónde, *woher*. *wo* es dónde."],
      ["wohnt» er *in* Bozen", "aus", "Dice dónde vive: *wohnen in*. *aus* va con *kommen*, de dónde viene."],
      ["Und *wo* ist Bozen", "woher", "La respuesta es *In Italien*, el lugar donde está: *wo*. *woher* va con *kommen*."]
    ],
    "i-04": [
      ["Lehrer und hat *eine* Idee", "einen", "*die Idee* es femenina y no cambia: *eine*. *einen* es solo para las palabras que llevan *der*."],
      ["das Haus braucht *einen* Namen", "ein", "*der Name* es lo que la casa necesita: *ein* pasa a *einen*."],
      ["Ein Kind ist wie *eine* Pflanze", "ein", "*die Pflanze* lleva *eine*. Las palabras que terminan en *-e* suelen ser femeninas."],
      ["Die Kinder dort *haben* einen", "hat", "Son varios chicos: *haben*. *hat* es para uno solo."],
      ["verbietet er *den* Kindergarten", "der", "*der Kindergarten* es lo que el ministro prohíbe: *der* pasa a *den*."],
      ["Erst 1860 *haben die Kinder* in", "die Kinder haben", "El año ocupa el primer lugar: después va el verbo, *haben*, y recién ahí los chicos."],
      ["gründet sie auch *einen*. Das", "eine", "Quiere decir «uno», un *Kindergarten*, y es lo que ella funda: *einen*. *eine* sería para una palabra con *die*."]
    ],
    "i-07": [
      ["Er hat *einen* Herrn. Hans", "ein", "*der Herr* es lo que Hans tiene: *ein* pasa a *einen*."],
      ["Er *darf* nicht weggehen", "muss", "No es libre: irse está prohibido, *darf nicht*. *muss nicht* quiere decir «no hace falta»."],
      ["Hans *will* das nicht mehr", "wollt", "*wollen* cambia con *er*: *er will*. *wollt* es para *ihr*, ustedes."],
      ["Er kann *in die Stadt gehen*", "gehen in die Stadt", "Ya está *kann*: el otro verbo, *gehen*, se va al final de todo."],
      ["Dann *ist er* frei, und", "er ist", "*dann* ocupa el primer lugar: después va el verbo, y *er* queda detrás."],
      ["Dann *muss* Hans zurück", "musst", "Habla de Hans: *er muss*, sin *-t*. *musst* es para *du*."],
      ["Das *wollen* die Reichen", "will", "Los que quieren son los ricos, varios: *wollen*, aunque vengan después del verbo."]
    ],
    "i-10": [
      ["und *sein* Geld ist überall", "ihr", "La plata es de Jakob Fugger, un hombre: *sein*. *ihr* es «su» de ella o de ellos."],
      ["Kaiser braucht *seinen* Kredit", "sein", "*der Kredit* es lo que el emperador necesita: *sein* pasa a *seinen*."],
      ["Heute *gibt es* dort 67", "es gibt", "*heute* ocupa el primer lugar: después va el verbo, *gibt*, y recién ahí *es*."],
      ["Und *ihre* Miete? 88", "seine", "El alquiler es de la gente que vive ahí, de ellos: *ihre*. *seine* sería de un solo hombre."],
      ["Nicht jeder *darf* dort wohnen", "dürfen", "*jeder* es «cada uno», y va como uno solo: *jeder darf*."],
      ["Fugger und *seine* Familie", "sein", "El dueño es él, *sein-*, y la *-e* la pone *die Familie*: *seine*."],
      ["*Dein* Bus kommt zu spät", "Deinen", "El colectivo es el que llega tarde: *dein Bus*. *deinen* es para lo que uno toma, ve o espera."]
    ],
    "i-13": [
      ["ist Maler und zeigt *ihr* seine Arbeit", "sie", "Le muestra su trabajo **a ella**: *sie* pasa a *ihr*."],
      ["Sie gibt *den* Raupen Blätter", "die", "Las orugas son las que reciben las hojas: en plural, *die* pasa a *den*."],
      ["die Puppe und *den* Schmetterling", "der", "La mariposa es lo que ella ve, y es *der Schmetterling*: *der* pasa a *den*."],
      ["verkauft und *ist* mit ihrer Tochter", "hat", "Viajó de un lugar a otro: *ist … gefahren*. *hat* va con vender, *hat … verkauft*."],
      ["versklavte Frauen *ihr* geholfen", "sie", "Decimos «la ayudaron», pero *helfen* es «darle ayuda **a** alguien»: *ihr*."],
      ["von ihrem Leben *erzählt*. Das", "erzählen", "Más atrás está *haben*: al final va la forma de pasado, *erzählt*. Los que empiezan con *er-* no llevan *ge-*."],
      ["und hat *den* Forschern sehr", "die", "*gefallen* es «gustarle **a** alguien». A los investigadores: *die* pasa a *den*."]
    ],
    "i-16": [
      ["viel mehr *als* seine Kollegen", "wie", "*mehr* compara, «más que»: va con *als*. *wie* va cuando antes hay *so*."],
      ["und wählt die *beste*. Unsere", "bessere", "Elige una entre todas las posibles, la mejor de todas: *die beste*. *die bessere* es la mejor de dos."],
      ["aber eine *bessere* ist nicht", "beste", "Compara con la nuestra, «una mejor que ésta»: *eine bessere*. *beste* es «la mejor de todas» y va con *die*."],
      ["erleben die *schlimmsten* Dinge", "schlimmste", "*Dinge* son varias cosas: detrás de *die* en plural, el adjetivo termina en *-en*."],
      ["Alles ist *am besten* so", "beste", "No sigue ningún sustantivo: «lo mejor» se dice *am besten*. *beste* va delante de uno, *die beste Welt*."],
      ["und die *meisten* Leute", "meiste", "«La mayoría de la gente» es singular, pero *Leute* es plural: *die meisten Leute*."],
      ["ist nicht so naiv *wie* er", "als", "Antes hay un *so*: «tan ingenuo **como** él», *so … wie*. *als* va con las formas en *-er*."]
    ],
    "i-18": [
      ["Präsident steht *auf* und sagt", "an", "Se para para hablar: *aufstehen*. *anstehen* es hacer cola."],
      ["das falsche Wort *gesagt hat*", "hat gesagt", "Empieza con *dass*: el verbo que cambia, *hat*, se va al final de todo."],
      ["Er meint, *dass* der Präsident", "das", "«Opina **que**…»: *dass*, con dos eses. *das* es «el» o «eso»."],
      ["Sitzung beenden, *weil* er nichts", "denn", "El verbo está al final, *erwartet*: eso lo hace *weil*. Con *denn* sería *denn er erwartet nichts Gutes*."],
      ["ein falsches Wort sagen, *spricht vielleicht ein Wunsch* mit", "ein Wunsch spricht vielleicht", "La parte de *wenn* ocupa el primer lugar: después de la coma va el verbo."],
      ["nicht, weil er uns *peinlich ist*", "ist peinlich", "Con *weil* el verbo cierra la frase: primero *peinlich*, último *ist*."],
      ["*Wenn* wir müde sind", "Dass", "«**Cuando** estamos cansados, elegimos mal»: *wenn*. *dass* es «que», como en *sie sagen, dass…*"]
    ],
    "i-21": [
      ["dreißig war, *suchte sie* eine", "sie suchte", "La parte de *als* ocupa el primer lugar: después de la coma va el verbo."],
      ["Das gefiel *seiner* Mutter nicht", "seine", "No le gustó **a** la madre: *gefallen* pide la forma del que recibe, *seine* pasa a *seiner*."],
      ["Sie *fuhr* nach Paris", "fährt", "Sigue *und arbeitete*: está contando en pasado. *fahren* cambia por dentro: *fuhr*."],
      ["Das Paar *lebte* neun Jahre", "lebten", "La pareja son dos personas, pero *das Paar* es una sola palabra en singular: *lebte*."],
      ["was der Krieg *ihr* nahm", "sie", "La guerra le sacó algo **a ella**: *ihr*. *sie* sería la cosa que se llevó."],
      ["Aber *als* es endlich erschien", "wenn", "El libro salió una sola vez, en el pasado: *als*. *wenn* es «cada vez que»."],
      ["Frau *den* Friedensnobelpreis", "der", "El premio es lo que ella recibe, y es *der Preis*: *der* pasa a *den*."],
      ["Woche später *fielen* in Sarajevo", "fiel", "Lo que se oyó son dos tiros, *zwei Schüsse*, aunque vengan después: *fielen*."]
    ],
    "i-24": [
      ["in zwei Zimmern, *die* klein", "denen", "Las piezas son las que son chicas: *die*. *denen* sería «en las que» o «a las que»."],
      ["den Freund, *der* ihm oft", "den", "El amigo es el que manda la plata: *der*. El *den* de adelante es de la otra parte, no se copia."],
      ["weil seine Röcke *im Pfandhaus sind*", "sind im Pfandhaus", "Con *weil* el verbo va al final de todo: *sind*."],
      ["eine lange Jacke, *die* Männer", "den", "Los hombres la usaban a ella, a *die Jacke*, y *die* no cambia. *den* sería para una palabra con *der*."],
      ["ist ein Ort, an *dem* man", "den", "Es el lugar **donde** uno recibe plata, no adonde va: *der Ort* da *an dem*."],
      ["Einen Mann, *der* keinen", "den", "El hombre es el que no lleva abrigo: *der*. *einen* es porque a él no lo dejan entrar, y eso es la otra parte."],
      ["Das Buch, an *dem* Marx", "das", "Trabajar en un libro es *an einem Buch schreiben*: *das Buch* da *an dem*."],
      ["Ein Rock, *den* man trägt", "der", "Uno se pone la levita, ella no hace nada: *der Rock* pasa a *den*."]
    ],
    "i-27": [
      ["Französisch und Russisch *gesprochen*. Wie", "sprechen", "«Se habla en cuatro idiomas», sin decir quién: *wird … gesprochen*. Con *sprechen* faltaría el que va a hablar."],
      ["Bis dahin *wurde* vor Gericht", "hat", "«Se traducía», sin decir quién: *wurde … übersetzt*. Con *hat* haría falta nombrar al que traduce."],
      ["auf jedem Platz *liegt* ein", "legt", "El auricular ya está ahí, apoyado: *liegen*. *legen* es ponerlo."],
      ["Nach 85 Minuten *wird* die", "werden", "El grupo son varias personas, pero *die Gruppe* es una sola palabra en singular: *wird*."],
      ["und was hier *erzählt wird*, ist", "wird erzählt", "«Lo que se cuenta acá»: después de *was*, el verbo que cambia, *wird*, va último."],
      ["Er *wird* zum Tode verurteilt", "hat", "Sauckel no condena a nadie, lo condenan a él: *wird … verurteilt*."],
      ["wurde bald *von* den Vereinten", "durch", "Quién lo adoptó se dice con *von*, y *den* lo confirma. Con *durch* sería *durch die*."],
      ["und heute *wird* bei fast", "werden", "«Se trabaja así»: no se dice quién, y entonces va siempre como si fuera uno, *wird*."]
    ],
    "i-29": [
      ["sowohl höflich *als* auch", "sondern", "*sowohl … als auch*: tanto una cosa como la otra. *sondern auch* va detrás de *nicht nur*."],
      ["Er will *weder* höflich", "entweder", "Más adelante viene *noch*: ni una cosa ni la otra, *weder … noch*. *entweder* pide *oder*."],
      ["zwar sterben, *aber* wir", "sondern", "*zwar* es «es cierto que…» y prepara un pero: *aber*. *sondern* necesita antes un *nicht*."],
      ["nicht die Kultur, *sondern* die", "aber", "«No la cultura, **sino** la angustia»: después de un *nicht* que se corrige, *sondern*."],
      ["denkt, desto *freier ist er*", "freier er ist", "Detrás de *desto* y la comparación va enseguida el verbo: *desto freier ist er*."],
      ["sich entscheiden: *entweder* für", "weder", "Más adelante viene *oder*: o una cosa o la otra, *entweder … oder*. *weder* pide *noch*."],
      ["weil er *Jude war*, und", "war Jude", "Con *weil* el verbo va al final de su parte: *war*."],
      ["Zwar *ist man* nachher", "man ist", "*zwar* ocupa el primer lugar: después va el verbo, *ist*."]
    ],
    "i-31": [
      ["Es ist komplett gebaut *worden*, aber", "geworden", "Ya hay otra forma de pasado, *gebaut*: «fue construida» se cierra con *worden*. *geworden* va solo, «se volvió»."],
      ["in den Dörfern *wurde* diskutiert", "wurden", "«Se discutió»: no se dice quién, y va como si fuera uno, *wurde*. Los pueblos son el lugar, no los que discuten."],
      ["Das Volk *soll* gefragt", "sollen", "El pueblo es mucha gente, pero *das Volk* es una palabra en singular: *soll*."],
      ["denn *wer* Kreisky nicht", "wenn", "«**El que** no lo quería»: *wer*. Con *wenn*, «si», faltaría decir quién no lo quería."],
      ["November 1978 *ist* abgestimmt", "hat", "El *worden* del final te avisa: «se votó» es *ist abgestimmt worden*. *hat* nunca va con *worden*."],
      ["und nun *durfte* es nicht", "musste", "Ganó el No y quedó prohibido usarla: *durfte nicht*. *musste nicht* es «no hacía falta»."],
      ["kein Atomkraftwerk betrieben *werden*. Kreisky", "worden", "Más atrás está *kann*, y pide un infinitivo al final: *werden*. *worden* va con *ist*."],
      ["Auf dem Gelände *stehen* Solarzellen", "stellen", "Los paneles ya están ahí, parados: *stehen*. *stellen* es ponerlos."]
    ],
    "i-33": [
      ["ein Institut, *das* es noch", "dass", "«Un instituto **que** no hay en otro lado»: habla de *das Institut*, *das* con una sola s."],
      ["an den gut *besuchten* Frageabenden", "besuchenden", "La gente va a esas noches, ellas no visitan a nadie: *besucht-*. *besuchend-* es «que visita»."],
      ["1920 *wird* er nach", "hat", "Al final dice *verprügelt*: le pegan a él, no pega él. Por eso *wird*."],
      ["1933 stürmen *schreiende* Studenten", "schreienden", "Son varios y no hay artículo adelante: *schreiende*, con la *-e* de *die Studenten*."],
      ["aus der *geplünderten* Bibliothek", "plündernden", "A la biblioteca la saquearon: *geplündert-*. *plündernd-* es «que saquea», como los estudiantes."],
      ["fliegende Bücher, sein *brennendes* Lebenswerk", "brennende", "*das Lebenswerk*: *sein* no muestra esa *-s*, entonces la lleva el adjetivo, *brennendes*."],
      ["Der *verhasste* Paragraf", "hassende", "El artículo no odia a nadie, lo odian a él: *verhasst*. *hassend* es «que odia»."],
      ["Ganz verschwunden *ist* er", "hat", "Desaparecer es pasar de estar a no estar: esos cambios van con *sein*, *ist verschwunden*."]
    ],
    "i-35": [
      ["hat es übersetzt und *ihm* gewidmet", "ihn", "El libro, *es*, es lo dedicado. Mendelssohn es **a quién** se lo dedica: *ihm*."],
      ["Könne er das nicht, *müsse er* Christ", "er müsse", "«Si no puede…» ocupa el primer lugar, aunque no haya *wenn*: después va el verbo."],
      ["glauben alle, er *habe* keine", "sei", "«**Tener** argumentos» va con *haben*, y contado como idea de otros es *er habe*. *sei* viene de *sein*."],
      ["und mit *niemandem* darüber", "niemanden", "Después de *mit*: *niemandem*, con *-m*. El *niemanden* de antes es a quien no quiere convertir."],
      ["alles drucken lassen, *was* er", "das", "«Todo **lo que** piensa»: después de *alles* va *was*."],
      ["drei Söhne und *liebe* alle", "liebt", "Sigue contando Nathan, igual que en *er habe*: *und liebe*. No se cambia de forma a mitad de la frase."],
      ["lasse er zwei Kopien *machen*", "gemacht", "«Las manda a hacer»: *lassen* va con el infinitivo, *machen*."],
      ["Vielleicht *sei* der echte", "habe", "El anillo **está** perdido: *ist verloren*, y contado por Nathan, *sei*. Con *habe*, el anillo habría perdido algo."]
    ],
    "i-37": [
      ["Auf dem Platz *soll* ein", "will", "«Dicen que había un sombrero»: *soll*. *will* es lo que alguien dice de sí mismo, y un sombrero no habla."],
      ["einfach vorbeigegangen *sein*. Zur", "haben", "Pasar de largo es moverse, *ist vorbeigegangen*: con *soll* adelante, al final queda *sein*."],
      ["Sie *dürfte* nur nicht wahr", "durfte", "«Es probable que no sea cierta»: *dürfte*, con puntitos. *durfte* es «tenía permiso»."],
      ["Das *kann* kaum ein", "muss", "«Difícilmente **pueda** ser casualidad»: con *kaum*, *kann*. *muss* es para lo que das por seguro."],
      ["in Altdorf *wurde* das kleine", "hat", "El librito no quema nada, lo queman a él: *wurde … verbrannt*."],
      ["für die ganze Welt, *obwohl* er", "trotzdem", "El verbo está al final, *gewesen war*: *obwohl*. Con *trotzdem* iría enseguida, *trotzdem war er…*"],
      ["er an sich selbst gedacht *haben*", "hat", "Más atrás está *dürfte*, «habrá pensado»: al final va el infinitivo, *haben*."],
      ["richtige Frage nicht, *ob* es", "wenn", "Es una pregunta de sí o no, «si existió»: *ob*. *wenn* es una condición, «si pasa tal cosa»."]
    ],
    "i-39": [
      ["Wer half *ihm*? Kein", "ihn", "«¿Quién **lo** ayudó?», pero *helfen* es «darle ayuda **a** alguien»: *ihm*."],
      ["Schreibtisch aus *erreichbar* sein", "erreicht", "Que se **pueda** alcanzar desde la silla: *-bar* es «se puede». *erreicht* es «alcanzado»."],
      ["sondern die *Unordnung*. Wer", "Ordnung", "Enseguida dice que ningún tema tiene su lugar: es lo contrario del orden, con *Un-*."],
      ["und auf vielen *stehen* die Nummern", "liegen", "Lo que está escrito en un papel, en alemán «está parado»: *stehen*. *liegen* es para algo apoyado encima."],
      ["Dort fragte man *ihn* nach", "ihm", "«**Le** preguntaron», pero *fragen* no va como *helfen*: pide *ihn*, como «ver a alguien»."],
      ["nicht, dass Menschen *wertlos* sind", "wertvoll", "Aclara que la teoría no desprecia a nadie: no dice «sin valor», *-los*. *wertvoll* es valioso."],
      ["ich denke, bleibt *unsichtbar*, bis", "sichtbar", "Hasta que lo digo nadie lo ve: *sichtbar* es «que se puede ver», y *un-* lo da vuelta."],
      ["Kasten lesen, *kostenlos*, im", "kostbar", "Se lee gratis: *-los* es «sin», sin costo. *kostbar* es valioso, de mucho precio."]
    ],
    "i-41": [
      ["*Infolge* der deutschen Herrschaft", "Weil", "Sigue un sustantivo, *der Herrschaft*, sin verbo propio: *infolge*, «a raíz de». *weil* pide una frase con verbo."],
      ["Aufgrund *dieses* Unrechts", "diesem", "*aufgrund* es «a causa **de**» y pide la forma de «de»: *dieses*. La *-s* de *Unrechts* te lo confirma."],
      ["Viele starben *vor* Durst", "von", "«Morirse **de** sed»: lo que uno siente y lo hace morir, gritar o temblar va con *vor*."],
      ["Schätzungen *zufolge* wurden", "laut", "Las dos son «según», pero *zufolge* va detrás. *laut* va adelante: *laut Schätzungen*."],
      ["Statt *eines* klaren Wortes", "einem", "*statt* es «en lugar **de**» y pide la forma de «de»: *eines*. La *-es* de *Wortes* te lo confirma."],
      ["kritisierten, man *habe* über", "sei", "Negociar va con *haben*, *hat verhandelt*. Contado como queja de ellos, *man habe … verhandelt*."],
      ["*Lässt* sich eine solche", "Kann", "«¿**Se puede** pagar?» es *lässt sich … bezahlen*. Con *kann* sería sin *sich*, y al final *bezahlt werden*."],
      ["Er erinnert *an* den Tag", "auf", "«Hacer acordar **de**» es *erinnern an*. La palabrita viene fija con el verbo."]
    ],
    "i-43": [
      ["und tun so, *als wäre es* ein", "als es wäre", "*als* solo, sin *ob*: el verbo va pegado, *als wäre es*."],
      ["hält Sie deshalb *für* verrückt", "als", "«Tomar a alguien **por** loco» es *halten für*."],
      ["längst veröffentlichen *können*, aber", "gekonnt", "«Habría podido publicarlo»: con *hätte* y otro verbo al lado, van dos infinitivos, *veröffentlichen können*."],
      ["die handeln, *als ob* sie", "als", "El verbo está al final, *dächten*: *als ob*. Con *als* solo sería *als dächten sie…*"],
      ["denn sonst *könnten* wir", "konnten", "«Si no, no **podríamos**»: algo imaginado, *könnten* con puntitos. *konnten* es «pudimos»."],
      ["zu bequem, *als dass* man", "als ob", "«**Demasiado** cómoda **como para que** uno confíe»: *zu … als dass*. *als ob* es «como si»."],
      ["über ihn, als *hätte* es", "wäre", "«Haber» de existir va con *haben*, *es hat ihn gegeben*: «como si no hubiera existido», *als hätte es*."],
      ["sie schon, *es sei denn*, man", "ohne dass", "«**A menos que** uno quiera callarse»: *es sei denn*, y sigue el orden normal. *ohne dass* mandaría el verbo al final."]
    ],
    "i-45": [
      ["für einen Mann, *den* in", "der", "La que no conoce es la gente, *jemand*. Él es el conocido: *den*."],
      ["1935 verhaftete *ihn* die", "er", "La que detiene es la Gestapo, aunque venga después. A él lo detienen: *ihn*."],
      ["Ende 1938 gelang *ihm* die", "er", "«Logró huir», pero *gelingen* es «salirle bien **a** alguien»: la huida le salió, *ihm*."],
      ["den Mann gefunden *zu haben*, der", "zu sein", "Encontrar va con *haben*, *er hat ihn gefunden*: «haberlo encontrado» es *gefunden zu haben*."],
      ["*Den* jüdischen Organisationen in", "Die", "Él les comunica algo **a** las organizaciones: son las que reciben, y en plural *die* pasa a *den*."],
      ["misstraute er *der* deutschen", "die", "«Desconfiar **de**», pero *misstrauen* no lleva palabrita: va con la forma del que recibe, *der Justiz*."],
      ["*Einen* Dank erhielt", "Ein", "El que no recibe es Hermann. El agradecimiento es lo recibido, aunque vaya primero: *einen*."],
      ["Rückfragen stehen wir *Ihnen* gern", "Sie", "«Estamos a **su** disposición»: *zur Verfügung stehen* dice **a** quién, *Ihnen*."]
    ],
    "i-47": [
      ["Zeit *haben wir* gespart", "wir haben", "Pone *Zeit* adelante para darle fuerza: ya ocupa el primer lugar, y sigue el verbo."],
      ["Maschine, *den* Brief ersetzt", "der", "El mail reemplaza a la carta: ella es la reemplazada, aunque vaya primero. *der Brief* pasa a *den*."],
      ["Wo *ist* sie geblieben", "hat", "*bleiben*, quedarse, va con *sein* aunque nada se mueva: *ist geblieben*."],
      ["Wir schreiben aber *nicht genauso viele*, sondern", "genauso viele nicht", "Niega una sola parte y la corrige con *sondern*: *nicht* va justo delante de esa parte."],
      ["Schuld *daran* ist, so", "davon", "«La culpa **de** eso», pero en alemán es *schuld an*: *daran*."],
      ["weniger von der Gier *als* von", "wie", "*weniger* compara, «menos por la codicia **que** por el miedo»: *als*."],
      ["Dass Romantisches darin steckt, *bestreitet Rosa* nicht", "Rosa bestreitet", "Toda la parte de *dass* ocupa el primer lugar: después de la coma va el verbo."],
      ["mäht lieber selbst, *denn* dabei", "weil", "El verbo viene enseguida, *dabei ist er*: *denn*. Con *weil* iría al final."]
    ],
    "i-50": [
      ["beruflich in Paris, *wobei* er", "dabei", "El verbo está al final, *hatte*: *wobei* cuelga de la frase anterior. *dabei* empezaría otra, *dabei hatte er…*"],
      ["befasst sich *mit* einer", "von", "«Se ocupa **de** una pregunta», pero *sich befassen* va siempre con *mit*."],
      ["hat ebenfalls Rezepte, *nämlich* die", "denn", "Aclara cuáles, «a saber, las de su casa»: *nämlich*. *denn* da una razón y pide una frase con verbo."],
      ["*Ersterer* lebt in seiner", "Letzterer", "El que vive en su cultura sin verla es el del lugar, el primero que se nombró: *Ersterer*."],
      ["*Daraus* zieht Schütz", "Davon", "«Sacar conclusiones **de** algo» es *Schlüsse ziehen aus*: *daraus*."],
      ["als die Gruppe, *was* ihn", "das", "«**Lo cual** no lo hace muy querido»: retoma toda la idea y manda el verbo al final, *was*."],
      ["Frei verfügt man *über* eine", "von", "«Disponer **de** un idioma», pero *verfügen* va siempre con *über*."],
      ["Und *den* ersten Fluch", "der", "A la primera mala palabra se la festeja, no festeja ella: *der Fluch* pasa a *den*, aunque vaya primero."]
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
