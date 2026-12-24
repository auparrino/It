/* La corrección (juez.js, orden.js), con respuestas de las que se sabe qué valen.
 *   node tools/lib/test_corrige.js [it|pt|de|el]
 * Los casos de a uno son errores que la app corregía mal; la medición sobre
 * todo el curso la hace tools/audit/corrige.js. */
"use strict";
var pack = require("./pack.js"), solo = process.argv.filter(function (a) { return /^(it|pt|de|el)$/.test(a); })[0], n = 0, mal = 0;
// [respuesta buena, lo que se escribió, qué vale, en qué se nota, el castellano]
var B = "giusto", C = "quasi", M = "sbagliato", D = "duda";
var CASOS = {
  it: [["Se fossi uscito prima, non avrei perso l'aereo.", "Se avrei uscito prima, non avrei perso l'aereo.", M], ["se lo avessi saputo", "se lo avrei saputo", M, "irreal"],
    ["Il fatto è che non ho tempo.", "Il fatto è che non sono tempo.", M, "«tener»"], ["I dati non sono ancora completi.", "I dati non ho ancora completi.", M, "«ser»"], ["Parla italiano molto bene.", "Parla italiano molti bene.", M, "no cambia"],
    ["Benché sia ricco, vive da solo.", "Benché è ricco, vive da solo.", M, "*benché*"], ["È il libro più difficile che abbia letto.", "È il libro più difficile che ha letto.", M, "el más"], ["Penso spesso a loro.", "Penso spesso a suoi.", M],
    ["Mi dispiace, ho molti appuntamenti per domani.", "Mi dispiace, ho molte citazioni per domani.", M, "cita de un texto"], ["Per l'iscrizione occorrono due foto.", "Per l'iscrizione occorre due foto.", M, "singular"],
    ["Beatrice è più bella della sorella.", "Beatrice è più bella che la sorella.", M, "¿*di* o *che*?"], ["conosco Anna", "lo conosco Anna", M, "pronombre"], ["A che ora parte l'aereo esattamente?", "A che ora esce l'aereo esattamente?", M],
    ["Dovresti far scegliere i colori agli altri.", "Dovresti fare che gli altri scelgano i colori.", M, "sin *che*"], ["Abbiamo visto Daniele aspettare fuori.", "Tenemos visto Daniele che aspettava fuori.", M], ["Abbiamo visto Daniele aspettare fuori.", "Abbiamo visto Daniele che aspettava fuori.", B],
    ["Voglio dormire qui.", "Voglio dormir qui.", C, "termina en *-e*"], ["Domani parlo con lei.", "Domani parlo con ella.", M], ["Preferisco comprare un libro.", "Preferisco comprar un libro.", C, "termina"],
    ["quando", "quanto", M, "cuánto"], ["Sono le nove e un quarto.", "Sono le nave e un quarto.", M, "nave"], ["Ho fame.", "Ho fate.", M, "fare"], ["Cominciano ma non finiscono.", "Cominciato ma non finiscono.", M, "participio"],
    ["Questo caffè è buonissimo", "Questo caffe e buonissimo", C, "tilde"], ["Conosco Marco: lo vedo tutti i giorni", "Conosco Marco: lo vedo tutte i giorni", M], ["Come si dice questo in italiano?", "Come si dice questa in italiano?", M],
    ["Sono stanco", "Sono stanca", B], ["Sì, ci sono stato due volte", "Sì, ci sono stata due volte", B, "", "Sei mai stato a Napoli? (sì, due volte)"], ["Sono tanto nervoso quanto contento.", "Sono tanto nervosa quanto contento.", M], ["Credo che sia uscita", "Credo che sia uscito", M, "", "Creo que ella salió"],
    ["Domani vado a mangiare fuori con loro", "Domani vado mangiare fuori con loro", M], ["un bicchiere d'acqua", "un bicchiere d' acqua", B], ["Come stai?", "¿Come stai?", B], ["Credo di essere partito lunedì scorso.", "Penso di essere partito lunedì scorso.", B], ["Non è quello che voglio dire.", "Non è questo che voglio dire.", D]],
  pt: [["Vou para o escritório de metrô.", "Vou a o escritório de metrô.", M, "fund"],
    ["Embora seja caro, o bondinho vale a pena.", "Embora é caro, o bondinho vale a pena.", M, "aunque se hable de un hecho"], ["Ontem eu trabalhei muito.", "Ontem eu trabalhei muitos.", M, "no cambia"], ["Vi ele na praia.", "Vi lhe na praia.", M, "«le»"],
    ["O chiado carioca se parece com o de Lisboa.", "O chiado carioca se parece com o Lisboa.", M],
    ["A gorjeta já vem na conta.", "A propina já vem na conta.", M, "soborno"], ["O estojo que você me deu é lindo.", "A cartucheira que você me deu é linda.", M, "estojo"], ["As aulas começam daqui a duas semanas.", "As classes começam daqui a duas semanas.", M, "dar aula"],
    ["Senhora, a senhora mora aqui?", "Senhora, você mora aqui?", M, "trato"], ["Eu acordo cedo.", "Eu acordo-me cedo.", M, "Sobra *me*"], ["Mesmo que chova, a gente vai à praia.", "Embora chova, a gente vai à praia.", M, "incluso si"], ["Ela leva o guarda-chuva.", "Ela lleva o guarda-chuva.", C, "es español"],
    ["bonito", "bonita", M, "", "O carro é ___."], ["portuguesa", "portugueso", M, "", "português → ___"], ["É estranho eles não terem ligado", "É estranha eles não terem ligado", M], ["Embora esteja cansada, ela vai sair", "Embora esteja cansado, ela vai sair", M, "", "Aunque está cansada, va a salir."],
    ["Estou cansado, por isso fico em casa", "Estou cansada, por isso fico em casa", B], ["Obrigado pela ajuda", "Obrigada pela ajuda", B], ["O que você está fazendo?", "O que voce esta fazendo?", C], ["Chegamos às três", "Chegamos as tres", M, "crase"], ["têm", "tem", M], ["Ela veio de ônibus.", "Ela viu de ônibus.", M, "Necesitás «vino»"],
    ["Finalmente conseguimos quitar a dívida.", "Finalmente conseguimos quitar a dúvida.", M, "duda"], ["Não conheço ninguém que fale russo.", "Não conheço ninguém que fale russa.", M]],
  de: [["Berlin ist größer als Rom.", "Berlin ist grosser als Rom.", M, "puntitos"], ["Ich möchte einen Kaffee.", "Ich mochte einen Kaffee.", M, "puntitos"], ["Die Straße ist lang.", "Die Strasse ist lang.", C], ["Ich heiße Paul.", "Ich heißt Paul.", M],
    ["Worum geht es?", "Warum geht es?", M, "por qué"], ["Ich kaufe es nicht.", "Ich kaufa es nicht.", M, "termina"], ["An deiner Stelle würde ich das nicht kaufen.", "An deiner Stelle werde ich das nicht kaufen.", M, "Konjunktiv"], ["Ich möchte einen Hund.", "Ich möchte ein Hund.", M],
    ["Ein Kilo Tomaten, bitte.", "Ein Kilo Tomatten, bitte.", C], ["Wie geht es Ihnen?", "¿Wie geht es Ihnen?", B], ["Ich nehme dieses Kleid.", "Dieses Kleid nehme ich.", B], ["Ich habe den Teppich ins Wohnzimmer gelegt.", "Den Teppich habe ich ins Wohnzimmer gelegt.", B],
    ["Ich habe den Teppich ins Wohnzimmer gelegt.", "Den habe ich Teppich ins Wohnzimmer gelegt.", M], ["Ich rufe dich heute Abend an.", "Heute Abend ich rufe dich an.", M], ["Ich rufe dich heute Abend an.", "Heute Abend rufe ich dich an.", B], ["Gestern habe ich gekocht.", "Ich habe gekocht gestern.", M],
    ["Ich komme in drei Tagen zurück.", "In drei Tagen komme ich zurück.", B], ["Morgen muss ich die Firma anrufen.", "Ich muss morgen die Firma anrufen.", B], ["Ich weiß, dass er heute kommt.", "Ich weiß, dass kommt er heute.", M], ["Das ist ein Hotel.", "Das ein Hotel ist.", M], ["Es ist zehn vor neun.", "Es ist zehn Minuten vor neun.", D]],
  el: [["Πού είναι το σπίτι;", "Που είναι το σπίτι;", C], ["Δεν πίνω ποτέ καφέ.", "Δεν πίνω πότε καφέ.", M, "cuándo"],
    ["Το αγόρι έτρεχε στην αυλή του σχολείου.", "Το αγόρι έβρεχε στην αυλή του σχολείου.", M, "βρέχω"], ["Ο Νίκος έχει το κλειδί.", "Νίκος έχει το κλειδί.", M], ["Θυμάσαι τη Μαρία;", "Θυμάμαι τη Μαρία;", M], ["Χθες πήγα στην αγορά.", "Πήγα χθες στην αγορά.", B], ["Χθες πήγα στην αγορά.", "Χθες πηγα στην αγορα.", C],
    ["Ο Νίκος έχει το κλειδί.", "Το κλειδί έχει ο Νίκος.", B], ["Διαβάζω ένα καλό βιβλίο.", "Διαβάζω βιβλίο ένα καλό.", M], ["Το βιβλίο μου είναι καλό.", "Το βιβλίο είναι μου καλό.", M], ["Πάω στον σταθμό με τα πόδια.", "Πάω στο σταθμό με τα πόδια.", C, "neutro"], ["Θέλω τον καφέ.", "Θέλω το καφέ.", M],
    ["Δεν ξέρω αν ο Νίκος είναι στο σπίτι.", "Δεν ξέρω εάν ο Νίκος είναι στο σπίτι.", B], ["Τι σου είπε η Μαρία;", "Η Μαρία τι σου είπε;", B], ["να 'σαι", "να ' σαι", B], ["Πού είναι;", "¿Πού είναι;", B]]
};
Object.keys(CASOS).forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), co = pack.data(l, "course.json"), rom = l === "it" || l === "pt";
  if (rom) { x.Banca.load(pack.data(l, "bank.json")); x.Freq.load(pack.data(l, "frequenza.json")); }
  x.Drills.itemsById(co); x.Rivales.learn(co); x.Juez.dic = pack.data(l, rom ? "glossario.json" : "toque.json");
  CASOS[l].forEach(function (c) {
    var it = { type: "translate", stem: c[4] || "", answer: c[0], accept: [c[0]] }, r = x.Juez.juzga(it, c[1], { semana: 40 }), v = r.duda ? D : r.verdict, m = x.Juez.mensaje(it, c[1], r) + " " + (r.pista && r.pista.hint || "") + " " + (r.d && r.d.explain || "");
    n++; if (v !== c[2]) { mal++; console.log("  ✗ " + l + " «" + c[0] + "» ← «" + c[1] + "»: " + v + ", y es " + c[2] + " · " + m.slice(0, 160)); }
    if (c[3]) { n++; if (m.indexOf(c[3]) < 0) { mal++; console.log("  ✗ " + l + " «" + c[1] + "»: no dice «" + c[3] + "»: " + m.slice(0, 200)); } }
  });
  // every accepted answer of a sample is right, as it is and typed carelessly; a word less never is a «casi»
  var k = 0;
  co.items.forEach(function (it, i) {
    if (i % 23 || !/^(translate|typed|cloze)$/.test(it.type) || it.options || /\|/.test(it.answer) || it.dir === "it-es") return;
    k++; n += 2;
    var a = it.answer, q = x.Juez.juzga(it, " " + a.replace(/[.!?;]+$/, "").replace(/ /g, "  "), { semana: 40 });
    if (q.verdict !== B) { mal++; console.log("  ✗ " + it.id + " «" + a + "» sin punto: " + q.verdict); }
    var p = a.split(/\s+/); if (p.length < 4) return;
    q = x.Juez.juzga(it, p.filter(function (_, j) { return j !== 2; }).join(" "), { semana: 40 });
    if (q.verdict === C && !q.igual) { mal++; console.log("  ✗ " + it.id + " «" + a + "» sin «" + p[2] + "»: casi"); }
  });
});
console.log("la corrección   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
