/*
 * Duelos de Δρόμος C1: dos formas que compiten.  Solo los datos: la lógica
 * (sesión, pista, lados) está en el núcleo, docs/js/duelli.js, que lee
 * window.DUELLI_DATA.
 *
 * Intercalar funciona cuando las categorías se parecen entre sí (Brunmair &
 * Richter 2019, g = 0,42, y más cuanto más parecidas); pedir que expliques
 * por qué suma (Bisra et al. 2018, g = 0,55).  Cada oración trae la pista
 * que decide («cue», un pedazo de la oración): después de elegir la forma,
 * «¿qué te lo dijo?».  Cada duelo se abre cuando las dos formas ya se
 * enseñaron («week», según docs/lang/el/data/course.json).
 *
 * Los cincuenta y dos duelos del griego para hispanohablantes, con el peso en los
 * casos y en el aspecto:
 *   para empezar: Γεια σου/σας (1), πού/πώς (2), μία/ένα (3),
 *     μένεις/μένει (4), θα/να (12) y πήγα/θα πάω (13);
 *   casos: ο/τον, η/την, ένας/έναν, φίλος/φίλο (5), οι/τους-τις (9),
 *     τον/του y την Άννα/της Άννας (15), ποιος/ποιον y -ματα/-ματος (18);
 *   género: στην/στο (6), τον/το, «lo» (14);
 *   pronombres: του/της, «su» (8), με/μου y τον/του, «lo/le» (16);
 *   aspecto: έγραφα/έγραψα (21), θα γράφω/θα γράψω, να γράφω/να γράψω y
 *     γράφε/γράψε (22);
 *   palabras chicas y voz: σε/από (15), δεν/μην (17), πολύ/πολλοί (23),
 *     που/ότι, ότι/να y πού-πώς/που-πως (24), έχτισε/χτίστηκε (29),
 *     αν/όταν (31).
 *   preposiciones: σε con el artículo o suelto, στον/σε έναν (15); con σε o
 *     sin nada, στον/τον (16); από/για y για/σε (16); με/σε (17); la fecha
 *     sola o con σε, τη/στη (18);
 *   lo de leer: πουλάει/πουλιέται (28), τρέχοντας/να τρέχει (30),
 *     παρόλο που/επειδή (35), τη Μαρία την/στη Μαρία της (37),
 *     ο οποίος/τον οποίο y κατά του/κατά τον (40), τα έκανα/την έκανα (45),
 *     μήπως/άραγε (46), αν και/ακόμα κι αν (47), σαν/σαν να (48),
 *     εννοεί/σημαίνει (49), τους φόρους/των φόρων (50),
 *     απαντήσει/απάντηση (51) y κατά/στο (52).
 */
