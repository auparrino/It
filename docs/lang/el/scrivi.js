/* Scrivi del griego (5.0): el texto corto de cada semana, su corrector y el
 * role-play con la IA.
 *
 * TASKS: de la 1 a la 26, un texto con destinatario y propósito, de 10 a 80
 * palabras; de la 27 a la 51, la escritura de la semana es la tarea del
 * tramo (tramo_data.js), de 120 a 200.  El corrector es docs/js/corrector.js
 * con las reglas de acá: solo lo que está mal seguro (la tilde que falta, la
 * ς del final, «σε το» por στο, el «;» de las preguntas, el género de un
 * sustantivo, θέλω sin να…); el resto lo ven LanguageTool y la IA.
 * Los modelos pasan sin una marca: tools/lib/test_corrector.js.
 */
(function (root) {
  "use strict";
  var IA = root.IA || (typeof require === "function" ? (function () { try { return require("../../js/ia.js"); } catch (e) { return null; } })() : null);
  var Corrector = root.Corrector || (typeof require === "function" ? require("../../js/corrector.js") : null);

  /* ------------------------------------------------------------ tareas */
  var TASKS = {
    1: { t: "Entrás a un café de Atenas. Escribí el diálogo: saludá, preguntá cómo está el otro, contestá, agradecé y despedite.", min: 8,
         use: [["geia", 2, "2 saludos (γεια, καλημέρα, αντίο…)"]],
         model: "Καλημέρα! Τι κάνεις; Καλά, ευχαριστώ. Εσύ; Πολύ καλά. Έναν καφέ, παρακαλώ. Ευχαριστώ! Γεια σου!" },
    2: { t: "Presentate en el grupo del curso: cómo te llamás y de dónde sos. Preguntale lo mismo a otro.", min: 10,
         use: [["frage", 2, "2 preguntas"]],
         model: "Γεια σας! Με λένε Μαρτίν και είμαι από την Αργεντινή. Είμαι στην Αθήνα. Εσένα πώς σε λένε; Από πού είσαι;" },
    3: { t: "Mandale a una amiga lo que hay en tu casa y cómo es cada cosa.", min: 15,
         use: [["arthro", 4, "4 artículos (ο, η, το)"]],
         model: "Αυτό είναι το σπίτι μου. Το τραπέζι είναι μεγάλο και η καρέκλα είναι μικρή. Η πόρτα είναι ωραία. Το παράθυρο είναι μεγάλο. Τι είναι αυτό; Είναι το κινητό μου!" },
    4: { t: "Contale a tu profesora dónde vivís, dónde trabajás, qué estudiás y qué idiomas sabés.", min: 18,
         use: [["ston", 2, "2 veces στον, στην o στο"]],
         model: "Μένω στην Αθήνα και δουλεύω στο κέντρο. Μαθαίνω ελληνικά γιατί μου αρέσει η Ελλάδα. Ξέρω ισπανικά και λίγα αγγλικά. Δεν ξέρω ιταλικά. Διαβάζω και γράφω λίγο κάθε μέρα." },
    5: { t: "Estás en un café con un amigo. Escribí lo que piden los dos, cómo lo quieren, y pedí la cuenta.", min: 20,
         use: [["akk", 1, "1 acusativo (έναν, τον, μία)"]],
         model: "Καλημέρα! Θέλω έναν καφέ με γάλα, χωρίς ζάχαρη. Ο φίλος μου θέλει μία μπίρα και ένα τοστ. Έχετε τυρόπιτα; Ωραία, μία τυρόπιτα, παρακαλώ. Τον λογαριασμό, παρακαλώ! Πόσο κάνει;" },
    6: { t: "Un turista te pregunta por mensaje cómo llegar a tu hotel desde el puerto. Explicale dónde queda y qué hay cerca.", min: 22,
         use: [["pou", 3, "3 lugares (κοντά, μακριά, δεξιά, δίπλα…)"]],
         model: "Γεια σας! Το ξενοδοχείο είναι κοντά στο λιμάνι. Η πλατεία είναι δεξιά και η τράπεζα είναι αριστερά. Το λεωφορείο πάει στο κέντρο. Η παραλία δεν είναι μακριά. Δίπλα είναι μία ταβέρνα." },
    7: { t: "Arreglá una salida con una amiga: qué día, a qué hora, dónde, y contale a qué hora te levantás ese día.", min: 25,
         use: [["ora", 2, "2 horas (στις οχτώ, στη μία…)"]],
         model: "Γεια σου, Ελένη! Το Σάββατο ξυπνάω στις δέκα. Πάμε σινεμά το απόγευμα; Η ταινία είναι στις εφτά. Περπατάμε μαζί από την πλατεία, στις έξι και μισή. Μετά πάμε στην ταβέρνα. Τι λες;" },
    8: { t: "Mandás una foto de tu familia. Contá quién es quién, cuántos años tiene cada uno y a qué se dedica.", min: 28,
         use: [["mou", 4, "4 posesivos (μου, σου, του, της…)"]],
         model: "Αυτή είναι η οικογένειά μου. Ο πατέρας μου είναι ψηλός και η μητέρα μου είναι γιατρός. Ο αδελφός μου είναι είκοσι χρονών. Η αδελφή μου είναι παντρεμένη και τα παιδιά της είναι μικρά. Ο σκύλος μας είναι δύο χρονών!" },
    9: { t: "Tu compañero de casa va al mercado. Dejale la lista con cantidades, decile qué te gusta y qué no, y cómo querés las cosas.", min: 30,
         use: [["aresei", 2, "2 veces μου αρέσει / αρέσουν"]],
         model: "Νίκο, αγοράζεις ένα κιλό ντομάτες και δύο κιλά πατάτες; Μου αρέσουν οι κόκκινες ντομάτες, όχι οι πράσινες. Θέλω και τρία λεμόνια. Δεν μου αρέσει το κρέας, αλλά μου αρέσει πολύ το ψάρι. Οι ελιές είναι ακριβές. Ευχαριστώ!" },
    10: { t: "Un amigo te pregunta cómo es un día tuyo. Contáselo de la mañana a la noche: qué hacés siempre, qué a veces y qué nunca.", min: 35,
          use: [["mai", 4, "4 verbos en -μαι (σηκώνομαι, έρχομαι…)"]],
          model: "Κάθε μέρα σηκώνομαι στις εφτά. Πλένομαι και ντύνομαι γρήγορα. Πριν από τη δουλειά πίνω πάντα έναν καφέ. Έρχομαι στο σπίτι στις έξι και κάθομαι λίγο στο μπαλκόνι. Είμαι συχνά κουρασμένος. Το βράδυ διαβάζω και κοιμάμαι στις έντεκα. Ποτέ δεν κοιμάμαι το μεσημέρι!" },
    11: { t: "Invitá a una amiga a pasar el domingo en la playa: qué querés hacer, qué tienen que llevar, qué podés hacer vos. Preguntale si puede.", min: 38,
          use: [["na", 5, "5 να + verbo (θέλω να πάω)"]],
          model: "Γεια σου, Μαρία! Την Κυριακή θέλω να πάω στην παραλία. Θέλεις να έρθεις μαζί μου; Πρέπει να πάρουμε το λεωφορείο στις εννιά. Μπορώ να φέρω φρούτα και νερό. Μπορείς να πάρεις ένα βιβλίο; Μετά μπορούμε να φάμε ψάρι στην ταβέρνα. Περιμένω μήνυμα!" },
    12: { t: "Contale a tu hermano el plan de las vacaciones: cuándo salen, dónde se quedan, qué van a hacer y qué tiempo va a hacer.", min: 42,
          use: [["tha", 5, "5 futuros con θα"]],
          model: "Λουκά, τον Ιούλιο θα πάμε στη Νάξο! Θα φύγουμε από την Αθήνα με το πλοίο στις οχτώ το πρωί. Θα μείνουμε μία εβδομάδα σε ένα μικρό ξενοδοχείο κοντά στη θάλασσα. Κάθε μέρα θα κολυμπάω. Θα κάνει ζέστη, αλλά το βράδυ θα έχει αέρα. Θα πάρεις κι εσύ τη βαλίτσα σου;" },
    13: { t: "Un amigo te pregunta cómo te fue el fin de semana. Contale adónde fuiste, con quién, qué comiste y qué viste.", min: 45,
          use: [["aor", 5, "5 verbos en aoristo (πήγα, είδα, έφαγα…)"]],
          model: "Γεια σου, Κώστα! Το Σαββατοκύριακο ήταν τέλειο. Το Σάββατο πήγα στο Ναύπλιο με δύο φίλους. Φάγαμε ψάρι κοντά στο λιμάνι και ήπιαμε ένα κρασί. Μετά είδα το κάστρο και έκανα πολλές φωτογραφίες. Την Κυριακή έμεινα στο σπίτι και διάβασα. Εσύ τι έκανες; Πήγες στη θάλασσα;" },
    14: { t: "Perdiste las llaves y las encontraste en un lugar raro. Contáselo a una amiga sin repetir «las llaves»: usá pronombres.", min: 48,
          use: [["antonymia", 5, "5 pronombres (τον, την, το, τα, μου…)"]],
          model: "Ελένη, δεν θα το πιστέψεις! Χθες έχασα τα κλειδιά μου. Τα έψαξα στην τσάντα και δεν τα βρήκα. Τα έψαξα και κάτω από το κρεβάτι, τίποτα. Πήρα τηλέφωνο τον Νίκο, αλλά δεν τα είδε. Το βράδυ άνοιξα το ψυγείο και τα βρήκα δίπλα στο γάλα! Πώς τα έβαλα εκεί; Μην το πεις στη μαμά." },
    15: { t: "Alquilaste un departamento nuevo. Describíselo a tu familia cuarto por cuarto: de quién es cada cosa y en qué fecha te mudás.", min: 50,
          use: [["geniki", 4, "4 genitivos (του, της, των…)"]],
          model: "Αγαπητοί μου, βρήκα σπίτι! Είναι στον τρίτο όροφο. Η κουζίνα είναι μικρή, αλλά το σαλόνι είναι μεγάλο. Το κρεβάτι είναι της Άννας και το τραπέζι του παππού της. Τα παράθυρα του δωματίου βλέπουν στον κήπο των γειτόνων. Η τιμή του ενοικίου δεν είναι κακή. Η μέρα της μετακόμισης είναι η πρώτη του μήνα. Σας περιμένω!" },
    16: { t: "Fue tu santo. Contale a tu primo quién te regaló qué, quién te escribió y qué le vas a prestar o devolver a cada uno.", min: 52,
          use: [["dyo", 3, "3 veces dos pronombres juntos (μου το, της τα…)"]],
          model: "Ξάδελφε, χθες ήταν η γιορτή μου! Η Σοφία μου έφερε ένα βιβλίο. Μου το έδωσε το πρωί, στη δουλειά. Ο Γιάννης έχει ένα ωραίο ποδήλατο και μου το δάνεισε για μια εβδομάδα. Θα του το δώσω πίσω την Κυριακή. Η γιαγιά μού έστειλε ένα γράμμα. Θα σου το δείξω, είναι πολύ αστείο. Εσύ πότε γιορτάζεις;" },
    17: { t: "Una amiga quiere hacer una ensalada griega y no sabe cómo. Escribile la receta con instrucciones claras y un consejo de lo que no tiene que hacer.", min: 54,
          use: [["prost", 5, "5 imperativos (κόψε, βάλε, πάρε…)"], ["min", 1, "1 μην + verbo"]],
          model: "Η σαλάτα είναι εύκολη. Πάρε τρεις ντομάτες και ένα αγγούρι. Κόψε τις ντομάτες σε μεγάλα κομμάτια. Βάλε το κρεμμύδι και τις ελιές. Μετά βάλε το τυρί από πάνω, σε ένα κομμάτι. Μην το κόψεις! Ρίξε λίγο αλάτι και πολύ λάδι. Φέρε και ψωμί για το λάδι. Δοκίμασε τη σαλάτα και πες μου. Καλή όρεξη!" },
    18: { t: "Hoy no podés ir al trabajo. Escribile a tu jefa: qué te duele, desde cuándo, qué dijo el médico, cuándo volvés, y pedile disculpas.", min: 54,
          use: [["ponos", 2, "2 cosas de salud (με πονάει, πυρετός…)"], ["na", 2, "2 να + verbo"]],
          model: "Καλημέρα σας, κυρία Παππά. Συγγνώμη, αλλά σήμερα δεν μπορώ να έρθω στη δουλειά. Με πονάει ο λαιμός μου από την Κυριακή και έχω πυρετό. Χθες το απόγευμα πήγα στον γιατρό. Μου είπε να μείνω στο κρεβάτι τρεις μέρες και να πάρω ένα χάπι τρεις φορές την ημέρα. Θα είμαι στο γραφείο την Παρασκευή. Ευχαριστώ πολύ, Μάρτα" },
    19: { t: "Tuviste un día terrible: trámites, colas, cansancio. Contáselo a un amigo, desde que te levantaste hasta que te dormiste.", min: 54,
          use: [["thika", 4, "4 aoristos en -θηκα (σηκώθηκα, κοιμήθηκα…)"]],
          model: "Τι μέρα! Σηκώθηκα αργά, ντύθηκα γρήγορα και έχασα το λεωφορείο. Πήγα στην υπηρεσία με τα πόδια και περίμενα δύο ώρες στην ουρά. Όταν έφτασα στην υπάλληλο, θυμήθηκα ότι το διαβατήριο ήταν στο σπίτι. Στενοχωρήθηκα πολύ! Κουράστηκα, βαρέθηκα και γύρισα πίσω. Το βράδυ έφαγα μια σούπα και κοιμήθηκα στις εννιά. Αύριο πάλι από την αρχή." },
    20: { t: "Una revista junta recuerdos de infancia. Contá cómo era tu casa o tu barrio cuando eras chico y qué hacían todos los días.", min: 58,
          use: [["parat", 5, "5 imperfectos (ήμουν, είχα, παίζαμε…)"]],
          model: "Όταν ήμουν παιδί, μέναμε σε ένα χωριό χωρίς σινεμά. Το σπίτι ήταν μικρό και είχε έναν μεγάλο κήπο. Κάθε απόγευμα παίζαμε στον δρόμο με τα παιδιά των γειτόνων. Η γιαγιά μας έλεγε παραμύθια και ο παππούς έπινε τον καφέ του στην αυλή. Δεν είχαμε πολλά πράγματα, αλλά δεν το ξέραμε. Τώρα ο δρόμος είναι γεμάτος αυτοκίνητα και κανείς δεν παίζει." },
    21: { t: "Contá una anécdota de un viaje que salió mal: qué estaba pasando y, de golpe, qué pasó. Y cómo terminó.", min: 60,
          use: [["parat", 2, "2 imperfectos (el fondo)"], ["aor", 3, "3 aoristos (lo que pasó)"]],
          model: "Πέρυσι ταξίδευα με το αυτοκίνητο στην Πελοπόννησο. Έβρεχε πολύ και άκουγα μουσική. Ξαφνικά το αυτοκίνητο σταμάτησε στη μέση του δρόμου. Δεν υπήρχε κανείς πουθενά. Ενώ περίμενα, ήρθε ένας παππούς με έναν γάιδαρο. Κοίταξε τη μηχανή, γέλασε και μου έδωσε ένα πορτοκάλι. Μετά πήρε τηλέφωνο τον γιο του. Σε μία ώρα έφτασα στο χωριό τους και έφαγα το καλύτερο φαγητό του ταξιδιού." },
    22: { t: "Es fin de año. Escribile a un amigo tus propósitos: qué vas a hacer todos los días, qué vas a hacer una sola vez, y qué vas a dejar.", min: 62,
          use: [["tha", 6, "6 futuros con θα"]],
          model: "Φίλε μου, φέτος θα αλλάξω! Θα περπατάω κάθε πρωί πριν από τη δουλειά και θα διαβάζω δέκα σελίδες κάθε βράδυ. Τον Μάρτιο θα γραφτώ σε ένα γυμναστήριο. Θα τρώω λιγότερα γλυκά, αλλά όχι τις Κυριακές. Όταν τελειώσω το μάθημα, θα κάνω ένα ταξίδι μόνος μου. Και θα σταματήσω να κοιτάζω το κινητό στο κρεβάτι. Θα δούμε! Εσύ τι θα κάνεις; Θα έρθεις μαζί μου στο γυμναστήριο;" },
    23: { t: "Una prima duda entre dos ciudades para estudiar. Compará las dos (precio, tamaño, clima, gente) y recomendale una.", min: 62,
          use: [["pio", 4, "4 comparativos (πιο…, καλύτερος, μεγαλύτερος)"]],
          model: "Αγαπητή Κατερίνα, η Αθήνα είναι μεγαλύτερη από τη Θεσσαλονίκη και έχει περισσότερα μουσεία. Τα ενοίκια όμως είναι πιο ακριβά και η κίνηση είναι χειρότερη. Η Θεσσαλονίκη είναι πιο ήσυχη, δίπλα στη θάλασσα, και το φαγητό της είναι το καλύτερο της Ελλάδας. Τον χειμώνα κάνει πιο κρύο, αλλά δεν πειράζει. Εγώ στη θέση σου θα πήγαινα εκεί. Είναι η πιο φοιτητική πόλη! Τι λες κι εσύ;" },
    24: { t: "En el foro del curso preguntan: «¿Es mejor vivir en un pueblo o en una ciudad?». Da tu opinión, con razones, y contestale a alguien que piensa distinto.", min: 62,
          use: [["oti", 3, "3 veces ότι, που o γιατί"]],
          model: "Νομίζω ότι η ζωή στο χωριό είναι καλύτερη για τα παιδιά. Παίζουν έξω και ξέρουν όλους τους γείτονες. Ο Πέτρος λέει ότι στο χωριό βαριέσαι, γιατί δεν υπάρχουν θέατρα. Το καταλαβαίνω, αλλά δεν συμφωνώ. Οι άνθρωποι που μένουν στην πόλη πάνε στο θέατρο δύο φορές τον χρόνο! Πιστεύω ότι το πρόβλημα είναι άλλο: στο χωριό δεν βρίσκεις εύκολα δουλειά. Γι' αυτό φεύγουν οι νέοι." },
    25: { t: "Estás harto de algo (el tránsito, el trabajo, el ruido). Quejate con un amigo, contale qué te da miedo o bronca y qué vas a hacer.", min: 62,
          use: [["mai", 5, "5 verbos en -μαι (βαριέμαι, φοβάμαι, στενοχωριέμαι…)"]],
          model: "Μαρία, βαρέθηκα! Κάθε πρωί κάθομαι μία ώρα στο λεωφορείο και στενοχωριέμαι. Φοβάμαι ότι ο διευθυντής θα θυμώσει πάλι. Στο γραφείο κουράζομαι, γιατί το τηλέφωνο χτυπάει συνέχεια. Το βράδυ έρχομαι στο σπίτι και δεν θυμάμαι τίποτα από τη μέρα. Δεν παραπονιέμαι για τα λεφτά, παραπονιέμαι για τον χρόνο. Σκέφτομαι να ζητήσω δύο μέρες από το σπίτι. Εσύ τι λες; Χρειάζομαι τη γνώμη σου." },
    26: { t: "Volviste de una semana en Grecia. Escribile una carta larga a la persona que te alojó: qué viste, a quién conociste, qué te gustó más y qué vas a hacer la próxima vez.", min: 70,
          use: [["aor", 5, "5 aoristos"], ["tha", 2, "2 futuros con θα"]],
          model: "Αγαπητή κυρία Ελένη, γύρισα στο Μπουένος Άιρες και σκέφτομαι κάθε μέρα το νησί σας. Σας ευχαριστώ για όλα! Είδα τρεις παραλίες, έφαγα το καλύτερο ψάρι της ζωής μου και γνώρισα πολύ κόσμο. Μου άρεσε πιο πολύ το μικρό λιμάνι, το πρωί, όταν έρχονταν οι βάρκες. Ο κύριος Μανόλης μου έμαθε να παίζω τάβλι, αλλά έχασα πάντα. Του χρόνου θα έρθω πάλι και θα μείνω έναν μήνα. Θα σας φέρω ένα μάτε. Με αγάπη, Λουσία" }
  };

  /* ---------------------------------------------- lo que pide cada tarea */
  var N = "(?<!\\p{L})", Z = "(?!\\p{L})";
  function r(s) { return new RegExp(N + "(?:" + s + ")" + Z, "giu"); }
  var RASGOS = {
    geia: r("γεια|γειά|καλημέρα|καλησπέρα|καληνύχτα|αντίο"), frage: /[;\u037e]/g, arthro: r("ο|η|το|οι|τα"), ston: r("στον|στην|στη|στο|στους|στις|στα"),
    akk: r("έναν|τον|την|μία|μια"), pou: r("κοντά|μακριά|δεξιά|αριστερά|δίπλα|απέναντι|ευθεία"), ora: r("στις? \\p{L}+|στη μία"),
    mou: r("μου|σου|του|της|μας|σας|τους"), aresei: r("αρέσει|αρέσουν"), mai: r("\\p{L}+(?:ομαι|άμαι|ιέμαι|ούμαι|εσαι|εται|όμαστε|ονται|ιέσαι|άσαι)|βαρέθηκα"),
    na: r("να"), tha: r("θα"), aor: r("πήγα|πήγες|πήγε|πήγαμε|είδα|είδες|είδε|είδαμε|έφαγα|φάγαμε|έφαγε|ήπια|ήπιαμε|έκανα|έκανες|έκανε|κάναμε|έμεινα|μείναμε|είπα|είπε|πήρα|πήρε|βρήκα|έδωσε|έδωσα|ήρθε|ήρθα|\\p{L}*(?:σα|σε|σαμε|ξα|ξε|ψα|ψε|θηκα|θηκε)|γνώρισα|έχασα|έφτασα"),
    antonymia: r("με|σε|τον|την|το|τους|τις|τα|μου|σου|του|της|μας|σας"), geniki: r("του|της|των"), dyo: r("(?:μου|σου|του|της|μας|σας|τους) (?:το|τον|τη|την|τα|τους|τις)"),
    prost: r("πάρε|βάλε|κόψε|φέρε|ρίξε|πες|δοκίμασε|άνοιξε|κλείσε|πήγαινε|έλα|κάνε|άφησε|πλύνε|ανακάτεψε|βράσε|φάε|δες"), min: r("μην?"),
    ponos: r("πονάει|πονάω|πυρετό|πυρετός|βήχα|βήχω|κρυολόγημα|λαιμός|κεφάλι|γιατρό|άρρωστος|άρρωστη|χάπι"), thika: r("\\p{L}+(?:θηκα|θηκε|στηκα|στηκε|θήκαμε)"),
    parat: r("ήμουν|ήσουν|ήταν|ήμασταν|είχα|είχε|είχαμε|είχαν|ήθελα|ήξερα|ξέραμε|έλεγε|έπινε|\\p{L}+(?:αμε|ούσα|ούσε|ευα|ευε|αζα|αζε|ιζα|ιζε)|έβρεχε|περίμενα|υπήρχε|έπαιζα|άκουγα"),
    pio: r("πιο|καλύτερ\\p{L}+|μεγαλύτερ\\p{L}+|μικρότερ\\p{L}+|χειρότερ\\p{L}+|περισσότερ\\p{L}+|λιγότερ\\p{L}+"), oti: r("ότι|που|γιατί")
  };

  /* ------------------------------------------------------------- reglas */
  var ES = { y: "και", pero: "αλλά", con: "με", "también": "επίσης", el: null, la: null, muy: "πολύ", porque: "γιατί", que: "που", en: "σε", de: "από", and: "και" };
  var SE = { "τον": "στον", "την": "στην", "τη": "στη", "το": "στο", "τους": "στους", "τις": "στις", "τα": "στα" };
  var MONO = /^(?:πως|που|πού|πώς|ή|η|ο|οι|τα|μια|για|γεια|πια|πιο|δυο|ποιος|ποια|ποιο|ποιοι|ποιες|ποιον|ποιους|ποιου|νιος|γιος|θειος)$/;
  var QUERER = /^(?:θέλω|θέλεις|θέλει|θέλουμε|θέλετε|θέλουν|μπορώ|μπορείς|μπορεί|μπορούμε|μπορείτε|μπορούν|πρέπει)$/;
  var SUBJ = /^(?:πάω|πας|πάει|πάμε|πάτε|πάνε|φάω|φας|φάει|φάμε|πιω|πιεις|πιει|δω|δεις|δει|δούμε|κάνω|κάνεις|κάνει|κάνουμε|έρθω|έρθεις|έρθει|έρθουμε|μάθω|μάθεις|πάρω|πάρεις|πάρει|πάρουμε|φύγω|φύγεις|φύγει|φύγουμε|μείνω|μείνεις|μείνει|βρω|βρεις|πω|πεις|γράψω|διαβάσω|αγοράσω|μιλήσω|κοιμηθώ)$/;
  function llano(w) { return String(w).normalize("NFD").replace(/\u0301/g, "").normalize("NFC"); }
  // How many syllables: the vowels, with the digraphs and the unstressed ι before a vowel as one
  function silabas(w) { return (llano(w).replace(/ου|αι|ει|οι|υι|αυ|ευ/g, "α").replace(/ι(?=[αεοωη])/g, "").match(/[αεηιουωϊϋ]/g) || []).length; }
  /* Lo que más se le escapa a un hispanohablante (5.0): el acusativo detrás de
     verbo y preposición, la concordancia con *είναι*, dónde va cada negación
     (δεν, μην), νομίζω ότι, el aoristo con «mañana» y «todos los días». */
  var ACC = { "ο": "τον", "η": "την", "οι": "τους / τις" };
  var ADJ = /^(καλ|κακ|μεγαλ|μικρ|ωραι|ομορφ|ακριβ|φτην|φθην|παλι|ευκολ|δυσκολ|ψηλ|χαμηλ|σημαντικ|ετοιμ|ησυχ|κουρασμεν|χαρουμεν|ευχαριστημεν|κλειστ|ανοιχτ|γεματ|αδει|ζεστ|κρυ|νοστιμ|αρρωστ|ελευθερ|διαφορετικ|ενδιαφερ|γνωστ|σοβαρ|ακριβο|απλ|σπανι|τελει|στεν|δυνατ|ευγενικ|πλουσι|φτωχ|χρησιμ|απαραιτητ|επικινδυν)(ος|η|α|ο|οι|ες)$/;
  var TOCA = { "ο": /^ος$/, "η": /^(?:η|α)$/, "το": /^ο$/, "οι": /^(?:οι|ες)$/, "τα": /^α$/ };
  var VA = { "ο": "ος", "η": "η", "το": "ο", "τα": "α" };
  var PRIMERA = /(?:ω|ώ)$/, NO1 = /^(?:εγώ|εδώ|κάτω|πάνω|έξω|πίσω|γύρω|λόγω|μέσω|επάνω|μακάρι|καλώ)$/;
  var ASP = { "πηγαίνω": "πάω", "τρώω": "φάω", "πίνω": "πιω", "βλέπω": "δω", "αγοράζω": "αγοράσω", "γράφω": "γράψω", "διαβάζω": "διαβάσω", "φεύγω": "φύγω", "έρχομαι": "έρθω", "παίρνω": "πάρω", "λέω": "πω", "βρίσκω": "βρω", "μένω": "μείνω", "πηγαίνουμε": "πάμε", "τρώμε": "φάμε", "βλέπουμε": "δούμε", "φεύγουμε": "φύγουμε" };
  var MANANA = /(?<!\p{L})(?:αύριο|απόψε|μεθαύριο)(?!\p{L})/iu;
  var PAST = { "πάω": "πήγα", "πηγαίνω": "πήγα", "ταξιδεύω": "ταξίδεψα", "κάνω": "έκανα", "τρώω": "έφαγα", "βλέπω": "είδα", "δουλεύω": "δούλεψα", "μένω": "έμεινα", "διαβάζω": "διάβασα", "γράφω": "έγραψα", "πίνω": "ήπια", "αγοράζω": "αγόρασα", "μιλάω": "μίλησα", "έρχομαι": "ήρθα", "φεύγω": "έφυγα", "είμαι": "ήμουν", "έχω": "είχα" };
  var IMPF = { "πήγα": "πήγαινα", "είδα": "έβλεπα", "έφαγα": "έτρωγα", "ήπια": "έπινα", "πήρα": "έπαιρνα", "διάβασα": "διάβαζα", "έγραψα": "έγραφα", "έφυγα": "έφευγα", "ήρθα": "ερχόμουν", "έμεινα": "έμενα", "έπαιξα": "έπαιζα", "πήγαμε": "πηγαίναμε", "φάγαμε": "τρώγαμε", "παίξαμε": "παίζαμε" };
  var NUM = /^(?:\d+|δέκα|δεκα\p{L}+|έντεκα|δώδεκα|είκοσι|τριάντα|σαράντα|πενήντα|εξήντα|εβδομήντα|ογδόντα|ένα|δύο|τρία|τέσσερα|πέντε|έξι|επτά|εφτά|οκτώ|οχτώ|εννέα|εννιά)$/u;
  // nouns for a man or a woman (η γιατρός, στην υπάλληλο) and words that are not only a noun
  var DOBLE = /^(?:υπάλληλο|συνάδελφο|γιατρό|δημοσιογράφο|σύζυγο|υπουργό|βουλευτή|δικηγόρο|ηθοποιό|ψυχολόγο|αρχαιολόγο|πρόεδρο|πρώτο|δεύτερο|τρίτο|τέταρτο|πέμπτο|κακό|καλό|νέο)$/;
  var HORA = /^(?:σάββατο|σαββατοκύριακο|πρωί|βράδυ|μεσημέρι|απόγευμα|καλοκαίρι|πάσχα)$/;
  function neutroOmasc(b, G) { return G[b + "ς"] === "ο" && !G[b] ? "m" : G[b] === "το" ? "n" : G[b] === "η" ? "f" : ""; }
  function reglas2(c, i, tk, w, G) {
    var t = tk[i], a = w(i), b = w(i + 1), k, x, m, art;
    // με ο Γιάννης, για η βοήθεια
    if (/^(?:με|για|από|χωρίς|προς|σε)$/.test(a) && ACC[b] && w(i + 2) && !(a === "χωρίς" && [3, 4, 5].some(function (z) { return w(i + z) === "να"; }))) {
      x = b === "η" && !/^[αεηιουωάέήίόύώκπτξψγχβμ]/.test(w(i + 2)) ? "τη" : ACC[b];
      if (a === "σε") x = "σ" + x;
      c.marca(i, 2, "caso", a === "σε" ? x : t.o + " " + x, "Detrás de una preposición va el acusativo: *" + x + "*."); return true;
    }
    if (/^(?:με|για|από)$/.test(a) && /^(?:εγώ|εσύ)$/.test(b)) { c.marca(i, 2, "pronombre", t.o + " " + (b === "εγώ" ? "εμένα" : "εσένα"), "Detrás de una preposición, la forma fuerte: *εμένα, εσένα*."); return true; }
    // βλέπω ο Νίκος: el verbo está en «yo», así que lo que sigue es el objeto
    if (/^(?:βλέπω|ξέρω|θέλω|αγαπάω|αγαπώ|ακούω|διαβάζω|παίρνω|αγοράζω|ψάχνω|βρίσκω|γνωρίζω|καταλαβαίνω|έχω|πίνω|τρώω|γράφω|κάνω|ρωτάω|βοηθάω|είδα|βρήκα|πήρα|αγόρασα|έφαγα|διάβασα|γνώρισα)$/.test(a) && (b === "ο" || b === "η") && w(i + 2) && !/^ίδι/.test(w(i + 2))) {
      c.marca(i + 1, 1, "caso", ACC[b], "Es el objeto: el artículo va en acusativo, *" + ACC[b] + "*" + (b === "ο" ? ", y el nombre pierde la *-ς*." : ".")); return true;
    }
    // στην κύριο, μια βιβλίο: el género, en acusativo
    if (/^(?:την|στην|τη|στη|μια|μία)$/.test(a) && b && !DOBLE.test(b) && !G[b] && !(tk[i + 1] || {}).cita) {
      m = neutroOmasc(b, G);
      if (m === "m") { x = { "την": "τον", "τη": "τον", "στην": "στον", "στη": "στον", "μια": "έναν", "μία": "έναν" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "ς* es masculino."); return true; }
    }
    if (/^(?:την|στην|τη|στη|μια|μία|τον|στον|έναν)$/.test(a) && G[b] === "το" && !DOBLE.test(b) && !(tk[i + 1] || {}).cita && !/^(?:μου|σου|του|της|μας|σας|τους)$/.test(b)) {
      x = { "την": "το", "τη": "το", "τον": "το", "στην": "στο", "στη": "στο", "στον": "στο", "μια": "ένα", "μία": "ένα", "έναν": "ένα" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es neutro."); return true;
    }
    if (/^(?:τον|στον|έναν)$/.test(a) && G[b] === "η" && !(tk[i + 1] || {}).cita) { x = { "τον": "την", "στον": "στην", "έναν": "μια" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es femenino."); return true; }
    // το πρόβλημα είναι μεγάλος: la concordancia con είναι
    if (/^(?:είναι|ήταν)$/.test(a)) {
      k = i - 1; if (/^(?:μου|σου|του|της|μας|σας|τους)$/.test(w(k))) k--;
      art = w(k - 1);
      x = i + 1; while (/^(?:πολύ|πιο|τόσο|λίγο|αρκετά|πάντα|πάρα|ακόμα)$/.test(w(x))) x++;
      m = ADJ.exec(llano(w(x))); if (m) m[1] = w(x).slice(0, m[1].length);
      if (TOCA[art] && w(k) && !HORA.test(w(k)) && m && !TOCA[art].test(m[2]) && (tk[k - 1].start || tk[k - 2] && (tk[k - 2].p || /^(?:ότι|αλλά|γιατί|επειδή)$/.test(w(k - 2)))) && !/^(?:που|αυτ)/.test(w(x + 1)) && (!w(x + 1) || /^(?:και|αλλά|για|στ|σε|με|από|γιατί|επειδή|ότι)/.test(w(x + 1)))) {
        c.marca(x, 1, "concordancia", VA[art] ? m[1] + (/[άέήίόύώ]/.test(m[1]) ? VA[art] : { "ος": "ός", "η": "ή", "ο": "ό", "α": "ά" }[VA[art]]) : null, "Concuerda con *" + tk[k - 1].o + " " + tk[k].o + "*."); return true;
      }
    }
    // las negaciones
    if (a === "να" && b === "δεν") { c.marca(i, 2, "negacion", t.o + " μην", "Con *να* se niega con *μην*."); return true; }
    if (/^μην?$/.test(a) && t.start && PRIMERA.test(b) && !NO1.test(b) && b.length > 2 && c.lex.forma[b]) { c.marca(i, 1, "negacion", t.cap ? "Δεν" : "δεν", "Para decir que no pasa algo, *δεν*; *μην* es para pedir que no (*μην τρέχεις*) y con *να*."); return true; }
    if (/^(?:έχω|θέλω|μπορώ|ξέρω|είμαι|πάω|κάνω|έχει|είναι)$/.test(a) && b === "δεν" && w(i + 2) && !/^(?:έχ|θέλ|μπορ|ξέρ|είν|είμ|πά|κάν|θα|το|τον|την|μου|με|σε)/.test(w(i + 2))) { c.marca(i, 2, "orden", "δεν " + t.o.toLowerCase(), "La negación va delante del verbo."); return true; }
    // νομίζω ότι
    if (/^(?:νομίζω|πιστεύω|νομίζει|πιστεύει|νομίζουμε|πιστεύουμε)$/.test(a) && b === "να") { c.marca(i, 2, "conector", t.o + " ότι", "Lo que uno cree va con *ότι* (o *πως*) y el verbo común; *να* es para lo que se quiere o se puede."); return true; }
    if (a === "αν" && b === "θα" && t.start) { c.marca(i, 2, "conector", t.o, "Detrás de *αν* (el «si» de condición) no va *θα*: *αν έχω χρόνο, θα έρθω*."); return true; }
    // la edad
    if (/^(?:είμαι|είσαι|ήμουν)$/.test(a)) {
      for (k = i + 1; k < i + 4 && NUM.test(tk[k] && (tk[k].w || tk[k].o) || ""); k++) { /* the number */ }
      if (k > i + 1 && w(k) === "χρόνια" && !/^(?:που|από|εδώ|σ)/.test(w(k + 1))) { c.marca(k, 1, "caso", "χρονών", "La edad va en genitivo: «de tantos años»."); return true; }
    }
    if (/^περιμέν/.test(a) && b === "για" && /^(?:το|τον|την|τη|τα|τους|τις|έναν|ένα|μια)$/.test(w(i + 2))) { c.marca(i, 2, "preposicion", t.o, "*Περιμένω* lleva el objeto directo, sin *για*."); return true; }
    // el aspecto: mañana es una sola vez
    if ((a === "να" || a === "θα") && ASP[b]) {
      for (x = i; x < tk.length && !(tk[x].p && /[.!;\u037e]/.test(tk[x].p)); x++) { /* the end of the sentence */ }
      for (k = i; k > 0 && !(tk[k - 1].p && /[.!;\u037e]/.test(tk[k - 1].p)); k--) { /* its start */ }
      m = String(c.text).slice(tk[k].at, tk[x] ? tk[x].at : undefined);
      if (MANANA.test(m) && !/(?<!\p{L})(?:κάθε|πάντα|συνέχεια)(?!\p{L})/iu.test(m)) { c.marca(i, 2, "aspecto", t.o + " " + ASP[b], "Una vez, mañana: el verbo corto (aoristo). *" + t.o + " " + b + "* es para lo que se repite."); return true; }
    }
    // ayer + presente o futuro; todos los días + aoristo
    if (t.start && /^(?:χθες|χτες|προχθές|προχτές|πέρυσι|πέρσι)$/.test(a)) {
      if (b === "θα" && /^(?:πάω|κάνω|φάω|δω|έρθω|μείνω|πάμε|κάνουμε|δούμε)$/.test(w(i + 2))) { c.marca(i + 1, 2, "tiempo", null, "*" + t.o + "* pide pasado, no futuro."); return true; }
      if (PAST[b]) { c.marca(i + 1, 1, "tiempo", PAST[b], "*" + t.o + "* pide pasado."); return true; }
    }
    if (t.start && a === "κάθε" && b && IMPF[w(i + 2)]) { c.marca(i + 2, 1, "aspecto", IMPF[w(i + 2)], "Lo que pasaba todos los días va en imperfecto."); return true; }
    return false;
  }
  function trato(c, tk, w) {
    if (!/(?<!\p{L})(?:Αγαπητέ κύριε|Αγαπητή κυρία|Αξιότιμ\p{L}+)/u.test(c.text)) return;
    for (var i = 0; i < tk.length; i++) if (/^(?:σου|εσύ|εσένα|σε)$/.test(w(i)) && (w(i) !== "σε" || /^(?:ευχαριστώ|παρακαλώ|ενημερώνω|ρωτήσω)$/.test(w(i + 1))) && !/^[«„]/.test(c.text.charAt(tk[i].at - 1))) {
      c.marca(i, 1, "registro", { "εσύ": "εσείς", "εσένα": "εσάς" }[w(i)] || "σας", "Una carta formal va de *εσείς* hasta el final."); return;
    }
  }
  function reglas(c) {
    var tk = c.toks, G = c.lex.generos || {}, w = function (i) { return tk[i] && tk[i].w || ""; };
    trato(c, tk, w);
    for (var i = 0; i < tk.length; i++) {
      var t = tk[i], a = w(i), b = w(i + 1);
      if (!a) { if (t.p === "?") c.marca(i, 1, "puntuacion", ";", "En griego se pregunta con punto y coma."); continue; }
      if (/^\d/.test(a)) {
        if (/^(?:είμαι|είσαι|είναι|ήμουν|ήταν)$/.test(w(i - 1)) && b === "χρόνια") c.marca(i + 1, 1, "caso", "χρονών", "La edad va en genitivo: «de tantos años».");
        continue;
      }
      if (/^[a-záéíóúñ]+$/i.test(a)) { if (Object.prototype.hasOwnProperty.call(ES, a) && !t.cap) c.marca(i, 1, "espanol", ES[a], "Es castellano."); continue; }
      if (/[α-ωά-ώ]/.test(a) && /[a-z]/.test(a)) { c.marca(i, 1, "ortografia", null, "Hay una letra latina entre las griegas."); continue; }
      if (/σ$/.test(t.o) && a.length > 1 && !/['’]/.test(String(c.text).charAt(t.at + t.len))) { c.marca(i, 1, "ortografia", t.o.slice(0, -1) + "ς", "Al final de la palabra, la sigma es *ς*."); continue; }
      if (/ς./.test(t.o)) { c.marca(i, 1, "ortografia", t.o.replace(/ς(?=.)/g, "σ"), "La *ς* va solo al final; en el medio, *σ*."); continue; }
      if (reglas2(c, i, tk, w, G)) continue;
      // la tilde
      if (t.o !== t.o.toUpperCase() && !/[άέήίόύώΐΰ]/.test(a) && !/['’]/.test(String(c.text).charAt(t.at + t.len)) && !(a.length <= 3 && String(c.text).charAt(t.at + t.len) === ".") && !MONO.test(a)) {
        var con = Object.keys(c.lex.baja[a] || {});
        if (!c.lex.forma[a] && (con.length || silabas(a) >= 2)) {
          var bien = con.length ? con[0] : null;
          if (bien && t.cap) bien = bien.charAt(0).toUpperCase() + bien.slice(1);
          c.marca(i, 1, "tono", bien, "Toda palabra de dos sílabas o más lleva su tilde."); continue;
        }
      }
      if (a === "σε" && SE[b]) { c.marca(i, 2, "contraccion", (t.cap ? "Σ" : "σ") + SE[b].slice(1), "*Σε* y el artículo se pegan: *" + SE[b] + "*."); continue; }
      // la ν de την, στην delante de vocal, κ, π, τ
      if ((a === "τη" || a === "στη") && /^[αεηιουωάέήίόύώκπτξψ]/.test(b) && tk[i + 1].o && !/^(?:που)$/.test(b)) {
        c.marca(i, 2, "ny", t.o + "ν " + tk[i + 1].o, "Delante de vocal y de *κ, π, τ, ξ, ψ*, la *-ν* se queda."); continue;
      }
      if (QUERER.test(a) && SUBJ.test(b)) { c.marca(i, 2, "na", t.o.toLowerCase() + " να " + b, "Entre los dos verbos va *να*: el griego no tiene infinitivo."); continue; }
      if (a === "αρέσει" && /^(?:τα|οι|αυτά|αυτοί|αυτές)$/.test(b)) { c.marca(i, 1, "concordancia", "αρέσουν", "Lo que gusta es plural: *αρέσουν*."); continue; }
      if (a === "δε" && /^[αεηιουωάέήίόύώ]/.test(b)) { c.marca(i, 1, "ny", t.cap ? "Δεν" : "δεν", "Delante de vocal, *δεν*."); continue; }
      // el artículo y el género, en nominativo singular
      if ((a === "ο" || a === "η" || a === "το") && G[b] && G[b] !== a && !tk[i + 1].cita && !(a === "η" && /ος$|ης$|ής$|ας$/.test(b)) && !(tk[i - 1] && tk[i - 1].w === "και" && a === "το") && !(a === "το" && /^(?:μου|σου|του|της|μας|σας|τους|θα|να|δεν|μην)$/.test(w(i - 1)))) {
        var A = { "ο": "Ο", "η": "Η", "το": "Το" };
        c.marca(i, 2, "genero", (t.cap ? A[G[b]] : G[b]) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es " + (G[b] === "ο" ? "masculino" : G[b] === "η" ? "femenino" : "neutro") + "."); continue;
      }
    }
  }

  var AI_TYPES = {
    genero: "género del sustantivo (ο, η, το)", articulo: "artículo (forma, falta o sobra)",
    caso: "caso (nominativo, acusativo, genitivo)", concordancia: "concordancia del adjetivo",
    plural: "plural del sustantivo", orden: "orden de las palabras",
    preposicion: "preposición (σε, από, με, για)", pronombre: "pronombre (με, σε, τον; μου, σου, του)",
    conjugacion: "conjugación (persona o número)", tiempo: "tiempo verbal (presente, aoristo, futuro)",
    aspecto: "aspecto (tema del presente o del aoristo después de να y θα)",
    negacion: "negación (δεν / μην)", tilde: "acento escrito (τόνος)", ortografia: "ortografía (η/ι/υ/ει/οι, ο/ω, αι/ε)",
    espanol: "palabra o construcción del castellano", falso_amigo: "falso amigo", lexico: "palabra equivocada",
    registro: "registro (εσύ / εσείς)", faltante: "falta una palabra", sobrante: "sobra una palabra",
    estilo: "correcto pero poco natural (sugerencia, no error)"
  };

  // The tenses the learner knows, by level (the Greek course has no conjugator yet).
  function tensesOf(ctx) {
    if (ctx && ctx.tenses) return ctx.tenses;
    var lv = (ctx && ctx.level) || "A1";
    return lv === "A1" ? "presente y, si hace falta, θα o να con verbos muy frecuentes" :
           lv === "A2" ? "presente, aoristo, futuro con θα y να + subjuntivo" :
           lv === "B1" ? "presente, aoristo, imperfecto, futuro, να + subjuntivo e imperativo" :
           "todos los tiempos y la voz medio-pasiva";
  }
  function wordsOf(ctx) {
    var w = (ctx && ctx.words) || [];
    return w.length ? " El alumno conoce, entre otras, estas palabras: " + w.slice(0, 100).join(", ") + "." : "";
  }

  // Greek first: the vocabulary list is a preference, never a reason to write broken Greek.
  var DEUTSCH_ZUERST = "Tu griego tiene que ser SIEMPRE correcto y natural, griego moderno estándar (dimotikí), en alfabeto griego y con sistema monotónico: " +
    "cada palabra de dos o más sílabas con su acento, género, caso y concordancia bien, «εσείς» si la situación es formal y «εσύ» si es entre amigos, " +
    "y el signo de pregunta griego (;). Nunca escribas griego con letras latinas. " +
    "Preferí palabras simples y frecuentes y oraciones cortas, pero nunca sacrifiques la gramática ni el sentido.";

  /* ------------------------------------------------------------ el role-play
     Role-play with a goal (Wang et al. 2025; Dugan et al. 2026): hard,
     measurable rules instead of a persona; one recast and at most one note
     per turn. */
  function parlaScenarioPrompt(ctx) {
    return "Diseñá un role-play breve en griego para un hispanohablante rioplatense de nivel " + ctx.level + " (semana " + ctx.week +
      " de 52). Función de la semana: «" + ctx.fare + "». Tema: «" + ctx.tema + "». La situación pasa en Grecia " +
      "(un kafeneío, el puerto, el ferry a una isla, una taberna, el mercado, el períptero, una casa de familia…).\n" +
      "Reglas: el alumno tiene que conseguir TRES objetivos comunicativos concretos y verificables hablando con vos. " +
      "Vos hacés un personaje con un rol claro (mozo de la taberna, vecina, dueño del hotel, empleada del puerto…), no un profesor. Frases de máximo " + ctx.maxWords + " palabras. " +
      "Usá solo estos tiempos verbales: " + tensesOf(ctx) + ". " + DEUTSCH_ZUERST + wordsOf(ctx) + "\n" +
      "Respondé SOLO con JSON, con estos nombres de campo tal cual (sin traducirlos ni envolverlos en otro objeto): {\"titolo\": \"título corto en griego\", \"ruolo_ia\": \"quién sos, en griego\", " +
      "\"situazione_es\": \"la situación explicada al alumno en castellano, 2 oraciones\", " +
      "\"obiettivi\": [\"objetivo 1 en castellano\", \"objetivo 2\", \"objetivo 3\"], " +
      "\"apertura\": \"tu primera frase en griego, en personaje\", \"parole_utili\": [\"6 palabras o expresiones griegas útiles, los sustantivos con artículo\"]}";
  }
  function parlaTurnPrompt(scen, history, userText, ctx, done) {
    var pending = scen.obiettivi.map(function (o, i) { return (done || []).indexOf(i + 1) < 0 ? (i + 1) + ") " + o : null; }).filter(Boolean);
    return "Seguís un role-play en griego con un alumno hispanohablante de nivel " + ctx.level + ". Tu personaje: " + scen.ruolo_ia +
      ". Situación: " + String(scen.situazione_es || "").replace(/\.\s*$/, "") + ". Objetivos del alumno: " + scen.obiettivi.map(function (o, i) { return (i + 1) + ") " + o; }).join(" ") +
      (pending.length ? ". Todavía le faltan: " + pending.join(" ") : "") + "\n" +
      "Cómo conversar: respondé primero a lo que el alumno acaba de decir o preguntar (si te pregunta algo, contestalo en personaje, con un dato concreto); " +
      "no repitas lo que ya dijiste antes; mantené el hilo de la situación; terminá con UNA pregunta simple que lo acerque a un objetivo pendiente. " +
      "Si el alumno escribe algo raro, en castellano o fuera de tema, reaccioná con naturalidad en griego y volvé a la situación.\n" +
      "Reglas: en personaje, en griego, máximo " + ctx.maxWords + " palabras, solo estos tiempos: " + tensesOf(ctx) + ". " + DEUTSCH_ZUERST + wordsOf(ctx) + "\n" +
      "No corrijas dentro del diálogo. En \"recast\" dá la frase del alumno corregida con el cambio mínimo (o \"\" si estaba bien): fijate en el género y el artículo, " +
      "el caso (nominativo o acusativo), la terminación del verbo, los acentos y las palabras del castellano. Si el alumno escribió con letras latinas, pasalo a alfabeto griego. " +
      "En \"nota_es\", UNA observación breve en castellano sobre el error más importante (o vacío); no inventes reglas.\n" +
      "Objetivos: un objetivo está cumplido si el alumno lo logró de forma comprensible, aunque sea con errores.\n" +
      "Conversación hasta ahora:\n" + history.map(function (h) { return (h[0] === "ia" ? "Personaje: " : "Alumno: ") + h[1]; }).join("\n") +
      "\nAlumno: " + userText + "\n\n" +
      "Respondé SOLO con JSON: {\"risposta\": \"tu turno en griego\", \"recast\": \"la frase del alumno corregida, o \\\"\\\" si estaba bien\", " +
      "\"nota_es\": \"una observación o vacío\", \"obiettivi_raggiunti\": [números de TODOS los objetivos cumplidos por el alumno hasta ahora], \"fine\": true si los tres objetivos están cumplidos}";
  }
  // Only the hard words, by simpler synonyms: the sentence stays Greek.
  function parlaRewritePrompt(reply, miss) {
    return "Ξαναγράψε αυτή την πρόταση σε απλά ελληνικά και αντικατάστησε μόνο αυτές τις δύσκολες λέξεις με πιο συχνά συνώνυμα: " + miss.join(", ") +
      ". Ίδιο νόημα, ολόκληρη και γραμματικά σωστή πρόταση (γένος, πτώση, τόνοι), το πολύ 25 λέξεις. " +
      "Πρόταση: «" + reply + "». Απάντησε ΜΟΝΟ με JSON: {\"risposta\": \"...\"}";
  }
  function parlaReviewPrompt(scen, history) {
    var mine = history.map(function (h, i) { return h[0] === "me" ? i : -1; }).filter(function (i) { return i >= 0; });
    return "Sos profesor de griego. Un alumno hispanohablante escribió estas frases en un role-play (situación: " + scen.situazione_es + ").\n" +
      "Conversación:\n" + history.map(function (h, i) { return (h[0] === "ia" ? "Personaje: " : "Alumno [" + i + "]: ") + h[1]; }).join("\n") + "\n\n" +
      "Revisá cada frase del alumno. Corrección mínima: cambiá solo lo que está mal, no reescribas lo que ya es correcto. Mirá el género y el artículo, " +
      "el caso, las terminaciones del verbo, el aspecto después de να y θα, los acentos " +
      "y el castellano metido. Lo coloquial correcto (μιλάω / μιλώ, τι κάνεις;) no es error. Un acento que falta es error de tipo «tilde». Si la frase está bien, \"ok\": true. No inventes reglas.\n" +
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
    return "Sos profesor de griego. Un alumno hispanohablante hace un role-play escrito. Situación: " + String(scen.situazione_es || "") + "\n" +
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
    TASKS: TASKS, AI_TYPES: AI_TYPES, lengua: "griego moderno", lt: "el-GR", letras: "a-z", palabra: "[\\u0370-\\u037d\\u037f-\\u0386\\u0388-\\u03ffA-Za-z\\u00c0-\\u00ff]+", rasgos: RASGOS, reglas: reglas, llano: llano,
    mira: "tildes, casos, género, concordancia, aspecto del verbo (aoristo o imperfecto), θα y να, pronombres y su lugar, voz en -μαι, preposiciones, léxico, castellano metido",
    // the gender of the nouns taught with their article («η γυναίκα»)
    aprende: function (d, LEX) {
      LEX.generos = {};
      (d.weeks || []).forEach(function (x) { (x.vocab || []).concat(x.mas || []).forEach(function (v) {
        var m = /^(ο|η|το) (\S+)$/.exec(String(v[0]).toLowerCase()), n = m && m[2];
        if (n) LEX.generos[n] = LEX.generos[n] && LEX.generos[n] !== m[1] ? null : m[1];
      }); });
    }
  });

  var api = { TASKS: TASKS, AI_TYPES: AI_TYPES, llm: llm,
              parlaStart: parlaStart, parlaTurn: parlaTurn, parlaRewrite: parlaRewrite, parlaReview: parlaReview, parlaGoals: parlaGoals,
              parlaScenarioPrompt: parlaScenarioPrompt, parlaTurnPrompt: parlaTurnPrompt, parlaTurnChat: parlaTurnChat,
              parlaRewritePrompt: parlaRewritePrompt, parlaReviewPrompt: parlaReviewPrompt, parlaGoalsPrompt: parlaGoalsPrompt };
  Object.keys(C).forEach(function (k) { if (!(k in api)) api[k] = C[k]; });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Scrivi = api;
})(typeof window !== "undefined" ? window : globalThis);