(function (root) {
  "use strict";

  // s: la oración con ___; a: la forma correcta; b: la que compite;
  // cue: lo que decide (un pedazo de la oración); why: la regla en una línea;
  // k: el lado del duelo (0 = la primera forma del título, 1 = la segunda);
  // no: otras palabras que también podrían pasar por pista (no se ofrecen).
  // Los ítems nuevos van al final: el repaso guarda las tarjetas por índice.
  function mk(k, s, a, b, cue, why, no) {
    var x = { s: s, a: a, b: b, cue: cue, why: why, k: k };
    if (no) x.no = no;
    return x;
  }
  function A(s, a, b, cue, why, no) { return mk(0, s, a, b, cue, why, no); }
  function B(s, a, b, cue, why, no) { return mk(1, s, a, b, cue, why, no); }

  var DUELLI = [
    // ── Semana 1: a quién le hablás ──────────────────────────────────────
    // El hueco cambia de lugar (σου/σας, κάνεις/κάνετε, εσύ/εσείς): la otra
    // mitad de la fórmula es la que decide.
    { id: "sousas", week: 1, title: "Γεια σου o Γεια σας", sub: "¿a una persona de confianza, o a varias (o de usted)?", items: [
      A("Καλημέρα, Μαρία! Γεια ___! Τι κάνεις;", "σου", "σας", "κάνεις", "*Τι κάνεις;* se le dice a una sola persona de confianza: *Γεια σου*. De usted o a varios sería *Τι κάνετε;*", ["Μαρία"]),
      B("Καλημέρα! Γεια ___! Τι κάνετε;", "σας", "σου", "κάνετε", "*Τι κάνετε;* es para varios o de usted: *Γεια σας*."),
      A("Γεια σου, Σοφία! Τι ___; Καλά;", "κάνεις", "κάνετε", "σου", "Ya la saludaste con *σου*, de confianza: *Τι κάνεις;*", ["Σοφία"]),
      B("Καλησπέρα σας! Τι ___; Καλά;", "κάνετε", "κάνεις", "σας", "*σας* es para varios o de usted, y sigue igual: *Τι κάνετε;*"),
      A("Καλά, ευχαριστώ. ___, τι κάνεις;", "Εσύ", "Εσείς", "κάνεις", "«¿Y vos?» es *Εσύ;* y va con *κάνεις*."),
      B("Πολύ καλά, ευχαριστώ. ___, τι κάνετε;", "Εσείς", "Εσύ", "κάνετε", "Con *κάνετε* (de usted o a varios) va *Εσείς*."),
      A("Γεια ___, μαμά! Καλημέρα!", "σου", "σας", "μαμά", "A mamá, que es una sola y de confianza, *Γεια σου*."),
      B("Γεια ___, Μαρία και Σοφία! Καληνύχτα!", "σας", "σου", "Μαρία και Σοφία", "Son dos: *Γεια σας*, aunque sean amigas tuyas."),
      A("Καλησπέρα! Τι ___, μαμά; Καλά;", "κάνεις", "κάνετε", "μαμά", "Le hablás solo a mamá: *Τι κάνεις;*"),
      B("Γεια! Καλησπέρα, Σοφία και Μαρία! Τι ___;", "κάνετε", "κάνεις", "Σοφία και Μαρία", "Les preguntás a las dos juntas: *Τι κάνετε;*"),
      A("Πολύ καλά! ___; Τι κάνεις, Μαρία;", "Εσύ", "Εσείς", "κάνεις", "*κάνεις* es de confianza y a una sola: *Εσύ;*", ["Μαρία"]),
      B("Γεια! ___, τι κάνετε; Καλά;", "Εσείς", "Εσύ", "κάνετε", "*κάνετε* pide *Εσείς*: varios, o usted."),
      A("Καλημέρα ___! Εσύ, τι κάνεις; Καλά;", "σου", "σας", "Εσύ, τι κάνεις", "Todo lo demás es de confianza (*Εσύ, κάνεις*): *Καλημέρα σου*."),
      B("Καλημέρα ___! Εσείς, τι κάνετε; Καλά;", "σας", "σου", "Εσείς, τι κάνετε", "*Εσείς* y *κάνετε* van con *σας*: varios, o usted."),
      A("Καλά, ευχαριστώ. Εσύ; Τι ___;", "κάνεις", "κάνετε", "Εσύ", "*Εσύ* es «vos»: *Τι κάνεις;*"),
      B("Καλά, ευχαριστώ. Εσείς; Τι ___;", "κάνετε", "κάνεις", "Εσείς", "*Εσείς* es «ustedes» o «usted»: *Τι κάνετε;*"),
      A("Συγγνώμη, μαμά! Γεια ___! Τα λέμε!", "σου", "σας", "μαμά", "También para despedirte: a una sola persona de confianza, *Γεια σου*."),
      B("Τα λέμε, μαμά και Σοφία! Γεια ___!", "σας", "σου", "μαμά και Σοφία", "Te despedís de dos: *Γεια σας*, aunque una sea mamá."),
      A("Καλησπέρα, Μαρία! Τι ___; Εσύ, καλά;", "κάνεις", "κάνετε", "Εσύ", "La tratás de *Εσύ*: *Τι κάνεις;*", ["Μαρία"]),
      B("Καλησπέρα! Τι ___; Εσείς, καλά;", "κάνετε", "κάνεις", "Εσείς", "Preguntás con *Εσείς*: *Τι κάνετε;*")
    ] },

    // ── Semana 2: dónde y cómo ───────────────────────────────────────────
    { id: "poupos", week: 2, title: "πού o πώς", sub: "«pu» o «pos»: ¿preguntás dónde o cómo? Mirá la respuesta", items: [
      A("— ___ είσαι; — Εδώ, μαμά!", "Πού", "Πώς", "Εδώ", "Contesta «acá»: le preguntaron dónde está. *Πού είσαι;*"),
      B("— ___ είσαι, μαμά; — Καλά, ευχαριστώ.", "Πώς", "Πού", "Καλά", "Contesta «bien»: le preguntaron cómo está. *Πώς είσαι;*", ["ευχαριστώ"]),
      A("— Από ___ είστε, κυρία Παπαδοπούλου; — Από την Ισπανία.", "πού", "πώς", "Από την Ισπανία", "Contesta con un país: *Από πού;* es «¿de dónde?»."),
      B("— ___ σας λένε, κυρία; — Με λένε Ελένη.", "Πώς", "Πού", "λένε", "El nombre se pregunta con «cómo»: *Πώς σας λένε;*", ["Ελένη"]),
      A("— ___ είναι η μαμά; — Δεν είναι εδώ.", "Πού", "Πώς", "εδώ", "«No está acá» habla del lugar: *Πού είναι;*"),
      B("— ___ είναι η μαμά; — Πολύ καλά!", "Πώς", "Πού", "καλά", "«Muy bien» no es un lugar: *Πώς είναι;*, «¿cómo está?».", ["Πολύ"]),
      A("Εσείς από ___ είστε; Από την Ιταλία;", "πού", "πώς", "Από την Ιταλία", "Preguntás el origen: *από πού*, «de dónde»."),
      B("Γεια σου! Με λένε Σοφία. ___ σε λένε;", "Πώς", "Πού", "λένε", "*Πώς σε λένε;* es «¿cómo te llamás?», palabra por palabra «¿cómo te dicen?».", ["Σοφία"]),
      A("— ___ είστε; — Είμαστε εδώ.", "Πού", "Πώς", "εδώ", "Dicen el lugar, «acá»: *Πού είστε;*"),
      B("— ___ είστε; — Είμαστε καλά, ευχαριστώ.", "Πώς", "Πού", "καλά", "Dicen cómo andan: *Πώς είστε;*", ["ευχαριστώ"]),
      A("— ___ είναι ο φίλος; — Εδώ!", "Πού", "Πώς", "Εδώ", "«¡Acá!» contesta a «¿dónde?»: *Πού*."),
      B("— ___ είναι ο μπαμπάς; — Έτσι κι έτσι.", "Πώς", "Πού", "Έτσι κι έτσι", "«Más o menos» es cómo está, no dónde: *Πώς*."),
      A("— Από ___ είναι η φίλη; — Από το Μεξικό.", "πού", "πώς", "Από το Μεξικό", "La respuesta es un país: *Από πού;*"),
      B("Αυτή είναι φίλη; ___ την λένε;", "Πώς", "Πού", "λένε", "Preguntás el nombre de ella: *Πώς την λένε;*"),
      A("— ___ είσαι, Μαρία; — Εδώ είμαι!", "Πού", "Πώς", "Εδώ", "María dice que está acá: *Πού είσαι;*"),
      B("Αυτός είναι φίλος; ___ τον λένε;", "Πώς", "Πού", "λένε", "Preguntás el nombre de él: *Πώς τον λένε;*"),
      A("— Εμείς από ___ είμαστε; — Από την Αργεντινή!", "πού", "πώς", "Από την Αργεντινή", "*από* + *πού*: «¿de dónde?». La respuesta es un país."),
      B("— Συγγνώμη, ___ σας λένε; — Μαρία.", "πώς", "πού", "λένε", "Contesta con su nombre: *πώς σας λένε;*, «¿cómo se llama?».", ["Μαρία"]),
      A("— Από ___ είναι ο κύριος; — Από την Ουρουγουάη.", "πού", "πώς", "Από την Ουρουγουάη", "Dice de qué país es el señor: *Από πού;*"),
      B("— Καλημέρα! ___ είσαι; — Πολύ καλά. Εσύ;", "Πώς", "Πού", "καλά", "«Muy bien. ¿Y vos?»: le preguntaron cómo está. *Πώς είσαι;*", ["Πολύ"])
    ] },

    // ── Semana 3: el género griego ───────────────────────────────────────
    { id: "miaena", week: 3, title: "μία o ένα", sub: "«una puerta, una casa»: ¿en griego la palabra es femenina o neutra?", items: [
      A("Αυτό εδώ είναι ___ καρέκλα.", "μία", "ένα", "καρέκλα", "*καρέκλα* termina en *-α*: femenina, *μία*. *Αυτό* es «esto»: no dice el género de la silla."),
      B("Αυτό εδώ είναι ___ κλειδί.", "ένα", "μία", "κλειδί", "«Llave» es femenino en castellano, pero *κλειδί* termina en *-ι*: neutro, *ένα*."),
      A("Η Ελένη είναι ___ καλή φίλη.", "μία", "ένα", "φίλη", "*φίλη* termina en *-η*, y *καλή* también: femenino, *μία*.", ["καλή"]),
      B("Η Κρήτη είναι ___ νησί.", "ένα", "μία", "νησί", "Creta es *η Κρήτη*, pero «una isla» es *ένα νησί*: *-ι*, neutro."),
      A("Εδώ είναι ___ τσάντα και ένας χάρτης.", "μία", "ένα", "τσάντα", "*τσάντα*, en *-α*: femenina, *μία*."),
      B("Εδώ είναι ___ σπίτι και ένας δρόμος.", "ένα", "μία", "σπίτι", "«Una casa», pero *σπίτι* termina en *-ι*: neutro, *ένα*."),
      A("Αυτό δεν είναι βιβλίο, είναι ___ φωτογραφία.", "μία", "ένα", "φωτογραφία", "*φωτογραφία* termina en *-α*, como en castellano: femenina, *μία*. El neutro es *βιβλίο*."),
      B("Αυτό δεν είναι καρέκλα, είναι ___ τραπέζι.", "ένα", "μία", "τραπέζι", "«Una mesa», pero *τραπέζι* termina en *-ι*: neutro, *ένα*. La femenina es *καρέκλα*."),
      A("Αυτή είναι η Σοφία, ___ γυναίκα από την Ισπανία.", "μία", "ένα", "γυναίκα", "*γυναίκα*, en *-α*: femenina, *μία*.", ["Αυτή"]),
      B("Αυτός είναι ο Μαρτίν, ___ παιδί από την Αργεντινή.", "ένα", "μία", "παιδί", "Martín es varón, pero la palabra *παιδί* es neutra (*-ι*): *ένα παιδί*.", ["Αυτός"]),
      A("Νερό και ___ σαλάτα, παρακαλώ.", "μία", "ένα", "σαλάτα", "*σαλάτα*, en *-α*: femenina, *μία*."),
      B("Νερό και ___ λεμόνι, παρακαλώ.", "ένα", "μία", "λεμόνι", "*λεμόνι* termina en *-ι*: neutro, *ένα*."),
      A("Είναι ___ πολύ ωραία θάλασσα.", "μία", "ένα", "θάλασσα", "«El mar» es femenino en griego: *η θάλασσα*, en *-α*. *μία*.", ["ωραία"]),
      B("Είναι ___ πολύ μεγάλο πρόβλημα.", "ένα", "μία", "πρόβλημα", "Termina en *-μα*, no en *-α* sola: *πρόβλημα* es neutra. *ένα*.", ["μεγάλο"]),
      A("___ πίτσα και ένα τσάι, παρακαλώ.", "Μία", "Ένα", "πίτσα", "*πίτσα*, en *-α*: femenina, *μία*. El té sí es neutro: *ένα τσάι*."),
      B("Καλημέρα! ___ ταξί, παρακαλώ.", "Ένα", "Μία", "ταξί", "*ταξί* termina en *-ι*: neutro, *ένα*."),
      A("Είναι ___ ντομάτα ή ένα λεμόνι;", "μία", "ένα", "ντομάτα", "*ντομάτα*, en *-α*: femenina, *μία*. *λεμόνι*, en *-ι*, es neutro."),
      B("Είναι ___ κινητό ή μία τσάντα;", "ένα", "μία", "κινητό", "*κινητό* termina en *-ο*: neutro, *ένα*."),
      A("Το σπίτι είναι μικρό: ___ πόρτα και ένα παράθυρο.", "μία", "ένα", "πόρτα", "*πόρτα*, en *-α*: femenina, *μία*. «Una ventana», en cambio, es *ένα παράθυρο*."),
      B("Το Ελένη είναι ___ πολύ ωραίο όνομα.", "ένα", "μία", "όνομα", "Las palabras en *-μα* son neutras: *ένα όνομα*, aunque sea el nombre de una mujer.", ["ωραίο"])
    ] },

    // ── Semana 4: vos o él ───────────────────────────────────────────────
    // Sin artículo la llamás (Μαρία, …); con artículo hablás de ella.
    { id: "meneis", week: 4, title: "μένεις o μένει", sub: "suenan casi igual: ¿le hablás a él, a ella, o hablás de él, de ella?", items: [
      A("— Μαρία, πού ___; — Μένω στην Αθήνα.", "μένεις", "μένει", "Μένω", "*Μαρία*, sin artículo y con coma: la estás llamando, y ella contesta *Μένω*. Le hablás a ella: *μένεις*.", ["Μαρία"]),
      B("Πού ___ τώρα η Μαρία;", "μένει", "μένεις", "η Μαρία", "*η Μαρία*, con artículo: hablás de ella con otro. *μένει*."),
      A("— Μαρτίν, τι ___ τώρα; — Μαθαίνω ελληνικά και αγγλικά.", "μαθαίνεις", "μαθαίνει", "Μαθαίνω", "Lo llamás por su nombre, sin artículo, y contesta él mismo, *Μαθαίνω*: *μαθαίνεις*.", ["Μαρτίν"]),
      B("Ο Μαρτίν ___ ελληνικά και αγγλικά.", "μαθαίνει", "μαθαίνεις", "Ο Μαρτίν", "*Ο Μαρτίν*, con artículo: contás algo de él. *μαθαίνει*."),
      A("Εγώ ξέρω ισπανικά. Εσύ τι ___;", "ξέρεις", "ξέρει", "Εσύ", "*Εσύ* es «vos»: *-εις*, *ξέρεις*."),
      B("Εγώ ξέρω ισπανικά. Αυτή τι ___;", "ξέρει", "ξέρεις", "Αυτή", "*Αυτή* es «ella»: *-ει*, *ξέρει*."),
      A("Γεια σου! Τι ___; Διαβάζεις ένα βιβλίο;", "κάνεις", "κάνει", "Διαβάζεις", "Le seguís hablando a la misma persona, y *Διαβάζεις* es «leés»: *κάνεις*.", ["σου"]),
      B("Τι ___ ο Κώστας; Διαβάζει ένα βιβλίο;", "κάνει", "κάνεις", "ο Κώστας", "*ο Κώστας*, con artículo: preguntás por él. *κάνει*.", ["Διαβάζει"]),
      A("— Άννα, ___ νερό ή καφέ; — Θέλω νερό, ευχαριστώ.", "θέλεις", "θέλει", "Θέλω", "Llamás a Anna, le ofrecés y contesta ella, *Θέλω*: *θέλεις*.", ["Άννα"]),
      B("Η Άννα ___ νερό και καφέ.", "θέλει", "θέλεις", "Η Άννα", "*Η Άννα* es de quien hablás: *θέλει*."),
      A("Έχω ένα σπίτι στην Αθήνα. Εσύ πού ___;", "μένεις", "μένει", "Εσύ", "Devolvés la pregunta con *Εσύ*, «vos»: *μένεις*."),
      B("Ο μπαμπάς ___ στον Πειραιά, εγώ στην Αθήνα.", "μένει", "μένεις", "Ο μπαμπάς", "El que vive en El Pireo es papá, «él»: *μένει*."),
      A("— Ελένη, ___ ισπανικά; — Καταλαβαίνω λίγο.", "καταλαβαίνεις", "καταλαβαίνει", "Καταλαβαίνω", "*Ελένη* va sin artículo y contesta ella, *Καταλαβαίνω*: le hablás a ella. *καταλαβαίνεις*.", ["Ελένη"]),
      B("Συγγνώμη, η Ελένη δεν ___ ισπανικά.", "καταλαβαίνει", "καταλαβαίνεις", "η Ελένη", "*η Ελένη* no es a quien le hablás: hablás de ella. *καταλαβαίνει*."),
      A("Είσαι από το Μεξικό, αλλά ___ στην Αθήνα;", "δουλεύεις", "δουλεύει", "Είσαι", "*Είσαι* es «sos»: sigue siendo vos, *δουλεύεις*."),
      B("Είναι από το Μεξικό, αλλά ___ στην Αθήνα.", "δουλεύει", "δουλεύεις", "Είναι", "*Είναι* es «es»: sigue siendo él o ella, *δουλεύει*."),
      A("— Μαμά, ___ ένα κλειδί; — Όχι, δεν έχω.", "έχεις", "έχει", "έχω", "Llamás a mamá, sin artículo, y contesta ella, *δεν έχω*: *έχεις*.", ["Μαμά"]),
      B("Η μαμά ___ ένα κλειδί.", "έχει", "έχεις", "Η μαμά", "*Η μαμά*, con artículo: contás algo de ella. *έχει*."),
      A("— Σοφία, τι ___ τώρα; — Γράφω ένα βιβλίο.", "γράφεις", "γράφει", "Γράφω", "Le preguntás a Sofía misma, y contesta *Γράφω*: *γράφεις*.", ["Σοφία"]),
      B("Το παιδί ___ πολύ καλά ελληνικά.", "γράφει", "γράφεις", "Το παιδί", "El que escribe es el chico: *γράφει*, sin *-ς*.")
    ] },

    // ── Semana 5: el acusativo singular ──────────────────────────────────
    // La lección ya enseña que el orden se puede dar vuelta (*Τον Γιώργο
    // ξέρει η Άννα*): por eso hay sujetos detrás del verbo y objetos delante.
    { id: "oton", week: 5, title: "ο o τον", sub: "¿es el que hace la acción (-ς) o el que la recibe (sin -ς)?", items: [
      A("Εδώ μένει ___ Γιώργος με τη Μαρία.", "ο", "τον", "Γιώργος", "*Γιώργος* es el que vive acá: sujeto, con su *-ς* y con *ο*, aunque venga después del verbo.", ["μένει"]),
      B("Η Ελένη δεν ξέρει ___ Κώστα.", "τον", "ο", "Κώστα", "La que conoce es Eleni; *Κώστα*, sin *-ς*, es el conocido: acusativo, *τον*.", ["ξέρει"]),
      A("Τώρα ___ Πέτρος πίνει έναν χυμό.", "ο", "τον", "Πέτρος", "El que toma es Petros: sujeto, *-ς* y *ο*. Lo que toma (*έναν χυμό*) es lo que va en acusativo.", ["πίνει"]),
      B("___ Γιώργο ξέρει καλά η Μαρία, όχι την Ελένη.", "Τον", "Ο", "Γιώργο", "Va primero, pero *Γιώργο* no tiene *-ς*: es a quien conoce María. Acusativo: *τον*.", ["ξέρει", "Μαρία", "την", "Ελένη"]),
      A("Δεν είναι εδώ ___ χάρτης.", "ο", "τον", "χάρτης", "El mapa es el que no está: sujeto. *χάρτης*, con *-ς*, pide *ο*.", ["είναι"]),
      B("Δεν καταλαβαίνω καλά ___ χάρτη.", "τον", "ο", "χάρτη", "Yo no entiendo; el mapa es lo que no entiendo. *χάρτης* perdió la *-ς*: *τον χάρτη*.", ["καταλαβαίνω"]),
      A("___ καφές με γάλα είναι πολύ καλός.", "Ο", "Τον", "καφές", "Del café decís cómo es: es el sujeto de *είναι*. *καφές* conserva la *-ς*: *ο*.", ["είναι", "καλός"]),
      B("Πίνω ___ καφέ χωρίς ζάχαρη.", "τον", "ο", "καφέ", "El café es lo que tomás: *καφές* → *τον καφέ*.", ["Πίνω"]),
      A("___ κύριος θέλει ένα τσάι και ένα νερό.", "Ο", "Τον", "κύριος", "El señor es el que quiere: sujeto, *ο κύριος*.", ["θέλει"]),
      B("Θέλουμε ___ λογαριασμό τώρα, παρακαλώ.", "τον", "ο", "λογαριασμό", "La cuenta es lo que pedís: acusativo. *λογαριασμός* → *τον λογαριασμό*.", ["Θέλουμε"]),
      A("Πόσο κάνει ___ χυμός εδώ;", "ο", "τον", "χυμός", "«¿Cuánto sale el jugo?»: el jugo es el sujeto de *κάνει*. *χυμός*, con *-ς*: *ο*.", ["κάνει"]),
      B("Η Κατερίνα τρώει με ___ Πέτρο.", "τον", "ο", "Πέτρο", "Detrás de *με* va siempre acusativo: *με τον Πέτρο*.", ["με"]),
      A("Στην Αθήνα δουλεύει ___ Νίκος, όχι η Άννα.", "ο", "τον", "Νίκος", "El que trabaja en Atenas es Nikos: sujeto, *ο Νίκος*, aunque la oración empiece por el lugar.", ["δουλεύει", "Άννα"]),
      B("Συγγνώμη, εσείς ξέρετε ___ δρόμο;", "τον", "ο", "δρόμο", "El camino es lo que sabés: *δρόμος* → *τον δρόμο*.", ["ξέρετε"]),
      A("___ Κώστας μαθαίνει ελληνικά και αγγλικά.", "Ο", "Τον", "Κώστας", "Kostas es el que aprende: sujeto. Los masculinos en *-ας* también llevan *ο* y *-ς*.", ["μαθαίνει"]),
      B("Η Μαρία ξέρει ___ Γιάννη από την Κρήτη.", "τον", "ο", "Γιάννη", "María conoce a Yanis: *Γιάννης* sin *-ς*, acusativo, *τον*. No hace falta ninguna «a».", ["ξέρει"]),
      A("Τι πίνει ___ μπαμπάς, κρασί ή μπίρα;", "ο", "τον", "μπαμπάς", "El que toma es papá: sujeto, con *-ς*. Lo que toma es *τι*.", ["πίνει"]),
      B("Εσύ έχεις ___ χάρτη τώρα;", "τον", "ο", "χάρτη", "El que tiene sos vos (*έχεις*); el mapa es lo tenido: *τον χάρτη*.", ["έχεις"]),
      A("Από πού είναι ___ σερβιτόρος, από την Ιταλία;", "ο", "τον", "σερβιτόρος", "Preguntás de dónde es el mozo: él es el sujeto de *είναι*. Con *-ς*, *ο*.", ["είναι"]),
      B("Χωρίς ___ Νίκο δεν τρώμε.", "τον", "ο", "Νίκο", "*χωρίς* (sin) pide acusativo, como *με*: *χωρίς τον Νίκο*.", ["Χωρίς"])
    ] },

    // En femenino el nombre no cambia: solo el papel en la oración decide.
    // La forma sin -ν (τη) va donde la lección la pone; no es lo que se elige.
    { id: "itin", week: 5, title: "η o την", sub: "el nombre queda igual: ¿hace la acción o la recibe?", items: [
      A("Εδώ δουλεύει ___ Άννα με τον Νίκο.", "η", "την", "δουλεύει", "¿Quién trabaja acá? Anna: es el sujeto de *δουλεύει*, aunque venga detrás. Nominativo, *η*."),
      B("Ο Γιάννης ξέρει καλά ___ Ελένη.", "την", "η", "Ο Γιάννης", "*Ο Γιάννης* ya es el sujeto: Eleni es la conocida, acusativo, *την*.", ["ξέρει"]),
      A("Τον Κώστα ξέρει ___ Μαρία, όχι τον Νίκο.", "η", "τη", "Τον Κώστα", "*Τον Κώστα* es acusativo, así que el conocido es él y la que conoce es María: *η Μαρία*.", ["ξέρει", "Νίκο"]),
      B("Θέλουμε ___ σαλάτα με τυρί.", "τη", "η", "Θέλουμε", "Nosotros queremos (*θέλουμε*); la ensalada es lo querido: *τη σαλάτα*."),
      A("Είναι καλή ___ σαλάτα εδώ;", "η", "τη", "Είναι", "Con *είναι* no hay objeto: la ensalada es de lo que hablás. Sujeto, *η σαλάτα*.", ["καλή"]),
      B("Πίνουμε ___ μπίρα με τυρί και ψωμί.", "την", "η", "Πίνουμε", "La cerveza es lo que tomamos: acusativo, *την μπίρα*."),
      A("Τι διαβάζει ___ κυρία με το παιδί;", "η", "την", "διαβάζει", "La señora es la que lee; lo leído es *τι*. Sujeto: *η κυρία*."),
      B("___ Άννα ξέρει ο Πέτρος, όχι τη Μαρία.", "Την", "Η", "ο Πέτρος", "El sujeto es *ο Πέτρος*, en nominativo: Anna, aunque vaya primera, es a quien conoce. *Την Άννα*.", ["ξέρει", "Μαρία"]),
      A("Πόσο κάνει ___ μπίρα;", "η", "την", "κάνει", "«¿Cuánto sale la cerveza?»: la cerveza es el sujeto de *κάνει*. *η μπίρα*."),
      B("Εσύ ξέρεις καλά ___ Αθήνα;", "την", "η", "ξέρεις", "El que conoce sos vos (*ξέρεις*); Atenas es lo conocido: *την Αθήνα*.", ["Εσύ"]),
      A("Είναι μικρή ___ πόλη, αλλά πολύ ωραία.", "η", "την", "Είναι", "Decís cómo es la ciudad: con *είναι*, nominativo, *η πόλη*, aunque quede detrás.", ["μικρή", "ωραία"]),
      B("Ο Κώστας τρώει με ___ Κατερίνα.", "την", "η", "με", "Detrás de *με* (con) va acusativo: *με την Κατερίνα*."),
      A("Στον Πειραιά μένει ___ Ελένη, όχι στην Αθήνα.", "η", "την", "μένει", "¿Quién vive en el Pireo? Eleni: sujeto de *μένει*, *η Ελένη*."),
      B("Έχω εδώ ___ καρέκλα και το τραπέζι.", "την", "η", "Έχω", "La silla es lo que tengo: *έχω* pide acusativo, *την καρέκλα*."),
      A("___ μαμά πίνει τσάι χωρίς ζάχαρη.", "Η", "Τη", "πίνει", "Mamá es la que toma; lo que toma es *τσάι*. Sujeto: *η μαμά*.", ["τσάι"]),
      B("Ο κύριος δεν θέλει ___ ζάχαρη, θέλει το γάλα.", "τη", "η", "Ο κύριος", "El que no quiere es *ο κύριος*: el azúcar es lo que no quiere, *τη ζάχαρη*.", ["θέλει"]),
      A("Πού μένει τώρα ___ Σοφία;", "η", "τη", "μένει", "Sofía es la que vive en algún lado: sujeto de *μένει*, *η Σοφία*."),
      B("Δεν καταλαβαίνω καλά ___ Κατερίνα.", "την", "η", "καταλαβαίνω", "El que no entiende soy yo (*καταλαβαίνω*); Katerina es a quien no entiendo: *την*."),
      A("Δεν είναι εδώ ___ Δήμητρα, είναι στην Κρήτη.", "η", "τη", "είναι", "Dimitra es la que no está: con *είναι*, nominativo, *η Δήμητρα*."),
      B("Συγγνώμη, πώς λένε ___ κυρία;", "την", "η", "λένε", "*πώς λένε…* es «¿cómo la llaman a…?»: los que llaman son otros y la señora va en acusativo, *την κυρία*.")
    ] },

    { id: "enas", week: 5, title: "ένας o έναν", sub: "un masculino: ¿sujeto (-ς) o lo que querés, tenés, pedís?", items: [
      A("Εδώ μένει ___ φίλος από την Κρήτη.", "ένας", "έναν", "φίλος", "El amigo es el que vive acá: *φίλος*, con *-ς*, es sujeto y va con *ένας*.", ["μένει"]),
      B("Έχω ___ φίλο στην Αθήνα.", "έναν", "ένας", "φίλο", "El amigo es lo que tenés: *φίλο*, sin *-ς*, acusativo, *έναν*.", ["Έχω"]),
      A("___ κύριος θέλει τον λογαριασμό.", "Ένας", "Έναν", "κύριος", "El que quiere es el señor: *ένας κύριος*. Lo querido es *τον λογαριασμό*.", ["θέλει"]),
      B("___ καφέ χωρίς ζάχαρη, παρακαλώ.", "Έναν", "Ένας", "καφέ", "Un pedido es «(quiero) un café»: acusativo aunque no digas *θέλω*.", ["παρακαλώ"]),
      A("Ο Νίκος είναι ___ φίλος από το Μεξικό.", "ένας", "έναν", "φίλος", "Detrás de *είναι* va nominativo, no acusativo: *είναι ένας φίλος*.", ["Νίκος", "είναι"]),
      B("Το παιδί θέλει ___ χυμό με ψωμί και τυρί.", "έναν", "ένας", "χυμό", "El que quiere es el chico; el jugo es lo querido: *χυμός* → *έναν χυμό*.", ["θέλει"]),
      A("Είναι ___ μικρός δρόμος, αλλά πολύ ωραίος.", "ένας", "έναν", "μικρός δρόμος", "Con *είναι*, nominativo: el adjetivo y el nombre conservan la *-ς*, y va *ένας*.", ["είναι", "ωραίος"]),
      B("Η Άννα ξέρει ___ άντρα από τη Χιλή.", "έναν", "ένας", "άντρα", "Anna es la que conoce; él es el conocido: *άντρας* → *έναν άντρα*.", ["ξέρει"]),
      A("Πόσο κάνει ___ καφές με γάλα;", "ένας", "έναν", "καφές", "«¿Cuánto sale un café?»: el café es el sujeto. Acá no lo pedís, preguntás por él.", ["κάνει"]),
      B("Συγγνώμη, έχετε ___ χάρτη εδώ;", "έναν", "ένας", "χάρτη", "El mapa es lo que tienen: *χάρτης* → *έναν χάρτη*.", ["Έχετε"]),
      A("___ μικρός καφές κάνει δύο ευρώ.", "Ένας", "Έναν", "μικρός καφές", "El café es el que «hace» dos euros: sujeto, *ένας μικρός καφές*, todo con *-ς*.", ["κάνει"]),
      B("Ο Πέτρος πίνει ___ καφέ και τρώει ένα γλυκό.", "έναν", "ένας", "καφέ", "Petros toma, el café es lo tomado: *έναν καφέ*.", ["πίνει"]),
      A("Τώρα τρώει εδώ ___ κύριος από την Ισπανία.", "ένας", "έναν", "κύριος", "El señor es el que come, aunque venga después de *τρώει*: *κύριος*, con *-ς*, *ένας*.", ["τρώει"]),
      B("Μαθαίνουμε ελληνικά με ___ κύριο από την Αθήνα.", "έναν", "ένας", "κύριο", "Detrás de *με* va acusativo: *με έναν κύριο*.", ["με"]),
      A("___ φίλος και μία φίλη μένουν στην Κρήτη.", "Ένας", "Έναν", "φίλος", "Los dos son los que viven allá: sujeto. En femenino no se nota (*μία*); en masculino sí: *ένας*.", ["μένουν"]),
      B("Τρώω με ___ φίλο και μία φίλη.", "έναν", "ένας", "φίλο", "*με* pide acusativo: *έναν φίλο*. *μία φίλη* también está en acusativo, pero no cambia."),
      A("Εδώ μαθαίνει ισπανικά ___ άντρας από την Ιταλία.", "ένας", "έναν", "άντρας", "El que aprende es él: *άντρας*, con *-ς*, *ένας*. Lo aprendido es *ισπανικά*.", ["μαθαίνει"]),
      B("Ένα τσάι και ___ χυμό, παρακαλώ.", "έναν", "ένας", "χυμό", "Es un pedido: acusativo. El té, neutro, no cambia (*ένα*); el jugo, masculino, sí (*έναν χυμό*).", ["παρακαλώ"]),
      A("Και ___ μεγάλος χυμός πόσο κάνει;", "ένας", "έναν", "μεγάλος χυμός", "Preguntás cuánto sale el jugo: es el sujeto de *κάνει*. *ένας μεγάλος χυμός*.", ["κάνει"]),
      B("Θέλω ___ μικρό χάρτη και ένα βιβλίο, παρακαλώ.", "έναν", "ένας", "μικρό χάρτη", "El mapa es lo que querés: adjetivo y nombre sin *-ς*, y *έναν*. El libro, neutro, no cambia.", ["θέλω", "παρακαλώ"])
    ] },

    // El hueco es el nombre: decide el verbo (o la preposición, o el artículo).
    { id: "filos", week: 5, title: "φίλος o φίλο", sub: "un nombre masculino: ¿con -ς o sin -ς?", items: [
      A("Ο Πέτρος είναι πολύ καλός ___, αλλά δεν ξέρει αγγλικά.", "σερβιτόρος", "σερβιτόρο", "είναι", "Detrás de *είναι* no hay objeto: lo que uno es va en nominativo, con *-ς*.", ["Πέτρος", "καλός"]),
      B("Πίνω ___ με γάλα και ζάχαρη.", "καφέ", "καφές", "Πίνω", "Lo que tomás va en acusativo, también sin artículo: *πίνω καφέ*."),
      A("Αυτό δεν είναι ___, είναι τσάι.", "καφές", "καφέ", "είναι", "«Esto no es café»: con *είναι* va nominativo, *καφές*."),
      B("Δεν θέλω ___, θέλω νερό.", "χυμό", "χυμός", "θέλω", "Lo que querés (o no querés) va en acusativo: *χυμός* → *χυμό*."),
      A("Πόσο κάνει εδώ ο μεγάλος ___;", "χυμός", "χυμό", "ο μεγάλος", "*ο* y *μεγάλος* están en nominativo: el nombre los acompaña, *χυμός*.", ["κάνει"]),
      B("Έχουμε έναν καλό ___ στην Κρήτη.", "φίλο", "φίλος", "έναν καλό", "*έναν* y *καλό* ya perdieron la forma de sujeto: el nombre también, *φίλο*.", ["Έχουμε"]),
      A("Ο κύριος Παπαδόπουλος είναι ___ στην Αθήνα.", "ταμίας", "ταμία", "είναι", "El oficio detrás de *είναι* va en nominativo y sin artículo: *είναι ταμίας*.", ["κύριος", "Παπαδόπουλος"]),
      B("Γεια σου, με λένε ___!", "Γιώργο", "Γιώργος", "με λένε", "*με λένε* es «me llaman»: el nombre va en acusativo, sin *-ς*. *Με λένε Γιώργο*."),
      A("Γεια σας, είμαι ο ___!", "Γιώργος", "Γιώργο", "είμαι ο", "Con *είμαι* no te llaman: sos. Nominativo, *ο Γιώργος*. Compará: *με λένε Γιώργο*."),
      B("Η Άννα και η Ελένη ξέρουν τον ___.", "Κώστα", "Κώστας", "τον", "*τον* es acusativo: el nombre pierde la *-ς*, *τον Κώστα*.", ["ξέρουν"]),
      A("Μένει εδώ ο ___ με τη Μαρία;", "Γιάννης", "Γιάννη", "Μένει", "Yanis es el que vive acá: sujeto de *μένει*, con *ο* y con *-ς*."),
      B("Τρώμε με τον ___ και την Άννα.", "Πέτρο", "Πέτρος", "με τον", "*με* pide acusativo: *με τον Πέτρο*.", ["την"]),
      A("Πού είναι τώρα ο ___;", "ήλιος", "ήλιο", "είναι", "Preguntás dónde está el sol: es el sujeto de *είναι*, *ο ήλιος*."),
      B("Ένα νερό και έναν ___, παρακαλώ.", "καφέ", "καφές", "έναν", "Un pedido va en acusativo, y *έναν* te lo confirma: *έναν καφέ*.", ["παρακαλώ"]),
      A("Εδώ ο ___ είναι μεγάλος, αλλά το σπίτι είναι μικρό.", "δρόμος", "δρόμο", "είναι μεγάλος", "De la calle decís cómo es: sujeto, *ο δρόμος είναι μεγάλος*, todo con *-ς*."),
      B("Συγγνώμη, δεν ξέρω καλά τον ___.", "δρόμο", "δρόμος", "τον", "El camino es lo que no sabés: *τον* y sin *-ς*, *τον δρόμο*.", ["ξέρω"]),
      A("Ο Αλέξης είναι ένας ___ από την Κέρκυρα.", "φίλος", "φίλο", "είναι ένας", "Detrás de *είναι* sigue el nominativo: *ένας φίλος*.", ["Αλέξης"]),
      B("Η κυρία θέλει τώρα τον ___.", "λογαριασμό", "λογαριασμός", "τον", "La cuenta es lo que quiere la señora: *τον λογαριασμό*, sin *-ς*.", ["θέλει"]),
      A("Το τσάι κάνει ένα ευρώ, αλλά ο ___ κάνει δύο.", "καφές", "καφέ", "κάνει", "El café es el que cuesta: sujeto de *κάνει*, *ο καφές*."),
      B("Τώρα διαβάζουμε τον ___ με την Ελένη.", "χάρτη", "χάρτης", "τον", "El mapa es lo que leemos: *χάρτης* → *τον χάρτη*.", ["διαβάζουμε", "την"])
    ] },

    // ── Semana 6: el género del castellano no sirve ───────────────────────
    { id: "stinsto", week: 6, title: "στην o στο", sub: "«en la, en el, a la, al»: ¿la palabra griega es femenina o neutra?", items: [
      A("Πάω ___ τράπεζα με τα πόδια.", "στην", "στο", "τράπεζα", "En castellano es «el banco», pero en griego es *η τράπεζα*: femenino, *στην*."),
      B("Πάω ___ φαρμακείο με τον Νίκο.", "στο", "στη", "φαρμακείο", "«La farmacia» es *το φαρμακείο*: termina en *-ο*, neutro, *στο*."),
      A("Τώρα είμαι ___ δουλειά.", "στη", "στο", "δουλειά", "«El trabajo» es *η δουλειά*: femenino, *στη δουλειά*."),
      B("Τώρα είμαι ___ σπίτι με τη Μαρία.", "στο", "στη", "σπίτι", "«La casa» es *το σπίτι*: termina en *-ι*, neutro, *στο*.", ["Μαρία"]),
      A("Πάμε ___ θάλασσα με το λεωφορείο;", "στη", "στο", "θάλασσα", "«El mar» es *η θάλασσα*: femenino, *στη θάλασσα*."),
      B("Πάμε ___ νησί με το πλοίο.", "στο", "στη", "νησί", "«La isla» es *το νησί*: neutro, *στο*."),
      A("Τρώμε ___ ταβέρνα δίπλα στο λιμάνι.", "στην", "στο", "ταβέρνα", "*η ταβέρνα* es femenino: *στην*. El *στο* que sigue es del puerto, *το λιμάνι*.", ["λιμάνι"]),
      B("Το κλειδί είναι ___ τραπέζι.", "στο", "στην", "τραπέζι", "«La mesa» es *το τραπέζι*: neutro, *στο*. No la confundas con *η τράπεζα*, el banco."),
      A("Το ξενοδοχείο είναι κοντά ___ παραλία.", "στην", "στο", "παραλία", "*κοντά* va con *σε*, y *η παραλία* es femenino: *στην*. El hotel no decide nada."),
      B("Η ταβέρνα είναι κοντά ___ λιμάνι.", "στο", "στη", "λιμάνι", "Manda el puerto, *το λιμάνι*, neutro: *στο*. La taberna es de lo que hablás."),
      A("Το φαρμακείο είναι δίπλα ___ πλατεία.", "στην", "στο", "πλατεία", "Al lado de la plaza: *η πλατεία*, femenino, *στην*."),
      B("Η Άννα δουλεύει ___ αεροδρόμιο.", "στο", "στην", "αεροδρόμιο", "*το αεροδρόμιο* termina en *-ο*: neutro, *στο*, trabaje quien trabaje."),
      A("Το βιβλίο είναι ___ καρέκλα, όχι εδώ.", "στην", "στο", "καρέκλα", "*η καρέκλα* es femenino: *στην*. El libro, neutro, no cuenta: decide el lugar."),
      B("Δεν μένω ___ χωριό, μένω μακριά.", "στο", "στη", "χωριό", "«El pueblo» es *το χωριό*, terminado en *-ό*: neutro, *στο*."),
      A("Ο Κώστας είναι ___ πόρτα, πού είσαι εσύ;", "στην", "στο", "πόρτα", "*η πόρτα* termina en *-α*: femenino, *στην*."),
      B("Ο Γιάννης διαβάζει ___ λεωφορείο.", "στο", "στη", "λεωφορείο", "*το λεωφορείο*, neutro: *στο*."),
      A("Έχω ένα μικρό γραφείο ___ πόλη.", "στην", "στο", "πόλη", "*η πόλη* termina en *-η*: femenino, *στην*."),
      B("Η κυρία Παπαδοπούλου είναι ___ γραφείο.", "στο", "στη", "γραφείο", "«La oficina» es *το γραφείο*: neutro, *στο*, aunque adentro esté una señora."),
      A("Πάτε ___ Θεσσαλονίκη με το αυτοκίνητο;", "στη", "στο", "Θεσσαλονίκη", "Casi todas las ciudades griegas son femeninas: *η Θεσσαλονίκη*, *στη*."),
      B("Ο Μαρτίν μένει ___ Μπουένος Άιρες.", "στο", "στην", "Μπουένος Άιρες", "Las ciudades extranjeras que no terminan como un femenino griego son neutras: *το Μπουένος Άιρες*, *στο*.")
    ] },

    // ── Semana 8: «su» se reparte según el dueño ──────────────────────────
    { id: "toutis", week: 8, title: "του o της", sub: "«su»: ¿el dueño es él (o eso) o es ella?", items: [
      A("Αυτός είναι ο Νίκος και αυτή είναι η αδελφή ___.", "του", "της", "Νίκος", "La hermana es de Nikos: el dueño es él, *του*. Que ella sea mujer no cuenta.", ["Αυτός"]),
      B("Αυτή είναι η Άννα και αυτός είναι ο αδελφός ___.", "της", "του", "Άννα", "El hermano es de Anna: la dueña es ella, *της*, aunque *αδελφός* sea masculino.", ["Αυτή"]),
      A("Ο παππούς αγαπάει πολύ τη γάτα ___.", "του", "της", "παππούς", "La gata es del abuelo: *του*. Mirá al dueño, no a la gata."),
      B("Η γιαγιά μιλάει με τον σκύλο ___.", "της", "του", "γιαγιά", "El perro es de la abuela: *της*, aunque el perro sea masculino."),
      A("Ο Κώστας ξυπνάει νωρίς και πάει στη δουλειά ___.", "του", "της", "Κώστας", "El trabajo (femenino en griego) es de Kostas: *του*."),
      B("Η Ελένη είναι τριάντα χρονών και ο γιος ___ είναι πέντε.", "της", "του", "Ελένη", "El hijo es de Eleni: *ο γιος της*."),
      A("Ο πατέρας μου και ο αδελφός ___ έχουν μία ταβέρνα.", "του", "της", "πατέρας", "El hermano de mi papá: el dueño es él, *του*."),
      B("Η μητέρα μου και η αδελφή ___ μένουν στην Κρήτη.", "της", "του", "μητέρα", "La hermana de mi mamá: la dueña es ella, *της*."),
      A("Το κινητό ___ είναι εδώ, αλλά πού είναι ο Γιάννης;", "του", "της", "Γιάννης", "El celular es de Yanis, aunque lo nombres después: *του*."),
      B("Τα κλειδιά ___ είναι στο τραπέζι, αλλά η Μαρία δεν είναι εδώ.", "της", "του", "Μαρία", "Las llaves son de María, aunque la nombres después: *της*. Da lo mismo que sean una o varias."),
      A("Δεν ξέρω τον Αλέξη, αλλά ξέρω τη μητέρα ___.", "του", "της", "Αλέξη", "La madre es la de Alexis: *του*, aunque la que conozco sea ella."),
      B("Δεν ξέρω τη Σοφία, αλλά ξέρω τον πατέρα ___.", "της", "του", "Σοφία", "El padre es el de Sofía: *της*."),
      A("Το παιδί περπατάει με τη μαμά ___.", "του", "της", "παιδί", "*το παιδί* es neutro, y el neutro comparte *του* con el masculino: *η μαμά του*, sea nene o nena."),
      B("Η κόρη μου αγαπάει τον παππού ___.", "της", "του", "κόρη", "El abuelo es de mi hija: *της*."),
      A("Ο γιος μου έχει το γραφείο ___ κοντά στην πλατεία.", "του", "της", "γιος", "La oficina es de mi hijo: *του*."),
      B("Η κυρία Παπαδοπούλου είναι εδώ με τον άντρα ___.", "της", "του", "κυρία Παπαδοπούλου", "El marido es de la señora: *ο άντρας της*."),
      A("Αυτός είναι ο σκύλος μου και αυτό είναι το σπίτι ___.", "του", "της", "σκύλος", "La casita es del perro, *ο σκύλος*: *του*.", ["Αυτός"]),
      B("Η φίλη μου μένει μακριά από τη δουλειά ___.", "της", "του", "φίλη", "El trabajo es de mi amiga: *της*."),
      A("Ο σερβιτόρος μιλάει ισπανικά με τη φίλη ___.", "του", "της", "σερβιτόρος", "La amiga (o novia) es del mozo: *του*."),
      B("Η πόλη είναι μικρή, αλλά η πλατεία ___ είναι μεγάλη.", "της", "του", "πόλη", "Las cosas también son «él» o «ella»: la plaza es de *η πόλη*, femenino, *της*.", ["μικρή", "μεγάλη"])
    ] },

    // ── Semana 9: el acusativo plural ─────────────────────────────────────
    { id: "oitous", week: 9, title: "οι o τους / τις", sub: "en plural: ¿hacen la acción o la reciben?", items: [
      A("Εδώ μένουν ___ φίλοι μου.", "οι", "τους", "μένουν", "Tus amigos son los que viven acá: sujeto de *μένουν*, *οι φίλοι*, aunque vayan detrás.", ["φίλοι"]),
      B("Ξέρω ___ φίλους σου από την Κρήτη.", "τους", "οι", "Ξέρω", "El que conoce soy yo; los amigos son los conocidos: *τους φίλους*.", ["φίλους"]),
      A("Πόσο κάνουν ___ ντομάτες σήμερα;", "οι", "τις", "κάνουν", "Los tomates son los que cuestan: sujeto de *κάνουν*, *οι ντομάτες*."),
      B("Αγοράζω ___ ντομάτες στην αγορά.", "τις", "οι", "Αγοράζω", "Los tomates son lo que compro: acusativo. *ντομάτες* no cambia, el artículo sí: *τις*."),
      A("Δεν μου αρέσουν ___ ελιές.", "οι", "τις", "αρέσουν", "Las aceitunas son las que (no) gustan: con *αρέσουν* son el sujeto, *οι ελιές*, igual que en castellano."),
      B("Η Άννα τρώει ___ ελιές με λίγο ψωμί.", "τις", "οι", "τρώει", "Anna come y las aceitunas son lo comido: *τις ελιές*.", ["Άννα"]),
      A("Πού είναι ___ γονείς σου;", "οι", "τους", "είναι", "Con *είναι*, tus padres son el sujeto: *οι γονείς*. La palabra es igual en los dos casos: decide el verbo."),
      B("Αγαπάμε πολύ ___ γονείς μας.", "τους", "οι", "Αγαπάμε", "Los que queremos somos nosotros; los padres son los queridos: *τους γονείς*."),
      A("___ γυναίκες μιλάνε με τον σερβιτόρο.", "Οι", "Τις", "μιλάνε", "Las mujeres son las que hablan: sujeto de *μιλάνε*, *οι γυναίκες*."),
      B("Σήμερα ο παππούς πληρώνει ___ μπίρες.", "τις", "οι", "ο παππούς", "El que paga es *ο παππούς*: las cervezas son lo pagado, *τις μπίρες*.", ["πληρώνει"]),
      A("Είναι φρέσκες σήμερα ___ πατάτες;", "οι", "τις", "Είναι", "Preguntás cómo son las papas: con *είναι*, nominativo, *οι πατάτες*.", ["φρέσκες"]),
      B("Δεν θέλω ___ πράσινες ντομάτες.", "τις", "οι", "θέλω", "Los tomates verdes son lo que no quiero: acusativo, *τις*."),
      A("Στην πλατεία περπατάνε ___ φίλες μου.", "οι", "τις", "περπατάνε", "Las que caminan son mis amigas: sujeto detrás del verbo, *οι φίλες μου*."),
      B("Ρωτάω ___ φίλες μου πού είναι η αγορά.", "τις", "οι", "Ρωτάω", "Yo pregunto y a quien le pregunto va en acusativo: *ρωτάω τις φίλες μου*."),
      A("Δεν είναι ακριβοί ___ χυμοί εδώ.", "οι", "τους", "είναι", "Decís cómo son los jugos: nominativo, *οι χυμοί*.", ["ακριβοί", "χυμοί"]),
      B("Μου αρέσει η πόλη, αλλά δεν ξέρω ___ δρόμους.", "τους", "οι", "ξέρω", "Las calles son lo que no conozco: *οι δρόμοι* → *τους δρόμους*.", ["δρόμους"]),
      A("___ αδελφές σου ξέρουν ελληνικά;", "Οι", "Τις", "ξέρουν", "Las que saben son ellas: *ξέρουν*, en plural, tiene de sujeto a *οι αδελφές σου*."),
      B("___ αδελφές σου ξέρει ο Νίκος, όχι τη μητέρα σου.", "Τις", "Οι", "ο Νίκος", "El que conoce es *ο Νίκος*, y el verbo está en singular: tus hermanas son las conocidas, *τις*.", ["ξέρει", "μητέρα"]),
      A("Τι ώρα ξυπνάνε ___ γιοι σου;", "οι", "τους", "ξυπνάνε", "Los que se despiertan son tus hijos: sujeto, *οι γιοι σου*.", ["γιοι"]),
      B("Ο Γιώργος μιλάει με ___ αδελφούς του.", "τους", "οι", "με", "*με* pide acusativo, también en plural: *με τους αδελφούς του*.", ["αδελφούς"])
    ] },

    // ── Semana 12: θα y να llevan el mismo tema ──────────────────────────
    { id: "thana", week: 12, title: "θα o να", sub: "el verbo es el mismo: ¿contás lo que va a pasar, o va detrás de querer, poder, tener que?", items: [
      A("Αύριο το πλοίο ___ φύγει στις οκτώ.", "θα", "να", "Αύριο", "Contás lo que va a pasar mañana, y no hay ningún «quiero» ni «tengo que»: *θα φύγει*."),
      B("Αύριο θέλω ___ πάω στη θάλασσα.", "να", "θα", "θέλω", "Es para mañana, pero manda *θέλω*: *θέλω να πάω*."),
      A("Δεν ___ έρθω στη θάλασσα, έχω δουλειά.", "θα", "να", "Δεν", "*δεν* va delante de *θα*: *δεν θα έρθω*. *να* se niega con *μην*."),
      B("Δεν μπορώ ___ έρθω αύριο, έχω δουλειά.", "να", "θα", "μπορώ", "Detrás de *μπορώ* va siempre *να*, aunque hables de mañana."),
      A("Τον Αύγουστο ο Νίκος ___ πάει στην Κρήτη.", "θα", "να", "Τον Αύγουστο", "Es el plan de Nikos para agosto, sin otro verbo que lo mande: *θα πάει*."),
      B("Τον Αύγουστο ο Νίκος θέλει ___ πάει στην Κρήτη.", "να", "θα", "θέλει", "Acá solo lo quiere: *θέλει να πάει*."),
      A("Πρέπει να δουλέψω, δεν ___ πάω στη θάλασσα.", "θα", "να", "δεν", "El *Πρέπει* ya tiene su *να*. Después de la coma empieza otra cosa, y con *δεν* va *θα*."),
      B("Το πλοίο φεύγει στις έξι: πρέπει ___ είμαστε εκεί στις πέντε.", "να", "θα", "πρέπει", "«Tenemos que estar»: *πρέπει να είμαστε*."),
      A("Του χρόνου η Μαρία ___ ταξιδέψει στην Αργεντινή.", "θα", "να", "Του χρόνου", "«El año que viene»: es futuro y nadie lo manda. *θα ταξιδέψει*."),
      B("Το καλοκαίρι μου αρέσει ___ κολυμπάω στη θάλασσα.", "να", "θα", "μου αρέσει", "Lo que te gusta hacer va con *να*: *μου αρέσει να κολυμπάω*."),
      A("Μεθαύριο ___ κάνει κρύο στη Θεσσαλονίκη.", "θα", "να", "Μεθαύριο", "El tiempo de pasado mañana: futuro, *θα κάνει*."),
      B("Μπορείτε ___ πάρετε το λεωφορείο, η πλατεία δεν είναι κοντά.", "να", "θα", "Μπορείτε", "*Μπορείτε* + *να*: «pueden tomar»."),
      A("Θέλω να δω τη Μαρία, αλλά δεν ___ έχω χρόνο αύριο.", "θα", "να", "δεν", "*Θέλω* ya tiene su *να*. Detrás de *αλλά* contás lo que va a pasar: *δεν θα έχω*.", ["αύριο"]),
      B("Μεθαύριο πρέπει ___ ξυπνήσω πολύ νωρίς.", "να", "θα", "πρέπει", "El día es futuro, pero manda *πρέπει*: *πρέπει να ξυπνήσω*."),
      A("Το βράδυ ___ είμαι στο σπίτι, μπορείς να έρθεις.", "θα", "να", "Το βράδυ", "Avisás dónde vas a estar a la noche: *θα είμαι*. El *μπορείς* manda al otro verbo."),
      B("Η Ελένη δεν θέλει ___ φύγει από το νησί.", "να", "θα", "θέλει", "El *δεν* es de *θέλει*. Lo que quiere o no quiere va con *να*."),
      A("Την άλλη εβδομάδα η Ελένη ___ γυρίσει από την Ισπανία.", "θα", "να", "Την άλλη εβδομάδα", "«La semana que viene»: contás un plan, *θα γυρίσει*."),
      B("Θέλετε ___ δείτε το σπίτι αύριο;", "να", "θα", "Θέλετε", "Preguntás qué quieren: *Θέλετε να δείτε;*"),
      A("Σε δύο μέρες ο Πέτρος ___ αγοράσει τα εισιτήρια.", "θα", "να", "Σε δύο μέρες", "«Dentro de dos días»: futuro, *θα αγοράσει*."),
      B("Αύριο το πρωί μπορούμε ___ φύγουμε στις οκτώ.", "να", "θα", "μπορούμε", "Detrás de *μπορούμε*, *να*: «podemos salir».")
    ] },

    // ── Semana 13: el cuándo decide ──────────────────────────────────────
    // Van de a pares: la misma oración, con otra expresión de tiempo.
    { id: "pigathapao", week: 13, title: "πήγα o θα πάω", sub: "¿ya pasó o todavía no? Lo dice el «cuándo»", items: [
      A("Πέρσι το καλοκαίρι ___ στη Ρόδο.", "πήγαμε", "θα πάμε", "Πέρσι", "*Πέρσι* es «el año pasado»: ya fuimos, *πήγαμε*."),
      B("Του χρόνου το καλοκαίρι ___ στη Ρόδο.", "θα πάμε", "πήγαμε", "Του χρόνου", "*Του χρόνου* es «el año que viene»: *θα πάμε*."),
      A("Προχθές ο Κώστας ___ ψάρι στο λιμάνι.", "έφαγε", "θα φάει", "Προχθές", "*Προχθές* es «anteayer»: comió, *έφαγε*."),
      B("Μεθαύριο ο Κώστας ___ ψάρι στο λιμάνι.", "θα φάει", "έφαγε", "Μεθαύριο", "*Μεθαύριο* es «pasado mañana»: *θα φάει*."),
      A("Την περασμένη εβδομάδα ___ τη Μαρία στην πλατεία.", "είδα", "θα δω", "Την περασμένη εβδομάδα", "*περασμένη* es «pasada»: la vi, *είδα*."),
      B("Την άλλη εβδομάδα ___ τη Μαρία στην πλατεία.", "θα δω", "είδα", "Την άλλη εβδομάδα", "Ojo: *την άλλη εβδομάδα* no es «la otra semana» que pasó, es la que viene. *θα δω*."),
      A("Η Άννα ___ στην Αθήνα πριν από δύο μέρες.", "ήρθε", "θα έρθει", "πριν από δύο μέρες", "*πριν από δύο μέρες* es «hace dos días»: vino, *ήρθε*."),
      B("Η Άννα ___ στην Αθήνα σε δύο μέρες.", "θα έρθει", "ήρθε", "σε δύο μέρες", "*σε δύο μέρες* es «dentro de dos días»: *θα έρθει*."),
      A("Χθες το βράδυ ___ έναν καφέ με τον Νίκο.", "ήπια", "θα πιω", "Χθες", "*Χθες το βράδυ* es «anoche»: tomé, *ήπια*."),
      B("Αύριο το βράδυ ___ έναν καφέ με τον Νίκο.", "θα πιω", "ήπια", "Αύριο", "*Αύριο το βράδυ* es «mañana a la noche»: *θα πιω*."),
      A("Συγγνώμη, το πλοίο ___ πριν από μία ώρα.", "έφυγε", "θα φύγει", "πριν από μία ώρα", "«Hace una hora»: ya salió, *έφυγε*."),
      B("Έχουμε χρόνο, το πλοίο ___ σε μία ώρα.", "θα φύγει", "έφυγε", "σε μία ώρα", "«Dentro de una hora»: todavía está, *θα φύγει*.", ["Έχουμε"]),
      A("Τον περασμένο μήνα ___ ένα κινητό.", "αγόρασα", "θα αγοράσω", "Τον περασμένο μήνα", "«El mes pasado»: *αγόρασα*, con el acento corrido hacia atrás."),
      B("Τον άλλο μήνα ___ ένα κινητό.", "θα αγοράσω", "αγόρασα", "Τον άλλο μήνα", "*τον άλλο μήνα* es «el mes que viene»: *θα αγοράσω*."),
      A("Πριν από έναν χρόνο ο Πέτρος ___ ένα βιβλίο.", "έγραψε", "θα γράψει", "Πριν από έναν χρόνο", "«Hace un año»: lo escribió, *έγραψε*."),
      B("Σε έναν χρόνο ο Πέτρος ___ ένα βιβλίο.", "θα γράψει", "έγραψε", "Σε έναν χρόνο", "*Σε* + tiempo es «dentro de»: *θα γράψει*."),
      A("Χθες δεν ___ στη δουλειά.", "ήμουν", "θα είμαι", "Χθες", "Ayer: *ήμουν*, «estuve». El *δεν* va igual en los dos tiempos."),
      B("Αύριο δεν ___ στη δουλειά.", "θα είμαι", "ήμουν", "Αύριο", "Mañana: *δεν θα είμαι*. El *δεν* va igual en los dos tiempos."),
      A("Πέρσι τον χειμώνα ___ πολύ κρύο εδώ.", "έκανε", "θα κάνει", "Πέρσι", "El invierno del año pasado: hizo frío, *έκανε*."),
      B("Αύριο το πρωί ___ πολύ κρύο εδώ.", "θα κάνει", "έκανε", "Αύριο", "Mañana a la mañana: *θα κάνει*.")
    ] },

    // ── Semana 14: «lo, la» según la palabra griega ───────────────────────
    { id: "tonto", week: 14, title: "τον o το", sub: "«lo, la»: ¿la cosa es masculina o neutra en griego?", items: [
      A("Πού είναι ο χάρτης; Δεν ___ βρίσκω.", "τον", "το", "χάρτης", "*ο χάρτης* es masculino: «no lo encuentro» es *δεν τον βρίσκω*."),
      B("Πού είναι το κλειδί; Δεν ___ βρίσκω.", "το", "τον", "κλειδί", "«La llave» es *το κλειδί*, neutro: *το*."),
      A("Ο λογαριασμός είναι εδώ. ___ πληρώνω εγώ.", "Τον", "Το", "λογαριασμός", "«La cuenta» es *ο λογαριασμός*, masculino: *τον πληρώνω*."),
      B("Ωραίο πορτοφόλι! Πού ___ αγόρασες;", "το", "τον", "πορτοφόλι", "«La billetera» es *το πορτοφόλι*, neutro: *το*.", ["Ωραίο"]),
      A("Ο καφές σου είναι στο τραπέζι. Δεν ___ θέλεις;", "τον", "το", "καφές", "Lo que no querés es el café, *ο καφές*: *τον*. La mesa no cuenta."),
      B("Το γάλα είναι στο τραπέζι. ___ θέλεις ή όχι;", "Το", "Τον", "γάλα", "*το γάλα* es neutro aunque termine en *-α*: *το*."),
      A("Ο αριθμός σου; Ναι, ___ έχω στο κινητό μου.", "τον", "το", "αριθμός", "Lo que tengo es el número, *ο αριθμός*: *τον*. El celular es donde lo tengo."),
      B("Το μήνυμά σου; Ναι, ___ διάβασα χθες.", "το", "τον", "μήνυμά", "«El mensaje» es *το μήνυμα*: las palabras en *-μα* son neutras, *το*."),
      A("Ο Πέτρος δεν ήρθε ακόμα. ___ περιμένουμε στην πλατεία.", "Τον", "Το", "Πέτρος", "A Petros, *ο Πέτρος*, lo esperamos: *τον*."),
      B("Το πλοίο είναι στο λιμάνι. ___ βλέπεις;", "Το", "Τον", "πλοίο", "«El barco» es masculino en castellano, pero *το πλοίο* es neutro: *το*."),
      A("Αυτός ο χυμός είναι πολύ καλός. Πού ___ αγόρασες;", "τον", "το", "χυμός", "*ο χυμός* es masculino: *τον αγόρασες*.", ["Αυτός", "καλός"]),
      B("Αυτό το κρέας είναι πολύ ακριβό. Δεν θα ___ πάρω.", "το", "τον", "κρέας", "*το κρέας* termina en *-ας*, pero es neutro: *το*.", ["Αυτό", "ακριβό"]),
      A("Ο σκύλος μου βγήκε από το σπίτι και τώρα ___ ψάχνω.", "τον", "το", "σκύλος", "Busco al perro, *ο σκύλος*, no a la casa: *τον*."),
      B("Έχασα ένα βιβλίο και τώρα ___ ψάχνω παντού.", "το", "τον", "βιβλίο", "Busco el libro, *το βιβλίο*: neutro, *το*.", ["ένα"]),
      A("Ένας άνθρωπος περιμένει στην πόρτα, αλλά δεν ___ ξέρω.", "τον", "το", "άνθρωπος", "«La persona» es *ο άνθρωπος*, masculino: *δεν τον ξέρω*.", ["Ένας"]),
      B("Το ξενοδοχείο είναι κοντά, αλλά δεν ___ βλέπω από εδώ.", "το", "τον", "ξενοδοχείο", "*το ξενοδοχείο* es neutro: *το*."),
      A("Ο δρόμος είναι μικρός, αλλά ___ ξέρω καλά.", "τον", "το", "δρόμος", "«La calle» es *ο δρόμος*, masculino: *τον ξέρω*.", ["μικρός"]),
      B("Αυτό το νησί είναι μικρό, αλλά θέλω να ___ δω.", "το", "τον", "νησί", "«La isla» es *το νησί*, neutro: *να το δω*.", ["Αυτό", "μικρό"]),
      A("Ο αδελφός μου είναι στην Πάρο. Θα ___ δω το καλοκαίρι.", "τον", "το", "αδελφός", "A mi hermano, *ο αδελφός*, lo voy a ver: *τον*."),
      B("Το πρόβλημα είναι μεγάλο, αλλά ___ κατάλαβα.", "το", "τον", "πρόβλημα", "«El problema» es *το πρόβλημα*: en *-μα*, neutro, *το*.", ["μεγάλο"])
    ] },

    // ── Semana 15: el genitivo ────────────────────────────────────────────
    // Casi todos los nombres son de los que tienen igual el acusativo y el
    // genitivo (Κώστα, πατέρα, Γιάννη…): la terminación no delata nada.
    { id: "tontou", week: 15, title: "τον o του", sub: "¿lo que recibe la acción o «de», el dueño?", items: [
      A("Ξέρω ___ πατέρα σου από το χωριό.", "τον", "του", "Ξέρω", "Tu papá es el conocido: *ξέρω* pide acusativo, *τον πατέρα*."),
      B("Αυτό είναι το αυτοκίνητο ___ πατέρα μου.", "του", "τον", "το αυτοκίνητο", "«El auto de mi papá»: detrás de la cosa va el dueño, en genitivo, *του πατέρα μου*.", ["Αυτό"]),
      A("Χθες είδα ___ Κώστα στην αγορά.", "τον", "του", "είδα", "Kostas es a quien viste: acusativo, *τον Κώστα*."),
      B("Χθες φάγαμε στο σπίτι ___ Κώστα.", "του", "τον", "στο σπίτι", "«En la casa de Kostas»: el «de» lo pone el genitivo, *του Κώστα*."),
      A("Περιμένουμε ___ γείτονα μπροστά στην πόρτα.", "τον", "του", "Περιμένουμε", "El vecino es a quien esperamos: *τον γείτονα*."),
      B("Η κόρη ___ γείτονα μένει στο Μεξικό.", "του", "τον", "Η κόρη", "«La hija del vecino»: genitivo, *του γείτονα*."),
      A("Το παιδί αγαπάει πολύ ___ παππού.", "τον", "του", "αγαπάει", "El abuelo es el querido: acusativo, *τον παππού*."),
      B("Πότε είναι τα γενέθλια ___ παππού;", "του", "τον", "τα γενέθλια", "«El cumpleaños del abuelo»: *του παππού*. *παππού* es igual en los dos casos; el artículo, no."),
      A("Έβαλα το βιβλίο κάτω από ___ καναπέ.", "τον", "του", "από", "«Debajo del sofá» no es un «de» de dueño: *από* pide acusativo, *τον καναπέ*.", ["κάτω"]),
      B("Ο αδελφός ___ Γιάννη είναι ταμίας.", "του", "τον", "Ο αδελφός", "«El hermano de Yanis»: genitivo, *του Γιάννη*."),
      A("Το Σάββατο πάω στο μουσείο με ___ Γιάννη.", "τον", "του", "με", "*με* (con) pide acusativo: *με τον Γιάννη*."),
      B("Τίνος είναι το πορτοφόλι; ___ άντρα σου;", "Του", "Τον", "Τίνος", "*Τίνος* pregunta de quién es: se contesta en genitivo, *του άντρα σου*."),
      A("Εγώ ξέρω ___ άντρα της Ελένης.", "τον", "του", "ξέρω", "El marido es el conocido, *τον άντρα*; la dueña del «de» es Eleni, *της Ελένης*.", ["Εγώ"]),
      B("Η Μαρία ξέρει την αδελφή ___ Αλέξη.", "του", "τον", "την αδελφή", "María conoce a la hermana; Alexis solo dice de quién es hermana: *του Αλέξη*.", ["ξέρει"]),
      A("Διαβάζω ___ χάρτη της πόλης.", "τον", "του", "Διαβάζω", "El mapa es lo que leés: *τον χάρτη*. «De la ciudad» es *της πόλης*."),
      B("Δεν ξέρω το όνομα ___ ταμία.", "του", "τον", "το όνομα", "Lo que no sé es el nombre; «del cajero» es genitivo: *του ταμία*.", ["ξέρω"]),
      A("Ξέρει η μητέρα σου ___ Κώστα;", "τον", "του", "Ξέρει", "La que conoce es *η μητέρα σου*; Kostas es el conocido, no el dueño de nada: acusativo, *τον Κώστα*."),
      B("Το γραφείο ___ κυρίου Παπαδόπουλου είναι δεξιά.", "του", "τον", "Το γραφείο", "«La oficina del señor Papadópulos»: genitivo, *του κυρίου*.", ["κυρίου", "Παπαδόπουλου"]),
      A("Δεν θα πάμε στο πάρτι χωρίς ___ Γιάννη.", "τον", "του", "χωρίς", "*χωρίς* (sin) pide acusativo: *χωρίς τον Γιάννη*."),
      B("Οι γονείς ___ Κώστα έχουν μία ταβέρνα.", "του", "τον", "Οι γονείς", "«Los padres de Kostas»: el dueño del «de» va en genitivo, *του Κώστα*.")
    ] },

    { id: "tintis", week: 15, title: "την Άννα o της Άννας", sub: "un femenino: ¿acusativo o genitivo («de»)?", items: [
      A("Περιμένω ___ στην πλατεία.", "την Άννα", "της Άννας", "Περιμένω", "Anna es a quien espero: acusativo, *την Άννα*."),
      B("Το διαμέρισμα ___ έχει μεγάλο μπαλκόνι.", "της Άννας", "την Άννα", "Το διαμέρισμα", "«El departamento de Anna»: genitivo. El femenino suma una *-ς*: *της Άννας*."),
      A("Χθες είδε ο γιος μου ___ στον δρόμο.", "τη Μαρία", "της Μαρίας", "είδε", "El que vio es *ο γιος μου*; María es a quien vio: acusativo, *τη Μαρία*, sin *-ς*."),
      B("Χθες ήταν τα γενέθλια ___.", "της Μαρίας", "τη Μαρία", "τα γενέθλια", "«El cumpleaños de María»: genitivo, *της Μαρίας*."),
      A("Θα πάω στο πάρτι με ___.", "την αδελφή μου", "της αδελφής μου", "με", "*με* pide acusativo: *με την αδελφή μου*."),
      B("Το αυτοκίνητο ___ είναι άσπρο.", "της αδελφής μου", "την αδελφή μου", "Το αυτοκίνητο", "«El auto de mi hermana»: el dueño va en genitivo, *της αδελφής μου*."),
      A("Ψάχνω ___ παντού, αλλά δεν τη βρίσκω.", "την τσάντα μου", "της τσάντας μου", "Ψάχνω", "La cartera es lo que busco: acusativo, *την τσάντα μου*.", ["βρίσκω"]),
      B("Πού έβαλες το κλειδί ___;", "της πόρτας", "την πόρτα", "το κλειδί", "«La llave de la puerta»: genitivo, *της πόρτας*."),
      A("Δεν ξέρω καλά ___.", "την πόλη", "της πόλης", "ξέρω", "La ciudad es lo que no conozco: *την πόλη*."),
      B("Δεν ξέρω καλά τους δρόμους ___.", "της πόλης", "την πόλη", "τους δρόμους", "Lo que no conozco son las calles; «de la ciudad» va en genitivo: *της πόλης*.", ["ξέρω"]),
      A("Το καλοκαίρι βοηθάω ___ στον κήπο.", "τη γιαγιά", "της γιαγιάς", "βοηθάω", "La abuela es a quien ayudo: *τη γιαγιά*."),
      B("Ο κήπος ___ είναι μικρός, αλλά ωραίος.", "της γιαγιάς", "τη γιαγιά", "Ο κήπος", "«El jardín de la abuela»: genitivo, *της γιαγιάς*.", ["μικρός", "ωραίος"]),
      A("Μπορείς να ρωτήσεις ___ πού είναι η τράπεζα;", "την κυρία", "της κυρίας", "ρωτήσεις", "En castellano es «preguntarle **a**», pero *ρωτάω* lleva acusativo: *την κυρία*."),
      B("Τίνος είναι τα γυαλιά; Είναι ___;", "της μητέρας σου", "τη μητέρα σου", "Τίνος", "*Τίνος* pregunta de quién: se contesta en genitivo, *της μητέρας σου*."),
      A("Εμείς μένουμε απέναντι από ___.", "την τράπεζα", "της τράπεζας", "από", "«Enfrente del banco» no lleva genitivo: *από* pide acusativo, *την τράπεζα*.", ["απέναντι"]),
      B("Η πόρτα ___ είναι πράσινη.", "της κουζίνας", "την κουζίνα", "Η πόρτα", "«La puerta de la cocina»: genitivo, *της κουζίνας*."),
      A("Δεν κατάλαβα ___ στο μήνυμά σου.", "την ημερομηνία", "της ημερομηνίας", "κατάλαβα", "La fecha es lo que no entendí: acusativo, *την ημερομηνία*."),
      B("Ο αριθμός ___ είναι στο κινητό μου.", "της Ελένης", "την Ελένη", "Ο αριθμός", "«El número de Eleni»: *η Ελένη* → *της Ελένης*."),
      A("Χωρίς ___ δεν μπορώ να δουλέψω.", "την Ελένη", "της Ελένης", "Χωρίς", "*χωρίς* pide acusativo: *χωρίς την Ελένη*."),
      B("Η γειτονιά ___ έχει δύο ταβέρνες.", "της Σοφίας", "τη Σοφία", "Η γειτονιά", "«El barrio de Sofía»: genitivo, *της Σοφίας*.")
    ] },

    // Quedan afuera los pares que valen los dos (πάνω σε/από, μπροστά σε/από,
    // δίπλα σε/από, απέναντι από/σε, πάω σε/από).
    { id: "seapo", week: 15, title: "σε o από", sub: "¿estar adentro, cerca, en? ¿O irse, estar lejos, debajo, detrás?", items: [
      A("Τα κλειδιά είναι μέσα ___ τσάντα μου.", "στην", "από την", "μέσα", "«Adentro **de**» es *μέσα σε*: *μέσα στην τσάντα*."),
      B("Το εισιτήριό σου είναι κάτω ___ βιβλίο.", "από το", "στο", "κάτω", "«Debajo de» es *κάτω από*: *κάτω από το βιβλίο*."),
      A("Το σπίτι μου είναι κοντά ___ πλατεία.", "στην", "από την", "κοντά", "«Cerca **de**» es *κοντά σε*: el «de» del castellano engaña."),
      B("Το χωριό είναι μακριά ___ πόλη.", "από την", "στην", "μακριά", "«Lejos de» es *μακριά από*: *από την πόλη*."),
      A("Κάθομαι ανάμεσα ___ Μαρία και στον Νίκο.", "στη", "από τη", "ανάμεσα", "«Entre… y…» es *ανάμεσα σε… και σε…*: *στη Μαρία και στον Νίκο*.", ["στον"]),
      B("Το φαρμακείο είναι πίσω ___ τράπεζα.", "από την", "στην", "πίσω", "«Detrás de» es *πίσω από*: *πίσω από την τράπεζα*."),
      A("Μένουμε ___ διαμέρισμα του Πέτρου.", "στο", "από το", "Μένουμε", "*μένω* es vivir **en**: *στο διαμέρισμα*."),
      B("Σε περιμένω έξω ___ σπίτι σου.", "από το", "στο", "έξω", "«Afuera de» es *έξω από*: *έξω από το σπίτι σου*."),
      A("Σήμερα θέλω να μείνω ___ σπίτι.", "στο", "από το", "μείνω", "Quedarse es *μένω σε*: *να μείνω στο σπίτι*."),
      B("Ο Νίκος φεύγει ___ γραφείο στις πέντε.", "από το", "στο", "φεύγει", "*φεύγω* es irse **de** un lugar: *από το γραφείο*."),
      A("Ο παππούς κάθεται ___ μπαλκόνι και διαβάζει.", "στο", "από το", "κάθεται", "Está sentado **en** el balcón: *κάθομαι σε*, *στο μπαλκόνι*."),
      B("Στις οκτώ βγήκαμε ___ σπίτι και πήγαμε στην πλατεία.", "από το", "στο", "βγήκαμε", "*βγαίνω από* es salir **de**: *βγήκαμε από το σπίτι*. A la plaza, en cambio, fuimos: *στην*.", ["πήγαμε", "στην"]),
      A("Υπάρχει ψυγείο ___ δωμάτιο;", "στο", "από το", "Υπάρχει", "«¿Hay heladera **en** la pieza?»: el lugar donde hay algo va con *σε*, *στο δωμάτιο*."),
      B("Πλένομαι πάντα πριν ___ πρωινό.", "από το", "στο", "πριν", "«Antes de» + sustantivo es *πριν από*: *πριν από το πρωινό*."),
      A("Το αυτοκίνητο είναι μέσα ___ πλοίο.", "στο", "από το", "μέσα", "*μέσα σε*: *μέσα στο πλοίο*, «adentro del barco»."),
      B("Το πλοίο έφυγε ___ Πειραιά στις επτά.", "από τον", "στον", "έφυγε", "El barco salió **del** Pireo: *φεύγω από*."),
      A("Το ξενοδοχείο είναι ανάμεσα ___ τράπεζα και στο φαρμακείο.", "στην", "από την", "ανάμεσα", "*ανάμεσα* va con *σε* las dos veces: *στην τράπεζα και στο φαρμακείο*.", ["στο"]),
      B("Η γάτα κοιμάται πίσω ___ ψυγείο.", "από το", "στο", "πίσω", "*πίσω από*: la gata está **detrás de** la heladera."),
      A("Μένω κοντά ___ γονείς μου.", "στους", "από τους", "κοντά", "Cerca de alguien, también con *σε*: *κοντά στους γονείς μου*."),
      B("Μένουμε μακριά ___ γονείς μας.", "από τους", "στους", "μακριά", "Lejos de alguien, con *από*: *μακριά από τους γονείς μας*.")
    ] },

    // ── Semana 16: el objeto directo y el indirecto ───────────────────────
    // Los de με no llevan un sustantivo delante: «η γιαγιά μου αγαπάει» se
    // leería como «mi abuela quiere».
    { id: "memou", week: 16, title: "με o μου", sub: "«me»: ¿me (a mí, directo) o me… algo (a mí, indirecto)?", items: [
      A("Τώρα ___ περιμένει ο Νίκος στον σταθμό.", "με", "μου", "περιμένει", "Esperar **a** alguien: yo soy el esperado, objeto directo, *με*."),
      B("Ο Νίκος ___ έστειλε ένα μήνυμα.", "μου", "με", "έστειλε", "Lo mandado es el mensaje; yo soy a quién: *μου*.", ["μήνυμα"]),
      A("Εσύ ___ αγαπάς πολύ;", "με", "μου", "αγαπάς", "El querido soy yo: objeto directo, *με αγαπάς*."),
      B("Η γιαγιά ___ έδωσε λίγα χρήματα.", "μου", "με", "έδωσε", "Dio plata, y me la dio a mí: *δίνω* pide *μου*.", ["χρήματα"]),
      A("Δεν ___ καταλαβαίνεις ποτέ!", "με", "μου", "καταλαβαίνεις", "El (no) entendido soy yo: objeto directo, *με*."),
      B("Δεν ___ αρέσει αυτή η τούρτα.", "μου", "με", "αρέσει", "*αρέσει* va siempre con *μου*: «me gusta» es «gusta a mí»."),
      A("Μπορείς να ___ βοηθήσεις με τη βαλίτσα;", "με", "μου", "βοηθήσεις", "Ayudar **a** alguien, en griego, es objeto directo: *να με βοηθήσεις*."),
      B("Μπορείς να ___ δανείσεις είκοσι ευρώ;", "μου", "με", "δανείσεις", "Lo prestado son los veinte euros; yo soy a quién: *μου*.", ["ευρώ"]),
      A("Χθες ___ ρώτησε η Ελένη πού μένω.", "με", "μου", "ρώτησε", "¡Ojo! «Me preguntó» parece indirecto, pero *ρωτάω* lleva objeto directo: *με ρώτησε*."),
      B("Χθες ___ είπε η Ελένη πού μένει.", "μου", "με", "είπε", "*λέω* dice algo **a** alguien: *μου είπε*. *ρωτάω*, en cambio, va con *με*."),
      A("Χθες ___ είδε η Άννα στην αγορά.", "με", "μου", "είδε", "El visto soy yo: *με είδε*."),
      B("Χθες ___ έδειξε η Άννα το διαμέρισμά της.", "μου", "με", "έδειξε", "Lo mostrado es el departamento; yo soy a quién: *μου έδειξε*.", ["διαμέρισμά"]),
      A("___ ψάχνει ο σερβιτόρος; Εδώ είμαι.", "Με", "Μου", "ψάχνει", "El buscado soy yo: *με ψάχνει*."),
      B("___ χρωστάς δέκα ευρώ, θυμάσαι;", "Μου", "Με", "χρωστάς", "Lo debido son los diez euros; a quién, a mí: *μου χρωστάς*.", ["ευρώ"]),
      A("Εμένα ___ λένε Πέτρο, εσένα;", "με", "μου", "λένε", "*με λένε* es «me llaman»: el llamado soy yo, objeto directo. *μου λένε* sería «me dicen (algo)».", ["Εμένα"]),
      B("Αύριο θα ___ φέρει τα βιβλία ο Κώστας.", "μου", "με", "φέρει", "Trae los libros, y me los trae a mí: *μου φέρει*.", ["βιβλία"]),
      A("Δεν ___ ξέρετε, αλλά είμαι ο γιος της Μαρίας.", "με", "μου", "ξέρετε", "El conocido (o no) soy yo: *δεν με ξέρετε*."),
      B("Στο πάρτι ___ χάρισαν ένα ωραίο βιβλίο.", "μου", "με", "χάρισαν", "Lo regalado es el libro; a quién, a mí: *μου χάρισαν*.", ["βιβλίο"]),
      A("Από εδώ δεν ___ ακούει ο Γιώργος.", "με", "μου", "ακούει", "Yo soy el que no es escuchado: *με ακούει*, objeto directo."),
      B("Γιατί δεν ___ μιλάς σήμερα;", "μου", "με", "μιλάς", "Hablarle **a** alguien es indirecto: *μου μιλάς*.")
    ] },

    { id: "lole", week: 16, title: "τον o του (lo, le)", sub: "«lo» o «le»: ¿a él lo… o a él le… algo?", items: [
      A("Ο Πέτρος είναι στην πλατεία. ___ βλέπεις;", "Τον", "Του", "βλέπεις", "«¿Lo ves?»: objeto directo, *τον*."),
      B("Ο Πέτρος έχει γενέθλια. ___ έστειλες μήνυμα;", "Του", "Τον", "έστειλες", "«¿Le mandaste un mensaje?»: lo mandado es el mensaje, él es a quién. *του*.", ["μήνυμα"]),
      A("Δεν ξέρω πού μένει ο Γιάννης. Θα ___ ρωτήσω αύριο.", "τον", "του", "ρωτήσω", "En castellano es «**le** voy a preguntar», pero *ρωτάω* lleva objeto directo: *τον ρωτάω*."),
      B("Ο Γιάννης δεν ξέρει πού μένω. Θα ___ το πω αύριο.", "του", "τον", "πω", "«Se lo voy a decir»: *το* es lo dicho y *του*, a quién."),
      A("Ο παππούς είναι κουρασμένος. Πρέπει να ___ βοηθήσουμε.", "τον", "του", "βοηθήσουμε", "*βοηθάω* (ayudar) lleva objeto directo: *να τον βοηθήσουμε*."),
      B("Ο παππούς έχει γιορτή. Πρέπει να ___ φέρουμε ένα γλυκό.", "του", "τον", "φέρουμε", "Traemos el postre; él es a quién: *να του φέρουμε*.", ["ένα", "γλυκό"]),
      A("Πού είναι ο Νίκος; Μισή ώρα ___ περιμένουμε εδώ.", "τον", "του", "περιμένουμε", "«Lo esperamos»: objeto directo, *τον*."),
      B("Ο Νίκος δεν έχει λεφτά. ___ δάνεισα δέκα ευρώ.", "Του", "Τον", "δάνεισα", "«Le presté»: lo prestado son los euros, a quién es él. *του*.", ["ευρώ"]),
      A("Αυτός είναι ο Γιώργος. ___ γνώρισα πέρσι στην Κρήτη.", "Τον", "Του", "γνώρισα", "«Lo conocí»: el conocido es él, *τον*."),
      B("Αυτός είναι ο Γιώργος. ___ χρωστάω είκοσι ευρώ.", "Του", "Τον", "χρωστάω", "«Le debo veinte euros»: a quién, *του*.", ["ευρώ"]),
      A("Ο σκύλος μου βγήκε στον δρόμο και τώρα ___ ψάχνω.", "τον", "του", "ψάχνω", "«Lo busco»: *ψάχνω* lleva objeto directo, *τον*."),
      B("Ο σκύλος μου είναι κουρασμένος, αλλά ___ αρέσει η βόλτα.", "του", "τον", "αρέσει", "«Le gusta»: *αρέσει* va con *του*."),
      A("Ο μπαμπάς είναι στο μπαλκόνι, αλλά δεν ___ ακούω.", "τον", "του", "ακούω", "«No lo escucho»: objeto directo, *τον ακούω*."),
      B("Ο μπαμπάς είναι στο μπαλκόνι, αλλά δεν ___ μιλάω.", "του", "τον", "μιλάω", "«No le hablo»: *μιλάω* a alguien, *του μιλάω*."),
      A("Ο Αλέξης έχει πρόβλημα, αλλά δεν ___ καταλαβαίνω.", "τον", "του", "καταλαβαίνω", "«No lo entiendo»: el no entendido es él, *τον*."),
      B("Ο Αλέξης περιμένει, αλλά δεν ___ έφερα τα βιβλία.", "του", "τον", "έφερα", "«No le traje los libros»: lo traído son los libros; a quién, *του*.", ["βιβλία"]),
      A("Ο γείτονας έφυγε. ___ είδα με μία βαλίτσα.", "Τον", "Του", "είδα", "«Lo vi»: objeto directo, *τον*."),
      B("Ήρθε ο γείτονας και ___ έδειξα τον κήπο.", "του", "τον", "έδειξα", "«Le mostré el jardín»: lo mostrado es *τον κήπο*; a quién, *του*.", ["κήπο"]),
      A("Έχω έναν γιο και ___ αγαπάω πολύ.", "τον", "του", "αγαπάω", "«Lo quiero mucho»: el querido es él, *τον*.", ["έναν"]),
      B("Έχω έναν γιο και ___ αγόρασα ένα κινητό.", "του", "τον", "αγόρασα", "«Le compré un celular»: lo comprado es el celular, para quién es *του*.", ["έναν", "ένα", "κινητό"])
    ] },

    // ── Semana 17: prohibir ───────────────────────────────────────────────
    // Con μην solo hay formas que no existen con δεν (πιεις, κόψεις…) o un
    // να delante; con πάτε o περιμένεις solas valdrían las dos.  Detrás de μην,
    // vocal o κ, π, τ, ξ, ψ: ahí la ν se escribe siempre (nada de μη/μην φας).
    { id: "denmin", week: 17, title: "δεν o μην", sub: "¿contás algo que no es o pedís que no pase?", items: [
      A("___ θυμάμαι πού έβαλα τα γυαλιά μου.", "Δεν", "Μην", "θυμάμαι", "Contás un hecho, en presente: *δεν θυμάμαι*."),
      B("___ ξεχάσεις τα γυαλιά σου!", "Μην", "Δεν", "ξεχάσεις", "«¡No te olvides!»: prohibís, con la forma de *να* (*ξεχάσεις*). *μην*."),
      A("Αύριο ___ θα ξυπνήσω νωρίς.", "δεν", "μην", "θα", "Con *θα*, siempre *δεν*, y va delante: *δεν θα ξυπνήσω*."),
      B("Αύριο μπορείς να ___ ξυπνήσεις νωρίς.", "μην", "δεν", "να", "Después de *να*, «no» es *μην*: *να μην ξυπνήσεις*.", ["ξυπνήσεις"]),
      A("Γιατί ___ έρχεσαι μαζί μας;", "δεν", "μην", "έρχεσαι", "Preguntás por un hecho, en presente: *δεν έρχεσαι*. No le estás prohibiendo nada."),
      B("___ έρθεις ακόμα, το φαγητό δεν είναι έτοιμο.", "Μην", "Δεν", "έρθεις", "*έρθεις* es la forma de *να*, no el presente (*έρχεσαι*): le pedís que no venga, *μην έρθεις*."),
      A("Ο Γιάννης ___ θέλει να πάει στη δουλειά.", "δεν", "μην", "θέλει", "Negás *θέλει*, un presente: *δεν*. El *να* viene después."),
      B("Θέλω να ___ πας στη δουλειά σήμερα.", "μην", "δεν", "να", "Lo negado está después de *να*: «quiero que no vayas», *να μην πας*."),
      A("Χθες το βράδυ ___ άνοιξα το παράθυρο.", "δεν", "μην", "άνοιξα", "Un pasado se niega con *δεν*: *δεν άνοιξα*.", ["Χθες"]),
      B("Παιδιά, ___ ανοίξετε το παράθυρο!", "μην", "δεν", "ανοίξετε", "«¡Chicos, no abran!»: prohibición, *μην* + la forma de *να*."),
      A("Το κρέας ___ έχει αλάτι!", "δεν", "μην", "έχει", "Decís cómo es la cosa: *δεν έχει*. Con «!» y todo, no prohibís nada."),
      B("___ αγοράσεις κρέας, έχουμε ψάρι.", "Μην", "Δεν", "αγοράσεις", "*αγοράσεις* sola, sin *θα*, es la forma de *να*: «no compres», *μην αγοράσεις*."),
      A("Αυτό το κρασί ___ μου αρέσει πολύ.", "δεν", "μην", "αρέσει", "Un hecho en presente: *δεν μου αρέσει*. El pronombre queda en el medio."),
      B("Είναι η μπίρα του Νίκου, ___ την πιεις!", "μην", "δεν", "πιεις", "«¡No te la tomes!»: *μην* + *πιεις*, y el pronombre va delante del verbo."),
      A("Ο φούρνος ___ ανοίγει την Κυριακή.", "δεν", "μην", "ανοίγει", "Contás un hecho: la panadería no abre. *δεν ανοίγει*."),
      B("Πρέπει να ___ πείτε τίποτα στον Κώστα.", "μην", "δεν", "να", "Después de *να*, *μην*: *να μην πείτε τίποτα*.", ["τίποτα", "πείτε"]),
      A("Εμείς ___ πήγαμε στο πάρτι της Σοφίας.", "δεν", "μην", "πήγαμε", "Un hecho pasado: *δεν πήγαμε*."),
      B("___ κόψεις το ψωμί με αυτό το μαχαίρι.", "Μην", "Δεν", "κόψεις", "*κόψεις* es la forma de *να* (el presente es *κόβεις*): prohibís, *μην κόψεις*."),
      A("Μαμά, ___ πεινάω τώρα!", "δεν", "μην", "πεινάω", "Contás cómo estás: *δεν πεινάω*."),
      B("Μαμά, ___ κλείσεις την πόρτα, έρχομαι!", "μην", "δεν", "κλείσεις", "«¡No cierres!»: *μην* + la forma de *να*, *κλείσεις*.", ["έρχομαι"])
    ] },

    // ── Semana 18 ─────────────────────────────────────────────────────────
    { id: "poios", week: 18, title: "ποιος o ποιον", sub: "«quién»: ¿el que hace o a quién (con quién, de quién)?", items: [
      A("___ έφαγε το γλυκό μου;", "Ποιος", "Ποιον", "έφαγε", "Buscás al que comió: sujeto, *ποιος*. Lo comido es el postre."),
      B("___ είδες στο νοσοκομείο;", "Ποιον", "Ποιος", "είδες", "El que vio sos vos (*είδες*); preguntás a quién viste: *ποιον*."),
      A("___ είναι ο γιατρός σου;", "Ποιος", "Ποιον", "είναι", "Con *είναι* no hay objeto: nominativo, *ποιος*."),
      B("Με ___ θα πας στο νησί;", "ποιον", "ποιος", "Με", "Detrás de *με* va acusativo: «¿con quién?» es *με ποιον;*"),
      A("___ σου έδωσε αυτή την κάρτα;", "Ποιος", "Ποιον", "έδωσε", "Buscás al que la dio: sujeto, *ποιος*."),
      B("___ περιμένει η γιαγιά στον σταθμό;", "Ποιον", "Ποιος", "η γιαγιά", "La que espera es *η γιαγιά*, en nominativo; preguntás a quién espera: *ποιον*.", ["περιμένει"]),
      A("___ πήρε τα κλειδιά μου από εδώ;", "Ποιος", "Ποιον", "πήρε", "Buscás al que las agarró: *ποιος πήρε*."),
      B("___ ξέρει ο Νίκος στη Θεσσαλονίκη;", "Ποιον", "Ποιος", "ο Νίκος", "El que conoce ya está dicho, *ο Νίκος*: «¿a quién conoce?», *ποιον*.", ["ξέρει"]),
      A("___ θέλει καφέ με λίγο γάλα;", "Ποιος", "Ποιον", "θέλει", "Buscás al que quiere; lo querido es *καφέ*. Sujeto: *ποιος*.", ["καφέ"]),
      B("___ θέλεις να καλέσεις στο πάρτι;", "Ποιον", "Ποιος", "καλέσεις", "El que invita sos vos; el invitado es por quien preguntás: *ποιον*.", ["θέλεις"]),
      A("___ οδηγεί το αυτοκίνητο του Πέτρου;", "Ποιος", "Ποιον", "οδηγεί", "Preguntás por el que maneja: sujeto, *ποιος*."),
      B("Από ___ πήρες αυτό το δώρο;", "ποιον", "ποιος", "Από", "*από* pide acusativo: «¿de quién lo recibiste?», *από ποιον;*"),
      A("___ γιατρός δουλεύει σήμερα στο νοσοκομείο;", "Ποιος", "Ποιον", "δουλεύει", "El médico es el que trabaja: *ποιος γιατρός*, los dos en nominativo.", ["γιατρός"]),
      B("Σε ___ γιατρό πήγες χθες;", "ποιον", "ποιος", "Σε", "*σε* pide acusativo: *σε ποιον γιατρό*, los dos juntos.", ["γιατρό"]),
      A("___ ζει σε αυτό το σπίτι;", "Ποιος", "Ποιον", "ζει", "Preguntás por el que vive ahí: sujeto de *ζει*, *ποιος*."),
      B("___ βοήθησες χθες με τις βαλίτσες;", "Ποιον", "Ποιος", "βοήθησες", "El que ayudó sos vos; *βοηθάω* lleva objeto directo: *ποιον βοήθησες;*"),
      A("___ ξέρει πού είναι το νοσοκομείο;", "Ποιος", "Ποιον", "ξέρει", "Buscás a alguien que sepa: es el sujeto, *ποιος ξέρει*."),
      B("Και ___ αγαπάει τώρα η Ελένη;", "ποιον", "ποιος", "η Ελένη", "La que quiere es *η Ελένη*, en nominativo: preguntás a quién quiere, *ποιον*.", ["αγαπάει"]),
      A("___ άργησε στο μάθημα σήμερα;", "Ποιος", "Ποιον", "άργησε", "Preguntás por el que llegó tarde: *ποιος*."),
      B("Για ___ είναι αυτό το φάρμακο;", "ποιον", "ποιος", "Για", "*για* pide acusativo: «¿para quién?», *για ποιον;* Aunque el verbo sea *είναι*.", ["είναι"])
    ] },

    // Los -μα piden vocabulario (σώμα, γράμμα): por eso no va en la 15.
    { id: "matamatos", week: 18, title: "μαθήματα o μαθήματος", sub: "las palabras en -μα: ¿son varias o es «del»?", items: [
      A("Σήμερα έχω δύο ___ με τον Πέτρο.", "μαθήματα", "μαθήματος", "δύο", "Son dos clases: plural, *μαθήματα*."),
      B("Δεν ξέρω την ώρα του ___.", "μαθήματος", "μαθήματα", "του", "«La hora **de la** clase»: *του* es genitivo singular, *μαθήματος*.", ["ώρα"]),
      A("Έχω τρία ___ από τη Μαρία.", "μηνύματα", "μηνύματος", "τρία", "Tres mensajes: plural en *-ματα*."),
      B("Διάβασα μόνο την αρχή του ___.", "μηνύματος", "μηνύματα", "του", "«El principio **del** mensaje»: *του μηνύματος*.", ["αρχή"]),
      A("Στο θέατρο είδαμε δύο ___.", "δράματα", "δράματος", "δύο", "Dos dramas: plural, *δράματα*."),
      B("Το νοίκι του ___ είναι πολύ ακριβό.", "διαμερίσματος", "διαμερίσματα", "του", "«El alquiler **del** departamento»: genitivo, *του διαμερίσματος*.", ["νοίκι"]),
      A("Άφησα τα ___ στην πόρτα.", "πράγματα", "πράγματος", "τα", "*τα* es plural: «las cosas», *τα πράγματα*."),
      B("Στην αρχή του ___ δεν ήμουν εδώ.", "προβλήματος", "προβλήματα", "του", "«Al principio **del** problema»: *του προβλήματος*.", ["αρχή"]),
      A("Έχουμε μεγάλα ___ με το νοίκι.", "προβλήματα", "προβλήματος", "μεγάλα", "*μεγάλα* está en plural: *μεγάλα προβλήματα*."),
      B("Ο γιατρός μιλάει για την υγεία του ___.", "σώματος", "σώματα", "του", "«La salud **del** cuerpo»: *το σώμα* → *του σώματος*.", ["υγεία"]),
      A("Πόσο κάνουν τα ___ στη γειτονιά σου;", "διαμερίσματα", "διαμερίσματος", "τα", "*τα* (y *κάνουν*) hablan de varios: *διαμερίσματα*.", ["κάνουν"]),
      B("Ο αριθμός του ___ είναι στην πόρτα.", "διαμερίσματος", "διαμερίσματα", "του", "«El número **del** departamento»: genitivo, *του διαμερίσματος*.", ["αριθμός"]),
      A("Του έγραψα δύο ___, αλλά δεν τα διάβασε.", "γράμματα", "γράμματος", "δύο", "Dos cartas: plural, *γράμματα*. Ese *Του* es «le» (a él), no «del».", ["Του"]),
      B("Γράψε την ημερομηνία στην αρχή του ___.", "γράμματος", "γράμματα", "του", "«Al principio **de la** carta»: *του γράμματος*.", ["αρχή"]),
      A("Πόσα ___ έχεις στο κινητό;", "μηνύματα", "μηνύματος", "Πόσα", "*Πόσα* es «cuántos»: pide plural, *μηνύματα*."),
      B("Κατάλαβα την αρχή, αλλά όχι το τέλος του ___.", "δράματος", "δράματα", "του", "«El final **del** drama»: genitivo, *του δράματος*.", ["τέλος", "αρχή"]),
      A("Δεν θυμάμαι ποτέ τα ___ των γειτόνων μου.", "ονόματα", "ονόματος", "τα", "*τα* es plural: «los nombres», *τα ονόματα*. El «de» está después, en *των γειτόνων*.", ["των"]),
      B("Ποιο είναι το πρώτο γράμμα του ___;", "ονόματος", "ονόματα", "του", "«La primera letra **del** nombre»: *το όνομα* → *του ονόματος*, con el acento una sílaba más adelante.", ["γράμμα"]),
      A("Τα ___ είναι τη Δευτέρα και την Πέμπτη.", "μαθήματα", "μαθήματος", "Τα", "*Τα* es plural: «las clases», *τα μαθήματα*."),
      B("Μετά το τέλος του ___ πήγαμε για καφέ.", "μαθήματος", "μαθήματα", "του", "«Después del final **de la** clase»: el genitivo va con *του*, *του μαθήματος*.", ["τέλος"])
    ] },

    // ── Semana 21: el aspecto en el pasado ────────────────────────────────
    { id: "egrafa", week: 21, title: "έγραφα o έγραψα", sub: "¿duraba o se repetía, o pasó una vez y terminó?", items: [
      A("Όταν ήμουν παιδί, ___ γράμματα στον παππού μου κάθε μήνα.", "έγραφα", "έγραψα", "κάθε μήνα", "*κάθε μήνα*: se repetía. «Escribía», imperfecto, *έγραφα*.", ["Όταν", "ήμουν", "παιδί"]),
      B("Χθες ___ ένα γράμμα και το έστειλα αμέσως.", "έγραψα", "έγραφα", "το έστειλα", "La terminaste y la mandaste: dos hechos enteros, uno detrás del otro. Aoristo, *έγραψα*.", ["Χθες", "αμέσως"]),
      A("Ενώ ___, χτύπησε το τηλέφωνο δύο φορές.", "μαγείρευα", "μαγείρεψα", "Ενώ", "*Ενώ* («mientras») abre el fondo, lo que duraba: imperfecto, *μαγείρευα*.", ["χτύπησε"]),
      B("Ξαφνικά ___ το ποτήρι και έσπασε.", "έπεσε", "έπεφτε", "Ξαφνικά", "*Ξαφνικά* («de repente») trae un hecho de golpe: aoristo, *έπεσε*.", ["έσπασε"]),
      A("Τότε ___ κάθε Κυριακή στο σπίτι της γιαγιάς.", "τρώγαμε", "φάγαμε", "κάθε Κυριακή", "Todos los domingos: costumbre, imperfecto, *τρώγαμε*.", ["Τότε"]),
      B("Μόνο μία φορά ___ σε αυτή την ταβέρνα.", "φάγαμε", "τρώγαμε", "μία φορά", "Una sola vez: hecho entero, aoristo, *φάγαμε*.", ["Μόνο"]),
      A("Κάθε καλοκαίρι οι γονείς μου ___ ένα σπίτι στην Πάρο.", "νοίκιαζαν", "νοίκιασαν", "Κάθε καλοκαίρι", "Se repetía todos los veranos: «alquilaban», imperfecto, *νοίκιαζαν*."),
      B("Ο παππούς μου ___ το 2010.", "πέθανε", "πέθαινε", "το 2010", "Un hecho único, con su fecha: aoristo, *πέθανε*."),
      A("Ο Νίκος ___ ακόμα όταν φύγαμε για το αεροδρόμιο.", "κοιμόταν", "κοιμήθηκε", "ακόμα", "«Todavía dormía»: *ακόμα* muestra algo que seguía. Imperfecto, *κοιμόταν*.", ["όταν", "φύγαμε"]),
      B("Ήταν ωραίο το βιβλίο και το ___ σε μία μέρα.", "διάβασα", "διάβαζα", "σε μία μέρα", "*σε μία μέρα* dice cuánto tardaste en terminarlo: hecho completo, *διάβασα*.", ["Ήταν"]),
      A("Καθώς ___ στην πλατεία, είδαμε τον γείτονα.", "περπατούσαμε", "περπατήσαμε", "Καθώς", "*Καθώς* («mientras») abre el fondo: imperfecto, *περπατούσαμε*. El hecho es *είδαμε*.", ["είδαμε"]),
      B("Χθες ___ τρεις φορές στον γιατρό.", "τηλεφώνησα", "τηλεφωνούσα", "τρεις φορές", "Tres veces contadas y cerradas: aoristo, *τηλεφώνησα*. «Se repetía» sin número sería imperfecto."),
      A("Πάντα ___ νωρίς όταν δούλευα στην τράπεζα.", "ξυπνούσα", "ξύπνησα", "Πάντα", "*Πάντα* («siempre»): costumbre de esa época, imperfecto, *ξυπνούσα*.", ["όταν", "δούλευα"]),
      B("Σήμερα το ξυπνητήρι δεν χτύπησε και ___ στις δέκα.", "ξύπνησα", "ξυπνούσα", "Σήμερα", "Pasó hoy, una vez: aoristo, *ξύπνησα*.", ["χτύπησε", "δέκα"]),
      A("Καθώς ___ στο μπαλκόνι, τα παιδιά έπαιζαν στην αυλή.", "διάβαζα", "διάβασα", "Καθώς", "Dos cosas que duraban a la vez, unidas por *καθώς* («mientras»): las dos en imperfecto, *διάβαζα* y *έπαιζαν*.", ["έπαιζαν"]),
      B("Περπατούσα στον δρόμο και ξαφνικά ___ τη Μαρία.", "είδα", "έβλεπα", "ξαφνικά", "Caminar era el fondo; *ξαφνικά* trae el hecho que lo corta: aoristo, *είδα*.", ["Περπατούσα"]),
      A("Στο σχολείο ο Γιώργος ___ συχνά στην αυλή.", "έπαιζε", "έπαιξε", "συχνά", "*συχνά* («seguido»): se repetía, imperfecto, *έπαιζε*."),
      B("Ο δικαστής άνοιξε την πόρτα, ___ και κάθισε.", "μπήκε", "έμπαινε", "και κάθισε", "Abrió, entró y se sentó: hechos en fila, todos en aoristo.", ["άνοιξε"]),
      A("Τι ___ στη δουλειά κάθε πρωί, καφέ ή τσάι;", "έπινες", "ήπιες", "κάθε πρωί", "Todas las mañanas: costumbre, «tomabas», *έπινες*."),
      B("Χθες το πρωί ___ έναν καφέ και έφυγα για τη δουλειά.", "ήπια", "έπινα", "και έφυγα", "Primero el café, después te fuiste: dos hechos terminados, aoristo, *ήπια*.", ["Χθες", "πρωί"])
    ] },

    // ── Semana 22: el aspecto hacia adelante ──────────────────────────────
    // Sin πάω, κάνω, έχω, είμαι ni περιμένω: tienen un solo tema.
    { id: "thagrafo", week: 22, title: "θα γράφω o θα γράψω", sub: "«voy a escribir»: ¿seguido o una vez?", items: [
      A("Στο εξής θα σου ___ κάθε εβδομάδα.", "γράφω", "γράψω", "κάθε εβδομάδα", "Todas las semanas: se repite, *θα* + presente, *θα γράφω*.", ["εξής"]),
      B("Αύριο θα ___ το γράμμα και θα το στείλω αμέσως.", "γράψω", "γράφω", "θα το στείλω", "Primero la carta entera y después la mandás: una vez, *θα γράψω*. *Αύριο* solo no alcanza para decidir.", ["Αύριο", "αμέσως"]),
      A("Από Δευτέρα θα ___ τρεις φορές την εβδομάδα.", "γυμνάζομαι", "γυμναστώ", "τρεις φορές την εβδομάδα", "Es una costumbre nueva: *θα* + presente, *θα γυμνάζομαι*."),
      B("Σήμερα θα ___ το πλοίο, γιατί φύγαμε αργά από το σπίτι.", "χάσουμε", "χάνουμε", "Σήμερα", "Perder el barco de hoy pasa una sola vez: *θα χάσουμε*. *θα χάνουμε* sería perderlo siempre.", ["φύγαμε"]),
      A("Το καλοκαίρι θα ___ κάθε μέρα στη θάλασσα.", "κολυμπάμε", "κολυμπήσουμε", "κάθε μέρα", "Todos los días: *θα* + presente, *θα κολυμπάμε*.", ["καλοκαίρι"]),
      B("Το Σάββατο θα ___ μέχρι το νησί και θα γυρίσουμε με το πλοίο.", "κολυμπήσουμε", "κολυμπάμε", "μέχρι το νησί", "Un recorrido con final, y después la vuelta: acción entera, *θα κολυμπήσουμε*.", ["Σάββατο", "γυρίσουμε"]),
      A("Στο εξής θα ___ φρούτα και σαλάτες.", "τρώμε", "φάμε", "Στο εξής", "«De ahora en más»: costumbre, *θα* + presente, *θα τρώμε*."),
      B("Θα ___ μία σαλάτα και μετά θα φύγω.", "φάω", "τρώω", "μετά", "Primero eso, entero, y después me voy: una vez, *θα φάω*.", ["φύγω"]),
      A("Με τη νέα δουλειά η Άννα θα ___ πάντα στις έξι.", "ξυπνάει", "ξυπνήσει", "πάντα", "*πάντα* («siempre»): costumbre, *θα ξυπνάει*."),
      B("Αύριο η Άννα θα ___ στις έξι, γιατί έχει πτήση.", "ξυπνήσει", "ξυπνάει", "Αύριο", "Mañana, solo por el vuelo: una vez, *θα ξυπνήσει*.", ["πτήση"]),
      A("Θα σου ___ συχνά από το νησί.", "τηλεφωνώ", "τηλεφωνήσω", "συχνά", "*συχνά* («seguido»): se repite, *θα* + presente, *θα τηλεφωνώ*."),
      B("Μόλις φτάσω στο νησί, θα σου ___.", "τηλεφωνήσω", "τηλεφωνώ", "Μόλις φτάσω", "«Apenas llegue»: un llamado, en ese momento. *θα τηλεφωνήσω*."),
      A("Θα ___ το ψωμί εγώ κάθε πρωί.", "φέρνω", "φέρω", "κάθε πρωί", "Todas las mañanas: *θα* + presente, *θα φέρνω*."),
      B("Δεν έχω το βιβλίο μαζί μου, θα σου το ___ αύριο.", "φέρω", "φέρνω", "αύριο", "Un libro, mañana, y listo: una vez, *θα φέρω*."),
      A("Το γυμναστήριο θα ___ κάθε Κυριακή στις εννέα.", "ανοίγει", "ανοίξει", "κάθε Κυριακή", "Un horario se repite: *θα ανοίγει*."),
      B("Το νέο γυμναστήριο θα ___ στις 10 Ιανουαρίου.", "ανοίξει", "ανοίγει", "στις 10 Ιανουαρίου", "La inauguración es un solo día: *θα ανοίξει*."),
      A("Τον χειμώνα θα ___ ελληνικά μισή ώρα τη μέρα.", "διαβάζεις", "διαβάσεις", "τη μέρα", "Media hora **por día**: costumbre, *θα διαβάζεις*.", ["μισή", "ώρα", "χειμώνα"]),
      B("Θα ___ όλο το βιβλίο μέχρι αύριο, σου το υπόσχομαι.", "διαβάσω", "διαβάζω", "μέχρι αύριο", "Lo vas a leer entero y terminar mañana: *θα διαβάσω*.", ["όλο"]),
      A("Ο παππούς θα ___ το φάρμακο κάθε βράδυ.", "παίρνει", "πάρει", "κάθε βράδυ", "Todas las noches: *θα* + presente, *θα παίρνει*."),
      B("Ο παππούς θα ___ το φάρμακο μόνο μία φορά, το βράδυ.", "πάρει", "παίρνει", "μία φορά", "Una sola vez: *θα πάρει*.", ["μόνο"])
    ] },

    // σταματάω να queda afuera: con el tema de una vez sería «parar para…».
    { id: "nagrafo", week: 22, title: "να γράφω o να γράψω", sub: "después de να: ¿algo que sigue o se repite, o una sola vez?", items: [
      A("Άρχισα να ___ ελληνικά πέρσι.", "μαθαίνω", "μάθω", "Άρχισα", "*αρχίζω να* pide siempre el presente: es algo que se pone en marcha. *να μαθαίνω*."),
      B("Πώς το λένε; Θέλω να ___ αυτή τη λέξη.", "μάθω", "μαθαίνω", "αυτή τη λέξη", "Una palabra, de una vez: *να μάθω*."),
      A("Ο παππούς συνεχίζει να ___ στο γραφείο του.", "δουλεύει", "δουλέψει", "συνεχίζει", "*συνεχίζω να* («seguir») pide el presente: *να δουλεύει*."),
      B("Πρέπει να ___ αυτό το γράμμα σήμερα.", "στείλω", "στέλνω", "σήμερα", "Una carta, hoy: una vez, *να στείλω*.", ["αυτό"]),
      A("Πρέπει να ___ νερό κάθε μέρα.", "πίνεις", "πιεις", "κάθε μέρα", "Todos los días: costumbre, *να πίνεις*."),
      B("Διψάς; Μπορείς να ___ ένα ποτήρι νερό.", "πιεις", "πίνεις", "ένα ποτήρι", "Un vaso, ahora, entero: *να πιεις*."),
      A("Αποφασίσαμε να ___ τρεις φορές την εβδομάδα στην παραλία.", "τρέχουμε", "τρέξουμε", "τρεις φορές την εβδομάδα", "Decidimos una costumbre: *να τρέχουμε*."),
      B("Η Άννα και ο Νίκος αποφάσισαν να ___ τον Μάιο.", "παντρευτούν", "παντρεύονται", "τον Μάιο", "Se casan una vez, en mayo: *να παντρευτούν*."),
      A("Τα παιδιά άρχισαν να ___ στην αυλή.", "παίζουν", "παίξουν", "άρχισαν", "Detrás de *αρχίζω να*, presente: *να παίζουν*."),
      B("Τα παιδιά μπορούν να ___ μία φορά και μετά θα φύγουμε.", "παίξουν", "παίζουν", "μία φορά", "Una vez y nos vamos: *να παίξουν*.", ["μετά", "φύγουμε"]),
      A("Στο εξής πρέπει να ___ νωρίς.", "κοιμάσαι", "κοιμηθείς", "Στο εξής", "«De ahora en más»: costumbre, *να κοιμάσαι*."),
      B("Σήμερα είμαι κουρασμένη και θέλω να ___ νωρίς.", "κοιμηθώ", "κοιμάμαι", "Σήμερα", "Hoy, esta noche: una vez, *να κοιμηθώ*.", ["κουρασμένη"]),
      A("Μπορείς να μου ___ κάθε βράδυ;", "τηλεφωνείς", "τηλεφωνήσεις", "κάθε βράδυ", "Todas las noches: se repite, *να τηλεφωνείς*."),
      B("Μπορείς να μου ___ σε δέκα λεπτά;", "τηλεφωνήσεις", "τηλεφωνείς", "σε δέκα λεπτά", "Dentro de diez minutos, un llamado: *να τηλεφωνήσεις*."),
      A("Ο δάσκαλος συνέχισε να ___ με τους γονείς μου.", "μιλάει", "μιλήσει", "συνέχισε", "*συνέχισε να* pide el presente: seguía hablando, *να μιλάει*."),
      B("Ο δάσκαλος πρέπει να ___ αύριο με τους γονείς σου.", "μιλήσει", "μιλάει", "αύριο", "Una charla, mañana: *να μιλήσει*."),
      A("Σου υπόσχομαι να σε ___ τακτικά με τα μαθήματα.", "βοηθάω", "βοηθήσω", "τακτικά", "*τακτικά* («regularmente»): se repite, *να βοηθάω*."),
      B("Μπορείς να με ___ τώρα με τη βαλίτσα;", "βοηθήσεις", "βοηθάς", "τώρα", "Ahora, con esta valija: una vez, *να βοηθήσεις*."),
      A("Το βράδυ άρχισε να ___ πολύ.", "βρέχει", "βρέξει", "άρχισε", "«Empezó a llover»: después de *αρχίζω να*, presente, *να βρέχει*, aunque haya pasado una sola noche."),
      B("Πριν φάμε, θέλω να ___ το παράθυρο.", "ανοίξω", "ανοίγω", "Πριν φάμε", "Una ventana, una vez, antes de comer: *να ανοίξω*.")
    ] },

    // Del lado de una vez no hay verbos en -άω: *ρώτα*, *περπάτα*, *μίλα* se
    // usan también para un pedido de ahora.  Tampoco *τρέξε*: «¡corré, que se
    // va!» se dice igual *τρέχε* o *τρέχα*.
    { id: "grafe", week: 22, title: "γράφε o γράψε", sub: "le pedís algo: ¿como costumbre o ahora, una vez?", items: [
      A("___ μου συχνά από την Αθήνα!", "Γράφε", "Γράψε", "συχνά", "«Escribime seguido»: costumbre, imperativo del presente, *γράφε*."),
      B("___ το όνομά σου εδώ, παρακαλώ.", "Γράψε", "Γράφε", "το όνομά σου", "El nombre se escribe una vez y ya está: *γράψε*.", ["σου"]),
      A("___ λίγο κάθε μέρα και θα μάθεις γρήγορα.", "Διάβαζε", "Διάβασε", "κάθε μέρα", "Todos los días: *διάβαζε*, con el tema del presente."),
      B("Μαρία, ___ τώρα αυτό το μήνυμα.", "διάβασε", "διάβαζε", "τώρα", "Un mensaje, ahora: una vez, *διάβασε*.", ["αυτό"]),
      A("___ πάντα ένα ποτήρι νερό το πρωί.", "Πίνε", "Πιες", "πάντα", "*πάντα*: es un consejo para siempre, *πίνε*. *Πιες* sería ahora mismo.", ["πρωί"]),
      B("___ αυτό το ποτήρι νερό και θα είσαι καλά.", "Πιες", "Πίνε", "αυτό το ποτήρι", "Este vaso, entero, ahora: *πιες*."),
      A("___ κάθε πρωί μέχρι το λιμάνι.", "Περπάτα", "Περπάτησε", "κάθε πρωί", "Todas las mañanas: costumbre, *περπάτα*."),
      B("Άννα, ___ το παράθυρο, κάνει κρύο.", "κλείσε", "κλείνε", "κάνει κρύο", "Hace frío ahora: cerrala una vez, *κλείσε*."),
      A("___ πάντα την πόρτα όταν φεύγεις.", "Κλείνε", "Κλείσε", "πάντα", "Cada vez que salís: regla, *κλείνε*.", ["όταν", "φεύγεις"]),
      B("___ ένα κιλό ντομάτες για το βράδυ.", "Αγόρασε", "Αγόραζε", "ένα κιλό", "Una compra concreta, para esta noche: *αγόρασε*.", ["βράδυ"]),
      A("___ φρέσκα φρούτα κάθε εβδομάδα.", "Αγόραζε", "Αγόρασε", "κάθε εβδομάδα", "Todas las semanas: *αγόραζε*, con el tema del presente."),
      B("___ αυτό το γλυκό, είναι πολύ καλό!", "Δοκίμασε", "Δοκίμαζε", "αυτό το γλυκό", "Probar este postre es una vez: *δοκίμασε*."),
      A("___ τακτικά και θα είσαι δυνατός.", "Τρέχε", "Τρέξε", "τακτικά", "*τακτικά* («regularmente»): costumbre, *τρέχε*."),
      B("Ελένη, ___ μου ένα μήνυμα όταν φτάσεις στο σπίτι.", "στείλε", "στέλνε", "όταν φτάσεις", "«Cuando llegues», esta vez: un mensaje, *στείλε*. Para todas las veces dirías *όταν φτάνεις*.", ["ένα"]),
      A("___ στο σπίτι δύο φορές την εβδομάδα.", "Μαγείρευε", "Μαγείρεψε", "δύο φορές την εβδομάδα", "Dos veces **por semana** es una costumbre: *μαγείρευε*."),
      B("___ εσύ σήμερα, εγώ είμαι κουρασμένη.", "Μαγείρεψε", "Μαγείρευε", "σήμερα", "Hoy te toca a vos: una vez, *μαγείρεψε*.", ["κουρασμένη"]),
      A("Στο εξής ___ σαλάτα και όχι γλυκά.", "τρώγε", "φάε", "Στο εξής", "«De ahora en más»: costumbre, *τρώγε*."),
      B("___ ένα αυγό τώρα, το ταξίδι είναι μεγάλο.", "Φάε", "Τρώγε", "τώρα", "Un huevo, ahora, antes de salir: una vez, *φάε*.", ["ένα", "αυγό"]),
      A("___ το φάρμακο κάθε βράδυ στις εννέα.", "Παίρνε", "Πάρε", "κάθε βράδυ", "Todas las noches: *παίρνε*, con el tema del presente."),
      B("___ το κινητό σου, χτυπάει!", "Πάρε", "Παίρνε", "χτυπάει", "Está sonando: agarralo ahora, una vez, *πάρε*.")
    ] },

    // ── Semana 23 ─────────────────────────────────────────────────────────
    // Sin πολύ/πολλά + adjetivo + sustantivo («πολύ/πολλά ωραία δωμάτια»):
    // valdrían las dos.
    { id: "poly", week: 23, title: "πολύ o πολλοί, πολλές, πολλά", sub: "¿«muy» o «mucho» con un verbo, o «mucha, muchos» con un sustantivo?", items: [
      A("Αυτά τα παπούτσια είναι ___ άνετα.", "πολύ", "πολλά", "άνετα", "«Muy cómodos»: delante de un adjetivo es adverbio y no cambia, *πολύ*.", ["Αυτά"]),
      B("Η πόλη έχει ___ μουσεία.", "πολλά", "πολύ", "μουσεία", "«Muchos museos»: concuerda con *μουσεία*, neutro plural, *πολλά*."),
      A("Οι φίλες μου είναι ___ κουρασμένες.", "πολύ", "πολλές", "κουρασμένες", "«Muy cansadas»: el adjetivo concuerda, *πολύ* no."),
      B("Έχω ___ φίλες στη Θεσσαλονίκη.", "πολλές", "πολύ", "φίλες", "«Muchas amigas»: con un sustantivo, concuerda. Femenino plural, *πολλές*."),
      A("Οι γονείς μου δουλεύουν ___.", "πολύ", "πολλοί", "δουλεύουν", "«Trabajan mucho»: con un verbo, adverbio, *πολύ*."),
      B("Στον σταθμό περίμεναν ___ άνθρωποι.", "πολλοί", "πολύ", "άνθρωποι", "«Muchas personas»: *άνθρωποι* es masculino plural, *πολλοί*."),
      A("Η Μαρία κουράστηκε ___ στη δουλειά.", "πολύ", "πολλή", "κουράστηκε", "«Se cansó mucho»: con un verbo no concuerda con nadie, *πολύ*."),
      B("Σήμερα η Μαρία έχει ___ δουλειά.", "πολλή", "πολύ", "δουλειά", "«Mucho trabajo», pero *η δουλειά* es femenino: *πολλή*, con dos λ y η. Suena igual que *πολύ*."),
      A("Η δουλειά μου είναι ___ δύσκολη.", "πολύ", "πολλή", "δύσκολη", "«Muy difícil»: delante de un adjetivo, *πολύ*, aunque hables de *η δουλειά*."),
      B("Πίνω τον καφέ με ___ ζάχαρη.", "πολλή", "πολύ", "ζάχαρη", "*η ζάχαρη* es femenino: «mucha azúcar», *πολλή*."),
      A("Οι δρόμοι της Αθήνας είναι ___ μεγάλοι.", "πολύ", "πολλοί", "μεγάλοι", "«Muy grandes»: adverbio delante de adjetivo, *πολύ*."),
      B("___ κάτοικοι θέλουν ήσυχους δρόμους.", "Πολλοί", "Πολύ", "κάτοικοι", "«Muchos habitantes»: concuerda con el sustantivo, masculino plural."),
      A("Αυτές οι ντομάτες είναι ___ φτηνές.", "πολύ", "πολλές", "φτηνές", "«Muy baratos»: *φτηνές* es adjetivo, así que *πολύ* no cambia.", ["Αυτές"]),
      B("Αγόρασα ___ ντομάτες στην αγορά.", "πολλές", "πολύ", "ντομάτες", "«Muchos tomates»: *η ντομάτα* es femenino, *πολλές*."),
      A("Μου αρέσουν ___ τα ρούχα και τα παπούτσια σου.", "πολύ", "πολλά", "αρέσουν", "«Me gustan mucho»: va con el verbo, *πολύ*. Lo que concuerda con *τα ρούχα* es el verbo."),
      B("Αγόρασα ___ ρούχα και τώρα δεν έχω λεφτά.", "πολλά", "πολύ", "ρούχα", "«La ropa» es *τα ρούχα*, neutro plural: *πολλά ρούχα*."),
      A("Τα δωμάτια είναι ___ καθαρά.", "πολύ", "πολλά", "καθαρά", "«Muy limpias»: con adjetivo, *πολύ*."),
      B("Χθες ήπια ___ καφέδες.", "πολλούς", "πολύ", "καφέδες", "«Muchos cafés»: masculino plural y objeto, acusativo, *πολλούς*."),
      A("Ο γιος μου μοιάζει ___ στον παππού του.", "πολύ", "πολύς", "μοιάζει", "«Se parece mucho»: con un verbo, adverbio, *πολύ*."),
      B("Ο βασιλιάς είχε ___ στρατιώτες.", "πολλούς", "πολύ", "στρατιώτες", "«Muchos soldados»: masculino plural, y es lo que tenía: *πολλούς*.")
    ] },

    // ── Semana 24: los tres «que» ─────────────────────────────────────────
    { id: "pouoti", week: 24, title: "που o ότι", sub: "«que»: ¿describe a un sustantivo o cuenta lo que se sabe, dice o cree?", items: [
      A("Το βιβλίο ___ διαβάζω είναι πολύ ωραίο.", "που", "ότι", "Το βιβλίο", "El «que» viene detrás de un sustantivo y dice cuál es: *που*."),
      B("Νομίζω ___ το βιβλίο είναι πολύ ωραίο.", "ότι", "που", "Νομίζω", "El «que» viene detrás de *νομίζω* y dice lo que creés: *ότι*."),
      A("Ο άνθρωπος ___ μένει δίπλα είναι δικαστής.", "που", "ότι", "Ο άνθρωπος", "¿Qué persona? La que vive al lado: *που*."),
      B("Η Άννα λέει ___ ο γείτονας είναι δικαστής.", "ότι", "που", "λέει", "Lo que Anna **dice**: *λέω ότι*."),
      A("Ξέρω ένα εστιατόριο ___ έχει φρέσκο ψάρι.", "που", "ότι", "ένα εστιατόριο", "Empieza con *ξέρω*, pero el «que» describe al restaurante: *που*.", ["Ξέρω"]),
      B("Ξέρω ___ αυτό το εστιατόριο έχει φρέσκο ψάρι.", "ότι", "που", "Ξέρω", "El «que» va pegado a *ξέρω*: lo que sé, *ότι*."),
      A("Τα λεφτά ___ μου χρωστάς είναι διακόσια ευρώ.", "που", "ότι", "Τα λεφτά", "¿Qué plata? La que me debés: describe, *που*."),
      B("Η εφημερίδα γράφει ___ θα βρέξει αύριο.", "ότι", "που", "γράφει", "Lo que el diario **escribe**: una información, *ότι*."),
      A("Ο φίλος ___ του έγραψα μένει στη Ρόδο.", "που", "ότι", "Ο φίλος", "«El amigo **al que** le escribí»: describe al amigo, *που*, y *του* hace el resto."),
      B("Ο γιατρός πιστεύει ___ δεν είναι σοβαρό.", "ότι", "που", "πιστεύει", "Lo que el médico **cree**: *πιστεύω ότι*."),
      A("Δεν μου αρέσουν οι ειδήσεις ___ βλέπω στο ίντερνετ.", "που", "ότι", "οι ειδήσεις", "¿Qué noticias? Las que veo en internet: *που*.", ["αρέσουν"]),
      B("Διάβασα στο ίντερνετ ___ έγινε ένα ατύχημα.", "ότι", "που", "Διάβασα", "Lo que leí: una información, *ότι*. No describe a internet."),
      A("Θυμάσαι τη μέρα ___ φτάσαμε στην Κρήτη;", "που", "ότι", "τη μέρα", "«El día que llegamos»: describe al día, *που*.", ["Θυμάσαι"]),
      B("Αυτό σημαίνει ___ συμφωνείς μαζί μου.", "ότι", "που", "σημαίνει", "«Significa que…»: *σημαίνει ότι*."),
      A("Έχασα τα γυαλιά ___ μου χάρισε η κόρη μου.", "που", "ότι", "τα γυαλιά", "¿Qué anteojos? Los que me regaló: *που*."),
      B("Μου είπαν ___ ο Πέτρος έχασε τα γυαλιά του.", "ότι", "που", "είπαν", "Lo que me **dijeron**: *ότι*."),
      A("Ποιος είναι αυτός ___ σου τηλεφώνησε χθες;", "που", "ότι", "αυτός", "«Ese que te llamó»: describe a *αυτός*, *που*.", ["Ποιος"]),
      B("Ελπίζω ___ θα έρθεις στο πάρτι.", "ότι", "που", "Ελπίζω", "Lo que espero, con *θα*: *ελπίζω ότι θα έρθεις*. No hay ningún sustantivo que describir."),
      A("Το πλοίο ___ φεύγει στις οκτώ πάει στη Νάξο.", "που", "ότι", "Το πλοίο", "¿Qué barco? El que sale a las ocho: *που*."),
      B("Είδα στην οθόνη ___ το πλοίο φεύγει στις οκτώ.", "ότι", "που", "Είδα", "Lo que **vi**: una información, *ότι*. No describe a la pantalla.")
    ] },

    { id: "otina", week: 24, title: "ότι o να", sub: "«que»: ¿una información o algo que se quiere, se pide, se intenta?", items: [
      A("Νομίζω ___ έχεις δίκιο.", "ότι", "να", "Νομίζω", "Es lo que creés: información, *ότι*."),
      B("Θέλω ___ έρθεις μαζί μου.", "να", "ότι", "Θέλω", "«Quiero que vengas»: un deseo, *να*. *Θέλω ότι* no existe.", ["έρθεις"]),
      A("Η Μαρία λέει ___ θα έρθει αύριο.", "ότι", "να", "θα έρθει", "Con *θα* es una información sobre el futuro: *ότι*. *να* y *θα* no van juntos.", ["λέει"]),
      B("Η Μαρία μου είπε ___ μην έρθω αύριο.", "να", "ότι", "μην", "*μην* solo va con *να*: es un pedido, «me dijo que no fuera».", ["είπε", "έρθω"]),
      A("Ξέρω ___ διαβάζεις κάθε βράδυ.", "ότι", "να", "Ξέρω", "Es lo que sé: información, *ότι*."),
      B("Ο γιατρός θέλει ___ πίνεις πολύ νερό.", "να", "ότι", "θέλει", "Es lo que el médico quiere que hagas: *να*."),
      A("Διάβασα ___ η θάλασσα εκεί είναι πολύ καθαρή.", "ότι", "να", "Διάβασα", "Lo que leí: información, *ότι*."),
      B("Μπορείς ___ μου εξηγήσεις αυτή τη φράση;", "να", "ότι", "Μπορείς", "*μπορώ* va siempre con *να*: «¿podés explicarme…?».", ["εξηγήσεις"]),
      A("Πιστεύω ___ ο Νίκος βρήκε δουλειά.", "ότι", "να", "Πιστεύω", "Lo que creés que pasó: información, *ότι*.", ["βρήκε"]),
      B("Ελπίζω ___ βρεις δουλειά σύντομα.", "να", "ότι", "βρεις", "*βρεις* sola, sin *θα*, pide *να*. Con *ότι* sería *ότι θα βρεις*.", ["Ελπίζω"]),
      A("Μου είπαν ___ το μουσείο ανοίγει στις εννέα.", "ότι", "να", "ανοίγει", "Te dieron un dato: el museo abre a las nueve. *ότι*.", ["είπαν"]),
      B("Πρέπει ___ αλλάξουμε τον υπολογιστή.", "να", "ότι", "Πρέπει", "*πρέπει* va siempre con *να*: «tenemos que cambiar».", ["αλλάξουμε"]),
      A("Συμφωνώ μαζί σου ___ ήταν λάθος.", "ότι", "να", "Συμφωνώ", "Es una opinión sobre algo que pasó: información, *ότι ήταν*.", ["ήταν"]),
      B("Προσπαθώ ___ καταλάβω τη γνώμη σου.", "να", "ότι", "Προσπαθώ", "Intentar **hacer** algo: *προσπαθώ να*.", ["καταλάβω"]),
      A("Φοβάμαι ___ θα χάσουμε το πλοίο.", "ότι", "να", "θα χάσουμε", "*φοβάμαι* admite los dos, pero *θα* solo va con *ότι*: «me temo que vamos a perderlo»."),
      B("Η Ελένη φοβάται ___ ταξιδέψει μόνη της.", "να", "ότι", "ταξιδέψει", "*ταξιδέψει* sin *θα* pide *να*: «le da miedo viajar».", ["φοβάται"]),
      A("Αυτό σημαίνει ___ δεν είναι αλήθεια.", "ότι", "να", "σημαίνει", "*σημαίνει ότι*: explica un hecho. Y con *να* el «no» sería *μην*.", ["δεν"]),
      B("Ο Κώστας μου υποσχέθηκε ___ με βοηθήσει.", "να", "ότι", "βοηθήσει", "*βοηθήσει* sin *θα* pide *να*: «me prometió ayudarme». Con *ότι* sería *ότι θα με βοηθήσει*.", ["υποσχέθηκε"]),
      A("Κατάλαβα ___ κάναμε ένα λάθος.", "ότι", "να", "Κατάλαβα", "Lo que entendiste es un hecho: *ότι*.", ["κάναμε"]),
      B("Αποφασίσαμε ___ μείνουμε στο σπίτι.", "να", "ότι", "Αποφασίσαμε", "Decidir **hacer** algo: *αποφασίζω να*.", ["μείνουμε"])
    ] },

    // Suenan igual: lo único que cambia es el acento escrito.
    { id: "tonos", week: 24, title: "πού, πώς o που, πως", sub: "suenan igual: ¿pregunta («dónde», «cómo») o es «que»?", items: [
      A("Δεν ξέρω ___ έβαλα τα γυαλιά μου.", "πού", "που", "έβαλα", "Poner pide un lugar: «no sé **dónde** los puse». Pregunta, aunque no haya «;»: *πού*.", ["ξέρω"]),
      B("Πόσο έκαναν τα γυαλιά ___ αγόρασες;", "που", "πού", "τα γυαλιά", "«Los anteojos **que** compraste»: describe a un sustantivo, sin acento, *που*. Lo que se pregunta es *πόσο*.", ["αγόρασες"]),
      A("___ σε λένε, παιδί μου;", "Πώς", "Πως", "λένε", "«¿**Cómo** te llamás?»: pregunta, con acento, *πώς*."),
      B("Νομίζω ___ σε λένε Γιώργο.", "πως", "πώς", "Νομίζω", "«Creo **que** te llamás Yorgos»: *πως* es otro *ότι*, sin acento."),
      A("Ρώτησα έναν κύριο ___ είναι η τράπεζα.", "πού", "που", "Ρώτησα", "Preguntaste **dónde** queda: con acento, *πού*. No describe al señor.", ["κύριο"]),
      B("Μίλησα με έναν κύριο ___ δουλεύει στην τράπεζα.", "που", "πού", "έναν κύριο", "«Un señor **que** trabaja en el banco»: describe al señor, *που*."),
      A("___ γράφουμε αυτή τη λέξη στα ελληνικά;", "Πώς", "Πως", "γράφουμε", "«¿**Cómo** se escribe?»: pregunta, *πώς*."),
      B("Η εφημερίδα γράφει ___ θα βρέξει το Σάββατο.", "πως", "πώς", "γράφει", "«El diario dice **que** va a llover»: una información, *πως* sin acento."),
      A("Και ___ πάει αυτό το λεωφορείο;", "πού", "που", "πάει", "«¿Y a **dónde** va?»: pregunta, *πού*."),
      B("Πού είναι το λεωφορείο ___ πάει στον Πειραιά;", "που", "πού", "το λεωφορείο", "«El colectivo **que** va al Pireo»: describe, *που*. El que pregunta es el *πού* del principio.", ["Πού", "πάει"]),
      A("Από ___ είσαι; Μιλάς τέλεια ελληνικά.", "πού", "που", "Από", "«¿De **dónde** sos?»: *από πού*, con acento.", ["είσαι"]),
      B("Η φίλη μου ___ είναι από τη Χιλή μιλάει τέλεια ελληνικά.", "που", "πού", "Η φίλη μου", "«Mi amiga **que** es de Chile»: describe a la amiga, *που*."),
      A("___ ήταν το ταξίδι σας στην Κρήτη;", "Πώς", "Πως", "ήταν", "«¿**Cómo** estuvo el viaje?»: pregunta, *πώς*."),
      B("Πιστεύεις ___ θα σου αρέσει το ταξίδι στην Κρήτη;", "πως", "πώς", "Πιστεύεις", "«¿Creés **que** te va a gustar?»: hay «;», pero *πως* no pregunta nada, es otro *ότι*."),
      A("Πες μου ___ μένεις και θα έρθω.", "πού", "που", "μένεις", "«Decime **dónde** vivís»: una pregunta adentro de otra oración conserva el acento, *πού*.", ["Πες"]),
      B("Το σπίτι ___ μένω δεν έχει μπαλκόνι.", "που", "πού", "Το σπίτι", "Acá el castellano dice «la casa **donde** vivo», pero describe a un sustantivo: *που*, sin acento."),
      A("___ αισθάνεσαι σήμερα, καλύτερα;", "Πώς", "Πως", "αισθάνεσαι", "«¿**Cómo** te sentís?»: pregunta, *πώς*."),
      B("Η Άννα είπε ___ δεν αισθάνεται καλά.", "πως", "πώς", "είπε", "«Anna dijo **que** no se siente bien»: *πως*, sin acento."),
      A("Δεν ξέρουν ακόμα ___ θα πάνε διακοπές.", "πού", "που", "θα πάνε", "«No saben a **dónde** van a ir»: pregunta indirecta, *πού*.", ["ξέρουν"]),
      B("Δεν ξέρω κανέναν ___ μένει σε νησί.", "που", "πού", "κανέναν", "«Nadie **que** viva en una isla»: describe a *κανέναν*, *που*. El *ξέρω* no pregunta nada.", ["ξέρω"])
    ] },

    // ── Semana 29: activa o pasiva ────────────────────────────────────────
    { id: "xtise", week: 29, title: "έχτισε o χτίστηκε", sub: "¿el sujeto lo hace o se lo hacen?", items: [
      A("Οι Αθηναίοι ___ τον Παρθενώνα πάνω σε έναν λόφο.", "έχτισαν", "χτίστηκαν", "τον Παρθενώνα", "Hay un objeto, *τον Παρθενώνα*: los atenienses hacen algo. Activa, *έχτισαν*.", ["Αθηναίοι"]),
      B("Ο Παρθενώνας ___ τον πέμπτο αιώνα από τους Αθηναίους.", "χτίστηκε", "έχτισε", "από τους Αθηναίους", "El que lo hizo va con *από*: al Partenón lo construyeron. Pasiva, *χτίστηκε*.", ["Παρθενώνας"]),
      A("Η αστυνομία ___ το πορτοφόλι μου στο μετρό.", "βρήκε", "βρέθηκε", "το πορτοφόλι μου", "La policía encontró algo, *το πορτοφόλι*: activa, *βρήκε*."),
      B("Η τσάντα μου ___ στο μετρό.", "βρέθηκε", "βρήκε", "Η τσάντα", "La cartera no encontró nada: apareció, la encontraron. Pasiva, *βρέθηκε*."),
      A("Πέρσι ένας σεισμός ___ το κάστρο του νησιού.", "κατέστρεψε", "καταστράφηκε", "το κάστρο", "El terremoto destruyó algo, *το κάστρο*: activa, *κατέστρεψε*.", ["σεισμός", "ένας"]),
      B("Το κάστρο του νησιού ___ από έναν σεισμό.", "καταστράφηκε", "κατέστρεψε", "από έναν σεισμό", "*από έναν σεισμό* dice quién lo hizo: el castillo fue destruido, *καταστράφηκε*."),
      A("Ο διευθυντής μας ___ χθες ένα σοβαρό μήνυμα.", "έστειλε", "στάλθηκε", "ένα σοβαρό μήνυμα", "El director mandó algo, un mensaje: activa, *έστειλε*.", ["διευθυντής"]),
      B("Οι κάρτες ___ χθες από το γραφείο μας.", "στάλθηκαν", "έστειλαν", "Οι κάρτες", "Las tarjetas no mandan nada: las mandaron. Pasiva, *στάλθηκαν*.", ["από"]),
      A("Οι κλέφτες ___ δύο αγάλματα από το μουσείο.", "έκλεψαν", "κλάπηκαν", "δύο αγάλματα", "Los ladrones robaron algo, dos estatuas: activa. Ese *από* es «del museo», no el que lo hizo.", ["κλέφτες"]),
      B("Χθες ___ η τσάντα της Άννας.", "κλάπηκε", "έκλεψε", "η τσάντα", "*η τσάντα* está en nominativo: es el sujeto, y se la robaron. Pasiva, *κλάπηκε*."),
      A("Η πυρκαγιά στο κτίριο ___ πέντε ανθρώπους.", "τραυμάτισε", "τραυματίστηκε", "πέντε ανθρώπους", "*πέντε ανθρώπους* es acusativo, el objeto: el incendio los hirió. Activa, *τραυμάτισε*.", ["πυρκαγιά"]),
      B("Στο ατύχημα ___ ο οδηγός του λεωφορείου.", "τραυματίστηκε", "τραυμάτισε", "ο οδηγός", "*ο οδηγός*, en nominativo y sin ningún objeto: el herido es él. Pasiva, *τραυματίστηκε*."),
      A("Ο αρχαιολόγος ___ έναν αρχαίο ναό κοντά στο χωριό.", "ανακάλυψε", "ανακαλύφθηκε", "έναν αρχαίο ναό", "Descubrió algo, *έναν αρχαίο ναό*: activa, *ανακάλυψε*.", ["αρχαιολόγος"]),
      B("Ο αρχαίος ναός ___ πριν από δύο χρόνια.", "ανακαλύφθηκε", "ανακάλυψε", "Ο αρχαίος ναός", "El templo es el descubierto: pasiva, *ανακαλύφθηκε*. Este *από* es de *πριν από*, «hace».", ["από"]),
      A("Ο βασιλιάς ___ το πανεπιστήμιο το 1837.", "ίδρυσε", "ιδρύθηκε", "το πανεπιστήμιο", "El rey fundó algo, la universidad: activa, *ίδρυσε*."),
      B("Η εταιρεία μας ___ το 1990 στον Πειραιά.", "ιδρύθηκε", "ίδρυσε", "Η εταιρεία", "La empresa no fundó nada: la fundaron. Pasiva, *ιδρύθηκε*."),
      A("Ο γιατρός ___ τη ζωή του παππού μου.", "έσωσε", "σώθηκε", "τη ζωή", "El médico salvó algo, *τη ζωή*: activa, *έσωσε*.", ["γιατρός"]),
      B("Ευτυχώς οι κάτοικοι ___ από την πυρκαγιά.", "σώθηκαν", "έσωσαν", "οι κάτοικοι", "Los vecinos no salvaron a nadie: se salvaron ellos. Pasiva, *σώθηκαν*.", ["από"]),
      A("Τότε οι κάτοικοι ___ την εκκλησία σε σχολείο.", "μετέτρεψαν", "μετατράπηκαν", "την εκκλησία", "Los vecinos convirtieron algo, *την εκκλησία*: activa, *μετέτρεψαν*.", ["κάτοικοι"]),
      B("Η εκκλησία ___ σε μουσείο πριν από δέκα χρόνια.", "μετατράπηκε", "μετέτρεψε", "Η εκκλησία", "La iglesia es la convertida, y está en nominativo: pasiva, *μετατράπηκε*.")
    ] },

    // ── Semana 31 ─────────────────────────────────────────────────────────
    { id: "anotan", week: 31, title: "αν o όταν", sub: "¿«si», no se sabe o no es así, o «cuando», pasa o pasó?", items: [
      A("Δεν ξέρω ___ θα έρθει ο Νίκος στο πάρτι.", "αν", "όταν", "Δεν ξέρω", "«No sé **si** viene»: una duda, *αν*. (*όταν* no sirve para preguntar; eso es *πότε*.)", ["έρθει"]),
      B("___ ήμουν παιδί, έμενα στο χωριό.", "Όταν", "Αν", "έμενα", "*έμενα* sin *θα*: pasó de verdad, «cuando era chico». Con *αν* sería *θα έμενα*.", ["ήμουν", "παιδί"]),
      A("___ ήμουν πλούσιος, θα ταξίδευα όλο τον χρόνο.", "Αν", "Όταν", "θα ταξίδευα", "*θα* + imperfecto: no es así, lo imaginás. «Si fuera rico, viajaría»: *αν*.", ["ήμουν", "πλούσιος"]),
      B("Χθες, ___ γύρισα στο σπίτι, βρήκα το γράμμα.", "όταν", "αν", "Χθες", "Pasó ayer, no hay duda: *όταν*.", ["γύρισα", "βρήκα"]),
      A("Η Μαρία με ρώτησε ___ μου αρέσει το ψάρι.", "αν", "όταν", "ρώτησε", "«Me preguntó **si**…»: pregunta indirecta, *αν*."),
      B("Η Μαρία ήταν πέντε χρονών ___ είδε για πρώτη φορά τη θάλασσα.", "όταν", "αν", "πέντε χρονών", "Con la edad decís en qué momento pasó: «**cuando** vio el mar», *όταν*.", ["ήταν", "είδε"]),
      A("___ κέρδιζα το λαχείο, θα αγόραζα ένα σπίτι στην Πάρο.", "Αν", "Όταν", "θα αγόραζα", "«Compraría»: lo imaginás. *αν* + imperfecto, *θα* + imperfecto.", ["κέρδιζα", "λαχείο"]),
      B("___ κέρδισα το λαχείο, αγόρασα ένα σπίτι στην Πάρο.", "Όταν", "Αν", "αγόρασα", "«Compré»: pasó de verdad, aoristo sin *θα*. *όταν*.", ["κέρδισα", "λαχείο"]),
      A("___ είχες πάρει ταξί, δεν θα είχες χάσει το πλοίο.", "Αν", "Όταν", "θα είχες χάσει", "«No lo habrías perdido»: no pasó, es irreal. *αν* + *είχες πάρει*.", ["πάρει"]),
      B("___ φτάσαμε στο λιμάνι, το πλοίο είχε φύγει.", "Όταν", "Αν", "είχε φύγει", "«Cuando llegamos, ya se había ido»: dos hechos reales, *όταν*.", ["φτάσαμε"]),
      A("___ δεν βρέξει, θα πάμε στην παραλία.", "Αν", "Όταν", "δεν βρέξει", "Puede llover o no: es una condición, *αν*."),
      B("___ τελειώσει ο χειμώνας, θα πάμε στο νησί.", "Όταν", "Αν", "τελειώσει ο χειμώνας", "El invierno termina seguro: solo falta el momento, *όταν*."),
      A("Δεν θυμάμαι ___ πλήρωσα το νοίκι του Μαΐου.", "αν", "όταν", "Δεν θυμάμαι", "«No me acuerdo **si** lo pagué»: una duda, *αν*.", ["πλήρωσα"]),
      B("Τι ώρα ήταν ___ άρχισε ο σεισμός;", "όταν", "αν", "Τι ώρα", "Preguntás por el momento de algo que pasó: *όταν*.", ["άρχισε"]),
      A("Τι θα έκανες ___ έβρισκες ένα πορτοφόλι στον δρόμο;", "αν", "όταν", "θα έκανες", "«¿Qué **harías si** encontraras…?»: imaginado, *αν*.", ["έβρισκες"]),
      B("Τι έκανες ___ βρήκες το πορτοφόλι στον δρόμο;", "όταν", "αν", "έκανες", "«¿Qué **hiciste cuando** la encontraste?»: pasó, *όταν*.", ["βρήκες"]),
      A("Φύγε τώρα ___ δεν θέλεις να χάσεις το πλοίο.", "αν", "όταν", "δεν θέλεις", "«Andate ya, **si** no querés perderlo»: una condición, *αν*."),
      B("Το 2010, ___ γεννήθηκε η κόρη μου, μέναμε στην Αθήνα.", "όταν", "αν", "Το 2010", "Un hecho con su fecha: *όταν*.", ["γεννήθηκε", "μέναμε"]),
      A("___ ήξερα την απάντηση, θα σου την έλεγα τώρα.", "Αν", "Όταν", "θα σου την έλεγα", "«Te la diría»: no la sé, lo imagino. *αν* + imperfecto.", ["ήξερα"]),
      B("Κάθε πρωί, ___ ξυπνάει, ο Πέτρος πίνει έναν καφέ.", "όταν", "αν", "Κάθε πρωί", "Se despierta todas las mañanas, no hay duda: *όταν* + presente.", ["ξυπνάει", "πίνει"])
    ] },

    // ── Preposiciones: con σε, sin nada, από, για, με ─────────────────────
    { id: "mese", week: 17, title: "με o σε", sub: "«en colectivo, en el colectivo»: ¿con qué o con quién (με), o dónde, adónde (σε)?", items: [
      A("Πάω στη δουλειά ___ λεωφορείο.", "με το", "στο", "Πάω", "«Voy **en** colectivo»: el transporte es *με*, «con el colectivo»."),
      B("Ξέχασα την τσάντα μου ___ λεωφορείο.", "στο", "με το", "Ξέχασα", "La cartera quedó adentro del colectivo: es el lugar, *στο*."),
      A("Κόβω πάντα το κρέας ___ μαχαίρι.", "με το", "στο", "Κόβω", "El cuchillo es la herramienta: *με το μαχαίρι*.", ["μαχαίρι"]),
      B("Βάζω τώρα το κρέας ___ φούρνο.", "στον", "με τον", "Βάζω", "El horno es adonde va la carne: *στον φούρνο*.", ["φούρνο"]),
      A("Παίζω ___ σκύλο μου στον κήπο.", "με τον", "στον", "Παίζω", "El perro es la compañía: *παίζω με*.", ["στον"]),
      B("Δίνω νερό ___ σκύλο μου.", "στον", "με τον", "Δίνω", "«Le doy agua **al** perro»: a quién, *στον*."),
      A("Πήγαμε στο νησί ___ πλοίο των εννέα.", "με το", "στο", "Πήγαμε στο νησί", "El barco es el medio para llegar: *με το πλοίο*."),
      B("Μπήκαμε ___ πλοίο στις εννέα.", "στο", "με το", "Μπήκαμε", "«Entramos **al** barco»: *μπαίνω σε*."),
      A("Πίνω τον καφέ μου ___ γάλα.", "με", "σε", "Πίνω", "«Café **con** leche»: van juntos, *με*.", ["γάλα"]),
      B("Έβαλα ζάχαρη ___ καφέ μου.", "στον", "με τον", "Έβαλα", "El café es adonde fue el azúcar: *βάζω κάτι σε*."),
      A("Ανοίγω την πόρτα ___ κλειδί του γείτονα.", "με το", "στο", "Ανοίγω", "La llave es con lo que abrís: *με το κλειδί*.", ["κλειδί"]),
      B("Δώσε το κλειδί ___ γείτονα, παρακαλώ.", "στον", "με τον", "Δώσε", "«Dale la llave **al** vecino»: a quién, *στον*."),
      A("Πληρώνω τον λογαριασμό ___ κάρτα.", "με", "σε", "Πληρώνω", "La tarjeta es con lo que pagás: *με κάρτα*, sin artículo."),
      B("Γράφω το όνομά μου ___ κάρτα.", "στην", "με την", "Γράφω", "La tarjeta es donde escribís: *στην κάρτα*."),
      A("Περπατάω ___ φίλη μου στην παραλία.", "με τη", "στη", "φίλη", "Una amiga es la compañía: *με τη φίλη μου*. La playa es el lugar.", ["στην", "παραλία"]),
      B("Περπατάω ___ παραλία κάθε πρωί.", "στην", "με την", "παραλία", "La playa es el lugar donde caminás: *στην παραλία*."),
      A("Ο παππούς διαβάζει πάντα ___ γυαλιά του.", "με τα", "στα", "γυαλιά", "Los anteojos son con lo que lee: *με τα γυαλιά του*."),
      B("Ο παππούς διαβάζει πάντα ___ μπαλκόνι.", "στο", "με το", "μπαλκόνι", "El balcón es donde lee: *στο μπαλκόνι*."),
      A("Πώς πας στη δουλειά; – ___ μετρό.", "Με το", "Στο", "Πώς πας", "Preguntan **cómo** vas: el medio, *με το μετρό*."),
      B("Πού είσαι τώρα; – ___ μετρό, θα φτάσω στις οκτώ.", "Στο", "Με το", "Πού είσαι", "Preguntan **dónde** estás: adentro del subte, *στο μετρό*.")
    ] },

    { id: "stonenan", week: 15, title: "στον o σε έναν", sub: "¿σε se junta con el artículo (el, la) o queda suelto: «un», un número, «este», «cada»?", items: [
      A("Μένω ___ Αθήνα με την αδελφή μου.", "στην", "σε μία", "Αθήνα", "Los nombres propios llevan artículo, y *σε* se le pega: *στην Αθήνα*."),
      B("Ο Πέτρος μένει ___ από τα σπίτια της πλατείας.", "σε ένα", "στο", "από τα σπίτια", "«En **una** de las casas»: con *ένα* no se junta, *σε ένα*."),
      A("Το μάθημα αρχίζει ___ δέκα το πρωί.", "στις", "σε", "το πρωί", "«A **las** diez»: la hora lleva artículo, *στις δέκα*.", ["δέκα"]),
      B("Φεύγουμε ___ δύο μέρες, την Παρασκευή.", "σε", "στις", "δύο μέρες", "«Dentro de dos días»: es cuánto falta, un número sin artículo. *σε δύο μέρες*."),
      A("Το βράδυ θα σε περιμένω ___ σπίτι μου.", "στο", "σε ένα", "σπίτι μου", "«En **mi** casa» es una sola, conocida: con el posesivo va el artículo, *στο σπίτι μου*."),
      B("Μένω ___ αυτό το σπίτι με τους γονείς μου.", "σε", "στο", "αυτό", "El artículo viene después de *αυτό*: *σε αυτό το σπίτι*. *σε* no tiene a qué pegarse."),
      A("Η Άννα μένει ___ πρώτο όροφο.", "στον", "σε έναν", "πρώτο", "«En **el** primer piso»: hay uno solo, *στον*."),
      B("Υπάρχει ψυγείο ___ κάθε δωμάτιο.", "σε", "στο", "κάθε", "*κάθε* va sin artículo: *σε κάθε δωμάτιο*."),
      A("Το πλοίο έφτασε ___ Πειραιά το βράδυ.", "στον", "σε έναν", "Πειραιά", "Nombre de lugar, con su artículo: *ο Πειραιάς* → *στον Πειραιά*."),
      B("Τα βιβλία μου είναι ___ τρεις βαλίτσες, όχι σε μία.", "σε", "στις", "όχι σε μία", "Contás cuántas son, tres y no una: número sin artículo, *σε τρεις*.", ["τρεις"]),
      A("Το απόγευμα πάω ___ Γιώργο για καφέ.", "στον", "σε έναν", "Γιώργο", "Las personas también llevan artículo: *στον Γιώργο*, «a lo de Yorgos»."),
      B("___ πόσα νησιά πήγατε πέρσι;", "Σε", "Στα", "πόσα", "«¿A cuántas islas?»: *πόσα* va sin artículo, *σε πόσα*."),
      A("Τρώμε πάντα ___ μία το μεσημέρι.", "στη", "σε", "το μεσημέρι", "Es la hora, «a **la** una»: *στη μία*. *σε μία* sería «en una…».", ["μία"]),
      B("Χθες φάγαμε ___ από τις ταβέρνες του λιμανιού.", "σε μία", "στην", "από τις ταβέρνες", "«En **una** de las tabernas»: *σε μία*."),
      A("Τα γενέθλιά μου είναι ___ 25 Μαρτίου.", "στις", "σε", "Μαρτίου", "La fecha va con artículo, como la hora: *στις 25*.", ["γενέθλιά"]),
      B("Θα γυρίσω στην Αργεντινή ___ έναν μήνα.", "σε", "στον", "έναν", "«Dentro de **un** mes»: con *έναν* no se junta, *σε έναν μήνα*.", ["μήνα"]),
      A("Το καλοκαίρι κολυμπάμε ___ θάλασσα κάθε μέρα.", "στη", "σε μία", "θάλασσα", "El mar es el mar, no «un mar»: *στη θάλασσα*."),
      B("Πάμε ___ εκείνη την ταβέρνα δίπλα στη θάλασσα;", "σε", "στην", "εκείνη", "Con *εκείνη* el artículo va después: *σε εκείνη την ταβέρνα*."),
      A("Έχουμε μόνο ένα τραπέζι. Τα κλειδιά είναι ___ τραπέζι.", "στο", "σε ένα", "μόνο ένα τραπέζι", "Hay una sola mesa y ya la nombraste: es «**la** mesa», *στο τραπέζι*."),
      B("Φτάσαμε στο νησί ___ τρεις ώρες με το πλοίο.", "σε", "στις", "τρεις ώρες", "«**En** tres horas» es lo que tardaron: *σε τρεις ώρες*. «A las tres» sería *στις τρεις*.")
    ] },

    { id: "stonton", week: 16, title: "στον o τον", sub: "«a Nikos, al puerto»: ¿adónde o a quién le… (con σε), o a quién ves, buscás, querés (sin nada)?", items: [
      A("Δίνω τα κλειδιά ___ Νίκο.", "στον", "τον", "Δίνω", "Das las llaves; Nikos es a quién: *στον Νίκο*."),
      B("Βλέπω ___ Νίκο στην πλατεία.", "τον", "στον", "Βλέπω", "«Veo **a** Nikos»: el «a» del castellano no se traduce. Objeto directo, *τον*.", ["στην"]),
      A("Έστειλα ένα μήνυμα ___ Μαρία.", "στη", "τη", "Έστειλα", "Lo mandado es el mensaje; María es a quién: *στη Μαρία*."),
      B("Περιμένω ___ Μαρία έξω από το μουσείο.", "τη", "στη", "Περιμένω", "«Espero **a** María»: *περιμένω* lleva objeto directo, *τη Μαρία*."),
      A("Το πλοίο έφτασε ___ λιμάνι στις εννέα.", "στο", "το", "έφτασε", "«Llegó **al** puerto»: *φτάνω σε*, *στο λιμάνι*."),
      B("Ο Κώστας ψάχνει ___ λιμάνι στον χάρτη.", "το", "στο", "ψάχνει", "«Busca **el** puerto»: es lo buscado, va directo. El mapa es dónde.", ["στον", "χάρτη"]),
      A("Η γιαγιά έδειξε τις φωτογραφίες ___ παιδιά.", "στα", "τα", "έδειξε", "Mostró las fotos **a** los chicos: a quién, *στα παιδιά*.", ["φωτογραφίες", "τις"]),
      B("Η γιαγιά αγαπάει πολύ ___ παιδιά της γειτονιάς.", "τα", "στα", "αγαπάει", "«Quiere **a** los chicos»: objeto directo, *τα παιδιά*."),
      A("Κάθε καλοκαίρι πάμε ___ Κρήτη με το πλοίο.", "στην", "την", "πάμε", "Adónde vas lleva siempre *σε*: *στην Κρήτη*."),
      B("Ο Πέτρος γνωρίζει καλά ___ Κρήτη.", "την", "στην", "γνωρίζει", "«Conoce Creta»: lo conocido va directo, *την Κρήτη*."),
      A("Χρωστάω πενήντα ευρώ ___ γείτονα.", "στον", "τον", "Χρωστάω", "Debés cincuenta euros; el vecino es a quién: *στον γείτονα*."),
      B("Ρώτησα ___ γείτονα πού είναι το φαρμακείο.", "τον", "στον", "Ρώτησα", "En castellano «**le** pregunté **al** vecino», pero *ρωτάω* va directo: *τον γείτονα*."),
      A("Είπα καλημέρα ___ κυρία Ελένη.", "στην", "την", "Είπα", "«Le dije buen día **a** la señora»: *λέω κάτι σε*."),
      B("Βοήθησα ___ κυρία Ελένη με τη βαλίτσα.", "την", "στην", "Βοήθησα", "«Ayudé **a** la señora»: *βοηθάω* va directo, *την κυρία*."),
      A("Μπήκαμε ___ μουσείο νωρίς το πρωί.", "στο", "το", "Μπήκαμε", "«Entramos **al** museo»: *μπαίνω σε*."),
      B("Ακούμε ___ θάλασσα από το δωμάτιό μας.", "τη", "στη", "Ακούμε", "«Escuchamos **el** mar»: lo escuchado va directo, *τη θάλασσα*."),
      A("Μένω ___ πρώτο όροφο, δίπλα στον Γιώργο.", "στον", "τον", "Μένω", "Vivir **en** un lugar: *μένω σε*, *στον πρώτο όροφο*."),
      B("Φοβάμαι ___ σκύλο του γείτονα.", "τον", "στον", "Φοβάμαι", "«**Le** tengo miedo **al** perro», pero *φοβάμαι* va directo: *τον σκύλο*."),
      A("Η γάτα ανέβηκε ___ τραπέζι και ήπιε το γάλα.", "στο", "το", "ανέβηκε", "«Se subió **a** la mesa»: *ανεβαίνω σε*. La leche, lo tomado, va directa.", ["ήπιε", "γάλα"]),
      B("Δεν θυμάμαι ___ όνομα του ξενοδοχείου.", "το", "στο", "θυμάμαι", "«No me acuerdo **del** nombre»: *θυμάμαι* va directo, *το όνομα*.")
    ] },

    { id: "apogia", week: 16, title: "από o για", sub: "¿de dónde o de quién viene (από), o para dónde, para quién o por cuánto tiempo (για)?", items: [
      A("Το πλοίο έφυγε ___ Πειραιά και έφτασε στη Νάξο το βράδυ.", "από τον", "για τον", "έφτασε στη Νάξο", "Si llegó a Naxos, del Pireo **salió**: *από τον Πειραιά*.", ["έφυγε"]),
      B("Το πλοίο έφυγε ___ Νάξο από τον Πειραιά στις επτά.", "για τη", "από τη", "από τον Πειραιά", "Salió del Pireo; Naxos es el destino: *φεύγω για*.", ["έφυγε"]),
      A("Έρχομαι ___ γραφείο και είμαι πολύ κουρασμένος.", "από το", "για το", "Έρχομαι", "«Vengo **de** la oficina»: *έρχομαι από*."),
      B("Πήρα τη βαλίτσα και φεύγω ___ αεροδρόμιο: το ταξίδι αρχίζει!", "για το", "από το", "το ταξίδι αρχίζει", "El viaje recién empieza: el aeropuerto es adonde vas, *για*.", ["φεύγω", "βαλίτσα"]),
      A("Η Μαρία είναι ___ Κρήτη, αλλά μένει στην Αθήνα.", "από την", "για την", "είναι", "De dónde **es**: *είμαι από*."),
      B("Αγόρασα ένα εισιτήριο ___ Κρήτη: φεύγω αύριο από τον Πειραιά.", "για την", "από την", "από τον Πειραιά", "Salís del Pireo; el pasaje es **para** Creta: *εισιτήριο για*.", ["φεύγω", "εισιτήριο"]),
      A("Βγήκα ___ σπίτι στις οκτώ το πρωί.", "από το", "για το", "Βγήκα", "«Salí **de** casa»: *βγαίνω από*."),
      B("Έφερα ένα δώρο ___ γιορτή σου. Χρόνια πολλά!", "για τη", "από τη", "Χρόνια πολλά", "El regalo es **para** tu santo: *για τη γιορτή σου*.", ["δώρο"]),
      A("Έχω ένα γράμμα ___ αδελφό μου: μου γράφει πάντα στα ισπανικά.", "από τον", "για τον", "μου γράφει", "Escribe él: la carta viene **de** él, *από τον αδελφό μου*."),
      B("Ψάχνω ένα δώρο ___ αδελφό μου: έχει γενέθλια.", "για τον", "από τον", "έχει γενέθλια", "Cumple años él: el regalo es **para** él, *για τον αδελφό μου*.", ["δώρο"]),
      A("Κατέβηκα ___ λεωφορείο στην πλατεία.", "από το", "για το", "Κατέβηκα", "«Me bajé **del** colectivo»: *κατεβαίνω από*."),
      B("Θα μείνουμε στο νησί ___ δύο εβδομάδες.", "για", "από", "Θα μείνουμε", "Cuánto dura: «**por** dos semanas», *για δύο εβδομάδες*."),
      A("Αγόρασα φρέσκο ψάρι ___ αγορά.", "από την", "για την", "Αγόρασα", "De dónde lo trajiste: *αγοράζω από*, *από την αγορά*."),
      B("Αγόρασα φρέσκο ψάρι ___ γονείς μου: έρχονται το βράδυ.", "για τους", "από τους", "έρχονται το βράδυ", "Vienen a comer: el pescado es **para** ellos, *για τους γονείς μου*."),
      A("Το γλυκό είναι ___ γιαγιά μου: το έκανε εκείνη χθες.", "από τη", "για τη", "το έκανε εκείνη", "Lo hizo ella: viene **de** ella, *από τη γιαγιά μου*."),
      B("Το γλυκό είναι ___ γιαγιά μου: έχει γιορτή σήμερα.", "για τη", "από τη", "έχει γιορτή", "Es su santo: el postre es **para** ella, *για τη γιαγιά μου*."),
      A("Ο φιλόσοφος Θαλής ήταν ___ Μίλητο.", "από τη", "για τη", "ήταν", "De dónde era: *από τη Μίλητο*, «Tales **de** Mileto»."),
      B("Έφυγαν ___ Θεσσαλονίκη το πρωί και θα φτάσουν εκεί το βράδυ.", "για τη", "από τη", "θα φτάσουν εκεί", "Llegan **ahí**: Salónica es el destino, *για τη Θεσσαλονίκη*.", ["Έφυγαν"]),
      A("Γύρισα ___ διακοπές χθες και αύριο δουλεύω.", "από τις", "για τις", "Γύρισα", "«Volví **de** las vacaciones»: *γυρίζω από*."),
      B("Χρειάζομαι διαβατήριο ___ ταξίδι στην Αργεντινή.", "για το", "από το", "Χρειάζομαι", "Lo necesitás **para** el viaje: *για το ταξίδι*.", ["διαβατήριο"])
    ] },

    { id: "giase", week: 16, title: "για o σε", sub: "¿para dónde, para quién, por cuánto tiempo (για), o dónde, a quién, en cuánto tiempo (σε)?", items: [
      A("Αύριο το πρωί φεύγουμε ___ Κρήτη.", "για την", "στην", "φεύγουμε", "«Salimos **para** Creta»: el rumbo, *φεύγω για*."),
      B("Αύριο το πρωί θα είμαστε ___ Κρήτη.", "στην", "για την", "θα είμαστε", "Ahí vamos a **estar**: el lugar, *στην Κρήτη*."),
      A("Αυτά τα λουλούδια είναι ___ Ελένη: έχει γενέθλια.", "για την", "στην", "έχει γενέθλια", "Cumple años ella: las flores son **para** ella, *για την Ελένη*."),
      B("Έδωσα τα λουλούδια ___ Ελένη και μου είπε ευχαριστώ.", "στην", "για την", "μου είπε ευχαριστώ", "Los recibió ella: le diste las flores **a** ella, *στην Ελένη*.", ["Έδωσα"]),
      A("Θα μείνουμε στη Νάξο ___ τρεις εβδομάδες.", "για", "σε", "Θα μείνουμε", "Cuánto dura la estadía: «**por** tres semanas», *για*."),
      B("Τα γενέθλιά μου είναι ___ τρεις μέρες.", "σε", "για", "γενέθλιά", "Cuánto falta: «**dentro de** tres días», *σε*."),
      A("Θέλω ένα εισιτήριο ___ πλοίο των οκτώ, παρακαλώ.", "για το", "στο", "εισιτήριο", "Un pasaje **para** el barco: *εισιτήριο για*."),
      B("Η Άννα κάθεται ___ μπαλκόνι και κοιτάζει τη θάλασσα.", "στο", "για το", "κάθεται", "Dónde está sentada: *κάθομαι σε*."),
      A("Ψάχνω διαμέρισμα ___ αδελφή μου: θέλει να μετακομίσει.", "για την", "στην", "θέλει να μετακομίσει", "La que se muda es ella: buscás algo **para** ella, *για*.", ["Ψάχνω"]),
      B("Έστειλα τη φωτογραφία ___ αδελφή μου με το κινητό.", "στην", "για την", "Έστειλα", "A quién se la mandaste: *στέλνω σε*."),
      A("Θέλω δύο κιλά ντομάτες ___ σαλάτα.", "για τη", "στη", "Θέλω", "Comprás tomates con un fin: **para** la ensalada, *για*."),
      B("Έβαλα πολύ λάδι ___ σαλάτα.", "στη", "για τη", "Έβαλα", "Adónde fue el aceite: *βάζω σε*, *στη σαλάτα*."),
      A("Έχω μία ιδέα ___ πάρτι του Νίκου.", "για το", "στο", "ιδέα", "Una idea **para** la fiesta, que todavía no pasó: *για το πάρτι*."),
      B("Χθες φάγαμε τούρτα ___ πάρτι του Νίκου.", "στο", "για το", "φάγαμε", "Dónde comieron torta: *στο πάρτι*.", ["Χθες"]),
      A("Δούλεψα στην Ιταλία ___ δύο χρόνια.", "για", "σε", "Δούλεψα", "Cuánto duró: «**por** dos años», *για δύο χρόνια*."),
      B("Τελείωσα το βιβλίο ___ δύο μέρες.", "σε", "για", "Τελείωσα", "En cuánto lo terminaste: «**en** dos días», *σε*."),
      A("Η βαλίτσα είναι έτοιμη ___ ταξίδι.", "για το", "στο", "έτοιμη", "«Lista **para** el viaje»: *έτοιμος για*."),
      B("Φτάσαμε ___ αεροδρόμιο πολύ νωρίς.", "στο", "για το", "Φτάσαμε", "«Llegamos **al** aeropuerto»: *φτάνω σε*."),
      A("Αυτό το γράμμα είναι ___ μητέρα σου, έχει το όνομά της.", "για τη", "στη", "το όνομά της", "Lleva su nombre: la carta es **para** ella, *για τη μητέρα σου*."),
      B("Το παιδί είπε καληνύχτα ___ μητέρα του.", "στη", "για τη", "είπε", "«Le dijo buenas noches **a** la madre»: a quién, *στη μητέρα του*.")
    ] },

    { id: "tisti", week: 18, title: "τη o στη (cuándo)", sub: "«el lunes, en verano, a las cinco»: ¿la fecha va sola o con σε?", items: [
      A("Το μάθημα είναι ___ Τρίτη το πρωί.", "την", "στην", "Τρίτη", "Los días van sin preposición, como «**el** martes»: *την Τρίτη*."),
      B("Το μάθημα είναι ___ μία το μεσημέρι.", "στη", "τη", "μία", "La hora lleva *σε*: *στη μία*, «a la una»."),
      A("Πάμε στο νησί ___ καλοκαίρι.", "το", "στο", "καλοκαίρι", "«**En** verano», pero en griego la estación va sola: *το καλοκαίρι*.", ["στο"]),
      B("Φεύγουμε για το νησί ___ 5 Ιουλίου.", "στις", "τις", "Ιουλίου", "«**El** 5 de julio», pero el día del mes lleva *σε*: *στις 5 Ιουλίου*."),
      A("Γυρίσαμε από τη Νάξο ___ Σεπτέμβριο.", "τον", "στον", "Σεπτέμβριο", "«**En** septiembre»: el mes va solo, *τον Σεπτέμβριο*."),
      B("Γυρίσαμε από τη Νάξο ___ 12 Σεπτεμβρίου.", "στις", "τις", "Σεπτεμβρίου", "Con el número del día, *στις*: *στις 12 Σεπτεμβρίου*."),
      A("___ βράδυ τρώμε στο μπαλκόνι.", "Το", "Στο", "βράδυ", "«**A** la noche»: las partes del día van solas, *το βράδυ*.", ["στο"]),
      B("Τρώμε στο μπαλκόνι ___ εννέα το βράδυ.", "στις", "τις", "εννέα", "Es la hora: *στις εννέα*. *το βράδυ*, en cambio, va solo.", ["βράδυ"]),
      A("___ άλλη εβδομάδα φεύγω για την Ιταλία.", "Την", "Στην", "εβδομάδα", "«La semana que viene» va sola: *την άλλη εβδομάδα*.", ["άλλη"]),
      B("Κάναμε ένα πάρτι ___ γενέθλιά του.", "στα", "τα", "γενέθλιά", "Una ocasión lleva *σε*: *στα γενέθλιά του*, «**en** su cumpleaños»."),
      A("___ Κυριακή δεν δουλεύω, πάω στην παραλία.", "Την", "Στην", "Κυριακή", "«**El** domingo»: el día va solo, *την Κυριακή*.", ["στην"]),
      B("Του έδωσα τα βιβλία ___ γιορτή του.", "στη", "τη", "γιορτή", "Una fiesta es una ocasión, con *σε*: *στη γιορτή του*."),
      A("___ χειμώνα κάνει πολύ κρύο στο χωριό.", "Τον", "Στον", "χειμώνα", "«**En** invierno»: la estación va sola, *τον χειμώνα*.", ["στο"]),
      B("Η ταινία αρχίζει ___ οκτώ και μισή.", "στις", "τις", "και μισή", "«A las ocho y media»: la hora, *στις*.", ["οκτώ"]),
      A("Θα σε δω ___ Παρασκευή στις έξι.", "την", "στην", "Παρασκευή", "El día va solo (*την Παρασκευή*); la hora, con *σε* (*στις έξι*)."),
      B("Πληρώνω το νοίκι ___ αρχή του μήνα.", "στην", "την", "αρχή", "«**A** principios de mes»: *στην αρχή* lleva *σε*."),
      A("Ο παππούς ήρθε στην Αργεντινή ___ 1950.", "το", "στο", "1950", "«**En** 1950», pero el año va solo: *το 1950*.", ["στην"]),
      B("Ο παππούς ήρθε στην Αργεντινή ___ 3 Μαΐου.", "στις", "τις", "Μαΐου", "«**El** 3 de mayo»: el día del mes, *στις*.", ["στην"]),
      A("Πήγαμε στην Κρήτη ___ άνοιξη.", "την", "στην", "άνοιξη", "«**En** primavera»: la estación va sola, *την άνοιξη*.", ["στην"]),
      B("Θα πάω στον γιατρό ___ τέλος της εβδομάδας.", "στο", "το", "τέλος", "«**Al** final de la semana»: *στο τέλος* lleva *σε*.", ["στον"])
    ] },

    // ── Semana 28: la voz, en presente ────────────────────────────────────
    // Las formas que en griego también pueden ir solas en activa (κλείνει,
    // κλειδώνει, ανοίγει η πόρτα) no están: valdrían las dos.
    { id: "pouliete", week: 28, title: "πουλάει o πουλιέται", sub: "en presente: ¿el sujeto lo hace o se lo hacen («se vende», «es elegido»)?", items: [
      A("Ο Κώστας ___ το αυτοκίνητό του, γιατί θέλει καινούριο.", "πουλάει", "πουλιέται", "το αυτοκίνητό του", "El auto es lo que vende Kostas: hay un objeto, y el verbo va en activa.", ["καινούριο"]),
      B("Αυτό το σπίτι ___ εδώ και έναν χρόνο.", "πουλιέται", "πουλάει", "σπίτι", "La casa no vende nada: «se vende». Pasiva, *πουλιέται*.", ["Αυτό"]),
      A("Κάθε εβδομάδα η Βουλή ___ νέους νόμους.", "ψηφίζει", "ψηφίζεται", "νόμους", "*νέους νόμους*, en acusativo, es lo votado: el Parlamento vota, activa.", ["νέους", "Βουλή"]),
      B("Οι νόμοι ___ από τη Βουλή μετά από συζήτηση.", "ψηφίζονται", "ψηφίζουν", "από τη Βουλή", "*από τη Βουλή* dice quién vota: las leyes «son votadas», pasiva.", ["νόμοι"]),
      A("Ο δάσκαλος ___ τον Πέτρο πολύ έξυπνο.", "θεωρεί", "θεωρείται", "τον Πέτρο", "*τον Πέτρο* es el considerado; el que opina es el maestro. Activa.", ["έξυπνο"]),
      B("Ο Πέτρος ___ πολύ έξυπνος στο σχολείο του.", "θεωρείται", "θεωρεί", "έξυπνος", "*έξυπνος*, en nominativo, describe al sujeto: «es considerado muy inteligente».", ["Πέτρος"]),
      A("Στη γιορτή η γιαγιά ___ πάντα την ίδια σούπα.", "μαγειρεύει", "μαγειρεύεται", "την ίδια σούπα", "La sopa es lo que cocina la abuela: objeto, activa."),
      B("Αυτή η σούπα ___ χωρίς αλάτι.", "μαγειρεύεται", "μαγειρεύει", "σούπα", "La sopa no cocina: «se cocina». Pasiva.", ["Αυτή"]),
      A("Οι ένοικοι ___ το ασανσέρ όλη μέρα.", "χρησιμοποιούν", "χρησιμοποιούνται", "το ασανσέρ", "El ascensor es lo usado; los inquilinos lo usan. Activa."),
      B("Το πάρκινγκ ___ κάθε μέρα μόνο από τους ενοίκους.", "χρησιμοποιείται", "χρησιμοποιεί", "από τους ενοίκους", "*από* + los que lo hacen: el estacionamiento «es usado», pasiva.", ["πάρκινγκ"]),
      A("Η μητέρα μου ___ πολύ ωραίο ψωμί.", "φτιάχνει", "φτιάχνεται", "ψωμί", "El pan es lo que hace tu mamá: objeto, activa.", ["ωραίο"]),
      B("Το κρασί αυτό ___ μόνο σε δύο χωριά της Νάξου.", "φτιάχνεται", "φτιάχνει", "κρασί", "El vino no hace nada: «se hace». Pasiva.", ["αυτό"]),
      A("Κάθε τέσσερα χρόνια οι πολίτες ___ τη Βουλή.", "εκλέγουν", "εκλέγονται", "τη Βουλή", "El Parlamento es lo elegido (acusativo); los ciudadanos eligen. Activa.", ["πολίτες"]),
      B("Ο Πρόεδρος ___ από τη Βουλή για πέντε χρόνια.", "εκλέγεται", "εκλέγει", "από τη Βουλή", "*από τη Βουλή*: lo elige el Parlamento. «Es elegido», pasiva.", ["Πρόεδρος"]),
      A("Η Ελένη ___ δύο μηνύματα την ώρα.", "γράφει", "γράφεται", "δύο μηνύματα", "Los mensajes son lo escrito: Eleni escribe, activa."),
      B("Πώς ___ αυτή η λέξη στα ελληνικά;", "γράφεται", "γράφει", "λέξη", "La palabra no escribe: «¿cómo se escribe?», pasiva.", ["αυτή", "Πώς"]),
      A("Ο διευθυντής ___ εμένα για το λάθος.", "κατηγορεί", "κατηγορείται", "εμένα", "*εμένα* es el acusado: el director acusa, activa."),
      B("Ο γείτονας ___ από την αστυνομία για το ατύχημα.", "κατηγορείται", "κατηγορεί", "από την αστυνομία", "*από την αστυνομία* dice quién acusa: el vecino «es acusado», pasiva."),
      A("Η δασκάλα ___ την ερώτηση δύο φορές.", "διαβάζει", "διαβάζεται", "την ερώτηση", "La pregunta es lo leído; la maestra lee. Activa."),
      B("Στην Κρήτη ___ ακόμα η καλύτερη γραβιέρα.", "φτιάχνεται", "φτιάχνει", "η καλύτερη γραβιέρα", "«Se hace la mejor graviera»: con *η*, en nominativo, el queso es el sujeto, y no hace nada. Pasiva.")
    ] },

    // ── Semana 30: el «-ando» que no es gerundio ──────────────────────────
    { id: "ontasna", week: 30, title: "τρέχοντας o να τρέχει", sub: "«corriendo»: ¿lo hace el mismo del otro verbo, o es otro (o va con seguir, empezar, sin)?", items: [
      A("Έμαθα ισπανικά ___ τραγούδια στο ραδιόφωνο.", "ακούγοντας", "να ακούω", "Έμαθα ισπανικά", "Dice cómo aprendiste, y escuchabas vos mismo: gerundio."),
      B("Το βράδυ η Άννα συνεχίζει ___ μέχρι αργά.", "να δουλεύει", "δουλεύοντας", "συνεχίζει", "«Sigue trabajando» es *συνεχίζω να* + verbo: en griego no va gerundio."),
      A("Γυρίσαμε στο σπίτι ___, γιατί δεν είχε λεωφορείο.", "περπατώντας", "να περπατάμε", "Γυρίσαμε", "Dice cómo volvieron, y caminaban ustedes: gerundio.", ["λεωφορείο"]),
      B("Κάθε πρωί βλέπω τον γείτονα ___ με τον σκύλο του.", "να περπατάει", "περπατώντας", "βλέπω τον γείτονα", "Vos mirás y él camina, son dos personas: *να περπατάει*. Con *περπατώντας* caminarías vos.", ["σκύλο"]),
      A("___ από το σπίτι, ξέχασα τα κλειδιά μου.", "Φεύγοντας", "Να φεύγω", "ξέχασα", "Te ibas y te olvidaste, la misma persona: gerundio."),
      B("Έφυγε από το σπίτι χωρίς ___ τα κλειδιά του.", "να πάρει", "παίρνοντας", "χωρίς", "Detrás de *χωρίς* va *να*: «sin agarrar», *χωρίς να πάρει*."),
      A("Ο Νίκος έσπασε το πόδι του ___ ποδόσφαιρο.", "παίζοντας", "να παίζει", "έσπασε", "Se lo rompió mientras jugaba él mismo: gerundio."),
      B("Από το μπαλκόνι ακούω τα παιδιά ___ στην αυλή.", "να παίζουν", "παίζοντας", "ακούω τα παιδιά", "Vos escuchás, juegan ellos: *να παίζουν*."),
      A("Η Ελένη έφαγε το πρωινό της ___ την εφημερίδα.", "διαβάζοντας", "να διαβάζει", "έφαγε", "Comía y leía, las dos cosas ella: gerundio."),
      B("Το βράδυ άρχισε ___ και γυρίσαμε στο ξενοδοχείο.", "να βρέχει", "βρέχοντας", "άρχισε", "Después de *αρχίζω* va *να*: «empezó a llover»."),
      A("Μπήκε στην τράπεζα ___, γιατί έκλεινε σε δύο λεπτά.", "τρέχοντας", "να τρέχει", "Μπήκε", "Dice cómo entró, y corría él mismo: gerundio."),
      B("Είδα τον κλέφτη ___ από το παράθυρο με μια τσάντα.", "να βγαίνει", "βγαίνοντας", "Είδα τον κλέφτη", "Vos lo viste, salía él: *να βγαίνει*. Con *βγαίνοντας* saldrías vos por la ventana.", ["τσάντα"]),
      A("___ τα παλιά γράμματα, θυμήθηκε τον παππού της.", "Διαβάζοντας", "Να διαβάζει", "θυμήθηκε", "Leía y se acordó, la misma persona: gerundio."),
      B("Σταμάτα ___ με το κινητό, το φαγητό είναι έτοιμο!", "να παίζεις", "παίζοντας", "Σταμάτα", "«Dejá de jugar»: *σταματάω να* + verbo."),
      A("Απάντησε στη δημοσιογράφο ___, αλλά ήταν θυμωμένος.", "γελώντας", "να γελάει", "Απάντησε", "Dice cómo contestó, y se reía él mismo: gerundio."),
      B("Τους άφησα ___ στο σαλόνι και πήγα για ύπνο.", "να μιλάνε", "μιλώντας", "Τους άφησα", "Vos te fuiste, charlaban ellos: *να μιλάνε*.", ["πήγα"]),
      A("Έκοψε το χέρι του ___ ντομάτες.", "κόβοντας", "να κόβει", "Έκοψε", "Se cortó mientras cortaba él mismo: gerundio."),
      B("Θυμάμαι τη γιαγιά ___ ψωμί κάθε Σάββατο.", "να φτιάχνει", "φτιάχνοντας", "Θυμάμαι τη γιαγιά", "Vos te acordás, el pan lo hacía ella: *να φτιάχνει*."),
      A("Κέρδισε πολλά λεφτά ___ παλιά αυτοκίνητα.", "πουλώντας", "να πουλάει", "Κέρδισε", "Dice cómo ganó la plata, y vendía él mismo: gerundio."),
      B("Μας βρήκε ___ στην κουζίνα στις τρεις το πρωί.", "να τρώμε", "τρώγοντας", "Μας βρήκε", "Otro los encontró, comían ustedes: *να τρώμε*. Con *τρώγοντας* comería él.")
    ] },

    // ── Semana 35: el conector que da vuelta la idea ──────────────────────
    { id: "paroloepeidi", week: 35, title: "παρόλο που o επειδή", sub: "¿lo segundo explica lo primero, o pasó igual, a pesar de eso?", items: [
      A("Βγήκαμε βόλτα ___ έβρεχε πολύ.", "παρόλο που", "επειδή", "Βγήκαμε", "La lluvia no explica el paseo: salieron igual. *παρόλο που*.", ["έβρεχε"]),
      B("Μείναμε στο σπίτι ___ έβρεχε πολύ.", "επειδή", "παρόλο που", "Μείναμε", "La lluvia es la causa de quedarse: *επειδή*.", ["έβρεχε", "σπίτι"]),
      A("Ο Νίκος πέρασε τις εξετάσεις ___ δεν διάβασε καθόλου.", "παρόλο που", "επειδή", "πέρασε", "Aprobó sin estudiar: a pesar de eso, *παρόλο που*.", ["δεν", "διάβασε", "καθόλου", "εξετάσεις"]),
      B("Ο Νίκος κόπηκε στις εξετάσεις ___ δεν διάβασε καθόλου.", "επειδή", "παρόλο που", "κόπηκε", "Lo bocharon, y no estudiar es la causa: *επειδή*.", ["δεν", "διάβασε", "καθόλου", "εξετάσεις"]),
      A("Το εστιατόριο είναι πάντα γεμάτο ___ είναι πολύ ακριβό.", "παρόλο που", "επειδή", "γεμάτο", "Está lleno aunque sale caro: *παρόλο που*.", ["ακριβό"]),
      B("Το εστιατόριο είναι πάντα άδειο ___ είναι πολύ ακριβό.", "επειδή", "παρόλο που", "άδειο", "Está vacío, y el precio lo explica: *επειδή*.", ["ακριβό"]),
      A("Η Άννα δεν θύμωσε ___ περίμενε μία ώρα στη βροχή.", "παρόλο που", "επειδή", "δεν θύμωσε", "Tenía motivos para enojarse y no se enojó: *παρόλο που*.", ["περίμενε", "βροχή"]),
      B("Η Άννα θύμωσε ___ περίμενε μία ώρα στη βροχή.", "επειδή", "παρόλο που", "θύμωσε", "Esperar una hora es la causa del enojo: *επειδή*.", ["περίμενε", "βροχή"]),
      A("Αγόρασε το σπίτι ___ του φάνηκε μικρό και παλιό.", "παρόλο που", "επειδή", "Αγόρασε", "No le gustó y lo compró igual: *παρόλο που*.", ["μικρό", "παλιό"]),
      B("Δεν αγόρασε το σπίτι ___ του φάνηκε μικρό και παλιό.", "επειδή", "παρόλο που", "Δεν αγόρασε", "Que fuera chico y viejo explica por qué no lo compró: *επειδή*.", ["μικρό", "παλιό"]),
      A("Η πόλη έμεινε πλούσια ___ έχασε το λιμάνι της.", "παρόλο που", "επειδή", "έμεινε πλούσια", "Sin puerto se esperaría lo contrario: *παρόλο που*.", ["έχασε", "λιμάνι"]),
      B("Η πόλη έγινε φτωχή ___ έχασε το λιμάνι της.", "επειδή", "παρόλο που", "έγινε φτωχή", "Perder el puerto es la causa de la pobreza: *επειδή*.", ["έχασε", "λιμάνι"]),
      A("___ ήταν άρρωστος, ο Πέτρος πήγε στη δουλειά.", "Παρόλο που", "Επειδή", "πήγε στη δουλειά", "Enfermo, y fue igual: *παρόλο που*.", ["άρρωστος"]),
      B("___ ήταν άρρωστος, ο Πέτρος έμεινε στο κρεβάτι.", "Επειδή", "Παρόλο που", "έμεινε στο κρεβάτι", "La enfermedad explica que no se levantara: *επειδή*.", ["άρρωστος"]),
      A("___ ξέρει καλά ελληνικά, δεν κατάλαβε τίποτα.", "Παρόλο που", "Επειδή", "δεν κατάλαβε", "Sabe griego y aun así no entendió: *παρόλο που*.", ["καλά", "τίποτα"]),
      B("___ ξέρει καλά ελληνικά, κατάλαβε όλο το έργο.", "Επειδή", "Παρόλο που", "κατάλαβε", "Entendió, y saber griego es la causa: *επειδή*.", ["καλά", "όλο"]),
      A("Κοιμήθηκα άσχημα ___ ήμουν πολύ κουρασμένος.", "παρόλο που", "επειδή", "άσχημα", "Con tanto cansancio se esperaría dormir bien: *παρόλο που*.", ["Κοιμήθηκα", "κουρασμένος"]),
      B("Κοιμήθηκα αμέσως ___ ήμουν πολύ κουρασμένος.", "επειδή", "παρόλο που", "αμέσως", "El cansancio explica que te durmieras enseguida: *επειδή*.", ["Κοιμήθηκα", "κουρασμένος"]),
      A("Ο Σωκράτης δεν έφυγε από τη φυλακή ___ μπορούσε.", "παρόλο που", "επειδή", "δεν έφυγε", "Podía irse y no se fue: *παρόλο που*.", ["μπορούσε", "φυλακή"]),
      B("Ο Σωκράτης δεν έφυγε από τη φυλακή ___ σεβόταν τους νόμους.", "επειδή", "παρόλο που", "σεβόταν τους νόμους", "Respetar las leyes es el motivo de quedarse: *επειδή*.", ["δεν", "έφυγε", "φυλακή"])
    ] },

    // ── Semana 37: el objeto adelante, directo o indirecto ────────────────
    // Donde el castellano dice «le» y el griego va directo: ρωτάω, βοηθάω,
    // πιστεύω, ευχαριστώ.  Con τους y τις el pronombre es el mismo en los dos.
    { id: "tistimaria", week: 37, title: "Τη Μαρία την… o Στη Μαρία της…", sub: "«a María»: ¿directo (la ves, le preguntás, la ayudás) o a quién le das, le decís algo?", items: [
      A("___ Μαρία την ξέρω από το σχολείο.", "Τη", "Στη", "την", "*την* repite un objeto directo: *τη Μαρία*, sin *σε*.", ["ξέρω"]),
      B("___ Μαρία της είπα όλη την αλήθεια.", "Στη", "Τη", "της", "*της* repite a quién se lo dijiste: *στη Μαρία*. Lo dicho es *την αλήθεια*.", ["είπα", "αλήθεια", "την"]),
      A("___ Νίκο τον πήρα τηλέφωνο χθες το βράδυ.", "Τον", "Στον", "τον πήρα", "*παίρνω τηλέφωνο* lleva a la persona directa: *τον Νίκο τον πήρα*.", ["τηλέφωνο"]),
      B("___ Νίκο του έστειλα τρία μηνύματα.", "Στον", "Τον", "του", "*του* es a quién se los mandaste: *στον Νίκο*.", ["έστειλα", "μηνύματα"]),
      A("___ γιατρό τον ρώτησα για τα χάπια.", "Τον", "Στον", "τον ρώτησα", "«Al médico **le** pregunté», pero *ρωτάω* es directo: *τον γιατρό τον ρώτησα*."),
      B("___ γιατρό του εξήγησα πού πονάω.", "Στον", "Τον", "του", "*του* es a quién se lo explicaste: *στον γιατρό*.", ["εξήγησα"]),
      A("___ γονείς μου τους βοηθάω με τον υπολογιστή.", "Τους", "Στους", "τους βοηθάω", "*βοηθάω* lleva a la persona directa: *τους γονείς μου*, sin *σε*."),
      B("___ γονείς μου τους αγόρασα ένα δώρο.", "Στους", "Τους", "ένα δώρο", "Lo comprado es el regalo; los padres son para quién: *στους γονείς μου*. Acá *τους* es «les».", ["τους", "αγόρασα"]),
      A("___ Άννα δεν την πιστεύει κανείς.", "Την", "Στην", "την πιστεύει", "«A Anna no **le** cree nadie», pero *πιστεύω* es directo: *την Άννα δεν την πιστεύει*."),
      B("___ Άννα δεν της αρέσει ο θόρυβος.", "Στην", "Την", "της", "*αρέσει* va con *της*, a quién le gusta: *στην Άννα*.", ["αρέσει"]),
      A("___ γείτονα τον ευχαρίστησα για τη βοήθεια.", "Τον", "Στον", "τον ευχαρίστησα", "«**Le** agradecí», pero *ευχαριστώ* es directo: *τον γείτονα τον ευχαρίστησα*."),
      B("___ γείτονα του χρωστάω ακόμα πενήντα ευρώ.", "Στον", "Τον", "του", "Lo debido son los cincuenta euros; *του* es a quién: *στον γείτονα*.", ["χρωστάω", "ευρώ"]),
      A("___ Ελένη την εμπιστεύομαι πολύ.", "Την", "Στην", "την εμπιστεύομαι", "«**Le** tengo confianza» es *εμπιστεύομαι* + acusativo: *την Ελένη*."),
      B("___ Ελένη της τηλεφώνησα δύο φορές.", "Στην", "Την", "της", "*τηλεφωνώ* es llamarle a alguien: *της*, *στην Ελένη*. (Con *παίρνω τηλέφωνο* sería *την*.)", ["τηλεφώνησα"]),
      A("___ παππού τον πήγαμε στο νοσοκομείο.", "Τον", "Στον", "τον πήγαμε", "El abuelo es a quien llevaron: objeto directo, *τον παππού*."),
      B("___ παππού του δείξαμε τις φωτογραφίες.", "Στον", "Τον", "του", "Lo mostrado son las fotos; *του* es a quién: *στον παππού*.", ["δείξαμε", "φωτογραφίες"]),
      A("___ φίλες σου τις κάλεσες στο πάρτι;", "Τις", "Στις", "τις κάλεσες", "Las amigas son las invitadas: objeto directo, *τις φίλες σου*."),
      B("___ αδελφή μου της χάρισαν ένα ποδήλατο.", "Στην", "Την", "της", "Lo regalado es la bicicleta; *της* es a quién: *στην αδελφή μου*.", ["χάρισαν", "ποδήλατο"]),
      A("___ Πέτρο τον ερωτεύτηκε η Άννα στο πανεπιστήμιο.", "Τον", "Στον", "τον ερωτεύτηκε", "«Enamorarse de» va con acusativo solo: *τον Πέτρο τον ερωτεύτηκε*."),
      B("___ Πέτρο του λείπει πολύ η Αργεντινή.", "Στον", "Τον", "του", "Lo que falta es Argentina; *του* es a quién le falta: *στον Πέτρο*.", ["λείπει"])
    ] },

    // ── Semana 40: el relativo culto y la preposición con dos casos ───────
    { id: "oopoios", week: 40, title: "ο οποίος o τον οποίο", sub: "adentro de su propia oración, ¿hace la acción o la recibe (o va detrás de una preposición)?", items: [
      A("Ο γιατρός, ___ μένει στο ισόγειο, είναι από τη Ρόδο.", "ο οποίος", "τον οποίο", "μένει", "El que vive en la planta baja es él: sujeto de *μένει*, *ο οποίος*."),
      B("Ο γιατρός, ___ είδα χθες, είναι από τη Ρόδο.", "τον οποίο", "ο οποίος", "είδα", "Vos lo viste a él: objeto de *είδα*, *τον οποίο*, aunque *ο γιατρός* sea el sujeto de *είναι*."),
      A("Η κυρία, ___ πουλάει το σπίτι, ζει στο εξωτερικό.", "η οποία", "την οποία", "πουλάει το σπίτι", "Ella vende: sujeto, *η οποία*."),
      B("Η κυρία, ___ ξέρω από τη δουλειά, ζει στο εξωτερικό.", "την οποία", "η οποία", "ξέρω", "Vos la conocés: objeto de *ξέρω*, *την οποία*."),
      A("Οι φοιτητές, ___ έκαναν κατάληψη, ζήτησαν εκλογές.", "οι οποίοι", "τους οποίους", "έκαναν κατάληψη", "Ellos ocuparon: sujeto, *οι οποίοι*.", ["ζήτησαν"]),
      B("Οι φοιτητές, ___ συνέλαβε η αστυνομία, βγήκαν χθες.", "τους οποίους", "οι οποίοι", "η αστυνομία", "La que detuvo es *η αστυνομία*, en nominativo; ellos son los detenidos: *τους οποίους*.", ["συνέλαβε"]),
      A("Ο νόμος, ___ ψηφίστηκε χθες, αλλάζει τις συντάξεις.", "ο οποίος", "τον οποίο", "ψηφίστηκε", "*ψηφίστηκε* es pasiva, «fue votada»: la ley es el sujeto, *ο οποίος*."),
      B("Ο νόμος, ___ ψήφισε χθες η Βουλή, αλλάζει τις συντάξεις.", "τον οποίο", "ο οποίος", "η Βουλή", "El que votó es el Parlamento, *η Βουλή*; la ley es lo votado: *τον οποίο*.", ["ψήφισε"]),
      A("Η Κέρκυρα, ___ ανήκε στη Βενετία, έγινε ελληνική το 1864.", "η οποία", "την οποία", "ανήκε", "Corfú es la que pertenecía: sujeto, *η οποία*.", ["έγινε"]),
      B("Η πόλη από ___ έρχομαι δεν έχει θάλασσα.", "την οποία", "η οποία", "από", "Detrás de *από* va acusativo: *από την οποία*."),
      A("Ο υπουργός, ___ παραιτήθηκε τη Δευτέρα, δεν έκανε δηλώσεις.", "ο οποίος", "τον οποίο", "παραιτήθηκε", "Él renunció: sujeto, *ο οποίος*.", ["έκανε"]),
      B("Ο άνθρωπος με ___ μίλησα ήταν ο διευθυντής.", "τον οποίο", "ο οποίος", "με", "Detrás de *με* va acusativo: *με τον οποίο*."),
      A("Οι γυναίκες, ___ δεν ψήφιζαν, έμεναν έξω από την πολιτική.", "οι οποίες", "τις οποίες", "ψήφιζαν", "Ellas no votaban: sujeto, *οι οποίες*.", ["δεν", "έμεναν"]),
      B("Οι γυναίκες, ___ ο νόμος άφηνε έξω, δεν ψήφιζαν.", "τις οποίες", "οι οποίες", "ο νόμος", "La que dejaba afuera es la ley, *ο νόμος*; ellas son las excluidas: *τις οποίες*.", ["άφηνε"]),
      A("Ο Καβάφης, ___ έζησε στην Αλεξάνδρεια, δούλευε σε ένα γραφείο.", "ο οποίος", "τον οποίο", "έζησε", "Él vivió ahí: sujeto, *ο οποίος*.", ["δούλευε"]),
      B("Ο Καβάφης, ___ διαβάζουν σήμερα όλοι, δεν έγινε πλούσιος.", "τον οποίο", "ο οποίος", "όλοι", "Los que leen son todos, *όλοι*; el leído es él: *τον οποίο*.", ["διαβάζουν"]),
      A("Η εταιρεία, ___ χρωστάει εκατομμύρια, έκλεισε.", "η οποία", "την οποία", "χρωστάει", "La empresa es la que debe: sujeto, *η οποία*."),
      B("Η εταιρεία για ___ δούλευα έκλεισε πέρσι.", "την οποία", "η οποία", "για", "Detrás de *για* va acusativo: *για την οποία*."),
      A("Οι σύμμαχοι, ___ βοήθησαν την Αθήνα, πλήρωναν κάθε χρόνο.", "οι οποίοι", "τους οποίους", "την Αθήνα", "La ayudada es *την Αθήνα*, en acusativo; ellos ayudaron: *οι οποίοι*.", ["βοήθησαν"]),
      B("Οι σύμμαχοι, ___ βοήθησε η Αθήνα, πλήρωναν κάθε χρόνο.", "τους οποίους", "οι οποίοι", "η Αθήνα", "La que ayudó es *η Αθήνα*, en nominativo; ellos son los ayudados: *τους οποίους*.", ["βοήθησε"])
    ] },

    // Se elige el sustantivo entero: con el artículo solo, la terminación
    // (πολέμου, πόλεμο) contestaría sin mirar el sentido.
    { id: "kata", week: 40, title: "κατά του o κατά τον", sub: "¿«contra» (genitivo) o «según, durante» (acusativo)?", items: [
      A("Οι μισοί βουλευτές ψήφισαν κατά ___.", "της πρότασης", "την πρόταση", "ψήφισαν", "Se vota a favor o en contra: «contra la propuesta», *κατά* + genitivo.", ["κατά"]),
      B("Κατά ___, δώδεκα βουλευτές έφυγαν από την αίθουσα.", "την ψηφοφορία", "της ψηφοφορίας", "έφυγαν", "Dice cuándo se fueron: «durante la votación», *κατά* + acusativo.", ["Κατά"]),
      A("Ο πατέρας μου είναι κατά ___ και υπέρ της ειρήνης.", "του πολέμου", "τον πόλεμο", "υπέρ", "Hace pareja con *υπέρ* («a favor»): «contra la guerra», genitivo.", ["κατά", "ειρήνης"]),
      B("Ο παππούς μου γεννήθηκε κατά ___, το 1941.", "τον πόλεμο", "του πολέμου", "γεννήθηκε", "Dice cuándo nació: «durante la guerra», acusativo.", ["κατά", "1941"]),
      A("Βρήκαν ένα νέο εμβόλιο κατά ___.", "της γρίπης", "τη γρίπη", "εμβόλιο", "Una vacuna es «contra» algo: genitivo, *της γρίπης*.", ["κατά"]),
      B("Κατά ___, η κυβέρνηση δεν έχει πια πλειοψηφία.", "την εφημερίδα", "της εφημερίδας", "δεν έχει", "Lo que sigue es lo que cuenta el diario: «según», acusativo.", ["Κατά"]),
      A("Το δικαστήριο αποφάσισε κατά ___ και κέρδισε ο εργάτης.", "της εταιρείας", "την εταιρεία", "κέρδισε ο εργάτης", "Ganó el obrero, así que el fallo fue «contra la empresa»: genitivo.", ["κατά"]),
      B("Κατά ___, ο εργάτης έφταιγε για το ατύχημα.", "την εταιρεία", "της εταιρείας", "έφταιγε", "Es la opinión de la empresa: «según», acusativo.", ["Κατά"]),
      A("Ο Σωκράτης δεν έκανε τίποτα κατά ___, αλλά τον καταδίκασαν.", "των νόμων", "τους νόμους", "αλλά τον καταδίκασαν", "Era inocente y aun así lo condenaron: nada «contra las leyes», genitivo.", ["κατά", "δεν", "τίποτα"]),
      B("Κατά ___, κάθε πολίτης πρέπει να ψηφίζει.", "το Σύνταγμα", "του Συντάγματος", "πρέπει", "Es lo que manda la Constitución: «según», acusativo.", ["Κατά"]),
      A("Ο αγώνας των εργατών κατά ___ κράτησε δύο χρόνια.", "της εταιρείας", "την εταιρεία", "αγώνας", "Una lucha es «contra» alguien: genitivo.", ["κατά"]),
      B("Ο ποιητής έμεινε έναν χρόνο στην εξορία κατά ___.", "τη δικτατορία", "της δικτατορίας", "έμεινε", "Dice en qué época estuvo exiliado: «durante la dictadura», acusativo.", ["κατά", "χρόνο"]),
      A("Έγραψε ένα άρθρο κατά ___ και θύμωσαν οι βασιλικοί.", "του βασιλιά", "τον βασιλιά", "θύμωσαν", "Si se enojaron los monárquicos, el artículo era «contra el rey»: genitivo.", ["κατά", "βασιλικοί"]),
      B("Κατά ___, η ευτυχία είναι ο σκοπός της ζωής.", "τον Αριστοτέλη", "του Αριστοτέλη", "η ευτυχία είναι", "Lo que sigue es su idea: «según Aristóteles», acusativo.", ["Κατά"]),
      A("Η επίθεση κατά ___ έγινε τη νύχτα, με εκατό πλοία.", "του νησιού", "το νησί", "επίθεση", "Un ataque es «contra» algo: genitivo, *του νησιού*.", ["κατά"]),
      B("Κατά ___, απαγορεύεται να ανοίγετε τα παράθυρα.", "το ταξίδι", "του ταξιδιού", "απαγορεύεται", "Dice cuándo está prohibido: «durante el viaje», acusativo.", ["Κατά"]),
      A("Έχω δύο επιχειρήματα κατά ___ και κανένα υπέρ.", "του σχεδίου", "το σχέδιο", "υπέρ", "Hace pareja con *υπέρ*: argumentos «contra el plan», genitivo.", ["κατά", "επιχειρήματα"]),
      B("Όλα έγιναν κατά ___, χωρίς κανένα πρόβλημα.", "το σχέδιο", "του σχεδίου", "χωρίς κανένα πρόβλημα", "Salió como estaba previsto: «según el plan», acusativo.", ["κατά"]),
      A("Κανείς δεν μιλούσε κατά ___, γιατί φοβόταν τη φυλακή.", "του δικτάτορα", "τον δικτάτορα", "φοβόταν", "Por hablar «contra el dictador» se iba preso: genitivo.", ["κατά", "φυλακή"]),
      B("Κατά ___, σκοτώθηκαν πάνω από χίλιοι στρατιώτες.", "τη μάχη", "της μάχης", "σκοτώθηκαν", "Dice cuándo murieron: «durante la batalla», acusativo.", ["Κατά"])
    ] },

    // ── Semana 45: el τα y el τη que no se refieren a nada ───────────────
    { id: "taekana", week: 45, title: "τα έκανα o την έκανα", sub: "el pronombre fijo de cada expresión: ¿τα, como «me las arreglo», o τη(ν), como «la embarré»?", items: [
      A("Στη συνέντευξη ήμουν τόσο κουρασμένος που ___ έκανα θάλασσα.", "τα", "την", "θάλασσα", "Arruinarlo todo es *τα κάνω θάλασσα*, con *τα*. *την έκανα*, sola, es «me las tomé»."),
      B("Δεν μου άρεσε η μουσική και ___ έκανα νωρίς από το πάρτι.", "την", "τα", "νωρίς από το πάρτι", "Irse sin que se note es *την κάνω*: *την έκανα*. Con *τα* haría falta *θάλασσα*, y nadie arruinó nada."),
      A("Με τόσα έξοδα δεν ___ βγάζουμε πέρα.", "τα", "την", "πέρα", "Arreglárselas: *τα βγάζω πέρα*, siempre con *τα*."),
      B("Μου ___ δίνει όταν μιλάνε στο σινεμά.", "τη", "τα", "όταν μιλάνε", "Nadie te da nada: te saca que hablen. *Μου τη δίνει*, con *τη* fijo.", ["σινεμά"]),
      A("Μην ανησυχείς, είσαι έτοιμη: θα ___ καταφέρεις.", "τα", "την", "καταφέρεις", "Lograrlo es *τα καταφέρνω*: *θα τα καταφέρεις*."),
      B("Της ___ δίνει η κίνηση στον δρόμο.", "τη", "τα", "η κίνηση", "El tránsito la saca: *Της τη δίνει*. El sujeto es lo que molesta."),
      A("Η κόρη μου ___ πάει καλά στα ελληνικά.", "τα", "την", "στα ελληνικά", "«Le va bien»: *τα πάει καλά*. *την πάει* sería que la lleva a algún lado.", ["καλά"]),
      B("___ πάτησα: το κινητό που αγόρασα δεν δουλεύει.", "Την", "Τα", "δεν δουλεύει", "Te embocaron: *την πάτησα*. *Τα πάτησα* sería que pisaste unas cosas."),
      A("Μετά τη σύνταξη ο Πέτρος ___ φόρτωσε στον κόκορα.", "τα", "την", "στον κόκορα", "Desentenderse de todo: *τα φορτώνω στον κόκορα*, con *τα*."),
      B("Χτες μου ___ έδωσε που δεν μου τηλεφώνησε.", "την", "τα", "που δεν μου τηλεφώνησε", "Te sacó que no te llamara: *μου την έδωσε*. Delante de vocal, *την* conserva la *-ν*."),
      A("Μην ___ κάνεις πάλι θάλασσα, πρόσεχε αυτή τη φορά.", "τα", "την", "θάλασσα", "*θάλασσα* te da la expresión: *τα κάνω θάλασσα*. En la prohibición, *μην τα κάνεις*."),
      B("Μας ___ δίνουν τα ψέματα των πολιτικών.", "τη", "τα", "τα ψέματα", "Las mentiras son el sujeto: nos sacan. *Μας τη δίνουν*. El verbo va en plural; el *τη* no cambia.", ["πολιτικών"]),
      A("— Πώς πήγε το ταξίδι; — ___ πήγαμε μια χαρά!", "Τα", "Την", "μια χαρά", "«La pasamos bárbaro»: el castellano pone *la*; el griego, *τα*: *Τα πήγαμε μια χαρά*."),
      B("Πίστεψε έναν άγνωστο στο ίντερνετ και ___ πάτησε: έχασε εκατό ευρώ.", "την", "τα", "έχασε εκατό ευρώ", "Cayó en la trampa: *την πάτησε*."),
      A("Χωρίς τη βοήθειά σου δεν θα ___ είχα καταφέρει.", "τα", "την", "καταφέρει", "*τα καταφέρνω*: el *τα* se queda en todos los tiempos, *δεν θα τα είχα καταφέρει*.", ["βοήθειά"]),
      B("Όταν ήρθε ο λογαριασμός, δύο φίλοι ___ έκαναν από την πίσω πόρτα.", "την", "τα", "από την πίσω πόρτα", "Se las tomaron para no pagar: *την έκαναν*."),
      A("Η γιαγιά μένει μόνη της στα ογδόντα και ___ βγάζει πέρα.", "τα", "την", "πέρα", "Se las arregla sola: *τα βγάζει πέρα*."),
      B("Σου ___ δίνει κι εσένα ο θόρυβος από την πλατεία;", "τη", "τα", "ο θόρυβος", "Un ruido no te da nada: te saca. *Σου τη δίνει*."),
      A("Σε μία εβδομάδα έχει εξετάσεις και ___ φόρτωσε στον κόκορα.", "τα", "την", "στον κόκορα", "No está estudiando nada: *τα φόρτωσε στον κόκορα*."),
      B("Είναι αργά, καλύτερα να ___ κάνουμε πριν κλείσει το μετρό.", "την", "τα", "πριν κλείσει το μετρό", "Hay que irse: *να την κάνουμε*, «tomémonoslas».", ["αργά"])
    ] },

    // ── Semana 46: preguntarle a otro o preguntarse ──────────────────────
    { id: "miposarage", week: 46, title: "μήπως o άραγε", sub: "¿le preguntás a alguien con cuidado (o tenés miedo de algo), o te lo preguntás vos?", items: [
      A("Συγγνώμη, κύριε, ___ έχετε ψιλά για το εισιτήριο;", "μήπως", "άραγε", "έχετε", "Le pedís algo a un desconocido: «¿no tendrá…?», *μήπως έχετε*. *άραγε* no sirve para pedir.", ["Συγγνώμη", "κύριε"]),
      B("Τι να κάνει ___ ο Πέτρος στη Γερμανία;", "άραγε", "μήπως", "Τι να κάνει", "«¿Qué será de Petros?»: te lo preguntás vos, *άραγε*. *μήπως* no va en una pregunta con *τι*."),
      A("Φοβάμαι ___ χάσουμε το τελευταίο λεωφορείο.", "μήπως", "άραγε", "Φοβάμαι", "Lo que temés que pase va con *μήπως*: *φοβάμαι μήπως*."),
      B("Πού έβαλα ___ τα γυαλιά μου; Πάλι τα έχασα.", "άραγε", "μήπως", "Πού έβαλα", "Los pusiste vos: te lo preguntás en voz alta. *Πού … άραγε*."),
      A("Κυρία Ελένη, ___ ξέρετε πού είναι η στάση;", "μήπως", "άραγε", "ξέρετε", "Le preguntás a ella, con cortesía: *μήπως ξέρετε*.", ["Κυρία", "Ελένη"]),
      B("Ποιος ήταν ___ αυτός που μας χαιρέτησε;", "άραγε", "μήπως", "Ποιος", "«¿Quién habrá sido?»: con *ποιος*, la que se pregunta es *άραγε*."),
      A("___ θέλεις να σου φέρω ένα ποτήρι νερό;", "Μήπως", "Άραγε", "θέλεις", "Le ofrecés algo al otro, y él te va a contestar: *Μήπως θέλεις*.", ["σου"]),
      B("Γιατί ___ δεν απαντάει κανείς στο τηλέφωνο;", "άραγε", "μήπως", "Γιατί", "«¿Por qué será que…?»: con *γιατί* va *άραγε*."),
      A("___ είδες πού άφησα τα κλειδιά μου;", "Μήπως", "Άραγε", "είδες", "Le preguntás a otro si por casualidad vio algo: *Μήπως είδες*."),
      B("Πόσο να κοστίζει ___ ένα τέτοιο σπίτι;", "άραγε", "μήπως", "Πόσο", "«¿Cuánto costará?»: lo pensás en voz alta. Con *πόσο*, *άραγε*."),
      A("Φοβάται ___ δεν περάσει στις εξετάσεις.", "μήπως", "άραγε", "Φοβάται", "Miedo de que algo pase: *φοβάται μήπως*."),
      B("Πώς θα είναι ___ ο κόσμος σε εκατό χρόνια;", "άραγε", "μήπως", "Πώς", "Nadie te lo puede contestar: te lo preguntás, *άραγε*."),
      A("Μπορείτε ___ να μιλήσετε πιο αργά;", "μήπως", "άραγε", "Μπορείτε", "Es un pedido con cuidado: *Μπορείτε μήπως να…*. *μήπως* también va después del verbo.", ["μιλήσετε"]),
      B("Πότε θα τελειώσει ___ αυτός ο θόρυβος;", "άραγε", "μήπως", "Πότε", "Te quejás solo, sin esperar respuesta: con *πότε*, *άραγε*."),
      A("Ρε Κώστα, ___ έχεις δέκα ευρώ να μου δώσεις;", "μήπως", "άραγε", "έχεις", "Le pedís plata a un amigo: aunque haya confianza, pedir es *μήπως*.", ["Κώστα", "δώσεις"]),
      B("Πού να πήγε ___ η γάτα; Την ψάχνω από το πρωί.", "άραγε", "μήπως", "Πού να πήγε", "«¿Adónde habrá ido?»: *πού να πήγε άραγε*."),
      A("___ σας ενοχλεί ο θόρυβος; Να κλείσω το παράθυρο;", "Μήπως", "Άραγε", "σας ενοχλεί", "Le preguntás a la persona si le molesta: *Μήπως σας ενοχλεί;*"),
      B("Τι ώρα να είναι ___; Το ρολόι μου σταμάτησε.", "άραγε", "μήπως", "Τι ώρα να είναι", "«¿Qué hora será?»: *τι … να είναι άραγε*. Para pedírsela a otro: *Μήπως έχετε ώρα;*", ["ρολόι"]),
      A("Έφυγα νωρίς, γιατί φοβήθηκα ___ βρέξει.", "μήπως", "άραγε", "φοβήθηκα", "Tuviste miedo de que lloviera: *φοβήθηκα μήπως βρέξει*."),
      B("Ποια να είναι ___ η γυναίκα στη φωτογραφία;", "άραγε", "μήπως", "Ποια", "«¿Quién será?»: con *ποια*, *άραγε*.")
    ] },

    // ── Semana 47: los dos «aunque» ───────────────────────────────────────
    // Lo cierto va siempre en pasado: con un presente (βρέχει) valdrían las dos.
    { id: "ankaiakoma", week: 47, title: "αν και o ακόμα κι αν", sub: "«aunque»: ¿pasó de verdad (aunque llovió) o quizás pase (aunque llueva)?", items: [
      A("___ έβρεξε, πήγαμε στην παραλία.", "Αν και", "Ακόμα κι αν", "έβρεξε", "Llovió de verdad: un hecho, *αν και* + pasado.", ["πήγαμε"]),
      B("___ βρέξει, θα πάμε στην παραλία.", "Ακόμα κι αν", "Αν και", "βρέξει", "*βρέξει* es algo que todavía no pasó: *ακόμα κι αν*. *αν και* pide un hecho.", ["πάμε"]),
      A("___ ζήτησε συγγνώμη, η Άννα δεν του μίλησε.", "Αν και", "Ακόμα κι αν", "ζήτησε", "Ya se disculpó: un hecho, *αν και*.", ["μίλησε"]),
      B("___ ζητήσει συγγνώμη, η Άννα δεν θα του μιλήσει.", "Ακόμα κι αν", "Αν και", "ζητήσει", "*ζητήσει*: quizás se disculpe, quizás no. *ακόμα κι αν*.", ["μιλήσει"]),
      A("___ χάσαμε το πλοίο, φτάσαμε στην ώρα μας.", "Αν και", "Ακόμα κι αν", "χάσαμε", "Lo perdieron de verdad: *αν και*.", ["φτάσαμε"]),
      B("___ χάσουμε το πλοίο, θα φτάσουμε στην ώρα μας.", "Ακόμα κι αν", "Αν και", "χάσουμε", "*χάσουμε*, con *-ουμε*, todavía no pasó: *ακόμα κι αν*.", ["φτάσουμε"]),
      A("___ έχασε τις εκλογές, ο Βενιζέλος δεν άφησε την πολιτική.", "Αν και", "Ακόμα κι αν", "έχασε", "Las perdió, es historia: *αν και*.", ["άφησε"]),
      B("___ χάσει τις εκλογές, ο πρωθυπουργός δεν θα παραιτηθεί.", "Ακόμα κι αν", "Αν και", "χάσει", "Las elecciones no fueron: *χάσει*, una posibilidad, *ακόμα κι αν*.", ["παραιτηθεί"]),
      A("Δεν πήρε τη δουλειά, ___ είχε δύο πτυχία.", "αν και", "ακόμα κι αν", "είχε", "Tenía los títulos de verdad: *αν και*.", ["πήρε"]),
      B("Δεν θα πάρει τη δουλειά, ___ φέρει δέκα πτυχία.", "ακόμα κι αν", "αν και", "φέρει", "*φέρει* es una suposición: «aunque traiga», *ακόμα κι αν*.", ["πάρει"]),
      A("___ διάβασα το άρθρο δύο φορές, δεν το κατάλαβα.", "Αν και", "Ακόμα κι αν", "διάβασα", "Lo leíste de verdad: *αν και*.", ["κατάλαβα"]),
      B("___ διαβάσεις το άρθρο δύο φορές, δεν θα το καταλάβεις.", "Ακόμα κι αν", "Αν και", "διαβάσεις", "*διαβάσεις*: «aunque lo leas», todavía no pasó. *ακόμα κι αν*.", ["καταλάβεις"]),
      A("Βγήκαμε για φαγητό, ___ ήταν πολύ αργά.", "αν και", "ακόμα κι αν", "ήταν", "Era tarde de verdad: *αν και*.", ["Βγήκαμε"]),
      B("Θα σε περιμένω, ___ φτάσεις στις τρεις το πρωί.", "ακόμα κι αν", "αν και", "φτάσεις", "*φτάσεις* no pasó: «aunque llegues», *ακόμα κι αν*.", ["περιμένω"]),
      A("___ γεννήθηκε στη Σμύρνη, μιλούσε ισπανικά με τη μητέρα του.", "Αν και", "Ακόμα κι αν", "γεννήθηκε", "Nació ahí, es un dato: *αν και*.", ["μιλούσε"]),
      B("Δεν θα το πω σε κανέναν, ___ με ρωτήσουν χίλιες φορές.", "ακόμα κι αν", "αν και", "ρωτήσουν", "*ρωτήσουν* es una posibilidad: «aunque me pregunten», *ακόμα κι αν*.", ["κανέναν"]),
      A("___ οι αριθμοί ήταν λάθος, κανείς δεν είπε τίποτα.", "Αν και", "Ακόμα κι αν", "ήταν", "Estaban mal de verdad: *αν και*.", ["είπε"]),
      B("___ βρεθούν νέα έγγραφα, η αλήθεια δεν θα γίνει γνωστή.", "Ακόμα κι αν", "Αν και", "βρεθούν", "*βρεθούν*: quizás aparezcan, quizás no. *ακόμα κι αν*.", ["γίνει"]),
      A("___ κέρδισε το λαχείο, συνέχισε να δουλεύει.", "Αν και", "Ακόμα κι αν", "κέρδισε", "Lo ganó de verdad: *αν και*.", ["συνέχισε"]),
      B("___ κερδίσω το λαχείο, θα συνεχίσω να δουλεύω.", "Ακόμα κι αν", "Αν και", "κερδίσω", "*κερδίσω* es un sueño por ahora: «aunque gane», *ακόμα κι αν*.", ["συνεχίσω"])
    ] },

    // ── Semana 48: el σαν de los libros ──────────────────────────────────
    { id: "sansanna", week: 48, title: "σαν o σαν να", sub: "en un libro: ¿«cuando» o «como si»?", items: [
      A("___ τελείωσε ο πόλεμος, ο παππούς γύρισε στο χωριό.", "Σαν", "Σαν να", "γύρισε στο χωριό", "Terminó la guerra y entonces volvió: *Σαν* delante del verbo es «cuando» (*όταν*)."),
      B("Ο αδελφός μου με κοίταξε ___ μη με ήξερε.", "σαν να", "σαν", "μη με ήξερε", "Es tu hermano: claro que te conoce. «Como si no»: *σαν να μη*. Con «cuando» iría *δεν*."),
      A("___ έρθει η άνοιξη, θα γυρίσουμε στο νησί.", "Σαν", "Σαν να", "θα γυρίσουμε", "«Cuando llegue la primavera, volveremos»: *Σαν έρθει*, sin *να*."),
      B("Θυμάμαι εκείνη τη μέρα ___ ήταν χθες.", "σαν να", "σαν", "χθες", "No fue ayer: es «como si hubiera sido ayer». *σαν να ήταν*."),
      A("___ έφτασε το πλοίο στο λιμάνι, όλοι βγήκαν στους δρόμους.", "Σαν", "Σαν να", "βγήκαν στους δρόμους", "Primero llega el barco, después salen todos: «cuando», *Σαν*."),
      B("Μας μιλάς πάντα ___ ήσουν ο διευθυντής.", "σαν να", "σαν", "ήσουν ο διευθυντής", "*μιλάς* es presente y *ήσουν* no: no lo sos, hablás como si lo fueras. *σαν να*."),
      A("___ διάβασε το γράμμα, η γιαγιά έκλαψε.", "Σαν", "Σαν να", "έκλαψε", "Leyó y lloró: una cosa detrás de la otra. *Σαν* = *όταν*."),
      B("Έκανε ___ μη μας είδε και άλλαξε δρόμο.", "σαν να", "σαν", "Έκανε", "«Hizo como si no nos hubiera visto»: *κάνω σαν να*."),
      A("___ φύγουν τα παιδιά, το σπίτι θα είναι άδειο.", "Σαν", "Σαν να", "θα είναι άδειο", "«Cuando se vayan los chicos»: con el futuro al lado, *Σαν φύγουν*."),
      B("Χορεύει ___ είναι είκοσι χρονών, κι όμως είναι ογδόντα.", "σαν να", "σαν", "κι όμως είναι ογδόντα", "Tiene ochenta: baila «como si» tuviera veinte. *σαν να είναι*."),
      A("___ βγεις από το χωριό, θα δεις μια μικρή εκκλησία.", "Σαν", "Σαν να", "θα δεις", "«Cuando salgas del pueblo, vas a ver»: *Σαν βγεις*, como en la *Ιθάκη*."),
      B("Κλείνει όλα τα παράθυρα ___ κάνει κρύο, αλλά έχουμε τριάντα βαθμούς.", "σαν να", "σαν", "έχουμε τριάντα βαθμούς", "No hace frío: cierra todo «como si» hiciera. *σαν να κάνει*."),
      A("___ άκουσε το όνομά του, ο ψαράς σηκώθηκε.", "Σαν", "Σαν να", "σηκώθηκε", "Oyó y se levantó: «cuando», *Σαν άκουσε*."),
      B("Έφαγε όλο το ψωμί ___ μην είχε φάει για μέρες.", "σαν να", "σαν", "μην είχε φάει", "«Como si no hubiera comido en días»: *σαν να μην*. Con «cuando» la negación sería *δεν*."),
      A("___ μεγαλώσεις, θα καταλάβεις τι σου έλεγα.", "Σαν", "Σαν να", "θα καταλάβεις", "«Cuando seas grande, vas a entender»: *Σαν μεγαλώσεις*."),
      B("Μου μιλάει ___ ήμουν μικρό παιδί, αλλά είμαι σαράντα χρονών.", "σαν να", "σαν", "είμαι σαράντα χρονών", "Me habla hoy, y no soy un chico: «como si lo fuera», *σαν να ήμουν*.", ["αλλά"]),
      A("___ έσβησε το φως, άκουσαν μια φωνή από τη θάλασσα.", "Σαν", "Σαν να", "άκουσαν μια φωνή", "Se apagó la luz y entonces oyeron: «cuando», *Σαν έσβησε*."),
      B("Ξόδευε ___ ήταν πλούσιος, κι όμως χρωστούσε παντού.", "σαν να", "σαν", "χρωστούσε παντού", "Debía en todos lados: rico no era. «Como si lo fuera», *σαν να ήταν*.", ["όμως"]),
      A("___ είδαν τον καιρό, οι ψαράδες γύρισαν στο λιμάνι.", "Σαν", "Σαν να", "γύρισαν στο λιμάνι", "Vieron cómo venía el tiempo y volvieron: *Σαν* = *όταν*."),
      B("Το χωριό ήταν ήσυχο, ___ μην έμενε κανείς εκεί.", "σαν να", "σαν", "μην έμενε κανείς", "Vivía gente, pero parecía que no: «como si no viviera nadie», *σαν να μην*.")
    ] },

    // ── Semana 49: los dos «quiere decir» ─────────────────────────────────
    { id: "ennoei", week: 49, title: "εννοεί o σημαίνει", sub: "«quiere decir»: ¿una persona, o una palabra, una señal, un hecho?", items: [
      A("Τι ___ ο Νίκος με αυτή τη φράση;", "εννοεί", "σημαίνει", "ο Νίκος", "El que quiere decir algo es Nikos, una persona: *εννοεί*. La frase es solo su medio."),
      B("Τι ___ αυτή η φράση στα ισπανικά;", "σημαίνει", "εννοεί", "φράση", "Pregunta por el significado de una frase: *σημαίνει*.", ["αυτή"]),
      A("Δεν κατάλαβα τι ___, κυρία Μάρκου. Μπορείτε να το πείτε ξανά;", "εννοείτε", "σημαίνει", "κυρία Μάρκου", "Le habla a una persona: qué quiere decir usted, *εννοείτε*.", ["Μπορείτε", "πείτε"]),
      B("Δεν κατάλαβα τι ___ αυτό το σήμα στον δρόμο.", "σημαίνει", "εννοεί", "σήμα", "Una señal no piensa: significa, *σημαίνει*.", ["αυτό"]),
      A("Λέει ναι, αλλά ο δάσκαλος πάντα ___ όχι.", "εννοεί", "σημαίνει", "ο δάσκαλος", "Es lo que el maestro tiene en la cabeza: *εννοεί*.", ["Λέει"]),
      B("Το κόκκινο φως ___ ότι πρέπει να σταματήσεις.", "σημαίνει", "εννοεί", "φως", "Una luz no tiene intención: *σημαίνει*.", ["κόκκινο"]),
      A("Δεν ___ εσένα, μιλούσα για τον αδελφό σου.", "εννοούσα", "σήμαινε", "μιλούσα", "Yo hablaba de otro: a quién me refería, *εννοούσα*.", ["εσένα"]),
      B("Στα αρχαία η λέξη σχολή ___ ελεύθερος χρόνος.", "σήμαινε", "εννοούσε", "λέξη", "El sujeto es una palabra: *σήμαινε*.", ["σχολή"]),
      A("Ο Πλάτων με τη λέξη αυτή ___ κάτι άλλο.", "εννοούσε", "σήμαινε", "Ο Πλάτων", "El sujeto es Platón: *εννοούσε*. *με τη λέξη* es con qué lo dijo."),
      B("Η σιωπή του ___ ότι δεν συμφωνεί.", "σημαίνει", "εννοεί", "σιωπή", "Un silencio significa algo: *σημαίνει*. El que *εννοεί* sería él.", ["του"]),
      A("Συγγνώμη, ___ την Τρίτη, όχι την Τετάρτη: έκανα λάθος.", "εννοούσα", "σήμαινε", "έκανα λάθος", "Me equivoqué yo: lo que quise decir, *εννοούσα*."),
      B("Μια αύξηση των τιμών ___ ότι οι μισθοί αγοράζουν λιγότερα.", "σημαίνει", "εννοεί", "αύξηση", "Un aumento es un hecho: trae como consecuencia, *σημαίνει*.", ["τιμών"]),
      A("Τι ___ οι γονείς σου όταν λένε ότι είσαι δύσκολος;", "εννοούν", "σημαίνουν", "οι γονείς", "Son personas las que quieren decir algo: *εννοούν*.", ["λένε"]),
      B("Τι ___ αυτές οι λέξεις στον τοίχο;", "σημαίνουν", "εννοούν", "λέξεις", "Son palabras: *σημαίνουν*.", ["αυτές"]),
      A("Εγώ δεν ___ αυτό: με κατάλαβες λάθος.", "εννοούσα", "σήμαινε", "Εγώ", "El sujeto soy yo: *εννοούσα*.", ["κατάλαβες"]),
      B("Ο πυρετός συνήθως ___ ότι κάτι δεν πάει καλά.", "σημαίνει", "εννοεί", "πυρετός", "La fiebre es una señal, no una persona: *σημαίνει*."),
      A("Η υπουργός δεν εξήγησε τι ___ με τον όρο αυτό.", "εννοεί", "σημαίνει", "υπουργός", "Qué quiere decir la ministra: *εννοεί*. *με τον όρο* es con qué lo dice.", ["εξήγησε"]),
      B("Στην πολιτική ο όρος αυτός ___ κάτι πολύ συγκεκριμένο.", "σημαίνει", "εννοεί", "όρος", "El sujeto es el término: *σημαίνει*.", ["αυτός"]),
      A("Ξέρω τι λέει ο γείτονας, αλλά όχι τι ___.", "εννοεί", "σημαίνει", "ο γείτονας", "Las palabras se entienden; la intención del vecino, no: *εννοεί*.", ["λέει"]),
      B("Ξέρω πώς γράφεται η λέξη, αλλά όχι τι ___.", "σημαίνει", "εννοεί", "η λέξη", "Falta el significado de la palabra: *σημαίνει*.", ["γράφεται"])
    ] },

    // ── Semana 50: del verbo al sustantivo ───────────────────────────────
    { id: "tousforous", week: 50, title: "τους φόρους o των φόρων", sub: "¿va detrás de un verbo («subieron los impuestos») o de un sustantivo («la suba de los impuestos»)?", items: [
      A("Η κυβέρνηση αύξησε ___ για δεύτερη φορά.", "τους φόρους", "των φόρων", "αύξησε", "*αύξησε* es el verbo, y su objeto va en acusativo: *τους φόρους*."),
      B("Η κυβέρνηση ανακοίνωσε την αύξηση ___.", "των φόρων", "τους φόρους", "αύξηση", "Lo que anunció es *την αύξηση*; los impuestos dependen de ese sustantivo: genitivo, *των φόρων*."),
      A("Στη σύσκεψη αποφάσισαν να μειώσουν ___ του συνεδρίου.", "τα έξοδα", "των εξόδων", "μειώσουν", "*να μειώσουν* es verbo: acusativo, *τα έξοδα*.", ["του", "συνεδρίου"]),
      B("Στη σύσκεψη αποφάσισαν τη μείωση ___ για το συνέδριο.", "των εξόδων", "τα έξοδα", "μείωση", "*τη μείωση* ya es el objeto de *αποφάσισαν*. Lo que se reduce va en genitivo: *των εξόδων*."),
      A("Μετά την ομιλία της η Μαρία παρουσίασε ___ στο ακροατήριο.", "το σχέδιο", "του σχεδίου", "παρουσίασε", "El que manda es el verbo *παρουσίασε*: *το σχέδιο*. *ομιλία* ya tiene lo suyo, *της*."),
      B("Σας ευχαριστώ που ήρθατε στην παρουσίαση ___.", "του σχεδίου", "το σχέδιο", "παρουσίαση", "«La presentación del proyecto»: detrás del sustantivo, genitivo."),
      A("Πριν από την ανάλυση ο συγγραφέας ορίζει ___ με απλά λόγια.", "τον όρο", "του όρου", "ορίζει", "*ορίζει* es verbo: define el término, *τον όρο*. Lo de *ανάλυση* termina antes."),
      B("Στην πρώτη ενότητα θα δώσω τον ορισμό ___.", "της αυτονομίας", "την αυτονομία", "ορισμό", "*θα δώσω* ya tiene su objeto, *τον ορισμό*. «De la autonomía» es genitivo: *της αυτονομίας*."),
      A("Στην άσκηση κανείς δεν διατύπωσε ___ καθαρά.", "την ερώτηση", "της ερώτησης", "διατύπωσε", "*διατύπωσε* es verbo: formuló la pregunta, *την ερώτηση*."),
      B("Πρέπει να αλλάξουμε τη διατύπωση ___.", "της ερώτησης", "την ερώτηση", "διατύπωση", "Lo que cambiamos es *τη διατύπωση*; «de la pregunta», genitivo: *της ερώτησης*."),
      A("Στην περίληψη ο Νίκος παρέφρασε ___ με δικά του λόγια.", "το άρθρο", "του άρθρου", "παρέφρασε", "*παρέφρασε* es verbo, con el aumento adentro: acusativo, *το άρθρο*.", ["Νίκος"]),
      B("Ο Νίκος έγραψε μια περίληψη ___ σε δέκα γραμμές.", "του άρθρου", "το άρθρο", "περίληψη", "*έγραψε* ya tiene *μια περίληψη*. El resumen es «del artículo»: *του άρθρου*."),
      A("Στην επόμενη διαφάνεια αναλύουμε ___ του προηγούμενου μήνα.", "τα δεδομένα", "των δεδομένων", "αναλύουμε", "*αναλύουμε* es «analizamos»: acusativo, *τα δεδομένα*.", ["του", "προηγούμενου"]),
      B("Στην επόμενη διαφάνεια θα δείτε την ανάλυση ___.", "των δεδομένων", "τα δεδομένα", "ανάλυση", "Lo que van a ver es *την ανάλυση*; «de los datos», genitivo: *των δεδομένων*."),
      A("Στα πρακτικά μην παραλείψεις ___ των ομιλητών.", "τα ονόματα", "των ονομάτων", "παραλείψεις", "*μην παραλείψεις* es verbo: lo que no hay que omitir va en acusativo. El genitivo ya está: *των ομιλητών*.", ["των", "ομιλητών"]),
      B("Η δημιουργία ___ ήταν ιδέα του Καστοριάδη.", "του περιοδικού", "το περιοδικό", "δημιουργία", "«La creación de la revista»: *δημιουργία* es sustantivo y pide genitivo.", ["του"]),
      A("Μετά τη διάλεξη θέλουν να αλλάξουν ___ του κειμένου.", "τη δομή", "της δομής", "αλλάξουν", "*να αλλάξουν* es verbo: *τη δομή*.", ["του", "κειμένου"]),
      B("Στη σύσκεψη αποφασίστηκε η αλλαγή ___.", "της δομής", "τη δομή", "αλλαγή", "Estilo de actas: el verbo se volvió *η αλλαγή*, y su objeto pasa al genitivo, *της δομής*."),
      A("Ο ομιλητής συγκρίνει ___ με την Αργεντινή του 2001.", "την Ελλάδα", "της Ελλάδας", "συγκρίνει", "*συγκρίνει* es verbo: compara a Grecia, *την Ελλάδα*.", ["του"]),
      B("Σύμφωνα με το άρθρο, η μείωση ___ προκάλεσε διαμαρτυρίες.", "των μισθών", "τους μισθούς", "μείωση", "«La reducción de los salarios» es todo el sujeto de *προκάλεσε*: *η μείωση των μισθών*.")
    ] },

    // ── Semana 51: la «i» que dice qué palabra es ────────────────────────
    { id: "apantisi", week: 51, title: "απαντήσει o απάντηση", sub: "suenan casi igual: ¿es el verbo (-ει) o el sustantivo (-η)?", items: [
      A("Ο διευθυντής θα ___ στην επιστολή σας αύριο.", "απαντήσει", "απάντηση", "θα", "Detrás de *θα* va un verbo: *απαντήσει*, con *-ει*."),
      B("Περιμένω ακόμα μια ___ στην επιστολή μου.", "απάντηση", "απαντήσει", "μια", "«Una respuesta»: con artículo es un sustantivo, *-η*."),
      A("Πριν ___ τις εκθέσεις, η καθηγήτρια ήπιε έναν καφέ.", "διορθώσει", "διόρθωση", "Πριν", "«Antes de corregir»: detrás de *πριν* va un verbo, *διορθώσει*.", ["τις", "εκθέσεις"]),
      B("Η ___ των εκθέσεων κρατάει ώρες.", "διόρθωση", "διορθώσει", "των εκθέσεων", "«La corrección de las redacciones»: el genitivo depende de un sustantivo, *διόρθωση*, con *-η*."),
      A("Όταν ο δήμος ___ το πρόβλημα, θα σας γράψουμε.", "λύσει", "λύση", "Όταν", "Suenan igual. El municipio *resuelve*: verbo, *λύσει*, con *-ει*.", ["πρόβλημα"]),
      B("Χωρίς συμμετοχή δεν υπάρχει ___ στο πρόβλημα.", "λύση", "λύσει", "υπάρχει", "Suenan igual. «No hay solución»: sustantivo, aunque no lleve artículo. *λύση*, con *-η*.", ["Χωρίς"]),
      A("Ο συγγραφέας δεν μπόρεσε να ___ τα λάθη του.", "εξηγήσει", "εξήγηση", "να", "Detrás de *να*, un verbo: *εξηγήσει*."),
      B("Στον επίλογο έδωσε μια σύντομη ___ για τα λάθη του.", "εξήγηση", "εξηγήσει", "μια σύντομη", "El adjetivo acompaña a un sustantivo: *μια σύντομη εξήγηση*, los dos con *-η*."),
      A("Ίσως η υπουργός ___ το θέμα με τους βουλευτές.", "συζητήσει", "συζήτηση", "Ίσως", "«Quizás la ministra lo discuta»: *ίσως* pide verbo. *συζητήσει*."),
      B("Μετά από μεγάλη ___ ψήφισαν όλοι υπέρ.", "συζήτηση", "συζητήσει", "μεγάλη", "«Después de una gran discusión»: con *μεγάλη* al lado, sustantivo. *συζήτηση*."),
      A("Η κυβέρνηση έχει ___ τους φόρους δύο φορές.", "αυξήσει", "αύξηση", "έχει", "El perfecto es *έχει* + verbo: *έχει αυξήσει*, con *-ει*.", ["τους", "φόρους"]),
      B("Η ___ των φόρων έφερε μεγάλη αποχή.", "αύξηση", "αυξήσει", "των φόρων", "«El aumento de los impuestos»: con el genitivo detrás, sustantivo. *αύξηση*."),
      A("Αν κάποιος ___ τα δεδομένα, θα βρει και τη λύση.", "αναλύσει", "ανάλυση", "κάποιος", "«Si alguien analiza»: *κάποιος* es quien lo hace, así que falta el verbo. *αναλύσει*.", ["δεδομένα"]),
      B("Το κύριο μέρος της έκθεσης ήταν μια πολύ καλή ___.", "ανάλυση", "αναλύσει", "μια πολύ καλή", "«Un análisis muy bueno»: sustantivo femenino, *ανάλυση*, con *-η*."),
      A("Θέλει να ___ το βιβλίο της στο εργαστήριο.", "παρουσιάσει", "παρουσίαση", "Θέλει να", "Detrás de *θέλει να*, un verbo: *παρουσιάσει*."),
      B("Πόσες ώρες κράτησε η ___ του βιβλίου;", "παρουσίαση", "παρουσιάσει", "του βιβλίου", "«La presentación del libro»: artículo delante, genitivo detrás. Sustantivo, *-η*."),
      A("Πρέπει κάποιος να ___ αυτό το ερώτημα στη συνέλευση.", "θέσει", "θέση", "Πρέπει κάποιος να", "Suenan igual. «Que alguien plantee la cuestión»: *να* + verbo, *θέσει*."),
      B("Στον πρόλογο εξηγείς καθαρά τη ___ σου.", "θέση", "θέσει", "σου", "Suenan igual. «Tu postura»: con artículo y posesivo es un sustantivo, *θέση*."),
      A("Κάθε πολίτης μπορεί να ___ συμμετοχή μέχρι την Παρασκευή.", "δηλώσει", "δήλωση", "μπορεί να", "Detrás de *μπορεί να* va un verbo: *δηλώσει*, con *-ει*."),
      B("Σε μια ___ στην εφημερίδα ο δήμαρχος ζήτησε συγγνώμη.", "δήλωση", "δηλώσει", "Σε μια", "«En una declaración»: con *μια*, sustantivo. *δήλωση*.")
    ] },

    // ── Semana 52: cuánto cambió o hasta dónde ───────────────────────────
    // Las cuentas deciden: la diferencia va con κατά; el número final, con στο.
    { id: "katasto", week: 52, title: "κατά o στο", sub: "«bajó un 3 %» o «bajó al 3 %»: ¿el número es la diferencia o el final?", items: [
      A("Το εισιτήριο έκανε δύο ευρώ και τώρα κάνει τρία: αυξήθηκε ___ ένα ευρώ.", "κατά", "στο", "δύο ευρώ και τώρα κάνει τρία", "De dos a tres hay uno de diferencia: *κατά ένα ευρώ*."),
      B("Το εισιτήριο έκανε ένα ευρώ και τώρα κάνει δύο: αυξήθηκε ___ δύο ευρώ.", "στα", "κατά", "ένα ευρώ και τώρα κάνει δύο", "Dos es el precio de ahora, no lo que subió: *στα δύο ευρώ*."),
      A("Η ανεργία ήταν 12% και τώρα είναι 10%: μειώθηκε ___ δύο μονάδες.", "κατά", "στις", "12% και τώρα είναι 10%", "Del 12 al 10 hay dos puntos: es la diferencia, *κατά δύο μονάδες*.", ["μονάδες"]),
      B("Η ανεργία ήταν 12% και τώρα είναι 10%: μειώθηκε ___ 10%.", "στο", "κατά", "τώρα είναι 10%", "El 10 % es adonde llegó: *στο 10%*."),
      A("Ο μισθός της ήταν χίλια ευρώ και τώρα είναι χίλια εκατό: αυξήθηκε ___ εκατό ευρώ.", "κατά", "στα", "χίλια ευρώ και τώρα είναι χίλια εκατό", "Cobraba mil, no cien: cien es lo que le sumaron. *κατά*."),
      B("Ο μισθός της ήταν χίλια ευρώ και τώρα είναι χίλια εκατό: αυξήθηκε ___ χίλια εκατό ευρώ.", "στα", "κατά", "τώρα είναι χίλια εκατό", "Mil cien es el sueldo nuevo, el final: *στα*."),
      A("Η σύνταξη ήταν 600 ευρώ και τώρα είναι 400: μειώθηκε ___ ένα τρίτο.", "κατά", "στο", "600 ευρώ και τώρα είναι 400", "Le sacaron 200 de 600, un tercio: *κατά ένα τρίτο*. *στο ένα τρίτο* serían 200."),
      B("Ο πληθωρισμός ήταν 9% και τώρα είναι 3%: μειώθηκε ___ ένα τρίτο.", "στο", "κατά", "9% και τώρα είναι 3%", "3 es un tercio de 9: quedó en un tercio de lo que era, *στο ένα τρίτο*. *κατά ένα τρίτο* daría 6."),
      A("Οι υποψήφιοι ήταν πενήντα και τώρα είναι εξήντα: αυξήθηκαν ___ δέκα.", "κατά", "στους", "πενήντα και τώρα είναι εξήντα", "Son diez más que antes: *κατά δέκα*."),
      B("Οι υποψήφιοι ήταν πενήντα και τώρα είναι εξήντα: αυξήθηκαν ___ εξήντα.", "στους", "κατά", "τώρα είναι εξήντα", "Sesenta son todos los de ahora: *στους εξήντα*."),
      A("Οι γεννήσεις ήταν διακόσιες και τώρα είναι εκατόν ογδόντα: μειώθηκαν ___ 10%.", "κατά", "στο", "διακόσιες και τώρα είναι εκατόν ογδόντα", "Veinte menos sobre doscientos es un 10 % de baja: *κατά 10%*."),
      B("Το έλλειμμα ήταν 5% και τώρα είναι 2%: μειώθηκε ___ 2%.", "στο", "κατά", "5% και τώρα είναι 2%", "Bajó tres puntos; el 2 % es donde quedó: *στο 2%*."),
      A("Η τιμή του λαδιού πήγε από 10 σε 12 ευρώ, δηλαδή αυξήθηκε ___ 20%.", "κατά", "στο", "από 10 σε 12 ευρώ", "Dos euros sobre diez: un 20 % más, *κατά 20%*."),
      B("Πριν από την κρίση η φτώχεια ήταν 20% και μετά 35%: αυξήθηκε ___ 35%.", "στο", "κατά", "20% και μετά 35%", "Subió quince puntos y llegó al 35 %: *στο 35%*."),
      A("Η αποχή ήταν 30% και στις τελευταίες εκλογές 40%: αυξήθηκε ___ δέκα μονάδες.", "κατά", "στις", "30% και στις τελευταίες εκλογές 40%", "De 30 a 40, diez puntos de diferencia: *κατά*.", ["μονάδες"]),
      B("Η αποχή ήταν 30% και στις τελευταίες εκλογές 40%: αυξήθηκε ___ 40%.", "στο", "κατά", "στις τελευταίες εκλογές 40%", "40 % es el resultado, no la suba: *στο 40%*."),
      A("Πλήρωνα 500 ευρώ για το σπίτι και τώρα πληρώνω 550: αυξήθηκε ___ πενήντα ευρώ.", "κατά", "στα", "500 ευρώ για το σπίτι και τώρα πληρώνω 550", "Pagás cincuenta más: la diferencia, *κατά*."),
      B("Πλήρωνα 500 ευρώ για το σπίτι και τώρα πληρώνω 550: αυξήθηκε ___ 550.", "στα", "κατά", "τώρα πληρώνω 550", "550 es lo que pagás ahora: *στα 550*."),
      A("Οι μετανάστες στο χωριό ήταν εκατό και τώρα είναι διακόσιοι: αυξήθηκαν ___ εκατό.", "κατά", "στους", "εκατό και τώρα είναι διακόσιοι", "Llegaron cien más: *κατά εκατό*. El total es doscientos."),
      B("Οι μετανάστες στο χωριό ήταν εκατό και τώρα είναι διακόσιοι: αυξήθηκαν ___ διακόσιους.", "στους", "κατά", "τώρα είναι διακόσιοι", "Doscientos es el total de ahora: *στους διακόσιους*.")
    ] }
  ];

  root.DUELLI_DATA = { DUELLI: DUELLI };
})(typeof window !== "undefined" ? window : globalThis);
