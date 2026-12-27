/* Scrivi del griego (5.0): el texto corto de cada semana, su corrector y el
 * role-play con la IA.
 *
 * TASKS: de la 1 a la 26, un texto con destinatario y propósito, de 10 a 80
 * palabras; de la 27 a la 51, la escritura de la semana es la tarea del
 * tramo (tramo_data.js), de 120 a 200.  El corrector es docs/js/corrector.js
 * con las reglas de acá: solo lo que está mal seguro (la tilde que falta, sobra
 * o está en otra sílaba, la palabra que suena igual y se escribe con otra
 * letra, el artículo, el nombre y el adjetivo que no coinciden, el verbo con la
 * persona de otro, qué va detrás de να, θα, δεν y μην, dónde va μου y το, las
 * horas y las fechas…); el resto lo ven LanguageTool y la IA.  Las formas de
 * los nombres y de los verbos salen del vocabulario y de las fichas (formas()).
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
  // «Τον βλέπω» is a pronoun, «τον δρόμο» an article: what tells is the verb that comes after.
  var FIN_VERBO = /(?:ω|ώ|εις|είς|ει|εί|άς|άει|άμε|ουμε|ούμε|ετε|είτε|άτε|ουν|ούν|άνε|ομαι|άμαι|εται|άται|ονται)$/;
  var CLITICO = /^(?:με|σε|τον|την|τη|το|τους|τις|τα|μου|σου|του|της|μας|σας)$/;
  var ORDEN = /^(?:πάρε|βάλε|κόψε|φέρε|ρίξε|πες|δοκίμασε|άνοιξε|κλείσε|πήγαινε|έλα|κάνε|άφησε|πλύνε|ανακάτεψε|βράσε|φάε|δες|δώσε|γράψε|στείλε|περίμενε|μείνε|πιες|φύγε|σταμάτα|σταμάτησε|κοίτα|κοίταξε|άκου|άκουσε|μίλα|μίλησε|τηγάνισε|ζέστανε|σέρβιρε|σερβίρισε|πρόσθεσε|καθάρισε|ρώτα|ρώτησε|ξεκίνα|κράτα|κράτησε|δείξε|βγες|μπες|κατέβα|ανέβα|στρίψε|πέρασε|πλήρωσε|αγόρασε|διάβασε|φτιάξε|χτύπα|χτύπησε|λιώσε|σκέπασε|ψήσε|στρώσε|βάψε|πάτα|πάτησε|φρόντισε|ετοίμασε|ξέχασε|θυμήσου|σήκω|κάτσε|κάθισε|τηλεφώνησε|βοήθησε|τρίψε|ξεφλούδισε|αλάτισε|σβήσε|άσε|βάλτε|πάρτε|φέρτε|κάντε|πείτε|ελάτε|πηγαίνετε|δείτε|φάτε|πιείτε|αφήστε|δώστε|γράψτε|στείλτε|περιμένετε|μείνετε|\p{L}+(?:ήστε|ίστε|άστε|ώστε|ύστε|έστε|ξτε|ψτε))$/u;
  function ordenes(text, tk) {
    return tk.filter(function (t, i) {
      if (!t.w || !ORDEN.test(t.w) || /(?:μαστε|είστε|σαστε|κάθεστε)$/.test(t.w)) return false;
      var p = tk[i - 1] && tk[i - 1].w || "";
      // «ο Νίκος αγόρασε», «θα δώσετε»: somebody did it, or will
      return !/^(?:θα|να|δεν|δε|μη|μην|ο|η|το|που|αν|όταν|τον|την|τα|μου|σου|του|της|μας|σας|τους|ποιος)$/.test(p) && (t.start || !!(tk[i - 1] && tk[i - 1].p) || /^(?:και|μετά|ύστερα|τώρα|πρώτα|τέλος|λοιπόν|αλλά|έπειτα|κι|στο|παρακαλώ|δεξιά|αριστερά|ευθεία)$/.test(p) || t.w.length < 6);
    }).length;
  }
  function pronombres(text, tk) {
    var n = 0;
    tk.forEach(function (t, i) {
      if (!t.w || !CLITICO.test(t.w)) return;
      var j = i + 1; while (tk[j] && tk[j].w && CLITICO.test(tk[j].w) && j < i + 3) j++;
      var v = tk[j] && tk[j].w || "", p = tk[i - 1] && tk[i - 1].w || "", q = tk[i - 2] && tk[i - 2].w || "";
      if (ORDEN.test(p) || (CLITICO.test(p) && ORDEN.test(q))) { if (!/^(?:το|τα|τον|την|τις|τους|με|σε)$/.test(t.w) || !tk[i + 1] || tk[i + 1].p || /^(?:και|στο|στη|στην|σε|με|για|από|μου|μας)$/.test(tk[i + 1].w || "")) n++; return; }
      if (!v) return;
      var firme = /^(?:θα|να|δεν|δε|μη|μην|ας)$/.test(p) || /^(?:μου|σου|του|της|μας|σας|τους)$/.test(p) && /^(?:τον|την|τη|το|τους|τις|τα)$/.test(t.w) && !!tk[j + 1];
      if (FIN_VERBO.test(v) && !/^(?:κάτω|πάνω|έξω|πίσω|γύρω|εδώ|εγώ|οκτώ|οχτώ|εκεί)$/.test(v) && (firme || !(t.w === "τις" && /εις$/.test(v)))) { n++; return; }
      var pasado = [RASGOS.aor, RASGOS.parat, RASGOS.thika].some(function (re) { re.lastIndex = 0; return re.test(v); });
      if (pasado || (firme && !/^(?:με|σε)$/.test(t.w)) || /^(?:έ|ή|εί)\p{L}*(?:α|ες|ε|αν)$/u.test(v)) n++;
    });
    return n;
  }
  var RASGOS = {
    geia: r("γεια|γειά|καλημέρα|καλησπέρα|καληνύχτα|αντίο|τα λέμε|φιλιά|φιλάκια|χαιρετισμούς|χαίρετε|χαίρετ[εα]"), frage: /[;\u037e]/g, arthro: r("ο|η|το|οι|τα"), ston: r("στον|στην|στη|στο|στους|στις|στα"),
    akk: r("έναν|τον|την|μία|μια"), pou: r("κοντά|μακριά|δεξιά|αριστερά|δίπλα|απέναντι|ευθεία"), ora: r("στις? (?:\\p{L}+|\\d+)|στη μία"),
    mou: r("μου|σου|του|της|μας|σας|τους"), aresei: r("αρέσει|αρέσουν"), mai: r("\\p{L}+(?:ομαι|άμαι|ιέμαι|ούμαι|εσαι|εται|όμαστε|ονται|ιέσαι|άσαι)|βαρέθηκα"),
    na: r("να"), tha: r("θα"), aor: r("πήγα|πήγες|πήγε|πήγαμε|είδα|είδες|είδε|είδαμε|έφαγα|φάγαμε|έφαγε|ήπια|ήπιαμε|έκανα|έκανες|έκανε|κάναμε|έμεινα|μείναμε|είπα|είπε|πήρα|πήρε|βρήκα|έδωσε|έδωσα|ήρθε|ήρθα|\\p{L}*(?:σα|σε|σαμε|ξα|ξε|ψα|ψε|θηκα|θηκε)|γνώρισα|έχασα|έφτασα"),
    antonymia: pronombres, geniki: r("του|της|των"), dyo: r("(?:μου|σου|του|της|μας|σας|τους) (?:το|τον|τη|την|τα|τους|τις)"),
    prost: ordenes, min: r("μην?"),
    ponos: r("πονάει|πονάω|πυρετό|πυρετός|βήχα|βήχω|κρυολόγημα|λαιμός|κεφάλι|γιατρό|άρρωστος|άρρωστη|χάπι"), thika: r("\\p{L}+(?:[θστχφ]τηκ|θηκ)(?:α|ες|ε|αν)|\\p{L}+(?:θήκ|τήκ)(?:αμε|ατε)|\\p{L}+[εύ]τηκ(?:α|ες|ε|αν)"),
    parat: r("ήμουν|ήσουν|ήταν|ήμασταν|είχα|είχε|είχαμε|είχαν|ήθελα|ήξερα|ξέραμε|ήσασταν|είχες|είχατε|ήθελες?|ήθελαν|θέλαμε|ήξερες?|ήξεραν|έ(?:λεγ|πιν|μεν|τρωγ|καν|γραφ|βλεπ|φευγ|βγαιν|παιζ|πεφτ|πλεν|φερν|τρεχ|βρεχ|στελν)(?:α|ες|ε|αν)|πήγαιν(?:α|ες|ε|αν)|(?:παίζ|μέν|τρώγ|πίν|βλέπ|κάν|λέγ|γράφ|ακούγ|φεύγ|είχ|περιμέν|πηγαίν|μαθαίν|βγαίν|δουλεύ|διαβάζ|αγοράζ|γυρίζ|μαγειρεύ|χορεύ|ταξιδεύ)αμε|\\p{L}+(?:ούσαμε|ούσα|ούσες|ούσε|ούσαν|ευα|ευες|ευε|ευαν|αζα|αζες|αζε|αζαν|ιζα|ιζες|ιζε|ιζαν|αινα|αινε|αιναν|ωνα|ωνε|ωναν|όμουν|όσουν|όταν|όμασταν|ονταν|ιόταν)|έβρεχε|περίμεν(?:α|ες|ε|αν)|υπήρχε|έπαιζα|άκουγα"),
    pio: r("πιο|καλύτερ\\p{L}+|μεγαλύτερ\\p{L}+|μικρότερ\\p{L}+|χειρότερ\\p{L}+|περισσότερ\\p{L}+|λιγότερ\\p{L}+"), oti: r("ότι|που|γιατί")
  };

  /* ------------------------------------------------------------- reglas */
  var ES = { y: "και", pero: "αλλά", con: "με", "también": "επίσης", el: null, la: null, muy: "πολύ", porque: "γιατί", que: "που", en: "σε", de: "από", and: "και" };
  var SE = { "τον": "στον", "την": "στην", "τη": "στη", "το": "στο", "τους": "στους", "τις": "στις", "τα": "στα" };
  var MONO = /^(?:πως|που|πού|πώς|ή|η|ο|οι|τα|μια|για|γεια|πια|πιο|δυο|ποιος|ποια|ποιο|ποιοι|ποιες|ποιον|ποιους|ποιου|ποιας|ποιων|ποιοι|νιος|νιοι|γιος|γιοι|γιους|θειος|θειες|θειας)$/;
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
  var ASP = { "πηγαίνω": "πάω", "τρώω": "φάω", "πίνω": "πιω", "βλέπω": "δω", "αγοράζω": "αγοράσω", "γράφω": "γράψω", "διαβάζω": "διαβάσω", "φεύγω": "φύγω", "έρχομαι": "έρθω", "παίρνω": "πάρω", "λέω": "πω", "βρίσκω": "βρω", "μένω": "μείνω", "πηγαίνουμε": "πάμε", "τρώμε": "φάμε", "βλέπουμε": "δούμε", "φεύγουμε": "φύγουμε",
              "πληρώνω": "πληρώσω", "στέλνω": "στείλω", "δίνω": "δώσω", "φέρνω": "φέρω", "τηλεφωνώ": "τηλεφωνήσω", "σηκώνομαι": "σηκωθώ", "κλείνω": "κλείσω", "ανοίγω": "ανοίξω", "τελειώνω": "τελειώσω", "αρχίζω": "αρχίσω", "αγοράζουμε": "αγοράσουμε", "παίρνουμε": "πάρουμε", "έρχεσαι": "έρθεις", "έρχεται": "έρθει", "παίρνεις": "πάρεις", "παίρνει": "πάρει" };
  var MANANA = /(?<!\p{L})(?:αύριο|απόψε|μεθαύριο)(?!\p{L})/iu;
  var PAST = { "πάω": "πήγα", "πηγαίνω": "πήγα", "ταξιδεύω": "ταξίδεψα", "κάνω": "έκανα", "τρώω": "έφαγα", "βλέπω": "είδα", "δουλεύω": "δούλεψα", "μένω": "έμεινα", "διαβάζω": "διάβασα", "γράφω": "έγραψα", "πίνω": "ήπια", "αγοράζω": "αγόρασα", "μιλάω": "μίλησα", "έρχομαι": "ήρθα", "φεύγω": "έφυγα", "είμαι": "ήμουν", "έχω": "είχα" };
  var IMPF = { "πήγα": "πήγαινα", "είδα": "έβλεπα", "έφαγα": "έτρωγα", "ήπια": "έπινα", "πήρα": "έπαιρνα", "διάβασα": "διάβαζα", "έγραψα": "έγραφα", "έφυγα": "έφευγα", "ήρθα": "ερχόμουν", "έμεινα": "έμενα", "έπαιξα": "έπαιζα", "πήγαμε": "πηγαίναμε", "φάγαμε": "τρώγαμε", "παίξαμε": "παίζαμε" };
  var NUM = /^(?:\d+|δέκα|δεκα\p{L}+|έντεκα|δώδεκα|είκοσι|τριάντα|σαράντα|πενήντα|εξήντα|εβδομήντα|ογδόντα|ένα|δύο|τρία|τέσσερα|πέντε|έξι|επτά|εφτά|οκτώ|οχτώ|εννέα|εννιά)$/u;
  // nouns for a man or a woman (η γιατρός, στην υπάλληλο) and words that are not only a noun
  var DOBLE = /^(?:υπάλληλο|συνάδελφο|γιατρό|δημοσιογράφο|σύζυγο|υπουργό|βουλευτή|δικηγόρο|ηθοποιό|ψυχολόγο|αρχαιολόγο|πρόεδρο|πρώτο|δεύτερο|τρίτο|τέταρτο|πέμπτο|κακό|καλό|νέο)$/;
  var HORA = /^(?:σάββατο|σαββατοκύριακο|πρωί|βράδυ|μεσημέρι|απόγευμα|καλοκαίρι|πάσχα)$/;
  function neutroOmasc(b, G) { return G[b + "ς"] === "ο" && !G[b] ? "m" : G[b] === "το" ? "n" : G[b] === "η" ? "f" : ""; }
  // no es seguro el género: detrás de un número (22ο λεπτό), un nombre propio que el curso no da (η Μήλος), una
  // palabra que también es adjetivo (τον μυστικό κώδικα, στη λάθος αποβάθρα) o alguien que puede ser él o ella
  function duda(c, i, tk, w) {
    var L = c.lex, n = w(i + 1), src = String(c.text), z = tk[i + 1] || {}, u = w(i + 2);
    return /\d/.test(src.charAt(tk[i].at - 1)) || !unidas(src, tk, i + 1) || (z.cap && !(L.PROPIO || {})[n] && !(L.PROPIO || {})[n + "ς"]) || GENTE.test(n) || GENTE.test(n + "ς") || DOBLE2.test(n) ||
      (u && unidas(src, tk, i + 2) && (n === "λάθος" || (/(?:[ικρνλτ][όή]|[ιρνλτ]ο)$/.test(n) && ((L.N || {})[u] || !conoce(L, u)))));
  }
  function reglas2(c, i, tk, w, G) {
    var t = tk[i], a = w(i), b = w(i + 1), k, x, m, art;
    // με ο Γιάννης, για η βοήθεια
    if (/^(?:με|για|από|χωρίς|προς|σε)$/.test(a) && ACC[b] && w(i + 2) && !(a === "χωρίς" && [3, 4, 5].some(function (z) { return w(i + z) === "να"; }))) {
      x = b === "η" && !/^[αεηιουωάέήίόύώκπτξψγχβμ]/.test(w(i + 2)) ? "τη" : ACC[b];
      if (a === "σε") x = "σ" + x;
      c.marca(i, 2, "caso", a === "σε" ? x : t.o + " " + x, "Detrás de *" + a + "* el artículo cambia: *" + x + "*" + (b === "ο" ? ", y el nombre pierde la *-ς*." : ".")); return true;
    }
    if (/^(?:με|για|από)$/.test(a) && /^(?:εγώ|εσύ)$/.test(b)) { c.marca(i, 2, "pronombre", t.o + " " + (b === "εγώ" ? "εμένα" : "εσένα"), "Detrás de *" + a + "* «yo» y «vos» cambian, como en «para mí»: *εμένα, εσένα*."); return true; }
    // βλέπω ο Νίκος: el verbo está en «yo», así que lo que sigue es el objeto
    if (/^(?:βλέπω|ξέρω|θέλω|αγαπάω|αγαπώ|ακούω|διαβάζω|παίρνω|αγοράζω|ψάχνω|βρίσκω|γνωρίζω|καταλαβαίνω|έχω|πίνω|τρώω|γράφω|κάνω|ρωτάω|βοηθάω|είδα|βρήκα|πήρα|αγόρασα|έφαγα|διάβασα|γνώρισα)$/.test(a) && (b === "ο" || b === "η") && w(i + 2) && !/^ίδι/.test(w(i + 2)) && !tk.slice(i + 3, i + 9).some(function (q) { return /^(?:να|που|τι|πώς|πού)$/.test(q.w || ""); })) {
      c.marca(i + 1, 1, "caso", b === "η" && !/^[αεηιουωάέήίόύώκπτξψγχβμ]/.test(w(i + 2)) ? "τη" : ACC[b], "No hace la acción, la recibe: el artículo es *" + (b === "η" && !/^[αεηιουωάέήίόύώκπτξψγχβμ]/.test(w(i + 2)) ? "τη" : ACC[b]) + "*" + (b === "ο" ? ", y el nombre pierde la *-ς*." : ".")); return true;
    }
    // στην κύριο, μια βιβλίο: el género, en acusativo
    if (/^(?:την|στην|τη|στη|μια|μία)$/.test(a) && b && !DOBLE.test(b) && !G[b] && !duda(c, i, tk, w)) {
      m = neutroOmasc(b, G);
      if (m === "m") { x = { "την": "τον", "τη": "τον", "στην": "στον", "στη": "στον", "μια": "έναν", "μία": "έναν" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "ς* es masculino: *ο " + tk[i + 1].o + "ς*."); return true; }
    }
    if (/^(?:την|στην|τη|στη|μια|μία|τον|στον|έναν)$/.test(a) && G[b] === "το" && !DOBLE.test(b) && !duda(c, i, tk, w) && !/^(?:μου|σου|του|της|μας|σας|τους)$/.test(b)) {
      x = { "την": "το", "τη": "το", "τον": "το", "στην": "στο", "στη": "στο", "στον": "στο", "μια": "ένα", "μία": "ένα", "έναν": "ένα" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es neutro: *το " + tk[i + 1].o + "*."); return true;
    }
    if (/^(?:τον|στον|έναν)$/.test(a) && G[b] === "η" && !duda(c, i, tk, w)) { x = { "τον": "την", "στον": "στην", "έναν": "μια" }[a]; c.marca(i, 2, "genero", (t.cap ? x.charAt(0).toUpperCase() + x.slice(1) : x) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es femenino: *η " + tk[i + 1].o + "*."); return true; }
    // το πρόβλημα είναι μεγάλος: la concordancia con είναι
    if (/^(?:είναι|ήταν)$/.test(a)) {
      k = i - 1; if (/^(?:μου|σου|του|της|μας|σας|τους)$/.test(w(k))) k--;
      art = w(k - 1);
      x = i + 1; while (/^(?:πολύ|πιο|τόσο|λίγο|αρκετά|πάντα|πάρα|ακόμα)$/.test(w(x))) x++;
      m = ADJ.exec(llano(w(x))); if (m) m[1] = w(x).slice(0, m[1].length);
      if (TOCA[art] && w(k) && !HORA.test(w(k)) && m && !TOCA[art].test(m[2]) && !(m[2] === "α" && art !== "τα") && (tk[k - 1].start || tk[k - 2] && (tk[k - 2].p || /^(?:ότι|αλλά|γιατί|επειδή)$/.test(w(k - 2)))) && !/^(?:που|αυτ)/.test(w(x + 1)) && (!w(x + 1) || /^(?:και|αλλά|για|στ|σε|με|από|γιατί|επειδή|ότι)/.test(w(x + 1)))) {
        c.marca(x, 1, "concordancia", VA[art] ? m[1] + (/[άέήίόύώ]/.test(m[1]) ? VA[art] : { "ος": "ός", "η": "ή", "ο": "ό", "α": "ά" }[VA[art]]) : null, "Concuerda con *" + tk[k - 1].o + " " + tk[k].o + "*."); return true;
      }
    }
    // las negaciones
    if (a === "να" && b === "δεν") { c.marca(i, 2, "negacion", t.o + " μην", "Con *να* se niega con *μην*."); return true; }
    if (/^μην?$/.test(a) && t.start && PRIMERA.test(b) && !NO1.test(b) && b.length > 2 && c.lex.forma[b]) { c.marca(i, 1, "negacion", t.cap ? "Δεν" : "δεν", "Para decir que no pasa algo, *δεν*; *μην* es para pedir que no (*μην τρέχεις*) y con *να*."); return true; }
    if (/^(?:έχω|θέλω|μπορώ|ξέρω|είμαι|πάω|κάνω|έχει|είναι)$/.test(a) && b === "δεν" && w(i + 2) && !/^(?:έχ|θέλ|μπορ|ξέρ|είν|είμ|πά|κάν|θα|το|τον|την|μου|με|σε)/.test(w(i + 2))) { c.marca(i, 2, "orden", "δεν " + t.o.toLowerCase(), "La negación va delante del verbo."); return true; }
    // νομίζω ότι
    if (/^(?:νομίζω|πιστεύω|νομίζει|πιστεύει|νομίζουμε|πιστεύουμε)$/.test(a) && b === "να" && !/^δεν?$/.test(w(i - 1))) { c.marca(i, 2, "conector", t.o + " ότι", "Lo que uno cree va con *ότι* (o *πως*) y el verbo común; *να* es para lo que se quiere o se puede."); return true; }
    if (a === "αν" && b === "θα" && t.start && /,/.test(c.text.slice(t.at)) && !/(?:ατε|ες|αμε)$/.test(w(i + 2)) && !/^(?:ήθελε|ήθελα|ήθελαν|προτιμούσ\p{L}+)$/u.test(w(i + 2))) { c.marca(i, 2, "conector", t.o, "Detrás de *αν* (el «si» de condición) no va *θα*: *αν έχω χρόνο, θα έρθω*."); return true; }
    // la edad
    if (/^(?:είμαι|είσαι|ήμουν)$/.test(a)) {
      for (k = i + 1; k < i + 4 && NUM.test(tk[k] && (tk[k].w || tk[k].o) || ""); k++) { /* the number */ }
      if (k > i + 1 && w(k) === "χρόνια" && (!w(k + 1) || /^(?:και|κι|αλλά)$/.test(w(k + 1)))) { c.marca(k, 1, "caso", "χρονών", "La edad se dice «de tantos años»: *είκοσι χρονών*."); return true; }
    }
    if (/^περιμέν/.test(a) && b === "για" && /^(?:το|τον|την|τη|τα|τους|τις|έναν|ένα|μια)$/.test(w(i + 2))) { c.marca(i, 2, "preposicion", t.o, "*Περιμένω* lleva el objeto directo, sin *για*."); return true; }
    // el aspecto: mañana es una sola vez
    var cl = 0; if (a === "θα") while (/^(?:μου|σου|του|της|μας|σας|τους|το|τα|τον|την|τη|τις|με|σε)$/.test(w(i + 1 + cl)) && cl < 2) cl++;
    if ((a === "να" || a === "θα") && ASP[w(i + 1 + cl)]) {
      b = w(i + 1 + cl);
      for (x = i; x < tk.length && !(tk[x].p && /[.!;\u037e]/.test(tk[x].p)); x++) { /* the end of the sentence */ }
      for (k = i; k > 0 && !(tk[k - 1].p && /[.!;\u037e]/.test(tk[k - 1].p)); k--) { /* its start */ }
      m = String(c.text).slice(tk[k].at, tk[x] ? tk[x].at : undefined);
      if (MANANA.test(m) && !/(?<!\p{L})(?:κάθε|πάντα|συνέχεια|όλη|όλο|από|μέχρι|ως|ώρες|ώρα|όταν|ενώ|καθώς|ακόμα|ακόμη|τέτοια)(?!\p{L})/iu.test(m)) { c.marca(cl ? i + 1 + cl : i, cl ? 1 : 2, "aspecto", cl ? ASP[b] : t.o + " " + ASP[b], "Es una sola vez, mañana: va la forma corta del verbo. *" + t.o + " " + b + "* es para lo que se repite o dura."); return true; }
      b = w(i + 1);
    }
    // ayer + presente o futuro; todos los días + aoristo
    if (t.start && /^(?:χθες|χτες|προχθές|προχτές|πέρυσι|πέρσι)$/.test(a)) {
      if (b === "θα" && /^(?:πάω|κάνω|φάω|δω|έρθω|μείνω|πάμε|κάνουμε|δούμε)$/.test(w(i + 2))) { c.marca(i + 1, 2, "tiempo", null, "*" + t.o + "* pide pasado, no futuro."); return true; }
      if (PAST[b]) { c.marca(i + 1, 1, "tiempo", PAST[b], "*" + t.o + "* pide pasado."); return true; }
    }
    if (t.start && a === "κάθε" && b && IMPF[w(i + 2)]) { c.marca(i + 2, 1, "aspecto", IMPF[w(i + 2)], "Lo que pasaba todos los días va en la forma larga del pasado: *κάθε μέρα πήγαινα*."); return true; }
    return false;
  }
  function trato(c, tk, w) {
    if (!/(?<!\p{L})(?:Αγαπητέ κύριε|Αγαπητή κυρία|Αξιότιμ\p{L}+)/u.test(c.text)) return;
    for (var i = 0; i < tk.length; i++) if (/^(?:σου|εσύ|εσένα|σε)$/.test(w(i)) && (w(i) !== "σε" || /^(?:ευχαριστώ|παρακαλώ|ενημερώνω|ρωτήσω)$/.test(w(i + 1))) && !/^[«„]/.test(c.text.charAt(tk[i].at - 1))) {
      c.marca(i, 1, "registro", { "εσύ": "εσείς", "εσένα": "εσάς" }[w(i)] || "σας", "Una carta formal va de *εσείς* hasta el final."); return;
    }
    // μπορείς, στέλνεις: el verbo también
    var V = c.lex.V || {}, T = c.lex.T || {};
    for (i = 0; i < tk.length; i++) {
      var l = V[w(i)];
      if (l && !/[«„]/.test(c.text.slice(0, tk[i].at)) && l.every(function (q) { return /^(?:pres|na1)$/.test(q[1]) && q[2] === 1; }) && !(c.lex.N || {})[w(i)] && T[l[0][0]][l[0][1]][4]) { c.marca(i, 1, "registro", T[l[0][0]][l[0][1]][4], "Una carta formal va de *εσείς* hasta el final, también en el verbo."); return; }
    }
  }
  function reglas(c) {
    if (/[\u1f00-\u1fff]/.test(c.text)) return;                      // con los acentos de antes: una cita, no un texto propio
    var tk = c.toks, G = c.lex.generos || {}, w = function (i) { return tk[i] && tk[i].w || ""; };
    trato(c, tk, w);
    for (var i = 0; i < tk.length; i++) {
      var t = tk[i], a = w(i), b = w(i + 1);
      if (!a) { if (t.p === "?") c.marca(i, 1, "puntuacion", ";", "En griego se pregunta con punto y coma."); continue; }
      if (/^\d/.test(a)) {
        if (/^(?:είμαι|είσαι|είναι|ήμουν|ήταν)$/.test(w(i - 1)) && b === "χρόνια" && !w(i + 2) && !(/^(?:είναι|ήταν)$/.test(w(i - 1)) && !w(i - 2))) c.marca(i + 1, 1, "caso", "χρονών", "La edad se dice «de tantos años»: *είκοσι χρονών*.");
        continue;
      }
      if (/^[a-záéíóúñ]+$/i.test(a) && !(a === "o" && /[α-ωά-ώ]/.test(b))) { if (Object.prototype.hasOwnProperty.call(ES, a) && !t.cap) if (!/^[a-z]/i.test(w(i - 1)) && !/^[a-z]/i.test(b)) c.marca(i, 1, "espanol", ES[a], "Es castellano."); continue; }
      if (/[α-ωά-ώ]/.test(a) && /[a-z]/.test(a)) { c.marca(i, 1, "ortografia", null, "Hay una letra latina entre las griegas."); continue; }
      if (/σ$/.test(t.o) && a.length > 1 && !/['’]/.test(String(c.text).charAt(t.at + t.len))) { c.marca(i, 1, "ortografia", t.o.slice(0, -1) + "ς", "Al final de la palabra, la sigma es *ς*."); continue; }
      if (/ς./.test(t.o)) { c.marca(i, 1, "ortografia", t.o.replace(/ς(?=.)/g, "σ"), "La *ς* va solo al final; en el medio, *σ*."); continue; }
      if (reglas3(c, i, tk, w) || reglas2(c, i, tk, w, G)) continue;
      // la tilde
      if (t.o !== t.o.toUpperCase() && !/[άέήίόύώΐΰ]/.test(a) && !/['’΄\-]/.test(String(c.text).charAt(t.at + t.len)) && !/['’΄\d\-]/.test(String(c.text).charAt(t.at - 1)) && !(a.length <= 5 && !c.lex.baja[a] && String(c.text).charAt(t.at + t.len) === ".") && !MONO.test(a) && a !== "δια") {
        var con = Object.keys(c.lex.baja[a] || {});
        if (!c.lex.forma[a] && (silabas(a) >= 2 || (con.length && /ι[αεοω]/.test(a)))) {
          var bien = con.length ? con[0] : null;
          if (bien && t.cap) bien = bien.charAt(0).toUpperCase() + bien.slice(1);
          c.marca(i, 1, "tono", bien, "Toda palabra de dos sílabas o más lleva su tilde."); continue;
        }
      }
      if (a === "σε" && SE[b]) { c.marca(i, 2, "contraccion", (t.cap ? "Σ" : "σ") + SE[b].slice(1), "*Σε* y el artículo se pegan: *" + SE[b] + "*."); continue; }
      // la ν de την, στην delante de vocal, κ, π, τ
      if ((a === "τη" || a === "στη") && /^[αεηιουωάέήίόύώκπτξψ]/.test(b) && unidas(c.text, tk, i + 1) && !/^(?:που)$/.test(b) && !/^(?:εν|επί)$/.test(w(i - 1))) {
        c.marca(i, 2, "ny", t.o + "ν " + tk[i + 1].o, "Delante de vocal y de *κ, π, τ, ξ, ψ*, la *-ν* se queda."); continue;
      }
      if (QUERER.test(a) && SUBJ.test(b) && unidas(c.text, tk, i + 1) && !/(?<!\p{L})(?:αν|εάν|άμα|όταν|ό,τι|όπ\p{L}+|όσ\p{L}+|όποι\p{L}+)(?!\p{L})[^.;!]*$/iu.test(c.text.slice(0, t.at))) { c.marca(i, 2, "na", t.o.toLowerCase() + " να " + b, "Entre los dos verbos va *να*: el griego no tiene infinitivo."); continue; }
      if (a === "αρέσει" && /^(?:τα|οι|αυτά|αυτοί|αυτές)$/.test(b)) { c.marca(i, 1, "concordancia", "αρέσουν", "Lo que gusta es plural: *αρέσουν*."); continue; }
      if (a === "δε" && /^[αεηιουωάέήίόύώ]/.test(b) && (t.start || !w(i - 1) || /^(?:που|και|κι|αλλά|γιατί|ότι|πως|αν|αυτός|αυτή|εγώ|εσύ|μου|σου)$/.test(w(i - 1)))) { c.marca(i, 1, "ny", t.cap ? "Δεν" : "δεν", "Delante de vocal, *δεν*."); continue; }
      // el artículo y el género, en nominativo singular
      if ((a === "ο" || a === "η" || a === "το") && G[b] && G[b] !== a && !duda(c, i, tk, w) && !(a === "η" && /ος$|ης$|ής$|ας$/.test(b)) && !(tk[i - 1] && tk[i - 1].w === "και" && a === "το") && !(a === "το" && /^(?:μου|σου|του|της|μας|σας|τους|θα|να|δεν|μην)$/.test(w(i - 1)))) {
        var A = { "ο": "Ο", "η": "Η", "το": "Το" };
        c.marca(i, 2, "genero", (t.cap ? A[G[b]] : G[b]) + " " + tk[i + 1].o, "*" + tk[i + 1].o + "* es " + (G[b] === "ο" ? "masculino" : G[b] === "η" ? "femenino" : "neutro") + ": *" + G[b] + " " + tk[i + 1].o + "*."); continue;
      }
    }
  }

  /* ------------------------------------------------ las formas del curso
     Lo que hace falta para ver un artículo con el nombre que no va o un verbo
     con la persona de otro: cada nombre y cada adjetivo del vocabulario con sus
     casos, y cada verbo con sus personas (las fichas de verbos y el presente de
     los del vocabulario; el pasado de estos, solo si el curso lo mostró).
     N[forma] = [[género, número, caso, lema]…]; A[forma] = lo mismo, de un
     adjetivo; V[forma] = [[lema, tiempo, persona]…]; T[lema][tiempo] = las seis. */
  var VOC = /ού|ου|αί|αι|εί|ει|οί|οι|υί|υι|αύ|αυ|εύ|ευ|[αεηιουωάέήίόύώϊϋΐΰ]/g;
  var CON = { "α": "ά", "ε": "έ", "η": "ή", "ι": "ί", "ο": "ό", "υ": "ύ", "ω": "ώ", "ϊ": "ΐ", "ϋ": "ΰ" };
  function nucleos(w) { var o = [], m; VOC.lastIndex = 0; while ((m = VOC.exec(w))) o.push([m.index, m[0]]); return o; }
  function tildeEn(w) { var n = nucleos(w); for (var i = 0; i < n.length; i++) if (/[άέήίόύώΐΰ]/.test(n[i][1])) return n.length - i; return 0; }
  // la palabra con la tilde en la sílaba k contando desde el final
  function acentua(w, k) {
    w = llano(w); var n = nucleos(w), x = n[Math.max(0, n.length - k)]; if (!x) return w;
    var at = x[0] + x[1].length - 1;
    return w.slice(0, at) + CON[w.charAt(at)] + w.slice(at + 1);
  }
  function cambia(w, saca, pone) { return w.slice(0, w.length - saca) + pone; }
  var INDECL = /^(?:ταξί|μετρό|στιλό|ρεπό|χόμπι|πάρτι|ουίσκι|τρόλεϊ|στούντιο|βίντεο|κακάο|ντεπό|ρετρό|μπιστρό|κομπλιμέντο|ευρώ|τσάι|λόμπι|τζιπ|φαξ|ράγκμπι|σόου|κιμονό|σέρφι|πάσχα|σινεμά)$/;
  // eis: el curso muestra su plural en -εις (πόλεις), así que el de -ες no existe
  function declina(g, n, eis) {
    var o = [], p = tildeEn(n), add = function (gn, num, cs, f) { cs.split("").forEach(function (c) { o.push([gn, num, c, f]); }); }, b, t;
    if (g === "n") {
      if (n === "λάθος") { add("n", "s", "na", n); add("n", "p", "na", "λάθη"); add("n", "s", "g", "λάθους"); add("n", "p", "g", "λαθών"); return o; }
      if (INDECL.test(n) || !/(?:ο|ό|ι|ί|μα|ος|υ)$/.test(n) || /(?:άι|έι|όι|οϊ|εϊ|ου|ού)$/.test(n)) { if (INDECL.test(n) || /[^αεηιουωάέήίόύώςν]$/.test(n)) add("n", "x", "nag", n); else add("n", "s", "na", n); return o; }
      add("n", "s", "na", n);
      if (/μα$/.test(n)) { b = n + "τ"; t = Math.min(3, p + 1); add("n", "s", "g", acentua(b + "ος", t)); add("n", "p", "na", acentua(b + "α", t)); add("n", "p", "g", acentua(b + "ων", 2)); }
      else if (/[οό]$/.test(n)) { b = n.slice(0, -1); [p, 2].forEach(function (k) { add("n", "s", "g", acentua(b + "ου", k)); add("n", "p", "g", acentua(b + "ων", k)); }); add("n", "p", "na", acentua(b + "α", p)); }
      else if (/[ιί]$/.test(n)) { b = llano(n); add("n", "s", "g", b + "ού"); add("n", "p", "g", b + "ών"); add("n", "p", "na", p === 1 ? b + "ά" : n + "α"); }
      else if (/ος$/.test(n)) { b = n.slice(0, -2); [p, 2].forEach(function (k) { add("n", "s", "g", acentua(b + "ους", k)); add("n", "p", "na", acentua(b + "η", k)); }); add("n", "p", "g", acentua(b + "ων", 1)); }
      return o;
    }
    if (/[οό]ς$/.test(n)) {                                            // ο δρόμος, η είσοδος
      b = n.slice(0, -2); add(g, "s", "n", n); add(g, "s", "a", b + n.charAt(n.length - 2)); add(g, "p", "n", acentua(b + "οι", p));
      if (g === "m") add(g, "s", "v", acentua(b + "ε", p));
      [p, 2].forEach(function (k) { if (p === 1) k = 1; add(g, "s", "g", acentua(b + "ου", k)); add(g, "p", "a", acentua(b + "ους", k)); add(g, "p", "g", acentua(b + "ων", k)); });
      return o;
    }
    if (g === "m") {
      if (!/ς$/.test(n)) { add("m", "x", "nag", n); return o; }
      b = n.slice(0, -1); add("m", "s", "n", n); add("m", "s", "agv", b);
      if (/έας$/.test(n)) { add("m", "p", "na", cambia(n, 3, "είς")); add("m", "p", "g", cambia(n, 2, "ων")); return o; }
      if (/(?:έ|ού)ς$/.test(n)) { add("m", "p", "na", b + "δες"); add("m", "p", "g", acentua(b + "δων", 2)); }
      else if (/[άή]ς$/.test(n)) { add("m", "p", "na", b + "δες"); add("m", "p", "na", acentua(cambia(n, 2, "ες"), 1)); add("m", "p", "g", acentua(b + "δων", 2)); add("m", "p", "g", acentua(cambia(n, 2, "ων"), 1)); if (/ής$/.test(n)) add("m", "p", "na", cambia(n, 2, "είς")); }
      else { add("m", "p", "na", cambia(n, 2, "ες")); add("m", "p", "na", acentua(b + "δες", p + 1 > 3 ? 3 : p + 1)); [1, 2].forEach(function (k) { add("m", "p", "g", acentua(cambia(n, 2, "ων"), k)); }); }
      return o;
    }
    if (!/[αάηή]$/.test(n)) { if (/ού$/.test(n)) { add("f", "s", "na", n); add("f", "s", "g", n + "ς"); add("f", "p", "na", n + "δες"); } else add("f", "x", "nag", n); return o; }
    add("f", "s", "na", n); add("f", "s", "g", n + "ς"); b = n.slice(0, -1);
    if (!/[σξψ]η$/.test(n) && !eis) add("f", "p", "na", acentua(b + "ες", p)); if (/ά$/.test(n)) add("f", "p", "na", n + "δες");
    if (/[ηή]$/.test(n)) { add("f", "p", "na", acentua(b + "εις", Math.min(3, p === 1 ? 1 : 2))); add("f", "p", "na", acentua(b + "εις", p)); add("f", "p", "g", acentua(b + "εων", 3)); add("f", "s", "g", acentua(b + "εως", 3)); }
    [1, 2].forEach(function (k) { add("f", "p", "g", acentua(b + "ων", k)); });
    return o;
  }
  var NOMBRES = "Νίκος Γιώργος Κώστας Γιάννης Δημήτρης Πέτρος Παύλος Αλέξης Σπύρος Μιχάλης Στέλιος Θανάσης Βασίλης Χρήστος Πάνος Τάσος Ανδρέας Αντώνης Λευτέρης Σταύρος Μάρκος Αλέξανδρος Σωκράτης Μαρία Ελένη Άννα Κατερίνα Σοφία Δήμητρα Ιωάννα Γεωργία Βασιλική Ειρήνη Χριστίνα Λουκία Δανάη Κλαούντια Λουσία Αθηνά".toLowerCase().split(" ");
  var LUGARES = "αθήνα ελλάδα αργεντινή ισπανία ιταλία κρήτη θεσσαλονίκη γαλλία γερμανία αγγλία κύπρος ευρώπη πάτρα σαντορίνη κέρκυρα κολομβία βραζιλία χιλή ουρουγουάη αμερική τουρκία ρώμη μαδρίτη βαρκελώνη πορτογαλία";
  function adjetiva(n, muda) {   // μεγάλος → las formas
    var p = tildeEn(n), b = n.slice(0, -2), v = /[αεηιουωάέήίόύώ]$/.test(b), o = [], add = function (g, num, cs, f) { cs.split("").forEach(function (c) { o.push([g, num, c, f]); }); }, z = function (s) { return acentua(b + s, p); };
    add("m", "s", "n", n); add("m", "s", "a", z("ο")); add("m", "s", "a", z("ον")); add("m", "s", "g", z("ου")); add("m", "s", "v", z("ε")); add("m", "p", "n", z("οι")); add("m", "p", "a", z("ους"));
    [["α", v || muda], ["η", !v], ["ια", /[κχθγ]$/.test(b)]].forEach(function (x) { if (x[1]) { add("f", "s", "na", z(x[0])); add("f", "s", "g", z(x[0]) + "ς"); } }); add("f", "p", "na", z("ες"));
    add("n", "s", "na", z("ο")); add("n", "s", "g", z("ου")); add("n", "p", "na", z("α")); ["m", "f", "n"].forEach(function (g) { add(g, "p", "g", z("ων")); });
    return o;
  }
  var NOVERBO = /^(?:εγώ|εδώ|πάνω|κάτω|έξω|πίσω|ενώ|έστω|λόγω|μέσω|γύρω|καίω|φταίω|κλαίω|λέω|πάω|τρώω|ακούω|ζω|είμαι|επιτίθεμαι|εγκαθίσταμαι)$/;
  function presente(v) {
    var b;
    if (/άω$/.test(v)) { b = v.slice(0, -2); return [["άω", "ώ"], ["άς"], ["άει", "ά"], ["άμε", "ούμε"], ["άτε"], ["άνε", "ούν", "ούνε"]].map(function (x) { return x.map(function (y) { return b + y; }); }); }
    if (/ώ$/.test(v)) { b = v.slice(0, -1); return [["ώ", "άω"], ["είς", "άς"], ["εί", "ά", "άει"], ["ούμε", "άμε"], ["είτε", "άτε"], ["ούν", "ούνε", "άνε"]].map(function (x) { return x.map(function (y) { return b + y; }); }); }
    if (/ω$/.test(v)) { b = v.slice(0, -1); return [["ω"], ["εις"], ["ει"], ["ουμε", "ομε"], ["ετε"], ["ουν", "ουνε"]].map(function (x) { return x.map(function (y) { return b + y; }); }); }
    var t = /ούμαι$/.test(v) ? [5, v === "δικαιούμαι" ? "ούμαι|ούσαι|ούται|ούμαστε|ούστε|ούνται" : "ούμαι|είσαι|είται|ούμαστε|είστε|ούνται"] : /ιέμαι$/.test(v) ? [5, "ιέμαι|ιέσαι|ιέται|ιόμαστε|ιέστε|ιούνται"] : /άμαι$/.test(v) ? [4, "άμαι|άσαι|άται|όμαστε|άστε|ούνται"] : /ομαι$/.test(v) ? [4, "ομαι|εσαι|εται|όμαστε|εστε|ονται"] : null;
    if (!t) return null;
    b = v.slice(0, -t[0]); return t[1].split("|").map(function (y) { return [/^ό/.test(y) ? llano(b) + y : b + y]; });
  }
  var TEMA1 = [[/ίζω$/, 3, ["ίσ", "ίξ"]], [/άζω$/, 3, ["άσ", "άξ"]], [/εύω$/, 3, ["έψ"]], [/ώνω$/, 3, ["ώσ"]], [/άω$/, 2, ["ήσ", "άσ", "έσ", "ήξ"]], [/ώ$/, 1, ["ήσ", "έσ", "άσ"]], [/χνω$/, 3, ["ξ"]], [/[βφπ]ω$/, 2, ["ψ"]], [/[κγχ]ω$/, 2, ["ξ"]], [/νω$/, 2, ["σ"]], [/θω$/, 2, ["σ"]]];
  // cómo suena una palabra, con el lugar de la tilde: dos escrituras que suenan igual dan lo mismo
  function suena(w) {
    return w.replace(/ς/g, "σ").replace(/αι/g, "ε").replace(/αί/g, "έ").replace(/[εου]ι/g, "ι").replace(/[εου]ί/g, "ί").replace(/ου/g, "U").replace(/ού/g, "Ú")
      .replace(/[ηυϊϋ]/g, "ι").replace(/[ήύΐΰ]/g, "ί").replace(/ω/g, "ο").replace(/ώ/g, "ό").replace(/γκ/g, "γγ").replace(/([βδκλμνπρστφχ])\1/g, "$1");
  }
  function formas(d, LEX) {
    var N = {}, A = {}, V = {}, T = {}, SON = {}, F = LEX.forma;
    var pon = function (M, f, x) { var l = M[f] || (M[f] = []); if (!l.some(function (y) { return y.join() === x.join(); })) l.push(x); };
    var nombre = function (g, n) { declina(g, n, g === "f" && /η$/.test(n) && (F[cambia(n, 1, "εις")] || F[acentua(cambia(n, 1, "εις"), 2)])).forEach(function (x) { pon(N, x[3], [x[0], x[1], x[2], n]); }); };
    var adj = function (n, muda) { adjetiva(n, muda).forEach(function (x) { pon(A, x[3], [x[0], x[1], x[2], n]); }); };
    var verbo = function (l, t, p, f) { pon(V, f, [l, t, p]); if (!F[f]) LEX.formaV[f] = 1; var k = T[l] || (T[l] = {}); (k[t] = k[t] || [])[p] = k[t][p] || f; };
    var S = {}, verbos = ["πηγαίνω"];
    (d.weeks || []).forEach(function (x) { (x.vocab || []).concat(x.mas || [], x.leer || []).forEach(function (v) {
      var h = String(v[0]), m = /^(ο|η|το|τα|οι) (\S+)$/.exec(h.toLowerCase());
      if (m && /^(?:ο|η|το)$/.test(m[1])) { nombre({ "ο": "m", "η": "f", "το": "n" }[m[1]], m[2]); if (/^[Α-ΩΆΈΉΊΌΎΏ]/.test(h.split(" ")[1])) S[m[2]] = 1; }
      else if (m && m[1] === "τα" && /[αάηή]$/.test(m[2])) { pon(N, m[2], ["n", "p", "n", m[2]]); pon(N, m[2], ["n", "p", "a", m[2]]); }
      else if (/^[^\s,]+[οό]ς$/.test(h) && !/^(?:αυτός|εκείνος|ένας|κάποιος|όποιος|εμπρός|εντός|εκτός|τέλος|κυρίως)$/.test(h)) adj(h.toLowerCase(), /[^ν]ός$/.test(h) && F[cambia(h, 2, "ιά")]);
      else if (/^[^\s,]+(?:[ωώ]|μαι)$/.test(h) && !NOVERBO.test(h)) verbos.push(h);
    }); });
    "καλός κακός μεγάλος μικρός ωραίος όμορφος νέος παλιός άσπρος μαύρος κόκκινος πράσινος δύσκολος εύκολος ακριβός φτηνός ζεστός κρύος καινούργιος καινούριος επόμενος".split(" ").forEach(function (n) { adj(n); });
    Object.keys(F).forEach(function (w) { var m = /^(.+μέν)(?:ος|η|ο|οι|ες|α)$/.exec(w); if (m && !N[w]) adj(m[1] + "ος"); });
    // nombres de todos los días que el curso enseña adentro de una lección, sin ponerlos en la lista
    [["m", "κύριος άνθρωπος άντρας κόσμος καιρός χρόνος μήνας πατέρας γιος αδερφός γάτος ύπνος θόρυβος κινηματογράφος χειμώνας γείτονας τουρίστας διευθυντής πόλεμος κήπος μισθός αριθμός χάρτης γάμος όροφος σκύλος λαιμός πόνος πυρετός καναπές υπολογιστής μαθητής δάσκαλος τοίχος καθρέφτης ουρανός ποταμός κανόνας αγώνας τίτλος"],
     ["f", "αδερφή βροχή μπύρα ημέρα μητέρα κυρία ερώτηση απάντηση είσοδος έξοδος γάτα τσάντα εικόνα ταινία ιστορία εφημερίδα εκδρομή γλώσσα φωνή κουζίνα τηλεόραση γυναίκα κοπέλα οικογένεια εβδομάδα ιδέα μέθοδος παράγραφος ψήφος"],
     ["n", "παιδί μάθημα πρόβλημα τηλέφωνο φαγητό τρένο μαγαζί θέατρο λεξικό ταξίδι ποτήρι πιάτο δωμάτιο βουνό ποδήλατο σκυλί αεροπλάνο γράμμα μουσείο σχολείο πανεπιστήμιο αγόρι κορίτσι χρώμα όνειρο δέντρο λουλούδι πουκάμισο παντελόνι φόρεμα παπούτσι φρούτο νοσοκομείο πρόγραμμα μήνυμα σώμα στόμα χέρι πόδι κεφάλι μάτι αυτί δικαιολογητικό καφεδάκι σκυλάκι σινεμά"]]
      .forEach(function (x) { x[1].split(" ").forEach(function (n) { nombre(x[0], n); }); });
    NOMBRES.forEach(function (n) { S[n] = 2; declina(/ς$/.test(n) ? "m" : "f", n).forEach(function (x) { if (x[1] === "s" && x[2] !== "v") pon(N, x[3], [x[0], "s", x[2], n]); }); });
    LUGARES.split(" ").forEach(function (n) { S[n] = 1; nombre("f", n); });
    "ιανουάριος φεβρουάριος μάρτιος απρίλιος μάιος ιούνιος ιούλιος αύγουστος σεπτέμβριος οκτώβριος νοέμβριος δεκέμβριος αθηναίος".split(" ").forEach(function (n) { S[n] = 1; nombre("m", n); });
    // los que no son como μεγάλος: σαφής, βαθύς, ενδιαφέρων, τέτοιος
    "σαφής ακριβής διεθνής συνεχής ασφαλής υγιής αληθής ειλικρινής".split(" ").forEach(function (n) { var b = n.slice(0, -2);
      [["ής", "msn fsn"], ["ή", "msa fsa npn npa"], ["ές", "nsn nsa"], ["ούς", "msg fsg nsg"], ["είς", "mpn mpa fpn fpa"], ["ών", "mpg fpg npg"]].forEach(function (x) { x[1].split(" ").forEach(function (q) { pon(A, b + x[0], [q[0], q[1], q[2], n]); }); }); });
    "βαθύς βαρύς μακρύς παχύς πλατύς φαρδύς".split(" ").forEach(function (n) { var b = n.slice(0, -2);
      [["ύς", "msn"], ["ύ", "msa nsn nsa"], ["ιά", "fsn fsa npn npa"], ["ιάς", "fsg"], ["ιοί", "mpn"], ["ιούς", "mpa"], ["ιές", "fpn fpa"]].forEach(function (x) { x[1].split(" ").forEach(function (q) { pon(A, b + x[0], [q[0], q[1], q[2], n]); }); }); });
    [["ενδιαφέρων", "msn"], ["ενδιαφέροντα", "msa npn npa"], ["ενδιαφέρουσα", "fsn fsa"], ["ενδιαφέρον", "nsn nsa"], ["ενδιαφέροντες", "mpn mpa"], ["ενδιαφέρουσες", "fpn fpa"]].forEach(function (x) { x[1].split(" ").forEach(function (q) { pon(A, x[0], [q[0], q[1], q[2], "ενδιαφέρων"]); }); });
    ["τέτοιος", "πόσος", "δικός", "άδειος", "διπλάσιος", "κλειστός", "ανοιχτός"].forEach(function (n) { adj(n, n === "δικός"); });
    // los verbos de las fichas, enteros
    var VD = root.VERBOS_DATA;
    ((VD || {}).verbos || []).forEach(function (v) {
      var l = v.v.replace(/^μου /, "");
      Object.keys(v.f).forEach(function (t) {
        if (/^(?:tha1|tha2|na2|perf)$/.test(t)) return;
        v.f[t].forEach(function (f, p) { String(f || "").split(/\s*[\/,]\s*/).forEach(function (z) { z = z.replace(/^(?:να|μου) /, "").trim(); if (z && !/\s/.test(z)) { verbo(l, t, p, z); if (/ουν$/.test(z)) pon(V, z + "ε", [l, t, p]); if (/ούν$/.test(z)) pon(V, z + "ε", [l, t, p]); } }); });
      });
      if (/άω$/.test(l) && T[l]) presente(l).forEach(function (x, p) { x.forEach(function (f) { pon(V, f, [l, "pres", p]); }); });
    });
    verbos.forEach(function (l) {
      if (T[l]) return;
      var x = presente(l), hecho;
      if (!x) return;
      x.forEach(function (fs, p) { fs.forEach(function (f, q) { if (q) pon(V, f, [l, "pres", p]); else verbo(l, "pres", p, f); }); });
      // έγραφα, αγόραζα, μιλούσα: el pasado de lo que se repetía sale siempre igual
      if (/(?:[^ι]άζω|ίζω|εύω|[^ι]ώνω|αίνω)$/.test(l)) ["α", "ες", "ε", "αμε", "ατε", "αν"].forEach(function (e, p) { var b = l.slice(0, -1); verbo(l, "impf", p, acentua((nucleos(b).length === 1 && e.length < 3 && /^[^αεηιουω]/.test(b) ? "ε" : "") + b + e, 3)); });
      else if (/[άώ]ω?$/.test(l)) ["α", "ες", "ε", "αμε", "ατε", "αν"].forEach(function (e, p) { verbo(l, "impf", p, l.replace(/άω$|ώ$/, "") + "ούσ" + e); });
      TEMA1.forEach(function (z) {
        if (hecho || !z[0].test(l)) return;
        z[2].forEach(function (s) {
          var b = l.slice(0, -z[1]) + s, na = ["ω", "εις", "ει", "ουμε", "ετε", "ουν"].map(function (e) { return b + e; }), silaba = nucleos(b).length;
          var pas = ["α", "ες", "ε", "αμε", "ατε", "αν"].map(function (e) { return acentua((silaba === 1 ? (/^[αεηιουωάέήίόύώ]/.test(b) ? "" : e.length > 2 ? "" : "ε") : "") + b + e, 3); });
          if (hecho || !tildeEn(b) || !na.concat(silaba > 1 ? pas : []).some(function (f) { return F[f]; })) return;
          hecho = true;
          na.forEach(function (f, p) { verbo(l, "na1", p, f); });
          if (/ι[άώ]/.test(b) || !pas.some(function (f) { return F[f]; })) return;        // κατέστρεψα, νοίκιασα: solo si el curso lo muestra así
          pas.forEach(function (f, p) { verbo(l, "aor", p, f); });
          if (silaba > 1) { verbo(l, "imp", 1, acentua(b + "ε", 3)); verbo(l, "imp", 4, b + "τε"); }
        });
      });
    });
    [["pres", "βρέχει"], ["na1", "βρέξει"], ["aor", "έβρεξε"], ["impf", "έβρεχε"]].forEach(function (x) { verbo("βρέχω", x[0], 2, x[1]); });
    // cómo suena cada palabra del curso, para la que está escrita con otra letra
    Object.keys(LEX.formaV).forEach(function (f) { var k = llano(f); if (k !== f) (LEX.baja[k] = LEX.baja[k] || {})[f] = 1; });
    Object.keys(F).concat(Object.keys(LEX.formaV)).forEach(function (w) { if (/^[α-ωά-ώΐΰϊϋ]{4,}$/.test(w)) pon(SON, suena(w), [w]); });
    LEX.N = N; LEX.A = A; LEX.V = V; LEX.T = T; LEX.SON = SON; LEX.PROPIO = S;
    // lo que el curso escribe siempre con mayúscula
    LEX.MAY = {};
    Object.keys(F).forEach(function (w) { var n = 0, b = 0; Object.keys(F[w]).forEach(function (o) { if (o === "_ini") return; if (o.charAt(0) !== o.charAt(0).toLowerCase()) n += F[w][o]; else b += F[w][o]; }); if (n > 1 && !b && w.length > 3) LEX.MAY[w] = 1; });
  }

  /* ---------------------------------------------- más reglas (diciembre 2026)
     Los errores que más escribe un hispanohablante, de la A2 al C1.  Cada una
     se pasó por todo el griego de la app y por 45.000 oraciones de afuera
     (Tatoeba y UD Greek): lo que marcaba bien se quedó, lo que marcaba una
     oración buena se sacó o se achicó.  Ninguna marca nombra la gramática: dice
     qué va y por qué. */
  function grupo(s) { return new RegExp("^(?:" + s.replace(/ /g, "|") + ")$"); }
  // tildes que sobran: de una sílaba, solo llevan ή, πού y πώς (y μού, σού… para remarcar)
  var SOBRA = {}; "τί θά νά καί τό τά τόν τήν τή δέν μέ σέ γιά μιά ποιός ποιά ποιό ποιοί ποιές πιό πιά ναί μή μήν άν ζώ θές πάς φάς πές δές οί πρός γιός ζεί ζείς λές στό στή στήν στόν στά στίς στούς δυό τρώς μιάς ποιάς ποιούς ποιόν ποιού σάν".split(" ").forEach(function (x) { SOBRA[x] = llano(x); });
  var CLI = grupo("με σε τον την τη το τους τις τα μας σας μου σου του της"), POS = grupo("μου σου του της μας σας τους");
  var ANTES = grupo("δεν δε θα να μην μη ας με σε τον την τη το τους τις τα μας σας μου σου του της πάντα συνήθως συχνά τώρα σήμερα επίσης ήδη ακόμα απλά απλώς μόνο δε δεν ποτέ");
  var IMPERS = grupo("αρέσω πρέπει φαίνομαι λείπω αξίζω πειράζω νοιάζομαι ενδιαφέρω λέω πρόκειται αρκώ αρκεί συμφέρω κάνω θυμίζω φταίω");
  var SER = grupo("είμαι είσαι είναι είμαστε είστε ήμουν ήσουν ήταν ήμασταν ήσασταν");
  var DEF = { msn: "ο", msa: "τον", msg: "του", fsn: "η", fsa: "την", fsg: "της", nsn: "το", nsa: "το", nsg: "του", mpn: "οι", mpa: "τους", mpg: "των", fpn: "οι", fpa: "τις", fpg: "των", npn: "τα", npa: "τα", npg: "των" };
  var IND = { msn: "ένας", msa: "έναν", msg: "ενός", fsn: "μια", fsa: "μια", fsg: "μιας", nsn: "ένα", nsa: "ένα", nsg: "ενός" };
  var STO = { msa: "στον", fsa: "στην", nsa: "στο", mpa: "στους", fpa: "στις", npa: "στα" };
  var DET = {}, SERIE = {};
  [[DEF, "d"], [IND, "i"], [STO, "s"]].forEach(function (z) { Object.keys(z[0]).forEach(function (k) { (DET[z[0][k]] = DET[z[0][k]] || []).push(k); SERIE[z[0][k]] = z[0]; }); });
  DET["τη"] = DET["την"]; SERIE["τη"] = DEF; DET["στη"] = DET["στην"]; SERIE["στη"] = STO; DET["μία"] = DET["μια"]; SERIE["μία"] = IND;
  var GEN = { m: "masculino", f: "femenino", n: "neutro" };
  var GENPL = { "έναν": "uno solo", "ένας": "uno solo", "ένα": "uno solo", "μια": "una sola", "μία": "una sola" };
  var MASDEUNO = grupo("δύο δυο τρεις τρία τέσσερις τέσσερα πέντε έξι επτά εφτά οκτώ οχτώ εννέα εννιά δέκα έντεκα δώδεκα δεκαπέντε είκοσι τριάντα σαράντα πενήντα εκατό");
  var HORAS = { "δύο": 1, "δυο": 1, "τρεις": 1, "τέσσερις": 1, "πέντε": 1, "έξι": 1, "επτά": 1, "εφτά": 1, "οκτώ": 1, "οχτώ": 1, "εννέα": 1, "εννιά": 1, "δέκα": 1, "έντεκα": 1, "δώδεκα": 1 };
  var MESES = { "ιανουάριο": "Ιανουαρίου", "φεβρουάριο": "Φεβρουαρίου", "μάρτιο": "Μαρτίου", "απρίλιο": "Απριλίου", "μάιο": "Μαΐου", "ιούνιο": "Ιουνίου", "ιούλιο": "Ιουλίου", "αύγουστο": "Αυγούστου", "σεπτέμβριο": "Σεπτεμβρίου", "οκτώβριο": "Οκτωβρίου", "νοέμβριο": "Νοεμβρίου", "δεκέμβριο": "Δεκεμβρίου" };
  var DIA = /^(?:δευτέρα|τρίτη|τετάρτη|πέμπτη|παρασκευή|κυριακή|σάββατο|σαββατοκύριακο)$/;
  // con mayúscula siempre: los días y los meses que no son también otra palabra, los países, la gente de un país
  var CAPS = /^(?:(?:δευτ[έε]ρας?|τετάρτης?|παρασκευής?|κυριακές|κυριακής?|σάββατο|σαββάτου|σάββατα)|(?:ιανου|φεβρου)[άα]ρι(?:ος|ο|ου)|μ[άα]ρτι(?:ος|ο|ου)|απρ[ίι]λι(?:ος|ο|ου)|μάιο|μάιος|μαΐου|ιο[ύυ][νλ]ι(?:ος|ο|ου)|α[ύυ]γο[ύυ]στ(?:ος|ο|ου)|(?:σεπτ|νο|δεκ)[έε]μβρι(?:ος|ο|ου)|οκτ[ώω]βρι(?:ος|ο|ου)|αθήνας?|ελλάδας?|αργεντινής|ισπανίας?|ιταλίας?|κρήτης?|θεσσαλονίκης?|γαλλίας?|γερμανίας?|αγγλίας?|έλληνας|έλληνα|έλληνες|ελληνίδας?|ελληνίδες)$/;
  var FAMILIA = /^(?:μητέρα|μάνα|αδελφή|αδερφή|γιαγιά|φίλη|κόρη|γυναίκα|θεία|πατέρας|αδελφός|αδερφός|παππούς|φίλος|γιος|άντρας|θείος|μαμά|μπαμπάς|ξαδέρφη|ξάδερφος|όνομα|σπίτι|οικογένεια|δουλειά)$/;
  var NOVISTAS = OTRAS();
  // dos palabras seguidas, con nada más que un espacio en el medio
  function unidas(src, tk, q) { var p = tk[q - 1], t = tk[q]; return !!(p && t && p.w && t.w && /^\s+$/.test(src.slice(p.at + p.len, t.at))); }
  // γάιδαρο, κορόιδεψε: la ι pegada a la vocal con tilde no es otra sílaba
  function arriba(s, t) { return t.cap ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function reglas3(c, i, tk, w) {
    var L = c.lex, N = L.N, A = L.A, V = L.V, T = L.T;
    if (!N) return false;
    // el mismo nombre en otra forma (ο καφές, "msa": καφέ)
    var pasa = function (M, f, que) { return (M[f] || [])[0] ? pasaN(L, M[f][0][3], que) : null; };
    var src0 = String(c.text), une1 = unidas(src0, tk, i + 1), une2 = une1 && unidas(src0, tk, i + 2);
    var t = tk[i], a = w(i), b = une1 ? w(i + 1) : "", d = une2 ? w(i + 2) : "", src = String(c.text), k, x, y, z, m;
    var fin = i, ini = i;
    while (fin < tk.length && !(tk[fin].p && /[.!;?\u037e]/.test(tk[fin].p)) && !(fin > i && /[\n…]/.test(src.slice(tk[fin - 1].at, tk[fin].at)))) fin++;
    while (ini > 0 && !(tk[ini - 1].p && /[.!;?\u037e]/.test(tk[ini - 1].p)) && !/[\n…]/.test(src.slice(tk[ini - 1].at, tk[ini].at))) ini--;
    var final = tk[fin] && tk[fin].p || "", pregunta = /[;?\u037e]/.test(final);
    var hay = function (re, de, hasta) { for (var q = de == null ? ini : de; q < (hasta == null ? fin : hasta); q++) if (re.test(w(q))) return true; return false; };
    var corte = function (q) { return q >= fin || !unidas(src, tk, q); };   // punctuation, the end, a dash or a quotation
    // de un verbo: ¿todas sus lecturas son de estos tiempos?
    var solo = function (f, re) { var l = V[f]; return !!l && l.every(function (y) { return re.test(y[1]); }); };
    var es = function (f, re) { var l = V[f]; return !!l && l.some(function (y) { return re.test(y[1]); }); };
    var forma = function (f, re, tiempo, p) { var l = (V[f] || []).filter(function (y) { return re.test(y[1]); })[0]; return l && T[l[0]] && T[l[0]][tiempo] && T[l[0]][tiempo][p == null ? l[2] : p] || null; };
    var FINITO = /^(?:pres|aor|impf)$/, marca = c.marca;
    var pegado = /['’΄\-]/.test(src.charAt(t.at - 1)) || /['’΄\-]/.test(src.charAt(t.at + t.len));

    y = w(i - 1);

    /* --- cómo se escribe --- */
    if (/[¿¡]/.test(src.charAt(t.at - 1))) { marca(i, 1, "puntuacion", null, "El griego no abre la pregunta ni la exclamación: *¿* y *¡* se borran."); return true; }
    if (SOBRA[a] && !pegado && !(a === "ποιόν" && /^(?:το|του)$/.test(w(i - 1)))) { marca(i, 1, "tono", arriba(SOBRA[a], t), "Una palabra de una sola sílaba no lleva tilde. Las excepciones son *ή* («o»), *πού* («dónde») y *πώς* («cómo»)."); return true; }
    if (CAPS.test(a) && !t.cap && !(/^(?:δευτ|τετάρτ)/.test(a) && (!/^(?:κ[άα]θε|τη|την|τις|στις)$/.test(w(i - 1)) || N[b] || /^(?:δημοτικού|γυμνασίου|λυκείου)$/.test(b))) && !(/^παρασκευ/.test(a) && (!/^(?:την|κάθε|η)$/.test(w(i - 1)) || /^(?:του|της|των|ενός|μιας)$/.test(b)))) { marca(i, 1, "mayuscula", a.charAt(0).toUpperCase() + a.slice(1), "En griego los días, los meses, los países y la gente de un país van con mayúscula."); return true; }
    if (a === "o" && /[α-ωά-ώ]/.test(b)) { x = (N[b] || []).some(function (q) { return q[0] + q[1] + q[2] === "msn"; }) || t.start || t.cap || /ς$/.test(b); marca(i, 1, x ? "ortografia" : "espanol", x ? arriba("ο", t) : "ή", x ? "Es la *o* del teclado castellano: va la griega." : "Es castellano: «o» se dice *ή*."); return true; }
    if (a === "η" && ((/^(?:θα|δεν|όχι)$/.test(b) && (y || t.start === false)) || (N[y] && !A[y] && corte(i) === false && N[b] && !A[b] && !tk[i + 1].cap && N[b].every(function (q) { return q[0] !== "f"; }) && !/^(?:είναι|αυτή|εκείνη)$/.test(y) && !es(y, FINITO)))) { marca(i, 1, "tono", "ή", "«O» lleva tilde, *ή*. Sin tilde es el artículo de los femeninos, *η*."); return true; }
    var conocida = L.forma[a] || L.formaV[a] || N[a] || A[a] || V[a];
    if (/[άέήίόύώΐΰ]/.test(a) && !conocida && !pegado && a.length > 3 && !(t.cap && !t.start) && a.replace(/[^άέήίόύώΐΰ]/g, "").length === 1 && t.o.slice(1) === t.o.slice(1).toLowerCase()) {
      // the accent may only fall on one of the last three syllables
      var ns = nucleos(a), cuenta = 0;
      for (k = ns.length - tildeEn(a); k < ns.length; k++) if (!(/^(?:ι|υ|ει|οι)$/.test(ns[k][1]) && ns[k + 1] && ns[k + 1][0] === ns[k][0] + ns[k][1].length) && !(ns[k][1] === "ι" && /[άό]/.test(a.charAt(ns[k][0] - 1)))) cuenta++;
      if (cuenta > 3 && /^έπροβλεψ/.test(a)) { marca(i, 1, "conjugacion", arriba("προέβλεψ" + a.slice(8), t), "En este verbo la *έ* del pasado va adentro, detrás de la primera parte: *προ-έ-βλεψε*."); return true; }
      if (cuenta > 3) { x = llano(a); y = Object.keys(L.baja[x] || L.baja[x.replace(/^ε/, "")] || {}); marca(i, 1, "tono", y.length === 1 ? arriba(y[0], t) : null, "La tilde solo puede caer en una de las tres últimas sílabas." + (/^έ.*(?:αμε|ατε)$/.test(a) ? " Al agregar *-με* o *-τε* se corre, y la *έ-* del principio desaparece." : " Si la palabra se alarga, la tilde se corre.")); return true; }
      if (!NOVISTAS[a]) {
        y = Object.keys(L.baja[llano(a)] || {}); var con2 = y.filter(function (q) { return q.replace(/[^άέήίόύώΐΰ]/g, "").length > 1; });
        if (con2.length && con2.length < y.length) y = y.filter(function (q) { return con2.indexOf(q) < 0; });
        if (y.length === 1 && POS.test(b) && tildeEn(y[0]) >= 3 && tildeEn(a) === 1) { marca(i, 1, "tono", arriba(segundo(y[0]), t), "Con *" + b + "* detrás lleva dos tildes: la suya, *" + y[0] + "*, y otra al final."); return true; }
        // la misma palabra, sin la segunda tilde que le pone la que sigue: está bien
        if (a.replace(/[^άέήίόύώΐΰ]/g, "").length === 1 && y.some(function (q) { var n = q.split(/(?=[άέήίόύώΐΰ])/); return n.length === 3 && llano(q) === llano(a) && q.indexOf(a.slice(0, n[0].length + n[1].length)) === 0; })) return false;
        var otra = (L.SON[suena(a)] || []).map(function (q) { return q[0]; }), todas = y.concat(otra.filter(function (q) { return y.indexOf(q) < 0; }));
        if (t.cap && !y.length && todas.length && (todas.length !== 1 || /^\s*[,!]/.test(src.slice(t.at + t.len)))) return false;
        if (todas.length === 1) { marca(i, 1, y.length ? "tono" : "ortografia", arriba(todas[0], t), y.length ? "La tilde va en otra sílaba." : "Suena igual, pero se escribe con otra letra."); return true; }
        if (todas.length) { marca(i, 1, y.length ? "tono" : "ortografia", null, "Así no existe. Puede ser *" + todas.slice(0, 3).join("* o *") + "*, según lo que quieras decir."); return true; }
      }
    }
    // -άουμε, πρέπεις: formas que no existen
    if (!conocida && (m = /^(.+)ά(ουμε|ετε|ουν|εις)$/.exec(a)) && V[m[1] + "άω"]) { marca(i, 1, "conjugacion", arriba(nucleos(x = m[1] + { "ουμε": "άμε", "ετε": "άτε", "ουν": "άνε", "εις": "άς" }[m[2]]).length < 2 ? llano(x) : x, t), "Los verbos en *-άω* pierden esa vocal: *μιλάω, μιλάς, μιλάει, μιλάμε, μιλάτε, μιλάνε*."); return true; }
    if (/^(?:πρέπω|πρέπεις|πρέπουμε|πρέπετε|πρέπουν)$/.test(a) && b === "να") { marca(i, 1, "conjugacion", arriba("πρέπει", t), "*Πρέπει* no cambia con la persona. La persona la dice el verbo que sigue: *πρέπει να πας*, tenés que ir."); return true; }

    if (!conocida && (m = /^(.+)ιέμα(στε|σταν)$/.exec(a))) { marca(i, 1, "conjugacion", arriba(m[1] + "ιόμα" + m[2], t), "En «nosotros» la vocal cambia: *βαριέμαι*, pero *βαριόμαστε*."); return true; }
    if (/^(?:πρόκειμαι|πρόκεισαι|πρόκεινται|προκειμαι)$/.test(a) && b === "να") { marca(i, 1, "conjugacion", arriba("πρόκειται", t), "*Πρόκειται* no cambia con la persona: *πρόκειται να μείνεις*, vas a quedarte."); return true; }
    if (/^ζά(?:ω|εις|ει|με|νε)$|^ζας$/.test(a) && !conocida) { marca(i, 1, "conjugacion", arriba({ "ζάω": "ζω", "ζάεις": "ζεις", "ζας": "ζεις", "ζάει": "ζει", "ζάμε": "ζούμε", "ζάνε": "ζουν" }[a], t), "«Vivir» es *ζω, ζεις, ζει, ζούμε, ζείτε, ζουν*."); return true; }
    if (m = /^(περί|παρά|υπό|έπρο)(γραψ|λειψ|βαλ|βλεψ)(α|ες|ε|αν)$/.exec(a)) { x = { "περίγραψ": "περιέγραψ", "παράλειψ": "παρέλειψ", "υπόβαλ": "υπέβαλ", "έπροβλεψ": "προέβλεψ" }[m[1] + m[2]]; if (x && (m[1] === "έπρο" || m[3] !== "ε" || /^(?:ο|η)$/.test(w(ini)) || hay(/^(?:χθες|χτες|πέρσι|πέρυσι)$/, ini, i))) { marca(i, 1, "conjugacion", arriba(x + m[3], t), "En este verbo la *έ* del pasado va adentro, detrás de la primera parte: *περι-έ-γραψα, υπ-έ-βαλα*."); return true; } }
    if (/έες$/.test(a) && (N[cambia(a, 2, "ας")] || []).some(function (q) { return q[0] === "m" && q[2] === "n"; })) { marca(i, 1, "plural", arriba(cambia(a, 3, "είς"), t), "Los que terminan en *-έας* hacen el plural en *-είς*: *οι συγγραφείς*."); return true; }
    if (a === "εν" && b === "το" && d === "μεταξύ") { marca(i, 3, "ortografia", arriba("εν τω μεταξύ", t), "Es una frase hecha del griego antiguo y quedó así: *εν τω μεταξύ*, mientras tanto."); return true; }
    // πόλες: los de la familia de πόλη
    if (!conocida && !pegado && tildeEn(a) && (m = /^(.+)ες$/.exec(a)) && (x = N[m[1] + "η"] ? m[1] + "η" : N[acentua(m[1] + "η", 2)] ? acentua(m[1] + "η", 2) : "") && (y = pasaN(L, x, "fpn")) && /εις$/.test(y)) { marca(i, 1, "plural", arriba(y, t), "Los nombres como *πόλη* hacen el plural en *-εις*: *οι πόλεις*."); return true; }

    /* --- να, θα, ας, μην, δεν --- */
    if (a === "θα" && /^δεν?$/.test(b)) { marca(i, 2, "orden", arriba("δεν θα", t), "La negación va adelante de *θα*."); return true; }
    if (a === "να" && b === "θα") { marca(i, 2, "conector", /^(?:είπ|λέ|λέν|νομίζ|πιστεύ|ξέρ|υποσχέθηκ|ελπίζ)/.test(y) ? "ότι θα" : null, "*Να* y *θα* no van juntos. Para contar lo que va a pasar, *ότι θα*. Para lo que se quiere o se pide, *να* solo."); return true; }
    if (a === "ας" && b === "δεν") { marca(i, 2, "negacion", arriba("ας μην", t), "Con *ας* se niega con *μην*."); return true; }
    if (a === "αν" && b === "μην") { marca(i, 2, "negacion", arriba("αν δεν", t), "Con *αν* («si») se niega con *δεν*."); return true; }
    if (a === "μακάρι" && b === "θα") { marca(i, 2, "conector", arriba("μακάρι να", t), "«Ojalá» va con *να*."); return true; }
    if (a === "και" && b === "να" && y === "αν") { marca(i, 2, "conector", "και", "*Αν και* («aunque») va con el verbo solo: *αν και είναι ακριβό*."); return true; }
    if (a === "αν" && b === "θα" && (/^(?:κι|και)$/.test(y) && /^(?:ακόμα|ακόμη)$/.test(w(i - 2)) || y === "εκτός") && solo(d, /^na1$/)) { marca(i, 2, "conector", "αν", "Detrás de *αν* va el verbo sin *θα*: *εκτός αν βρέξει*."); return true; }
    if (a === "αν" && /^(?:πού|πώς|πότε|ποιος|ποια|ποιο)$/.test(b)) { marca(i, 2, "conector", b, "Con *πού, πώς, πότε, ποιος* no hace falta *αν*: *με ρώτησε πού μένω*."); return true; }
    if (/^(?:ρώτησε|ρώτησα|ρώτησαν|ρώτησες|ρωτάει|ρωτάω)$/.test(a) && b === "ότι") { marca(i + 1, 1, "conector", "αν", "Lo que se pregunta va con *αν*, «si»: *με ρώτησε αν μιλάω ελληνικά*."); return true; }
    if (a === "εκτός" && b === "από" && solo(d, /^na1$/) && !N[d]) { marca(i + 1, 1, "conector", "αν", "«Salvo que» es *εκτός αν*: *εκτός αν αργήσεις*."); return true; }
    if (a === "αντί" && b === "να" && N[d] && !V[d]) { marca(i + 1, 1, "conector", "για", "Delante de una cosa, *αντί για*: *νερό αντί για κρασί*. *Αντί να* va con un verbo."); return true; }
    if (a === "σιγά" && b === "μην" && d === "να") { marca(i + 1, 2, "conector", "μην", "*Σιγά μην* va con el verbo solo: *σιγά μην έρθει*, qué va a venir."); return true; }
    if (t.start && /^(?:ο|η)$/.test(a) && /^(?:άνθρωπος|άντρας|γυναίκα|κοπέλα|κυρία|κύριος|φίλος|φίλη)$/.test(b) && d === "ότι") { marca(i + 2, 1, "conector", "που", "«La mujer que vive al lado»: detrás de una persona o una cosa, «que» es *που*."); return true; }
    if (t.start && a === "πριν" && solo(b, /^aor$/) && (x = tk.slice(i, fin).findIndex(function (q) { return q.p === ","; })) > 0 && solo(w(i + x + 1), /^aor$/)) { y = forma(b, /aor/, "na1"); marca(i + 1, 1, "conector", y, "*Πριν* («antes de») va con la forma de *να*, aunque ya haya pasado: *πριν φύγω, έκλεισα…*"); return true; }
    if (/^(?:θέλω|θα)$/.test(a) && (a === "θα" ? b === "θέλω" : false) && hay(/^παρακαλώ$/, i, fin)) { marca(i, 2, "registro", arriba("θα ήθελα", t), "Para pedir con cortesía, «quisiera» es *θα ήθελα*."); return true; }
    if (t.start && a === "αν" && /^(?:είχα|ήμουν|κέρδιζα|ήξερα|μπορούσα)$/.test(b)) {
      for (k = i + 2; k < fin && !(tk[k].p === ","); k++) { /* up to the comma */ }
      if (tk[k] && tk[k].p === "," && /^(?:θα|δεν)$/.test(w(k + 1))) { k++; if (w(k) === "δεν") k++; if (w(k) === "θα") { k++; while (CLI.test(w(k))) k++; if (solo(w(k), /^na1$/) && V[w(k)][0][2] === 0 && (y = forma(w(k), /na1/, "impf"))) { marca(k, 1, "tiempo", y, "«Si tuviera…, iría»: con *αν* y pasado, detrás de *θα* también va el pasado."); return true; } } }
    }
    if (t.start && a === "όταν" && V[b] && solo(b, /^aor$/)) {
      for (k = i + 2; k < fin && !(tk[k].p === ","); k++) { /* up to the comma */ }
      for (x = k + 1; x < k + 4 && !/^(?:έχω|έχει)$/.test(w(x)); x++) { /* the subject */ }
      if (tk[k] && tk[k].p === "," && /^(?:έχω|έχει)$/.test(w(x)) && solo(w(x + 1), /^na1$/) && !N[w(x + 1)] && !hay(/^(?:τώρα|πια|σήμερα|από)$/)) { marca(x, 1, "tiempo", w(x) === "έχω" ? "είχα" : "είχε", "Ya había pasado antes de otra cosa del pasado: «había comido», *είχε φάει*."); return true; }
    }
    if (/^(?:μετά|ύστερα|πριν)$/.test(a) && b === "από" && d === "να") { marca(i, 3, "conector", a === "πριν" ? t.o + " να" : arriba("αφού", t), a === "πριν" ? "«Antes de» con un verbo es *πριν* o *πριν να*, sin *από*: *πριν φύγω*." : "«Después de» con un verbo es *αφού*: *αφού έφαγα*, después de comer. Con una cosa, *μετά το φαγητό*."); return true; }
    if (a === "δε" && /^(?:κ|π|τ|ξ|ψ)/.test(b) && V[b] && !N[b]) { marca(i, 1, "ny", arriba("δεν", t), "Delante de *κ, π, τ, ξ, ψ* la *-ν* se escribe: *δεν ξέρω*.", true); return true; }
    if (a === "όταν" && b === "να") { marca(i, 2, "conector", t.o, "Detrás de *όταν* («cuando») va el verbo solo, sin *να*: *όταν γυρίσω*."); return true; }
    if (/^(?:θέλω|θέλεις|θέλει|θέλουμε|θέλετε|θέλουν|ήθελα|ήθελες|ήθελε|μπορώ|μπορείς|μπορεί|μπορούμε|μπορείτε|μπορούν|πρέπει|έπρεπε|προσπαθώ)$/.test(a) && b === "ότι") { marca(i + 1, 1, "conector", "να", "Lo que se quiere, se puede o hay que hacer va con *να*. *Ότι* es para contar un hecho: *ξέρω ότι…*"); return true; }
    if (/^(?:ότι|πως)$/.test(a) && /^(?:να|μην)$/.test(b) && /^(?:είπε|είπα|είπες|είπαν|λέει|λένε|ζήτησε|θέλει)$/.test(w(i - 1)) && d) { if (a === "πως") marca(i, 1, "tono", "πώς", "«Cómo» lleva tilde: *πώς να*, cómo hacer. Si es un pedido, va *να* solo."); else marca(i, 2, "conector", b === "να" ? "να" : "να μην", "Un pedido va con *να*, sin *ότι*: *μου είπε να περιμένω*, me dijo que esperara."); return true; }
    // la forma corta (φύγω, πάρω) no anda sola
    x = solo(b, /^na1$/); var nombre = N[b] || /[σξψ]εις$/.test(b);
    if (x) {
      var na1 = V[b][0];
      if (a === "ότι" && /^(?:για|με|σε|από|κάνε|κάνω|κάντε|πάρε|πάρτε|φάε|πες)$/.test(y)) { marca(i, 1, "ortografia", "ό,τι", "Acá es «lo que»: *ό,τι*, con coma. *Ότι* es el «que» de «creo que»."); return true; }
      if (/^(?:ότι|πως)$/.test(a)) { marca(i, 2, "conector", "να " + b, "*" + tk[i + 1].o + "* solo va detrás de *να* o *θα*. Un pedido lleva *να*: *μου είπε να φύγω*." + (a === "ότι" ? " Si querés decir «lo que», es *ό,τι*, con coma." : "")); return true; }
      if (/^(?:χωρίς|αντί|για|μέχρι|θέλω|θέλεις|θέλει|θέλουμε|θέλετε|θέλουν|μπορώ|μπορείς|μπορεί|μπορούμε|μπορείτε|μπορούν|πρέπει|έπρεπε|ήθελα|ήθελε|αρχίζω|προσπαθώ|σκοπεύω|ελπίζω)$/.test(a) && !(nombre && !/^(?:μπορ|πρέπ|έπρ)/.test(a)) && !(a === "μπορεί" && !t.start) && !(a === "για" && b === "δούμε") && !hay(/^(?:αν|όταν|όποι\p{L}+|όσ\p{L}+|όπου|όπως|όποτε|ό|εάν|άμα)$/u, ini, i)) { marca(i, 2, "na", t.o + " να " + b, "Entre las dos palabras va *να*: el griego no tiene una forma como «salir» o «comer»."); return true; }
      if (/^δεν?$/.test(a) && fin - ini > 2 && b !== y && b !== "φέρει" && !hay(/^(?:αν|εάν|άμα|όταν|μόλις|αφού|ίσως|μήπως|να|θα|ας|πριν|μέχρι|ώσπου|ώστε|μπας|εκτός|έως|εφόσον|είτε|ό|τι|ποιος|που|όπ\p{L}+|όσ\p{L}+|όποι\p{L}+)$/u, ini, i)) {
        y = forma(b, /na1/, "aor"); z = na1[2] === 1 || na1[2] === 4;
        marca(i, 2, "negacion", z ? arriba("μην", t) + " " + b : y ? t.o + " " + y : null, z ? "Para pedir que no, *μην*. *Δεν* cuenta que algo no pasa." : "Esa forma del verbo solo va detrás de *να*, *θα* o *μην*. Para contar lo que no pasó va el pasado."); return true;
      }
    }
    if (/^(?:μην|μη|θα|ας|να)$/.test(a) && solo(b, /^impc?$/) && !(a === "να" && t.start) && !pegado) { y = forma(b, /^imp$/, "na1") || forma(b, /^impc$/, "pres"); marca(i + 1, 1, "conjugacion", y, a === "μην" || a === "μη" ? "La forma de mandar (*" + tk[i + 1].o + "*) no se niega. Para pedir que no, *μην* y la forma de *να*." : "Detrás de *" + a + "* no va la forma de mandar."); return true; }
    if (/^δεν?$/.test(a) && solo(b, /^impc?$/)) { y = forma(b, /^imp$/, "na1") || forma(b, /^impc$/, "pres"); marca(i, 2, "negacion", y ? arriba("μην", t) + " " + y : null, "Para pedir que no: *μην* y la forma de *να*."); return true; }
    if (/^(?:θέλω|θέλεις|θέλουμε|θέλετε|μπορώ|μπορείς|μπορούμε|μπορείτε)$/.test(a) && b === "να" && solo(d, /^aor$/)) { marca(i + 2, 1, "tiempo", forma(d, /aor/, "na1"), "Detrás de *" + t.o.toLowerCase() + " να* no va el pasado: va la forma de *να*."); return true; }
    if (a === "θα" && solo(b, /^aor$/) && hay(MANANA2, ini, i) && !hay(/^(?:ότι|πως|που|για)$/, ini, fin)) { marca(i + 1, 1, "tiempo", forma(b, /aor/, "na1"), "Es algo que va a pasar: detrás de *θα* no va el pasado, va la forma de *να*."); return true; }
    if (/^(?:αρχίζω|αρχίζεις|αρχίζει|αρχίζουμε|αρχίζουν|άρχισα|άρχισες|άρχισε|αρχίσαμε|άρχισαν|αρχίσω|αρχίσεις|αρχίσει|συνεχίζω|συνεχίζει|συνέχισα|συνέχισε|συνεχίσω|συνηθίζω|συνήθιζα|συνήθισα)$/.test(a) && b === "να" && solo(d, /^na1$/) && T[V[d][0][0]].pres) { marca(i + 2, 1, "aspecto", forma(d, /na1/, "pres"), "Lo que empieza o sigue dura un rato: va la forma larga del verbo, la del presente."); return true; }
    // νομίζω ό,τι
    if (/^(?:νομίζω|νομίζει|νομίζουμε)$/.test(a) && b === "ό" && tk[i + 2] && tk[i + 2].p === "," && w(i + 3) === "τι") { marca(i + 1, 3, "ortografia", "ότι", "*Ότι*, todo junto, es nuestro «que». *Ό,τι*, con coma, es «lo que»."); return true; }
    if (a === "ότι" && ((/^(?:κι|και)$/.test(b) && d === "αν" && (t.start || /^(?:για|με|σε|από)$/.test(w(i - 1)))) || (/^(?:θέλω|θέλεις|θες|θέλει|θέλετε|θέλουν|μπορώ|μπορείς|μπορεί|μπορείτε|μπορούν)$/.test(b) && i + 2 >= fin && /^(?:κάνω|κάνεις|κάνε|κάνει|κάνετε|κάντε|κάνουν|πάρε|πάρτε|φάε|πες|πείτε|πιες|διάλεξε|αγόρασε|παίρνεις)$/.test(w(i - 1))))) { marca(i, 1, "ortografia", arriba("ό,τι", t), "Acá es «lo que»: *ό,τι*, con coma. *Ότι* es el «que» de «creo que»."); return true; }

    /* --- έχω con otro verbo --- */
    if (/^(?:έχω|έχεις|έχει|έχουμε|έχετε|έχουν|είχα|είχες|είχε|είχαμε|είχατε|είχαν)$/.test(a) && b) {
      var infin = null;
      if (solo(b, /^aor$/) && !N[b]) infin = forma(b, /aor/, "na1", 2);
      else if (es(b, /^na1$/) && !N[b] && V[b].every(function (q) { return q[2] !== 2; })) infin = forma(b, /na1/, "na1", 2);
      else if (!V[b] && !conoce(L, b) && /ει$/.test(b) && (m = V[cambia(b, 2, "α")]) && m[0][1] === "aor") infin = T[m[0][0]].na1 && T[m[0][0]].na1[2];
      if (infin) { marca(i, 2, "conjugacion", t.o + " " + infin, "Detrás de *έχω* el verbo va siempre en la misma forma, la que termina en *-ει*: *έχω γράψει, έχουμε γράψει*. La persona la dice *έχω*."); return true; }
      if (/^(?:το|τον|την|τη|τα|τις|τους|με|σε)$/.test(b) && solo(d, /^na1$/) && V[d].some(function (q) { return q[2] === 2; }) && !N[d] && !A[d]) { marca(i, 3, "orden", b + " " + t.o.toLowerCase() + " " + d, "La palabrita (*" + b + "*) va adelante de *έχω*."); return true; }
    }

    if (/^(?:έχω|έχεις|έχει|έχουμε|έχετε|έχουν|είχε|είχαν)$/.test(a) && !(V[b] || []).some(function (q) { return q[1] === "pres"; }) && (m = /^(.+(?:στ|θ|χτ|φτ))(?:ούν|ούμε|είτε|ώ|είς)$/.exec(b)) && !N[b] && !A[b]) { marca(i, 2, "conjugacion", t.o + " " + m[1] + "εί", "Detrás de *έχω* el verbo va siempre en la misma forma, la que termina en *-ει*: *έχουν χτιστεί*. La persona la dice *έχω*."); return true; }
    if (/^(?:είμαι|είσαι|είναι)$/.test(a) && (/^.+(?:στηκε|θηκε|χτηκε|φτηκε|στηκα|θηκα)$/.test(b) || a !== "είναι" && b !== "δω" && solo(b, /^(?:aor|na1)$/) && !N[b]) && y !== "που" && y !== "αν") { marca(i, 2, "conjugacion", null, "*" + t.o + "* no se junta con otro verbo así. Para lo que ya está hecho va una palabra como «escrito»: *είναι γραμμένο*."); return true; }

    /* --- el lugar de μου, σου, το… --- */
    if (t.start && /^(?:μου|με|το|τα|τον|την|του|της)$/.test(a) && solo(b, /^impc?$/) && V[b][0][2] === 1 && !pregunta && !tk.slice(i + 2, fin).some(function (q) { return q.w && solo(q.w, /^(?:aor|impf)$/); }) && !((L.forma["έ" + llano(b)] || V["έ" + llano(b)]) && hay(/^(?:και|κι)$/, i + 2, fin))) { marca(i, 2, "orden", arriba(b, t) + " " + a, "Al mandar o pedir, la palabrita va detrás: *δώσε μου*, dame."); return true; }
    if (/^(?:θα|να|ας|δεν|μην)$/.test(a) && /^(?:το|τα|τον|την|τη|τις)$/.test(b) && /^(?:μου|σου|του|της|μας|σας|τους)$/.test(d) && V[w(i + 3)] && !N[w(i + 3)]) { marca(i + 1, 2, "orden", d + " " + b, "Primero la persona (*" + d + "*) y después la cosa (*" + b + "*), como en «me lo das»."); return true; }
    if (/^(?:θέλω|θέλεις|θέλει|θέλουμε|θέλετε|θέλουν|μπορώ|μπορείς|μπορεί|μπορούμε|πρέπει)$/.test(a) && /^(?:το|τον|την|τη|τα|τις|τους)$/.test(b) && d === "να" && V[w(i + 3)] && !SER.test(w(i + 3)) && V[w(i + 3)].some(function (q) { return (V[a] || [[0, 0, -1]])[0][2] === q[2] || a === "πρέπει"; })) { marca(i + 1, 2, "orden", "να " + b, "La palabrita va pegada adelante del verbo al que acompaña: *" + a + " να " + b + " " + w(i + 3) + "*."); return true; }
    if (/^(?:τον|την|το|τα|τις)$/.test(b) && (corte(i + 2) || (/^(?:τον|την|τις)$/.test(b) && /^(?:καλά|συχνά|πάντα|σήμερα|αύριο|τώρα)$/.test(d)) || (b === "τα" && /^(?:μόνος|μόνη)$/.test(d))) && !(tk[i + 2] || {}).cita && solo(a, FINITO) && V[a].every(function (q) { return q[2] === 0 || q[2] === 2 && q[1] !== "pres" || q[2] === 3; }) && !N[a] && !es(a, /imp/) && !/…|\.\./.test(src.slice(tk[i + 1].at, tk[i + 1].at + 8)) && !/^(?:είμαι|έχω|είπα|είπε)$/.test(a)) { marca(i, 2, "orden", arriba(b + " " + a, t), "*" + b + "* va adelante del verbo, como en «lo veo»."); return true; }

    /* --- negar --- */
    if (a === "όχι" && b !== "ευχαριστώ" && !(t.start && /^(?:είναι|πρέπει|μπορώ)$/.test(b)) && solo(b, FINITO) && !N[b] && !A[b] && (t.start || /^(?:εγώ|εσύ|εμείς|εσείς|αυτός|αυτή)$/.test(w(i - 1)) || N[w(i - 1)]) && !pregunta) { marca(i, 1, "negacion", arriba("δεν", t), "Adelante de un verbo, «no» es *δεν*. *Όχι* es el «no» suelto." + (t.start ? " Si estabas contestando, falta la coma: *Όχι, " + b + "…*" : "")); return true; }
    if (t.start && /^(?:ποτέ|κανείς|κανένας|τίποτα|πουθενά)$/.test(a) && !pregunta && b) {
      k = i + 1; while (CLI.test(w(k))) k++;
      if (w(k) === "θα") k++;
      if (solo(w(k), FINITO) && !N[w(k)]) { marca(i, 1, "negacion", t.o + " δεν", "En griego *" + a + "* va con *δεν*, aunque esté adelante: *ποτέ δεν πίνω*, nunca tomo."); return true; }
    }
    if (t.start && /^(?:κανένας|κανείς)$/.test(a) && b === "από" && /^(?:τους|τις|τα)$/.test(d) && !pregunta && !hay(/^(?:δεν|δε|μην)$/)) { k = i + 4; if (!V[w(k)]) k++; if (solo(w(k), FINITO) && !N[w(k)]) { marca(k, 1, "negacion", "δεν " + w(k), "«Ninguno vino» lleva *δεν* en griego: *κανένας δεν ήρθε*."); return true; } }
    if ((t.start || /^(?:χθες|χτες|σήμερα)$/.test(y)) && solo(a, FINITO) && /^(?:τίποτα|κανέναν|πουθενά)$/.test(b) && !pregunta && !/,/.test(src.slice(t.at, tk[fin].at)) && !hay(/^(?:δεν|δε|μην|μη|αν|χωρίς|ούτε)$/)) { marca(i, 1, "negacion", "δεν " + a, "«No tengo nada» lleva las dos cosas también en griego: *δεν έχω τίποτα*."); return true; }

    /* --- αρέσει, με πονάει, με ενδιαφέρει --- */
    if (/^(?:με|σε|τον)$/.test(a) && /^(?:αρέσει|αρέσουν|άρεσε|άρεσαν)$/.test(b)) { marca(i, 1, "pronombre", arriba({ "με": "μου", "σε": "σου", "τον": "του" }[a], t), "«Me gusta» es *μου αρέσει*: las cosas le gustan *a* alguien."); return true; }
    if (/^(?:εγώ|εσύ)$/.test(a) && b === { "εγώ": "μου", "εσύ": "σου" }[a] && /^(?:αρέσει|αρέσουν|άρεσε|άρεσαν|λείπει|λείπουν)$/.test(d)) { marca(i, 1, "pronombre", arriba(a === "εγώ" ? "εμένα" : "εσένα", t), "«A mí me gusta»: *εμένα μου αρέσει*."); return true; }
    if (/^(?:τον|την|τη|με|σε)$/.test(a) && /^τηλεφ[ώω]ν/.test(b) && V[b] && !N[b]) { marca(i, 1, "pronombre", arriba({ "τον": "του", "την": "της", "τη": "της", "με": "μου", "σε": "σου" }[a], t), "Llamar por teléfono es *a* alguien: *του τηλεφώνησα*, lo llamé."); return true; }
    if (/^(?:τον|την|τη)$/.test(a) && /^(?:έδωσα|έδωσες|έδωσε|δίνω|είπα|έδειξα|έστειλα|στέλνω)$/.test(b) && /^(?:το|τα|τη|την|τον|ένα|μια|έναν|τους|τις)$/.test(d) && N[w(i + 3)] && !HORA2.test(w(i + 3)) && !hay(/^(?:σε|στον|στην|στο|στη|στους|στις|στα)$/, i, fin)) { marca(i, 1, "pronombre", arriba(a === "τον" ? "του" : "της", t), "Darle algo *a* alguien va con *του* o *της*: *του έδωσα τα κλειδιά*."); return true; }
    if (/^(?:απαγορεύεται|επιτρέπεται|αναμένεται|υπάρχει|κάνει|κοστίζει)$/.test(a) && /^(?:τον|την|τη)$/.test(b) && N[d] && (corte(i + 3) || /^(?:μετά|εδώ|για|από|στο|στη|στην|στον|στα)$/.test(w(i + 3))) && !CUANDO.test(d) && (!/^(?:κάνει|κοστίζει)$/.test(a) || y === "πόσο")) { y = pasa(N, d, b === "τον" ? "msn" : "fsn"); if (y) { marca(i + 1, 2, "caso", (b === "τον" ? "ο " : "η ") + y, "Es lo que está prohibido, lo que hay o lo que cuesta: va como el que hace la acción, *ο, η*."); return true; } }
    if (/^(?:πουλιέται|πωλείται|αναμένεται|απαιτείται|ενοικιάζεται)$/.test(a)) {
      k = i + 1; while (MASDEUNO.test(w(k)) || A[w(k)] && !N[w(k)]) k++;
      if (k < i + 4 && N[w(k)] && N[w(k)].every(function (q) { return q[1] === "p" && q[2] !== "g"; })) { marca(i, 1, "concordancia", arriba({ "πουλιέται": "πουλιούνται", "πωλείται": "πωλούνται", "αναμένεται": "αναμένονται", "απαιτείται": "απαιτούνται", "ενοικιάζεται": "ενοικιάζονται" }[a], t), "Son varias cosas: el verbo va en plural, como en «se venden»."); return true; }
    }
    if (/^(?:αρέσω|αρέσεις|αρέσουμε)$/.test(a) && (b === "να" || /^(?:τον|την|τη|το|τα|τις|τους)$/.test(b))) { marca(i, 1, "conjugacion", (POS.test(w(i - 1)) ? "" : a === "αρέσω" ? "μου " : a === "αρέσεις" ? "σου " : "μας ") + "αρέσει", "No sos vos el que gusta: es la cosa. *Μου αρέσει το σινεμά*, me gusta el cine."); return true; }
    if (/^(?:αρέσει|αρέσουν|λείπει|λείπουν)$/.test(a) && /^(?:τον|την|τη|τους)$/.test(b) && (N[d] || []).length && POS.test(w(i - 1)) && !CUANDO.test(d) && !(tk[i + 2] || {}).cita) { x = { "τον": "ο", "την": "η", "τη": "η", "τους": "οι" }[b]; y = b === "τον" ? pasa(N, d, "msn") : b === "τους" ? pasa(N, d, "mpn") : pasa(N, d, "fsn"); marca(i + 1, y ? 2 : 1, "caso", y ? x + " " + y : x, "Lo que gusta o falta es el que hace la acción: *μου αρέσει **ο** καφές*."); return true; }
    if (/^(?:αρέσουν)$/.test(a) && /^(?:το|η|ο)$/.test(b) && N[d] && N[d].some(function (q) { return q[1] !== "p"; }) && !hay(/^(?:και|κι|ούτε|ή|που|αλλά)$/, i, fin) && !/,/.test(src.slice(t.at, (tk[fin] || { at: src.length }).at))) { marca(i, 1, "concordancia", "αρέσει", "Lo que gusta es una sola cosa: *αρέσει*."); return true; }
    y = w(i - 1);
    if (/^(?:μου|σου)$/.test(a) && (t.start || /^(?:δεν|δε|θα|να|μην)$/.test(y)) && /^(?:ενδιαφέρει|ενδιαφέρουν|νοιάζει|ρώτησε|ρώτησες|ρωτάει|ρωτάς|ρωτάνε|ρώτησαν|ρωτήσεις|ρωτήσει|αγαπάει|αγαπάς|αγαπώ|αγαπάω|περιμένει|περιμένεις|βοηθάει|βοηθάς|βοήθησε|βοηθήσεις|βοηθήσει|πειράζει)$/.test(b) && !(/^(?:ο|η|το|τον|την|τη|τα|οι|τους|τις|ένα|μια|έναν)$/.test(d) && /^(?:περιμέν|βοήθ|βοηθ)/.test(b))) { x = a === "μου" ? "με" : "σε"; marca(i, 1, "pronombre", arriba(x, t), "Con este verbo va *με, σε, τον, την*: *με ρώτησε*, me preguntó."); return true; }
    if (/^(?:της|του)$/.test(a) && t.start && /^(?:ρώτησα|ρώτησες|ρωτάω|αγαπάω|αγαπώ|βοήθησα|περιμένω)$/.test(b) && !/^(?:το|τα|τη|την|τον|τις)$/.test(d)) { x = a === "της" ? "την" : "τον"; marca(i, 1, "pronombre", arriba(x, t), "Con este verbo va *με, σε, τον, την*: *τον ρώτησα*, le pregunté."); return true; }
    if (a === "με" && (/^(?:ζήτησε|ζητάει|ζήτησαν|ζητάνε|είπε|είπαν|είπες)$/.test(b) && /^(?:να|ότι|πως)$/.test(d) || /^(?:δίνει|έδωσε|έδωσαν|δίνουν|έδωσες|δίνεις)$/.test(b) && /^(?:το|τα|ένα|μια|έναν|την|τη|τον)$/.test(d) && N[w(i + 3)] && !hay(/^(?:σε|στον|στην|στο|στη|στους|στα)$/, i, fin))) { marca(i, 1, "pronombre", arriba("μου", t), "Decir, dar y pedir algo *a* alguien va con *μου, σου, του*: *μου έδωσε*, me dio."); return true; }
    if (a === "με" && /^(?:πονάω|πονώ)$/.test(b) && /^(?:ο|η|το|οι|τα)$/.test(d)) { marca(i + 1, 1, "conjugacion", /^(?:οι|τα)$/.test(d) ? "πονάνε" : "πονάει", "La que duele es la parte del cuerpo: *με πονάει το κεφάλι*, me duele la cabeza."); return true; }

    /* --- quién hace la acción y el verbo --- */
    var PER = { "εγώ": 0, "εσύ": 1, "εμείς": 3, "εσείς": 4 };
    if (a in PER && !V[y] && !(/^(?:και|κι|ή|ούτε|όσο|όπως|παρά|σαν|από|που|μόνο|αν)$/.test(y) && !(tk[i - 1] || {}).start)) {
      k = i + 1; while (ANTES.test(w(k)) && k < i + 4) k++;
      x = V[w(k)];
      for (z = i + 1; z <= k; z++) if (!unidas(src, tk, z)) x = null;
      if (x && !N[w(k)] && !A[w(k)] && !tk[k].cita && x.every(function (q) { return q[2] !== PER[a] && !/imp/.test(q[1].replace("impf", "")) && !IMPERS.test(q[0]); }) && !(/^(?:με|σε|μου|σου|μας|σας)$/.test(w(i + 1)) && x[0][2] !== 0) && !/^(?:λέει|λένε|λες)$/.test(w(k)) && !hay(/^(?:να|μην|ας|εσύ|εμείς|εσείς)$/, i + 1, k)) {
        z = T[x[0][0]][x[0][1]]; marca(k, 1, "conjugacion", z && z[PER[a]] || null, "La persona es *" + a + "* y el verbo dice otra."); return true;
      }
    }
    if ((t.start || /^(?:ότι|πως|γιατί|επειδή)$/.test(y) || (/^(?:χθες|χτες|σήμερα|αύριο|τώρα|τότε|πέρσι|πέρυσι)$/.test(y) && tk[i - 1].start && corte(i) === false)) && /^(?:ο|η|οι)$/.test(a) && !pegado) {
      k = i + 1; if (A[w(k)] && (N[w(k + 1)] || L.PROPIO[w(k + 1)])) k++;
      z = N[w(k)] || (a === "οι" ? A[w(k)] : null);
      if (z && !tk[k].cita && z.some(function (q) { return DET[a].some(function (g) { return g === q[0] + q[1] + q[2]; }); })) {
        var sujeto = k; k++; if (POS.test(w(k))) k++;
        while (/^(?:δεν|δε|θα|με|σε|τον|την|τη|το|τα|τις|συνήθως|πάντα|συχνά)$/.test(w(k))) k++;
        x = V[w(k)]; var plural = a === "οι", quiere = plural ? 5 : 2;
        for (z = i + 1; z <= k; z++) if (!unidas(src, tk, z)) x = null;
        // «ο Νίκος θέλω να έρθει»: el nombre es del verbo de atrás
        if (x && w(k + 1) === "να") x = null;
        if (x && k > sujeto && !N[w(k)] && !A[w(k)] && !tk[k].cita && !/^(?:λες|λένε|λέει|νομίζω|ξέρεις|ξέρω|θαρρείς)$/.test(w(k)) && x.every(function (q) { return q[2] !== quiere && !/^impc?$/.test(q[1]) && !IMPERS.test(q[0]) && q[0] !== "είμαι"; }) && !(x.every(function (q) { return q[1] === "na1"; }) && !hay(/^θα$/, sujeto, k)) && !(x[0][0] === "χρειάζομαι" && w(k + 1) === "να") && (plural ? x.every(function (q) { return q[2] === 2 || q[2] === 0; }) : true) && !(plural && x.some(function (q) { return /^(?:μπορώ|φαίνομαι|γίνομαι)$/.test(q[0]); }))) {
          y = T[x[0][0]][x[0][1]]; marca(k, 1, "concordancia", y && y[quiere] || null, "El verbo va con *" + tk[i].o + " " + tk[sujeto].o + "*: " + (plural ? "son varios." : "es uno solo, «él» o «ella».")); return true;
        }
        // Οι αιτήσεις υποβάλλεται
        if (plural && !x && !V[w(k)] && unidas(src, tk, k) && k > sujeto && (m = /^(.+)(εται|είται|ιέται|[σχφ]τηκε|θηκε)$/.exec(w(k))) && !/^(?:πρόκειται|φαίνεται|χρειάζεται|επιτρέπεται|απαγορεύεται|λέγεται|ακούγεται|χρειάστηκε)$/.test(w(k)) && !/^(?:να|ότι|πως|ο|η|το)$/.test(w(k + 1))) { marca(k, 1, "concordancia", m[2] === "εται" ? llano(m[1]) === m[1] ? null : m[1] + "ονται" : m[2] === "είται" ? m[1] + "ούνται" : m[2] === "ιέται" ? m[1] + "ιούνται" : m[1] + m[2].replace(/ε$/, "αν"), "El verbo va con *" + tk[i].o + " " + tk[sujeto].o + "*: son varios."); return true; }
      }
    }
    if ((t.start) && a === "τα" && N[b] && !A[b] && N[b].some(function (q) { return q[1] === "p"; })) {
      k = i + 2; if (POS.test(w(k))) k++; while (/^(?:δεν|δε|θα)$/.test(w(k))) k++;
      if ((m = /^(.+(?:[σχφ]τηκ|θηκ))ε$/.exec(w(k))) && !/^(?:θυμήθηκε|φοβήθηκε|σκέφτηκε|δέχτηκε|χρειάστηκε|εμπιστεύτηκε|ονειρεύτηκε|επισκέφτηκε|αρνήθηκε|παραδέχτηκε|υποσχέθηκε|φαντάστηκε|λυπήθηκε|διηγήθηκε|αποδέχτηκε|βαρέθηκε|ντράπηκε|εμφανίστηκε)$/.test(w(k)) && (!/^(?:ο|η|το|να|ότι)$/.test(w(k + 1)) || /^\d/.test((tk[k + 2] || {}).o || ""))) { marca(k, 1, "concordancia", m[1] + "αν", "*" + t.o + " " + tk[i + 1].o + "* son varios: el verbo va en «ellos»."); return true; }
      if ((/^(?:πάει|πηγαίνει|έρχεται|μένει|φεύγει|φτάνει|κοιμάται|κάθεται|κολυμπάει|κολυμπήσει|πήγε|ήρθε|έφυγε|έφτασε|χτίστηκε|έγινε|τρέχει|γελάει|πεινάει|βρίσκεται|αργεί|περνάει)$/.test(w(k))) && V[w(k)] && !/^(?:ο|η|το|να)$/.test(w(k + 1))) { x = V[w(k)][0]; marca(k, 1, "concordancia", T[x[0]][x[1]] && T[x[0]][x[1]][5] || null, "*" + t.o + " " + tk[i + 1].o + "* son varios: el verbo va en «ellos»."); return true; }
    }
    if (/^(?:υπάρχει|υπήρχε)$/.test(a) && /^(?:πολλοί|πολλές|πολλά|μερικοί|μερικές|μερικά|αρκετοί|αρκετές|αρκετά|λίγοι|λίγες|δύο|τρεις|τρία|τέσσερις|τέσσερα|πέντε)$/.test(b) && (N[d] || A[d]) && !/^(?:χρόνια|φορές|ώρες|μέρες|αιώνες|χρόνο)$/.test(d) && (N[d] || A[d]).every(function (q) { return q[1] !== "s"; })) { marca(i, 1, "concordancia", arriba(a === "υπάρχει" ? "υπάρχουν" : "υπήρχαν", t), "«Hay» cambia en griego: una cosa *υπάρχει*, varias *υπάρχουν*."); return true; }
    if (/^(?:υπάρχουν|υπήρχαν)$/.test(a) && /^(?:ένας|μια|μία|ένα)$/.test(b) && N[d] && N[d].some(function (q) { return q[1] === "s"; }) && !/^(?:σωρό|κάρο|εκατομμύριο|δισεκατομμύριο|πλήθος|τσούρμο)$/.test(d) && !hay(/^(?:και|κι|ή)$/, i, fin) && !/,/.test(src.slice(t.at, (tk[fin] || { at: src.length }).at))) { marca(i, 1, "concordancia", arriba(a === "υπάρχουν" ? "υπάρχει" : "υπήρχε", t), "Es una sola cosa: *υπάρχει*."); return true; }

    if (concuerdaSer(c, i, tk, w, ini, fin)) return true;

    /* --- el artículo y el nombre --- */
    if (/^(?:την|τη)$/.test(a) && b === "εαυτή") { marca(i, 2, "genero", "τον εαυτό", "*Ο εαυτός* es masculino siempre, también si habla de una mujer: *τον εαυτό της*."); return true; }
    if ((m = /^(σ?τ)(ην|η|ον|ο)$/.exec(a)) && /^οποί(?:ο|α|ον)$/.test(b) && (/η/.test(m[2]) ? b !== "οποία" : b === "οποία")) { marca(i, 2, "genero", t.o + " " + (/η/.test(m[2]) ? "οποία" : "οποίο"), "Las dos palabras van juntas: *στην οποία, στον οποίο, στο οποίο*."); return true; }
    if (/^(?:στην|στη)$/.test(a) && b === "μπουένος") { marca(i, 1, "genero", "στο", "*Το Μπουένος Άιρες* es neutro."); return true; }
    if (t.start && a === "τον" && N[b] && !HORA2.test(b) && /^(?:είναι|ήταν)$/.test(d) && !/^(?:πρωί|μεγάλο)$/.test(b) && (A[w(i + 3)] || []).some(function (q) { return q[0] + q[1] + q[2] === "msn"; }) && corte(i + 4)) { y = pasa(N, b, "msn"); if (y) { marca(i, 2, "caso", "Ο " + y, "Es de lo que se habla: va *ο*, y el nombre con *-ς*."); return true; } }
    if (/^(?:πολλοί|πολλές|πολλά|μερικοί|μερικές|αρκετές|λίγες)$/.test(a) && N[b] && !A[b] && !V[b] && !N[d] && !/^(?:φορά|κόσμο|καφέ)$/.test(b) && N[b].every(function (q) { return q[1] === "s" && q[2] !== "g"; }) && !L.PROPIO[b]) { x = { "ά": "n", "ς": "f", "ί": "m" }[a.slice(-1)]; if (x === N[b][0][0]) { marca(i + 1, 1, "plural", pasa(N, b, x + "p" + (x === "m" ? "n" : "a")), "Son varios: el nombre va en plural."); return true; } }
    if (/^(?:τέτοιος|τέτοια|τέτοιο|τέτοιον|πόση|πόσο|πόσα|πόσες|πόσοι|πόσους|ποια|ποιο|ποιος|ποιες|ποιοι|κάποιος|κάποια|κάποιο|κάποιες|κάποιοι)$/.test(a) && N[b] && !A[b] && !V[b] && !DOBLE2.test(b) && !L.PROPIO[b] && !(tk[i + 1] || {}).cita && N[b].every(function (q) { return !GENTE.test(q[3]) && q[2] !== "g"; })) {
      x = a.replace(/^(?:τέτοι|πόσ|ποι|κάποι)/, ""); z = { "ος": /^ms[n]/, "ον": /^msa/, "ο": /^(?:ns.|msa)/, "η": /^fs/, "α": /^(?:fs|np)./, "ες": /^fp/, "οι": /^mpn/, "ους": /^mpa/ }[x];
      if (/^πόσ/.test(a) && x === "α") z = /^np/;
      if (!N[b].some(function (q) { return z.test(q[0] + (q[1] === "x" ? "s" : q[1]) + q[2]) || (q[1] === "x" && z.test(q[0] + "p" + q[2])); }) && !(a === "ποιος" || a === "ποιοι" || a === "κάποιος") && !(/^πόσ/.test(a) && N[d])) { k = N[b][0]; m = /^(τέτοι|πόσ|ποι|κάποι)/.exec(a)[1]; y = k[1] === "p" ? { m: "ους", f: "ες", n: "α" }[k[0]] : { m: "ο", f: m === "πόσ" ? "η" : "α", n: "ο" }[k[0]]; marca(i, 1, "concordancia", arriba(m + y, t), "Va con *" + tk[i + 1].o + "*, que es " + GEN[k[0]] + (k[1] === "p" ? " y plural." : ".")); return true; }
    }
    if (t.start && /^καλ(?:ός|ή|ό)$/.test(a) && N[b] && !A[b] && corte(i + 2) || t.start && a === "καλός" && /^(?:μήνας|χρόνος)$/.test(b)) { k = GENTE.test(b) ? [a === "καλή" ? "f" : "m", "s"] : N[b][0]; if (a === "καλός" ? k[0] === "m" || k[0] === "n" : k[1] === "s" && k[0] !== { "καλή": "f", "καλό": "n" }[a] && !(k[0] === "m" && a === "καλό")) { y = k[0] === "m" ? "Καλό " + (pasa(N, b, "msa") || b) : (k[0] === "f" ? "Καλή " : "Καλό ") + b; marca(i, 2, k[0] === "m" ? "caso" : "concordancia", y, "Un deseo es algo que se da: «(que tengas) buen mes», *Καλό μήνα*. Y va con el nombre: *Καλό ταξίδι, Καλή χρονιά*."); return true; } }
    if (A[a] && !N[a] && N[b] && !A[b] && A[a].every(function (q) { return q[0] === "f" && q[2] === "g"; }) && N[b].every(function (q) { return q[0] === "f" && q[1] === "s" && q[2] !== "g"; })) { marca(i + 1, 1, "caso", b + "ς", "*" + t.o + "* ya es la forma de «de», y el nombre también tiene que llevarla: *καλής ποιότητας*."); return true; }
    if (/^(?:ο|η|το)$/.test(a) && N[b] && d === "πιο" && A[w(i + 3)] && /^(?:του|της|των)$/.test(w(i + 4)) && !/,/.test(src.slice(t.at, tk[i + 4].at))) { marca(i, 4, "orden", t.o + " πιο " + w(i + 3) + " " + tk[i + 1].o, "«La ciudad más grande» lleva *πιο* adelante del nombre: *η πιο μεγάλη πόλη*."); return true; }
    if (/^(?:όλη|όλο|όλον)$/.test(a) && /^(?:το|την|τη)$/.test(b) && N[d] && !tk[i + 2].cita && V[y] && !CLI.test(w(i - 2)) && (b === "το" ? a === "όλη" : a !== "όλη" && /^(?:μέρα|νύχτα|εβδομάδα)$/.test(d)) && N[d].some(function (q) { return q[0] === (b === "το" ? "n" : "f") && q[1] === "s"; })) { marca(i, 1, "concordancia", b === "το" ? "όλο" : "όλη", "Va con *" + b + " " + tk[i + 2].o + "*: *όλο το, όλη την*."); return true; }
    if (/^(?:ο|η|το)$/.test(a) && /^(?:μου|σου|μας)$/.test(b) && N[d] && !V[d] && FAMILIA.test(d)) { marca(i, 3, "orden", t.o + " " + tk[i + 2].o + " " + b, "«Mi, tu, su» van detrás del nombre: *η μητέρα μου*."); return true; }
    if (t.start && /^(?:μου|σου|μας)$/.test(a) && FAMILIA.test(b) && !V[b]) { x = N[b] && N[b][0]; marca(i, 2, "orden", (x ? { m: "Ο ", f: "Η ", n: "Το " }[x[0]] : "") + b + " " + a, "«Mi, tu, su» van detrás del nombre, y el nombre lleva su artículo: *η μητέρα μου*."); return true; }
    if (t.start && FAMILIA.test(a) && /^(?:μου|σου|μας)$/.test(b) && /^(?:μένει|δουλεύει|λέγεται|έχει|θέλει|μιλάει|ζει|πάει|ξέρει|μαγειρεύει|αγαπάει|ήρθε|πήγε|έφυγε)$/.test(d) || t.start && /^(?:μητέρα|πατέρας|αδελφή|αδελφός|αδερφή|αδερφός|γιαγιά|παππούς)$/.test(a) && /^(?:μου|σου|μας)$/.test(b) && d === "είναι" && /^(?:εδώ|εκεί|από|στο|στη|στην|στον|καλά)$/.test(w(i + 3)) && !pregunta) { x = N[a] && N[a][0]; marca(i, 1, "articulo", (x ? { m: "Ο ", f: "Η ", n: "Το " }[x[0]] : "") + a, "«Mi madre» lleva artículo en griego: *η μητέρα μου*, la madre mía."); return true; }
    if (/^κάθε$/.test(a) && b) {
      if (/^(?:ο|η|το|οι|τα)$/.test(b) && N[d]) { marca(i, 2, "articulo", t.o, "*Κάθε* va sin artículo: *κάθε μέρα*."); return true; }
      if (N[b] && !A[b] && N[b].every(function (q) { return q[1] === "p" && q[2] !== "g"; })) { y = pasa(N, b, N[b][0][0] + "sn"); marca(i, 2, "plural", y ? t.o + " " + y : null, "*Κάθε* («cada») va siempre con uno solo: *κάθε μέρα*, todos los días."); return true; }
    }
    if (/^(?:αυτός|αυτή|αυτό|αυτοί|αυτές|αυτόν|αυτήν|εκείνος|εκείνη|εκείνο|εκείνοι|εκείνες|εκείνον)$/.test(a) && N[b] && !A[b] && !V[b] && !tk[i + 1].cita && !L.PROPIO[b] && (t.start && solo(d, FINITO) && !/^(?:έγινε|γίνεται|γεννήθηκε)$/.test(d) && !GENTE.test(b) || /^(?:με|από|για|σε)$/.test(y) && !/^(?:αυτή|αυτό)$/.test(a) && corte(i + 2)) && !POS.test(d)) {
      x = { "αυτός": "msn", "αυτή": "fsn", "αυτό": "nsn", "αυτοί": "mpn", "αυτές": "fpn", "αυτόν": "msa", "αυτήν": "fsa", "εκείνος": "msn", "εκείνη": "fsn", "εκείνο": "nsn", "εκείνοι": "mpn", "εκείνες": "fpn", "εκείνον": "msa" }[a];
      if (N[b].some(function (q) { return q[0] + q[1] + q[2] === x; })) { marca(i, 2, "articulo", t.o + " " + DEF[x] + " " + tk[i + 1].o, "«Este libro» lleva artículo en griego: *αυτό **το** βιβλίο*."); return true; }
    }
    if (concuerda(c, i, tk, w, corte, y)) return true;
    // Μαρία είναι από…: el nombre propio lleva artículo
    if (t.start && t.cap && L.PROPIO[a] === 2 && !pregunta && (N[a] || []).some(function (q) { return q[2] === "n"; }) && /^(?:είναι|μένει|δουλεύει|μιλάει|θέλει|έχει|πάει|ξέρει|διαβάζει|πίνει|τρώει|αγαπάει|ήταν|πήγε|ήρθε|έφυγε|αγόρασε|έφαγε)$/.test(b)) { marca(i, 1, "articulo", (/ς$/.test(a) ? "Ο " : "Η ") + t.o, "Los nombres de persona llevan artículo: *η Μαρία, ο Νίκος*."); return true; }
    if (/^(?:με|σε|για)$/.test(a) && L.PROPIO[b] === 2 && tk[i + 1].cap && (corte(i + 2) && !tk[i + 2] || /^(?:και|στ|από|για)/.test(d) || (tk[i + 2] || {}).p) && !/ς$/.test(b) && !(tk[i + 2] && tk[i + 2].cap) && V[y]) { x = N[b][0][0] === "m" ? "τον" : "την"; if (x === "την" && !/^[αεηιουωάέήίόύώκπτξψ]/.test(b)) x = "τη"; marca(i, 2, "articulo", a === "σε" ? "σ" + x + " " + tk[i + 1].o : t.o + " " + x + " " + tk[i + 1].o, "Los nombres de persona llevan artículo también acá: *με τη Μαρία, με τον Νίκο*."); return true; }
    if (a === "σε" && new RegExp("^(?:" + LUGARES.replace(/ /g, "|") + ")$").test(b) && !/^(?:και|κι|ή)$/.test(d) && !(tk[i + 2] && (tk[i + 2].p === "," || tk[i + 2].cap)) && /^(?:μένω|μένεις|μένει|μένουμε|μένετε|μένουν|είμαι|είσαι|είναι|πάω|πας|πάει|πάμε|πήγα|πήγαμε|ζω|ζει|δουλεύω|δουλεύει|ταξιδεύω|πηγαίνω|ήμουν)$/.test(y)) { marca(i, 2, "articulo", (/^[κπτξψαεηιουωάέήίόύώ]/.test(b) ? "στην " : "στη ") + tk[i + 1].o, "Los países y las ciudades llevan artículo: *στην Αθήνα*, «en la Atenas»."); return true; }

    /* --- las palabras chicas detrás de las que va otra forma --- */
    if (/^(?:κιλό|μισόκιλο|λίτρο)$/.test(a) && b === "από" && N[d] && !A[d]) { marca(i + 1, 1, "sobrante", null, "Acá *από* sobra: «un kilo de papas» va sin nada en el medio, *ένα κιλό πατάτες*."); return true; }
    if (/^(?:αναφέρεται|αναφέρομαι|αναφέρονται)$/.test(a) && b === "για" && SE[d]) { marca(i + 1, 2, "preposicion", SE[d], "«Referirse a» es *αναφέρομαι σε*."); return true; }
    if (/^(?:λόγω|εξαιτίας|εναντίον|μέσω)$/.test(a) && /^(?:τον|την|τη|το|τα|τις)$/.test(b)) { x = { "τον": "του", "την": "της", "τη": "της", "το": "του", "τα": "των", "τις": "των" }[b]; y = N[d] ? pasa(N, d, (N[d][0][0]) + (x === "των" ? "p" : "s") + "g") : null; marca(i + 1, N[d] && y ? 2 : 1, "caso", N[d] && y ? x + " " + (tk[i + 2].cap ? y.charAt(0).toUpperCase() + y.slice(1) : y) : x, "Detrás de *" + a + "* va la forma de «de»: *του, της, των*."); return true; }
    if (a === "σύμφωνα" && y !== "τα" && /^(?:από|σε|στον|στην|στη|στο)$/.test(b) && (N[d] || /^(?:τον|την|τη|το|τους|τις|τα)$/.test(d))) { x = { "στον": "με τον", "στην": "με την", "στη": "με τη", "στο": "με το" }[b] || "με"; marca(i + 1, 1, "preposicion", x, "«Según» es *σύμφωνα με*."); return true; }
    if (a === "σύμφωνα" && b === "με" && /^(?:του|της|των)$/.test(d) && !/^(?:τον|την|τη|το|τους|τις|τα)$/.test(w(i + 4))) { x = { "του": "τον", "της": "την", "των": "τους" }[d]; k = N[w(i + 3)]; y = k ? pasa(N, w(i + 3), k[0][0] + k[0][1] + "a") : null; if (k) x = DEF[k[0][0] + k[0][1] + "a"]; marca(i + 2, y ? 2 : 1, "caso", y ? x + " " + (tk[i + 3].cap ? y.charAt(0).toUpperCase() + y.slice(1) : y) : d === "των" ? null : x, "Detrás de *με* van *τον, την, το*."); return true; }
    if (/^(?:είναι|είμαι|μένω|μένει|μένουμε|ήταν|βρίσκεται|μένουν|είμαστε)$/.test(y) && a === "κοντά" && b === "από" && /^(?:το|τον|την|τη|τα|τους|τις)$/.test(d)) { marca(i + 1, 2, "preposicion", SE[d], "«Cerca de» es *κοντά σε*: *κοντά στο σπίτι*. Con «lejos» sí va *από*."); return true; }
    if (/^(?:με|χωρίς|προς)$/.test(a) && N[b] && !A[b] && !V[b] && N[b].every(function (q) { return q[0] === "m" && q[2] === "n"; }) && !(tk[i + 1] || {}).cita) { y = pasa(N, b, "m" + N[b][0][1] + "a"); marca(i, 2, "caso", y ? t.o + " " + (tk[i + 1].cap ? y.charAt(0).toUpperCase() + y.slice(1) : y) : null, N[b][0][1] === "s" ? "Detrás de *" + a + "* el nombre pierde la *-ς*." : "Detrás de *" + a + "*, los que terminan en *-οι* pasan a *-ους*."); return true; }
    if (/^(?:με|χωρίς)$/.test(a) && MASDEUNO.test(b) && N[d] && !A[d] && N[d].every(function (q) { return q[0] === "m" && q[1] === "p" && q[2] === "n"; }) && /οι$|οί$/.test(d)) { marca(i + 2, 1, "caso", pasa(N, d, "mpa"), "Detrás de *" + a + "*, los que terminan en *-οι* pasan a *-ους*."); return true; }
    // έχω τρεις αδελφοί, θέλω ένας καφές, αγοράζω οι ντομάτες
    if (/^(?:έχω|έχεις|έχουμε|έχετε|θέλω|θέλεις|θέλουμε|θέλετε|βλέπω|βλέπεις|είδα|πίνω|πίνουμε|τρώω|αγοράζω|αγόρασα|αγοράζουμε|παίρνω|πήρα|ψάχνω|ξέρω|γνώρισα|γνωρίζω|διαβάζω|βρήκα|περιμένω|αγαπάω|αγαπώ|χρειάζομαι|συνάντησα|χρειαζόμαστε|φέρνω)$/.test(a) && !SER.test(a)) {
      if (b === "ένας" && d && d !== "ένας") { y = pasa(N, d, "msa") || (N[d] && N[d].some(function (q) { return q[0] + q[1] + q[2] === "msa"; }) ? d : null); marca(i + 1, y ? 2 : 1, "caso", y ? "έναν " + y : "έναν", "No hace la acción, la recibe: *ένας* pasa a *έναν* y el nombre pierde la *-ς*."); return true; }
      if (b === "οι" && N[d] && !(tk[i + 2] || {}).cita && (corte(i + 3) || /^(?:και|για|από|στο|στη|στην|στον)$/.test(w(i + 3)))) { y = N[d].some(function (q) { return q[0] === "f"; }) ? "τις " + d : pasa(N, d, "mpa") ? "τους " + pasa(N, d, "mpa") : null; marca(i + 1, 2, "caso", y, "No hacen la acción, la reciben: *οι* pasa a *τους* o *τις*."); return true; }
      if ((MASDEUNO.test(b) || /^(?:πολλοί|μερικοί|λίγοι)$/.test(b)) && N[d] && !A[d] && !(tk[i + 2] || {}).cita && /(?:οι|οί)$/.test(d) && N[d].every(function (q) { return q[0] === "m" && q[2] === "n"; }) && !V[w(i + 3)] && !hay(/^να$/, i, fin)) { x = /λοί$|οί$|οι$/.test(b) && !MASDEUNO.test(b) ? { "πολλοί": "πολλούς", "μερικοί": "μερικούς", "λίγοι": "λίγους" }[b] : b; marca(i + 1, 2, "caso", x + " " + pasa(N, d, "mpa"), "No hacen la acción, la reciben: *-οι* pasa a *-ους*."); return true; }
    }
    if (/^(?:έχω|έχεις|έχει|έχουμε|έχετε|έχουν|θέλω|θέλεις|ψάχνω|βρήκα|είχα|χρειάζομαι)$/.test(a)) {
      k = b === "πολύ" ? i + 2 : i + 1; x = w(k);
      if (N[x] && unidas(src, tk, k) && !A[x] && !V[x] && !tk[k].cap && N[x].every(function (q) { return q[0] === "m" && q[1] === "s" && q[2] === "n"; }) && (corte(k + 1) || /^(?:για|να|και|σε|με|από|αλλά)$/.test(w(k + 1))) && (y = pasa(N, x, "msa"))) { marca(k, 1, "caso", y, "No hace la acción: es lo que se tiene o se quiere, y el nombre pierde la *-ς*."); return true; }
    }
    if (a === "σηκώνω" && b === "στις" && (HORAS[d] || /^\d/.test((tk[i + 2] || {}).o || "")) && (corte(i + 3) || w(i + 3) === "και" || w(i + 3) === "το")) { marca(i, 1, "conjugacion", arriba("σηκώνομαι", t), "«Me levanto» es *σηκώνομαι*. *Σηκώνω* es levantar otra cosa."); return true; }
    if (/^(?:είμαι|είσαι|ήμουν)$/.test(a) && b === "έναν" && !/^(?:χρόνο|μήνα|αιώνα)$/.test(d)) { y = pasa(N, d, "msn"); marca(i + 1, y ? 2 : 1, "caso", y ? "ένας " + y : "ένας", "Con «soy» no hay nadie que reciba nada: *είμαι ένας φίλος*."); return true; }

    /* --- cuántos, a qué hora, qué día --- */
    if (/^(?:τρεις|τέσσερις)$/.test(a) && N[b] && !A[b] && N[b].every(function (q) { return q[0] === "n"; }) && !/^(?:στις|τις|οι)$/.test(y) || /^(?:τρεις|τέσσερις)$/.test(a) && /^(?:εκατομμύρια|δισεκατομμύρια)$/.test(b)) { marca(i, 1, "concordancia", arriba(a === "τρεις" ? "τρία" : "τέσσερα", t), "Tres y cuatro cambian: con un nombre de *το* van *τρία, τέσσερα*."); return true; }
    if (/^(?:τρία|τέσσερα)$/.test(a) && N[b] && !A[b] && N[b].every(function (q) { return q[0] !== "n" && q[1] === "p"; })) { marca(i, 1, "concordancia", arriba(a === "τρία" ? "τρεις" : "τέσσερις", t), "Tres y cuatro cambian: con un nombre de *ο* o de *η* van *τρεις, τέσσερις*."); return true; }
    if (MASDEUNO.test(a) && N[b] && !A[b] && !V[b] && !L.PROPIO[b] && b !== "καφέ" && !/^(?:στις|στη|στην|το|του|στο|και|παρά|κατά|αριθμό|αριθμός|νούμερο|εκατό)$/.test(y) && !MASDEUNO.test(y) && !/^(?:πρωί|βράδυ|μεσημέρι|απόγευμα|νύχτα|ώρα|κόμμα)$/.test(b) && N[b].every(function (q) { return q[1] === "s" && q[2] !== "g"; }) && !(tk[i + 1] || {}).cap && !N[d] && !A[d]) { var y0 = y; y = pasa(N, b, N[b][0][0] + "pa"); marca(i + 1, 1, "plural", N[b][0][0] !== "m" ? y : V[y0] || /^(?:με|για|σε|από)$/.test(y0) ? y : null, "Son más de uno: el nombre va en plural."); return true; }
    if (/^(?:δύο|δυο|τρία|τέσσερα|πέντε|έξι|δέκα)$/.test(a) && b === "χίλια" && !/^(?:στα|στις)$/.test(y)) { marca(i, 2, "plural", (a === "τρία" ? "τρεις" : a === "τέσσερα" ? "τέσσερις" : a) + " χιλιάδες", "«Mil» es *χίλια*. Desde dos mil, *χιλιάδες*."); return true; }
    if (/^(?:για|της|του)$/.test(a) && b === "εκατό" && (/^\d/.test(y) || (y && NUM.test(y))) && corte(i + 2)) { marca(i, 2, "preposicion", "τοις εκατό", "«Por ciento» es una frase hecha: *τοις εκατό*."); return true; }
    if (a === "στις" && /^(?:μία|μια|ένα)$/.test(b)) { marca(i, 2, "articulo", "στη μία", "La una es una sola: *στη μία*. Desde las dos, *στις*."); return true; }
    if (a === "στις" && /^(?:τρία|τέσσερα)$/.test(b)) { marca(i + 1, 1, "concordancia", b === "τρία" ? "τρεις" : "τέσσερις", "Las horas van en femenino: *στις τρεις, στις τέσσερις*."); return true; }
    if (/^(?:στη|στην)$/.test(a) && HORAS[b] && (corte(i + 2) || /^(?:και|παρά|το|ακριβώς|η|για|με)$/.test(d))) { marca(i, 1, "articulo", arriba("στις", t), "Desde las dos, la hora va en plural: *στις δύο, στις τρεις*."); return true; }
    if (a === "είναι" && /^(?:τρία|τέσσερα)$/.test(b) && (/^(?:και|παρά)$/.test(d) && /^(?:μισή|τέταρτο|πέντε|δέκα|είκοσι)$/.test(w(i + 3)) || d === "η") && (!y || y === "ώρα")) { marca(i + 1, 1, "concordancia", b === "τρία" ? "τρεις" : "τέσσερις", "Las horas van en femenino: *είναι τρεις*, son las tres."); return true; }
    if (t.start && /^(?:στη|στην|στο|στον)$/.test(a) && (DIA.test(b) || /^(?:πρωί|βράδυ|απόγευμα|μεσημέρι|καλοκαίρι)$/.test(b) || MESES[b]) && !/^(?:παρασκευή|κυριακή)$/.test(b) && (solo(d, FINITO) || /^(?:δεν|θα)$/.test(d))) { x = a.slice(1).replace(/^τη$/, /^[κπτ]/.test(b) ? "την" : "τη"); marca(i, 1, "preposicion", arriba(x, t), "Para decir cuándo, el día y el momento van solo con el artículo, sin *σε*: *το βράδυ*, *τη Δευτέρα*."); return true; }
    if (/^(?:γεννήθηκα|γεννήθηκε|γεννήθηκαν|πέθανε|χτίστηκε|έγινε|τελείωσε|άρχισε|ήρθα|ήρθε)$/.test(a) && b === "στο" && tk[i + 2] && /^(?:1[0-9]|20)\d\d$/.test(tk[i + 2].o)) { marca(i + 1, 1, "preposicion", "το", "El año va solo con el artículo: *το 1985*, en 1985."); return true; }
    if ((/^(?:[1-9]|[12]\d|3[01])$/.test((tk[i - 1] || {}).o || "") || (MASDEUNO.test(y) && w(i - 2) === "στις")) && (x = MESES[a.replace(/ς$/, "")]) && /[\dα-ωά-ώ] +$/.test(src.slice(0, t.at))) { marca(i, 1, "caso", x, "En una fecha, el mes va en la forma de «de»: *5 Αυγούστου*, 5 de agosto."); return true; }

    /* --- πολύ, πιο --- */
    if (a === "πολύ" && N[b] && !A[b] && !V[b] && !(tk[i + 1] || {}).cita && !L.PROPIO[b] && !/^(?:κρύα|καλά)$/.test(b) && N[b].every(function (q) { return q[1] === "p" && q[2] !== "g"; }) && (/^(?:έχω|έχει|έχουμε|έχουν|έχεις|είχα|είχε|είχαμε|υπάρχουν|θέλω|αγόρασα|πήρα|είδα|διαβάζω|διάβασα|κάνω|έκανα|με|σε|για|από|και|ξέρω|τρώω|πίνω|μιλάω|βλέπω)$/.test(y) || t.start)) { x = N[b][0][0]; marca(i, 1, "concordancia", arriba(x === "n" ? "πολλά" : x === "f" ? "πολλές" : N[b].some(function (q) { return q[2] === "a"; }) && !t.start ? "πολλούς" : "πολλοί", t), "«Muchos» va con el nombre: *πολλοί φίλοι, πολλές μέρες, πολλά βιβλία*. *Πολύ* no cambia solo cuando es «muy»."); return true; }
    if (a === "πολλή" && b && (N[b] && !A[b] && N[b].every(function (q) { return q[0] !== "f" && q[1] === "s"; }) || A[b] && !(N[b] || N[d]) || /^(?:καλά|ωραία|νωρίς|αργά|συχνά|λίγο|κοντά|μακριά)$/.test(b))) { marca(i, 1, "concordancia", arriba("πολύ", t), A[b] || !N[b] ? "«Muy» es *πολύ* y no cambia nunca." : "*" + tk[i + 1].o + "* no es femenino: va con *πολύς* o *πολύ*."); return true; }
    if (/^(?:πολλά|πολλοί|πολλές)$/.test(a) && A[b] && !N[b] && SER.test(y) && corte(i + 2) && A[b].every(function (q) { return q[1] === "s"; })) { marca(i, 1, "concordancia", "πολύ", "«Muy» es *πολύ* y no cambia nunca."); return true; }
    if (a === "πιο" && /^(?:καλύτερ|μεγαλύτερ|μικρότερ|χειρότερ|περισσότερ|λιγότερ|ακριβότερ|φτηνότερ|ψηλότερ|νεότερ|ομορφότερ|ευκολότερ|δυσκολότερ)/.test(b)) { marca(i, 2, "comparativo", tk[i + 1].o, "*" + tk[i + 1].o + "* ya dice «más»: va sin *πιο*, como «mejor» y no «más mejor»."); return true; }
    if (a === "πιο" && A[b] && d === "ότι" && (/^(?:εμένα|εσένα)$/.test(w(i + 3)) && corte(i + 4) || /^(?:τον|την|τη)$/.test(w(i + 3)) && N[w(i + 4)] && !V[w(i + 4)] && (corte(i + 5) || POS.test(w(i + 5)) && corte(i + 6)))) { marca(i + 2, 1, "comparativo", "από", "«Más alto que» es *πιο ψηλός από*."); return true; }

    /* --- palabras que suenan igual --- */
    if (pregunta && a === "που" && y === "" && w(i - 2) === "λες" && V[b]) { marca(i, 1, "tono", "πού", "«¿Dónde?» lleva tilde: *πού*. Sin tilde, *που* es «que»."); return true; }
    if (t.start && pregunta && a === "που" && (V[b] || /^(?:θα|να|με|σε|το|τον|την|τα)$/.test(b))) { marca(i, 1, "tono", arriba("πού", t), "«¿Dónde?» lleva tilde: *πού*. Sin tilde, *που* es «que»."); return true; }
    if (t.start && pregunta && a === "πως") { marca(i, 1, "tono", arriba("πώς", t), "«¿Cómo?» lleva tilde: *πώς*. Sin tilde, *πως* es «que»."); return true; }
    if (/^(?:ξέρω|ξέρεις|ξέρει|ξέρετε|ρώτησα|ρώτησε|ρωτάω|ρωτάει)$/.test(a) && /^(?:που|πως)$/.test(b) && (b === "που" && /^(?:είναι|μένει|μένεις|μένουν|πάει|πάνε|βρίσκεται|είσαι)$/.test(d) || b === "πως" && /^(?:σε|τον|την|το|λέγεται|λέγεσαι)$/.test(d) && /^(?:λένε|λέτε|γράφεις|γράφεται)$/.test(b === "πως" && /^λέγ/.test(d) ? "λένε" : w(i + 3)))) { marca(i + 1, 1, "tono", b === "που" ? "πού" : "πώς", "Es una pregunta adentro de otra oración: «sé dónde», «sé cómo». Va con tilde, *πού, πώς*."); return true; }
    if (/^(?:νομίζω|πιστεύω|νομίζει|πιστεύει|νομίζουμε)$/.test(a) && b === "πώς") { marca(i + 1, 1, "tono", "πως", "«Creo que» es *νομίζω πως*, sin tilde. Con tilde es «cómo»."); return true; }
    if (t.start && a === "ο" && N[b] && b !== "κόσμος" && d === "πού" && V[w(i + 3)] && !pregunta) { marca(i + 2, 1, "tono", "που", "«El hombre que»: *που*, sin tilde. Con tilde es «¿dónde?»."); return true; }
    if (/^(?:τι|πώς)$/.test(a) && b === "κανείς" && corte(i + 2)) { marca(i + 1, 1, "tono", "κάνεις", "«Hacés» es *κάνεις*, con la fuerza al principio. *Κανείς* es «nadie»."); return true; }
    if (t.start && a === "πότε" && b === "δεν" && !pregunta && final && !/^(?:ξέρω|θυμάμαι|λέω|έχω)$/.test(d)) { marca(i, 1, "tono", arriba("ποτέ", t), "«Nunca» es *ποτέ*. *Πότε* es «¿cuándo?»."); return true; }
    if (/^δεν?$/.test(a) && V[b] && d === "πότε" && corte(i + 3) && !/^(?:ρωτάω|ξέρω|θυμάμαι|λέω|καταλαβαίνω|μαθαίνω|αποφασίζω|βλέπω|ακούω|γνωρίζω)$/.test(V[b][0][0])) { marca(i + 2, 1, "tono", "ποτέ", "«Nunca» es *ποτέ*. *Πότε* es «¿cuándo?»."); return true; }
    if (t.start && a === "πότε" && /^(?:ήμουν|είμαι|έχω|ήταν|μένω|έμενα)$/.test(b) && final === "." && /,/.test(src.slice(t.at, tk[fin].at)) && !hay(/^πότε$/, i + 1)) { marca(i, 1, "lexico", arriba("όταν", t), "*Πότε* es solo para preguntar. «Cuando era chico» es *όταν*."); return true; }
    if (t.start && pregunta && a === "πιο" && (b === "είναι" || N[b])) { marca(i, 1, "ortografia", arriba("ποιο", t), "«¿Cuál?» se escribe *ποιο*. *Πιο* es «más»."); return true; }
    if (t.start && pregunta && a === "πια" && (b === "είναι" && /^(?:η|αυτή)$/.test(d) || N[b])) { marca(i, 1, "ortografia", arriba("ποια", t), "«¿Quién?» y «¿cuál?», en femenino, se escriben *ποια*. *Πια* es «ya»."); return true; }
    if (a === "ποιο" && A[b] && (/^(?:είναι|ήταν|είμαι|πολύ|ο|η|τον|την)$/.test(y)) && !pregunta) { marca(i, 1, "ortografia", "πιο", "«Más» se escribe *πιο*. *Ποιο* es «¿cuál?»."); return true; }
    if (t.start && a === "ή" && N[b] && N[b].some(function (q) { return q[0] + q[1] + q[2] === "fsn"; }) && (POS.test(d) || solo(d, FINITO)) && !hay(/^ή$/, i + 1)) { marca(i, 1, "ortografia", "Η", "El artículo es *η*, sin tilde. *Ή* es «o»."); return true; }

    /* --- el segundo acento --- */
    if (POS.test(b) && !pegado && !V[a] && (m = tildeEn(a)) >= 3 && a.replace(/[^άέήίόύώΐΰ]/g, "").length === 1 && (N[a] || []).some(function (q) { return q[2] !== "g"; }) && !A[a]) {
      var nu = nucleos(a), real = 0;
      for (k = nu.length - m; k < nu.length; k++) if (!(/^(?:ι|υ|ει|οι)$/.test(nu[k][1]) && nu[k + 1] && nu[k + 1][0] === nu[k][0] + nu[k][1].length && !/^(?:οικογένεια|προσπάθεια|βοήθεια|άδεια|υπόθεση|κυβέρνηση)$/.test(a))) real++;
      z = /^(?:μου|σου|μας|σας)$/.test(b);
      if (real === 3 && (z ? (corte(i + 2) && !(tk[i + 2] || {}).cita) || /^(?:και|στο|στη|στην|στον|στα|στις|από|με|για|σε|μένει|ζει|δουλεύει|αλλά)$/.test(d) || (a === "όνομα" && d === "είναι") : (!!(tk[i + 2] || {}).p || i + 2 >= tk.length) || /^(?:και|από|μένει|ζει|αλλά)$/.test(d)) && !V[y] && (!/^(?:το|τα|τη|την|τον)$/.test(b))) { marca(i, 1, "tono", segundo(t.o), "Una palabra con la fuerza en la antepenúltima toma otra tilde al final cuando le siguen *μου, σου, του…*: *το όνομά μου*."); return true; }
    }

    /* --- a quién se le habla --- */
    if (/^(?:αγαπητέ|αξιότιμε)$/.test(a) && b === "κυρία" || a === "αγαπητή" && b === "κύριε") { marca(i, 1, "genero", arriba(b === "κυρία" ? (a === "αγαπητέ" ? "αγαπητή" : "αξιότιμη") : "αγαπητέ", t), "El saludo va con la persona: *Αγαπητή κυρία, Αγαπητέ κύριε*."); return true; }
    if (/^(?:αγαπητός|αξιότιμος)$/.test(a) && /^(?:κύριε|κύριος)$/.test(b) && t.start) { marca(i, 2, "caso", arriba(a.replace(/ος$|ός$/, a === "αγαπητός" ? "έ" : "ε"), t) + " " + (tk[i + 1].cap ? "Κύριε" : "κύριε"), "Para dirigirse a alguien, *-ος* pasa a *-ε*: *Αξιότιμε κύριε*."); return true; }
    if (/^(?:αγαπητέ|κύριε|φίλε)$/.test(a) && (tk[i + 1] || {}).cap && /ς$/.test(b)) { x = tk[i + 1].o; y = /(?:πουλ|ίδ|άκ|ιν)ος$/.test(b) ? x.slice(0, -2) + "ε" : /(?:ης|ής|ας|άς)$/.test(b) || L.PROPIO[b] === 2 && b !== "αλέξανδρος" ? x.slice(0, -1) : null; marca(i + 1, 1, "caso", y, "Al llamar a alguien, el nombre pierde la *-ς*: *κύριε Παπαδόπουλε, Νίκο, Γιάννη*."); return true; }
    if (/^(?:γεια|καλημέρα|καλησπέρα)$/.test(a) && t.start && !/\n/.test(src.slice(t.at, (tk[i + 3] || tk[tk.length - 1]).at))) {
      k = i + 1; if (/^(?:σου|σας)$/.test(w(k))) k++; z = !w(k) && tk[k] && tk[k].p === ","; if (z) k++;
      if (z && /^(?:ο|η)$/.test(w(k)) && L.PROPIO[w(k + 1)] === 2 && !w(k + 2)) { marca(k, 2, "articulo", / *ς$/.test(w(k + 1)) ? tk[k + 1].o.slice(0, -1) : tk[k + 1].o, "Al llamar a alguien, el nombre va sin artículo."); return true; }
      if (L.PROPIO[w(k)] === 2 && /ς$/.test(w(k)) && (!z && !V[w(k + 1)] || tk[k + 1] && tk[k + 1].p === "!") && !w(k + 1)) { marca(k, 1, "caso", w(k) === "αλέξανδρος" ? "Αλέξανδρε" : w(k) === "παύλος" ? "Παύλο" : tk[k].o.slice(0, -1), "Al llamar a alguien, el nombre pierde la *-ς*: *Γεια σου, Νίκο!*"); return true; }
    }
    if ((m = /^(.*[άέήίόύώ].*[ξψ])ε$/.exec(a)) && !V[a] && w(i - 2) === "παιδιά" && tk[i - 1].p === "," && tk[i - 2].start) { marca(i, 1, "registro", m[1] + "τε", "Le hablás a varios: el pedido va en la forma de *εσείς*."); return true; }
    if (es(a, /^impc?$/) && (t.start || (tk[i - 1] || {}).p) && (x = V[a].filter(function (q) { return /^impc?$/.test(q[1]) && q[2] === 1; })[0]) && (/^παιδιά$/.test(w(i - 2)) && (tk[i - 1] || {}).p === "," && tk[i - 2].start || /σας παρακαλώ/.test(src.slice(t.at, (tk[fin] || { at: src.length }).at)))) { y = T[x[0]][x[1]]; marca(i, 1, "registro", a === "έλα" ? arriba("ελάτε", t) : y && y[4] ? arriba(y[4], t) : null, "Le hablás a varios o de *usted*: el pedido va en la forma de *εσείς*."); return true; }
    if (t.start && a === "κύριε" && (tk[i + 1] || {}).cap && (tk[i + 2] || {}).p === "," && pregunta && (x = V[w(k = /^(?:πού|πώς|τι|πότε)$/.test(w(i + 3)) ? i + 4 : i + 3)]) && x.every(function (q) { return q[1] === "pres" && q[2] === 2; }) && /^(?:θέλει|μένει|δουλεύει)$/.test(w(k))) { marca(k, 1, "registro", T[x[0][0]].pres[4], "Le hablás a él, de *usted*: el verbo va en la forma de *εσείς*."); return true; }

    /* --- ayer, la edad, la hora de preguntar --- */
    if (/^(?:χθες|χτες|προχθές|προχτές|πέρσι|πέρυσι)$/.test(a) && t.start) {
      k = i + 1; while (/^(?:το|βράδυ|πρωί|απόγευμα|μεσημέρι|εγώ|εσύ|εμείς|εσείς|δεν|με|σε|τον|την|τη|τα|μου|σου)$/.test(w(k))) k++;
      if (/^(?:έχω|έχεις|έχει|έχουμε|έχετε|έχουν)$/.test(w(k)) && es(w(k + 1), /^na1$/) && !N[w(k + 1)]) { y = T[V[w(k + 1)].filter(function (q) { return q[1] === "na1"; })[0][0]].aor; marca(k, 2, "tiempo", y && y[V[w(k)][0][2]] || null, "Con una fecha cerrada (ayer, el año pasado) va el pasado simple, sin *έχω*."); return true; }
      if (k > i + 1 && solo(w(k), /^pres$/) && !N[w(k)] && T[V[w(k)][0][0]].aor && !hay(/^(?:που|όταν|ότι|πως|γιατί)$/, i, k)) { y = T[V[w(k)][0][0]].aor[V[w(k)][0][2]]; marca(k, 1, "tiempo", y || null, "*" + t.o + "* pide pasado."); return true; }
      if (k === i + 1 && /^(?:πάμε|πάνε|πάει|πηγαίνουμε|τρώμε|βλέπουμε|σηκώνομαι|κοιμάμαι|αγοράζουμε|τηλεφωνώ|παίρνω|φεύγουμε)$/.test(w(k)) && V[w(k)]) { x = V[w(k)].filter(function (q) { return q[1] === "pres"; })[0]; y = x && T[x[0]].aor && T[x[0]].aor[x[2]]; if (y) { marca(k, 1, "tiempo", y, "*" + t.o + "* pide pasado."); return true; } }
    }
    if (t.start && a === "κάθε" && /^(?:μέρα|πρωί|βράδυ|καλοκαίρι|εβδομάδα|χρόνο|μήνα|Κυριακή)$/i.test(b) && (x = d, solo(x, /^aor$/)) && /^[03]$/.test(String(V[x][0][2])) && !IMPF[x] && (y = forma(x, /aor/, "impf"))) { marca(i + 2, 1, "aspecto", y, "Lo que pasaba todos los días va en la forma larga del pasado: *κάθε μέρα πήγαινα*."); return true; }
    if (solo(a, /^aor$/) && !N[a] && /^[03]$/.test(String(V[a][0][2])) && (hay(/^(?:ήμουν|ήμασταν|ζούσαμε)$/, ini, i) && w(ini) === "όταν") && hay(/^(?:κάθε|συχνά|πάντα)$/) && (y = forma(a, /aor/, "impf"))) { marca(i, 1, "aspecto", y, "Lo que hacías siempre va en la forma larga del pasado: *όταν ήμουν παιδί, έπαιζα κάθε μέρα*."); return true; }
    if (a === "θα" && (/^.+(?:στηκε|θηκε|χτηκε|φτηκε)$/.test(b) && !V[b] || solo(b, /^aor$/)) && !hay(/^(?:ότι|πως|που|για)$/, ini, fin) && /(?:του χρόνου|αύριο|μεθαύριο)/.test(src.slice(tk[ini].at, (tk[fin] || { at: src.length }).at))) { marca(i + 1, 1, "tiempo", V[b] ? forma(b, /aor/, "na1") : llano(b).replace(/ηκε$/, "εί"), "Es algo que va a pasar: detrás de *θα* no va el pasado, va la forma de *να*."); return true; }
    if (/^(?:έχω|έχεις|έχει)$/.test(a) && (/^\d/.test((tk[i + 1] || {}).o || "") || NUM.test(b)) && (d === "χρονών" || NUM.test(d) && w(i + 3) === "χρονών")) { marca(i, 1, "espanol", arriba({ "έχω": "είμαι", "έχεις": "είσαι", "έχει": "είναι" }[a], t), "La edad no se tiene, se es: *είμαι είκοσι χρονών*."); return true; }
    if (/^(?:είμαι|είσαι|είναι|είμαστε|ήμουν|ήταν)$/.test(a) && (m = /^(.+)(?:οντας|ώντας)$/.exec(b)) && (V[m[1] + "ω"] || V[m[1] + "άω"] || V[acentuaU(m[1]) + "ω"]) && !N[b]) { x = V[m[1] + "ω"] || V[m[1] + "άω"] || V[acentuaU(m[1]) + "ω"]; z = V[a][0][2]; y = T[x[0][0]][/^ή/.test(a) ? "impf" : "pres"]; marca(i, 2, "espanol", y && y[z] || null, "«Estoy escribiendo» se dice con el verbo solo: *γράφω*. La forma en *-οντας* dice cómo o mientras qué."); return true; }
    if (/^(?:είναι|ήταν)$/.test(a) && y !== "το" && /^(?:μου|σου|του|της|μας|σας|τους)$/.test(b) && (i + 2 >= tk.length || (tk[i + 2].p && /[.!;?]/.test(tk[i + 2].p)))) { x = POS.test(y) ? w(i - 2) : y; x = (N[x] || []).filter(function (q) { return q[2] === "n"; })[0]; marca(i + 1, 1, "pronombre", x ? { ms: "δικός ", fs: "δική ", ns: "δικό ", mp: "δικοί ", fp: "δικές ", np: "δικά " }[x[0] + x[1]] + b : null, "«Es mío» necesita *δικός*, que va con la cosa: *ο δικός μου, η δική μου, το δικό μου*."); return true; }
    if (t.start && final === "." && /^(?:πού|πώς|τι)$/.test(a) && (b + " " + d) in { "σε λένε": 1, "κάνεις ": 1, "μένεις ": 1, "είσαι ": 1, "κάνετε ": 1, "είναι το": 1, "είναι η": 1, "είναι ο": 1, "σας λένε": 1, "ώρα είναι": 1 } && !tk.slice(i + 1, fin).some(function (q) { return q.p; }) && !tk.slice(i + 3, fin + 1).some(function (q) { return q.w && (V[q.w] || /^δεν?$/.test(q.w)); }) && src.charAt(tk[fin].at + 1) !== ".") { marca(fin, 1, "puntuacion", ";", "Es una pregunta: en griego cierra con *;*."); return true; }

    /* --- lo que se dice de otra manera (sugerencia) --- */
    if (/^(?:δίνω|δίνουμε|έδωσα|δώσαμε)$/.test(a) && /^(?:μια|μία|έναν)$/.test(b) && /^(?:βόλτα|περίπατο)$/.test(d)) { marca(i, 1, "espanol", arriba({ "δίνω": "κάνω", "δίνουμε": "κάνουμε", "έδωσα": "έκανα", "δώσαμε": "κάναμε" }[a], t), "«Dar una vuelta» es *κάνω μια βόλτα*: con *κάνω*, hacer."); return true; }
    if (/^(?:έχω|έχεις)$/.test(a) && /^(?:πείνα|δίψα|ζέστη|κρύο)$/.test(b) && corte(i + 2)) { x = { "πείνα": ["πεινάω", "πεινάς"], "δίψα": ["διψάω", "διψάς"], "ζέστη": ["ζεσταίνομαι", "ζεσταίνεσαι"], "κρύο": ["κρυώνω", "κρυώνεις"] }[b][a === "έχω" ? 0 : 1]; marca(i, 2, "espanol", arriba(x, t), "«Tengo hambre» se dice con un verbo solo: *πεινάω, διψάω, κρυώνω, ζεσταίνομαι*.", true); return true; }
    if (a === "όταν" && b === "θα" && t.start && solo(d, /^na1$/)) { marca(i, 2, "conector", t.o, "Aunque hable de lo que viene, *όταν* va sin *θα*: *όταν φτάσω, θα σε πάρω*.", true); return true; }
    if (t.start && /^(?:εγώ|εσύ|εμείς|εσείς)$/.test(a) && b === "αλλά" && d === "δεν") { marca(i + 1, 1, "conector", "όμως", "Detrás de la primera palabra va *όμως*. *Αλλά* solo abre la oración: *αλλά εγώ δεν το ήξερα*."); return true; }
    if (/(?:εται|ονται|ούνται)$/.test(a) && /^(?:χθες|χτες|πέρσι|πέρυσι)$/.test(b) && corte(i + 2) && N[y] && !/,/.test(src.slice(tk[ini].at, t.at)) && !hay(/^(?:που|όταν|ότι|πως|αν|να|θα)$/, ini, i)) { marca(i, 1, "tiempo", V[a] ? forma(a, /pres/, "aor") : null, "*" + tk[i + 1].o + "* pide pasado."); return true; }
    return false;
  }
  var CUANDO = /^(?:ώρα|μέρα|ημέρα|νύχτα|βραδιά|βράδυ|πρωί|μεσημέρι|απόγευμα|εβδομάδα|μήνα|χρόνο|χρονιά|εποχή|καλοκαίρι|χειμώνα|άνοιξη|φθινόπωρο|σαββατοκύριακο|δευτέρα|τρίτη|τετάρτη|πέμπτη|παρασκευή|σάββατο|κυριακή|ιανουάριο|φεβρουάριο|μάρτιο|απρίλιο|μάιο|ιούνιο|ιούλιο|αύγουστο|σεπτέμβριο|οκτώβριο|νοέμβριο|δεκέμβριο|φορά|στιγμή)$/;
  var MANANA2 = /^(?:αύριο|μεθαύριο)$/;
  function conoce(L, f) { return !!(L.forma[f] || (L.N && (L.formaV[f] || L.N[f] || L.A[f] || L.V[f]))); }
  function acentuaU(s) { return /[άέήίόύώ]/.test(s) ? s : acentua(s, 1); }
  function segundo(o) { var n = nucleos(o.toLowerCase()), z = n[n.length - 1], at = z[0] + z[1].length - 1; return o.slice(0, at) + (CON[o.charAt(at)] || o.charAt(at)) + o.slice(at + 1); }

  /* El artículo, el adjetivo y el nombre dicen lo mismo: género, cuántos y qué
     hace en la oración.  Marca cuando no hay ninguna lectura en la que coincidan. */
  function concuerda(c, i, tk, w, corte, antes) {
    var N = c.lex.N, A = c.lex.A, V = c.lex.V, a = w(i), D = DET[a], t = tk[i], j = i + 1, adj = -1, k;
    var src = String(c.text), poses = /^(?:του|της|τους)$/.test(a);
    if (!D || !w(j) || !unidas(src, tk, j) || /\d/.test(src.charAt(t.at - 1))) return false;
    if (/^(?:πολύ|πιο|τόσο)$/.test(w(j)) && /^(?:ένας|έναν|ένα|μια|μία|ο|η)$/.test(a) && A[w(j + 1)] && N[w(j + 2)] && unidas(src, tk, j + 1)) j++;
    if (A[w(j)] && N[w(j + 1)] && unidas(src, tk, j + 1) && !/^(?:ακριβ[ήέ]ς?|μόνο|ίδιο|άλλο|άλλη)$/.test(w(j))) { adj = j; j++; }
    var n = w(j), F = N[n];
    // lo que se sabe por el final: -άκι y -μα son de το, -ότητα de η, -ισμός de ο
    if (!F && /άκι$/.test(n) && n !== "λιγάκι") F = [["n", "s", "n", n], ["n", "s", "a", n]];
    if (!F && /ότητα$/.test(n)) F = [["f", "s", "n", n], ["f", "s", "a", n]];
    if (!F && /ισμός$/.test(n)) F = [["m", "s", "n", n]];
    if (!F || (A[n] && adj < 0) || V[n] && !/^(?:ο|η|οι|των|στον|στην|στη|στο|στους|στις|στα|ένας|έναν)$/.test(a) || DOBLE2.test(n) && !(n === "καφέ" && /^(?:ένας|ο)$/.test(a))) return false;
    if ((GENTE.test(F[0][3]) && D.every(function (q) { return q[0] !== F[0][0]; })) || (tk[j].cap && !c.lex.PROPIO[F[0][3]]) || n === "καφέ" && /^(?:το|στο|ένα)$/.test(a)) return false;
    // «su», detrás de lo que se tiene (το δικό του σπίτι, στα σπίτια τους άλλες…), y no el artículo
    var soloDe = F.every(function (q) { return q[2] === "g"; }), previa = w(i - 1);
    if (poses && previa && unidas(src, tk, i) && soloDe && !(N[previa] && !A[previa] && !/(?:ή|ύ|ού|ής)$/.test(previa) && N[previa].every(function (q) { return q[2] !== "g"; }) && !/(?:ικ|ητ)[όήά]$/.test(previa)) && !/^(?:με|σε|για|από|χωρίς|προς|μέχρι|κατά|μετά)$/.test(previa)) return false;
    if (poses && previa && unidas(src, tk, i) && !soloDe) {
      if (V[previa] && !/^(?:να|θα)$/.test(previa) && a !== "τους") return false;
      if (!V[previa] && !/^(?:με|σε|για|από|χωρίς|προς|μέχρι|ότι|και|που|κατά|μετά|πριν|λόγω)$/.test(previa)) {
        var ini = i; while (ini > 0 && !tk[ini].start) ini--;
        if (a === "τους" || adj >= 0 || /(?:ικ|ητ|στ)[όήά]$/.test(previa) || A[previa] || !N[previa] || F.every(function (q) { return q[1] === "p"; }) || !D.some(function (q) { return q[0] === F[0][0]; }) || (i - ini > 3 && c.lex.PROPIO[F[0][3]] !== 2)) return false;
      }
    }
    // το χρόνο, ένα φίλο: sin la -ν se escribe mucho; solo es un error seguro delante de vocal, κ, π, τ
    if (/^(?:το|στο|ένα)$/.test(a) && adj < 0 && F.some(function (q) { return q[0] === "m" && q[2] === "a"; }) && !/^[αεηιουωάέήίόύώκπτξψ]/.test(w(i + 1))) return false;
    // un nombre que también es adjetivo («τον μυστικό κώδικα»), o la primera parte de otro
    if (unidas(src, tk, j + 1)) {
      var sig = w(j + 1);
      if (N[sig] && N[sig].some(function (q) { return D.indexOf(q[0] + q[1] + q[2]) >= 0; })) return false;
      if (/(?:[ικρνλτ][όήά]|ια|[ιρνλτξ]ο)$/.test(n) && !V[sig] && !CHICAS.test(sig)) return false;
    }
    if (/^(?:να|θα|ας|δεν|δε|μην|μη)$/.test(w(i - 1)) || (/εις$/.test(n) && CLI.test(w(i - 1))) || w(j + 1) === n) return false;
    if (F.every(function (q) { return q[2] === "v"; }) || (/^(?:μία|μια)$/.test(a) && w(i - 1) === "από") || (/^(?:μία|μια|ένα)$/.test(a) && MASDEUNO.test(w(i - 1)))) return false;
    if (n === "λάθος" || (n === "θεία" && /^σ?τα$/.test(a)) || /['’΄]/.test(src.charAt(t.at - 2))) return false;
    if (/^(?:το|στο|ένα)$/.test(a) && adj >= 0 && F.some(function (q) { return q[0] === "m" && q[2] === "a"; }) && !/^[αεηιουωάέήίόύώκπτξψ]/.test(w(i + 1))) return false;
    var tags = function (l) { var o = {}; l.forEach(function (q) { (q[1] === "x" ? ["s", "p"] : [q[1]]).forEach(function (u) { if (q[2] !== "v") o[q[0] + u + q[2]] = q[3]; }); }); return o; };
    var fn = tags(F), fa = adj >= 0 ? tags(A[w(adj)]) : null, dd = D.filter(function (g) { return fn[g]; });
    if (dd.length && (!fa || dd.some(function (g) { return fa[g]; }))) return false;
    var may = function (s) { return tk[j].cap ? s.charAt(0).toUpperCase() + s.slice(1) : s; }, art = tk[i].o, bien, why, lema = F[0][3], g = F[0][0], q;
    if (dd.length) {                                       // the adjective
      var lem = A[w(adj)][0][3]; q = null;
      if (dd.length > 1 && (V[w(i - 1)] && !SER.test(w(i - 1)) || /^(?:με|σε|για|από|χωρίς)$/.test(w(i - 1)))) dd = dd.filter(function (g) { return g.charAt(2) === "a"; });
      Object.keys(A).forEach(function (f) { if (!q && A[f].some(function (x) { return x[3] === lem && x[0] + x[1] + x[2] === dd[0]; }) && (c.lex.forma[f] || !/ι[αά]$/.test(f))) q = f; });
      c.marca(adj, 1, "concordancia", q, "Va con *" + tk[i].o + " " + tk[j].o + "*: " + GEN[dd[0].charAt(0)] + (dd[0].charAt(1) === "p" ? " y plural." : " y uno solo.")); return true;
    }
    var suya = D.filter(function (x) { return x.charAt(0) === g; })[0];
    if (soloDe && (adj >= 0 || N[w(j + 1)])) return false;                  // την πρώτη Ιουλίου
    if (soloDe && D[0].charAt(2) !== "g") {                // τη μέρας, τους παιδιών: the noun already says «de»
      c.marca(i, 1, "caso", /^(?:ο|η|οι)$/.test(a) ? null : arriba((SERIE[a] === IND ? IND : DEF)[g + F[0][1] + "g"] || "των", t), "*" + tk[j].o + "* ya es la forma de «de»: va con *" + DEF[g + F[0][1] + "g"] + "*."); return true;
    }
    if (/^(?:το|τα|τον|την|τη|τις|τους)$/.test(a) && F.every(function (x) { return x[2] === "n" || x[2] === "g"; }) && V[w(j + 1)] && a !== "τον" && a !== "τους") return false;
    if (suya && suya.charAt(1) === "p" && c.lex.PROPIO[lema]) return false;
    if (a === "ένας" && suya && suya === "msn" && F.every(function (q) { return q[1] === "s" && q[2] !== "n"; }) && (V[w(i - 1)] || /παρακαλώ/.test(src.slice(t.at)))) { c.marca(i, 1, "caso", arriba("έναν", t), "No hace la acción, la recibe: *ένας* pasa a *έναν*."); return true; }
    if (suya) {                                            // the gender is right: the form of the noun is not
      bien = pasaN(c.lex, lema, suya);
      why = suya.charAt(2) === "g" ? "«De» se dice cambiando el final del nombre: con *" + a + "* va esa forma." :
            suya === "msa" ? "No hace la acción, la recibe: con *" + a + "* el nombre pierde la *-ς*." :
            suya === "mpa" ? "Con *" + a + "* los nombres en *-οι* pasan a *-ους*." :
            suya.charAt(1) === "p" ? "*" + art + "* habla de varios: el nombre también va en plural." :
            suya === "msn" ? "Es el que hace la acción: con *" + a + "* el nombre lleva la *-ς*." : "*" + art + "* habla de uno solo, y el nombre está en plural.";
      if (suya.charAt(1) === "s" && F.every(function (x) { return x[1] === "p"; }) && suya.charAt(2) !== "g") why = "*" + art + "* habla de uno solo, y el nombre está en plural.";
      c.marca(j, 1, suya.charAt(2) === "g" || /^m.[an]$/.test(suya) && F[0][1] === suya.charAt(1) ? "caso" : "plural", bien ? may(bien) : null, why); return true;
    }
    // another gender: the article of the noun, in the same case and number
    var se = SERIE[a], cs = D[0].charAt(2), num = F[0][1] === "x" ? D[0].charAt(1) : F[0][1];
    if (cs === "n" && D.some(function (x) { return x.charAt(2) === "a"; }) && ((V[w(i - 1)] && !SER.test(w(i - 1))) || /^(?:με|σε|για|από|χωρίς|προς|μέχρι|κατά|μετά|πριν)$/.test(w(i - 1)))) cs = "a";
    if (cs === "n" && !F.some(function (x) { return x[2] === "n"; })) cs = "a";
    if (cs === "a" && !F.some(function (x) { return x[2] === "a"; }) && F.some(function (x) { return x[2] === "n"; }) && g === "m") bien = null;
    q = se[g + num + cs];
    if (q === "την" && !/^[αεηιουωάέήίόύώκπτξψ]/.test(w(i + 1))) q = "τη"; if (q === "στην" && !/^[αεηιουωάέήίόύώκπτξψ]/.test(w(i + 1))) q = "στη";
    var forma = fn[g + num + cs] ? tk[j].o : pasaN(c.lex, lema, g + num + cs);
    c.marca(i, adj >= 0 ? 1 : j - i + 1, "genero", q && adj < 0 && forma ? arriba(q, t) + " " + (forma === tk[j].o ? forma : may(forma)) : adj >= 0 && q ? arriba(q, t) : null, "*" + (lema.charAt(0) === n.charAt(0) ? may(lema) : lema) + "* es " + GEN[g] + ": *" + { m: "ο", f: "η", n: "το" }[g] + " " + may(lema) + "*."); return true;
  }
  // la misma palabra para un hombre y una mujer: ο γιατρός, η γιατρός
  var GENTE = /(?:ουργός|λόγος|γράφος|γόρος|ίατρος|στής|ευτής|έας|νόμος|φύλακας|ηγός|κόμος)$|^(?:γιατρός|υπάλληλος|συνάδελφος|σύζυγος|πρόεδρος|ηθοποιός|φιλόσοφος|εκπρόσωπος|συγγενής|ασθενής|μάρτυρας|επαγγελματίας|αντιπρόεδρος|επίτροπος|σύντροφος|αρχηγός|οδηγός|διερμηνέας|ιστορικός|πολιτικός|βοηθός|διπλωμάτης|μέλος|πρέσβης|επιστήμονας|μουσικός|τραυματίας|ταξιτζής|πιλότος|χημικός|φυσικός|μαθηματικός|μηχανικός|τεχνικός|υδραυλικός|ξεναγός|αστυνομικός|υπεύθυνος|αθλητής|πρωταθλητής)$/;
  // nombres que son también otra palabra, o que tienen dos géneros
  var CHICAS = grupo("και κι ή αλλά όμως ότι που να θα δεν δε μην σε στον στην στη στο στους στις στα από με για χωρίς μου σου του της μας σας τους ο η το οι τον την τη τις τα των είναι ήταν εδώ εκεί τώρα σήμερα χθες πολύ γιατί επειδή όταν αν");
  var HORA2 = /^(?:πρωί|βράδυ|μεσημέρι|απόγευμα|σάββατο|κυριακή|δευτέρα|τρίτη|τετάρτη|πέμπτη|παρασκευή|καλοκαίρι|χειμώνα|μήνα|χρόνο|καιρό|εβδομάδα|μέρα|νύχτα|\p{L}+[άώέύίό]\p{L}*[ιβ]ο|αύγουστο|μάιο|ιούνιο|ιούλιο)$/u;
  /* Η πόρτα είναι μεγάλος: lo que se dice de alguien va con él.  Solo cuando lo
     que sigue a *είναι* cierra la idea, y el sujeto es un nombre solo. */
  function concuerdaSer(c, i, tk, w, ini, fin) {
    var N = c.lex.N, A = c.lex.A, src = String(c.text), a = w(i), d = tk[i], k = i + 1, s, x, ad;
    if (!DEF_SER[a] || !unidas(src, tk, k) || !(d.start || /^(?:ότι|πως|γιατί|επειδή|αλλά)$/.test(w(i - 1)) || (tk[i - 1] || {}).p === ",") || /\d/.test(src.charAt(d.at - 1))) return false;
    if (A[w(k)] && N[w(k + 1)] && unidas(src, tk, k + 1)) k++;
    s = (N[w(k)] || []).filter(function (q) { return DET[a].indexOf(q[0] + q[1] + q[2]) >= 0 && q[2] === "n"; });
    if (!s.length || GENTE.test(s[0][3]) || HORA.test(w(k)) || HORA2.test(w(k)) || /^(?:κορίτσι|αγόρι|παιδί|μωρό|μέλος|άτομο|κόσμος)$/.test(s[0][3]) || (tk[k].cap && !c.lex.PROPIO[s[0][3]])) return false;
    x = k + 1; if (POS.test(w(x))) x++;
    if (!/^(?:είναι|ήταν)$/.test(w(x)) || !unidas(src, tk, x)) return false;
    x++; while (/^(?:πολύ|πιο|τόσο|λίγο|αρκετά|πάντα|πάρα|ακόμα|ήδη|σήμερα|τώρα)$/.test(w(x))) x++;
    ad = A[w(x)];
    if (!ad || !unidas(src, tk, x) || /[αά]$/.test(w(x)) && s[0][1] === "s" && !/^(?:άδεια|βαριά|βαθιά)$/.test(w(x)) || (N[w(x)] && !/^(?:άδεια)$/.test(w(x)))) return false;
    if (unidas(src, tk, x + 1) && !/^(?:και|κι|αλλά|για|στ\p{L}*|σε|με|από|γιατί|επειδή|ότι|εδώ|εκεί|σήμερα|τώρα|πια|όταν|αν)$/u.test(w(x + 1)) && !(ad[0][3] === "δικός" && /^(?:μου|σου|του|της|μας|σας|τους)$/.test(w(x + 1)) && !unidas(src, tk, x + 2))) return false;
    if (ad.some(function (q) { return q[2] === "n" && s.some(function (z) { return z[0] === q[0] && z[1] === q[1]; }); })) return false;
    // «y el Nikos es…»: un sujeto de dos
    if (/^(?:και|κι)$/.test(w(i - 1))) return false;
    var que = s[0][0] + s[0][1] + "n", bien = null;
    Object.keys(A).forEach(function (f) { if (!bien && A[f].some(function (q) { return q[3] === ad[0][3] && q[0] + q[1] + q[2] === que; }) && (c.lex.forma[f] || !/ι[αά]$/.test(f))) bien = f; });
    c.marca(x, 1, "concordancia", bien, "Habla de *" + d.o + " " + tk[k].o + "*, que es " + GEN[s[0][0]] + (s[0][1] === "p" ? " y plural." : ".")); return true;
  }
  var DEF_SER = { "ο": 1, "η": 1, "το": 1, "οι": 1, "τα": 1 };
  var DOBLE2 = /^(?:πλευρά|ψαρά|κόλπο|καφέ|έξοδο|έξοδα|αλήθεια|τρίτο|τέταρτο|πέμπτο|δεύτερο|πρώτο|έκτο|ίδιο|ίδιος|οποίο|οποίος|οποία|άλλο|άλλος|μισό|ζωή|παρά|μέσα|μέρα|νέα|ώρα|αλλαγή|υπόψη|έλλειψη|γρίπη|πρώτα|μισή|γραμματέα|όρος|ώμος|εφοριακό)$/;
  function pasaN(lex, lema, que) {
    var o = null;
    declina(que.charAt(0), lema).forEach(function (x) { if ((x[1] === que.charAt(1) || x[1] === "x") && x[2] === que.charAt(2) && (!o || (lex.forma[x[3]] && !lex.forma[o]))) o = x[3]; });
    return o && (lex.forma[o] || /^(?:msa|fsg|nsn|nsa|fsn|fsa|msn)$/.test(que) || (que === "msg" && !/ου$/.test(o))) ? o : null;
  }

  /* Palabras que existen y que el curso no usa, pero que suenan igual que una
     del curso o se diferencian solo en la tilde (κλήση y κλίση, φιλές y φίλες):
     estas no son un error.  Salen del diccionario ortográfico el_GR de
     LibreOffice (licencia GPL / LGPL / MPL) cruzado con las palabras del curso. */
  function OTRAS() {
    var o = {};
    ("άββατο αγάπα αγαπάται αγγέλου αγγίζεται άγια αγκαλιάζεται αγνοία αγνώστου αγονία αγόνων αγοραστέ αγρία αγχόνη αγχόνης αγωγοί αγωνιά αδεία αδειάζεται αδείας αδικείτε άδιο αητό αητοί αητός αητού αητούς αητών αθηναϊκοί αθωώνεται αίτησις αιτιολογείστε αιτιολογείται αιτιολογούμαι αϊτό αϊτοί αϊτός αϊτού αϊτούς αιτών αϊτών αιχμάλωτη ακολουθείστε ακολουθείται ακολουθούμαι ακούγαν ακούγετε ακούσαν ακουστέ " +
     "ακουστήκαν ακρή ακριβότεροι άκροι ακρόπολις ακυρώνεται άλατα αληθείας αλλάζεται αλλάξαν αλλοίμονο άλλοις άλως άμαχη αμερικάνικη αμερικανικοί αμφέβαλλα αμφιβάλει αμφιβάλεις αμφιβάλετε αμφιβάλουμε αμφιβάλουν αμφιβάλω αμφισβητείται αμφισβητούμαι αναβάλει αναβάλεις αναβάλετε αναβάλλαμε αναβάλλεται αναβάλουν αναβάλω ανάβεται αναγκάζεται αναγκάσαν αναγνωρίσαν ανάγνωσις αναγραφεί αναδεικνύεται " +
     "ανακαλύπτεται ανακαλυφθήκαν ανακαλυφτήκαν ανακοινώνεται αναλαμβάνεται αναλύεται αναμένει αναμένετε αναμένω ανασκαφεί ανάστασις ανατινάζεται ανατρέπεται αναφαίρετε αναφερθήκαν ανάψαν ανεβεί ανεβείς ανέβη ανεβήκαν ανέβης ανεβούμε ανεβούν ανεβώ ανέτα ανετότεροι ανεφέρε άνηκε ανθεί άνθη ανθί ανθοί ανθρωπινής ανθρωπινό ανθρωπινός ανοίγεται ανοικτοί ανοιχτεί ανοιχτώ ανόσια ανταλλαγεί αντάλλασαν " +
     "αντέχεται αντιγραφεί αντιγραφούν αντίθετοι αντικρούεται αντιμετωπίζεται αντίπαλους αντιπολίτευσις αντίστασις ανωτάτη ανώτατοι άξια άξιας άξιες αξιωματική αόρατοι απαγγέλει απαγγέλεις απαγγέλετε απαγγέλλεται απαγγέλουμε απαγγέλουν απαγγέλω απαιτούμαι απάντα άπαντα απαντάται απατή άπατη απειλείται απειλούμαι απελευθερωθήκαν απελευθερώνεται απευθύνετε άπιστοι άπλα άπλες απλώσαν απογραφεί απόδειξις " +
     "άποικους αποκαλύπτεται απόκρια απολλύω απολύεται απολυτά απολυτό απορρίπτεται αποτελείτε αποτελούμε αποτρέπεται αποτυγχάνεται αποφασίζεται απόφασις απόχη απόχης άπυρα αργή αργής αργοί αργός αργυρή αργυρής άρεις αριθμεί αριθμώ αρμενικές άρνησις αρνητικοί αρχαρίους αρχηγεία αρχιεπίσκοπου ασθενείας ασπρόμαυροι αστερία ασχοληθήκαν ατέλειωτα ατελείωτοι ατέλειωτοι ατμοσφαίρα αττικοί άυλη αυλοί αυξηθήκαν " +
     "αύξησις αυστηροί αυστηρώς αυστριακή αυτόνομοι αυτών αφήναν αφήνεται αφήσαν άφορα βάζο βαθειά βαθείς βαθμολόγια βαλέ βάλλαμε βάλλατε βάλλε βάλλει βάλλεις βάλλεται βάλλετε βάλλουμε βάλλουν βάλλω βαλτέ βάρβαρη βαρεθήκαν βαρείς βάρια βασανίζεται βάσης βασικοί βασιλευόμενη βασιλικοί βασιλόπιττα βάσις βαφείς βεβαία βέβαιοι βελτιώνετε βένετη βένετων βιάζετε βιάζομε βιαστικώς βιβλιοκριτικοί βιβλίον " +
     "βλάπτεται βλέπεται βόηθησα βοηθήσαν βόηθησαν βόηθησε βόηθησες βοηθούμαι βορά βόρια βουλγάρικη βουλγαρικοί βούλες βραδύ βράζεται βρεθήκαν βρέξη βρετανικοί βρεταννική βρεταννικό βρίσει βρίσκομε βρόμικο βρόμικος βυζαντινώς γάλοι γάλου γάλους γείρω γειτονία γειτονίας γειτονίες γελαστέ γεμίζεται γεμιστέ γενέθλιων γενικοί γενικώς γενναίως γεννηθήκαν γέννησις γενούμε γερμάνια γερμανικοί γήρανσις γιαλοί " +
     "γιάνει γίνομε γλύκα γλυπτή γλυπτής γλύτωνα γλυτώναμε γλύτωναν γλυτώνατε γλύτωνε γλυτώνει γλυτώνεις γλύτωνες γλυτώνετε γλυτώνουμε γλυτώνουν γλυτώνω γλύτωσα γλυτώσαμε γλύτωσαν γλυτώσατε γλύτωσε γλυτώσει γλυτώσεις γλύτωσες γλυτώσετε γλυτώσουμε γλυτώσουν γλυτώστε γλυτώσω γλωσσά γλωσσάς γνωρίζεται γνωρίσαν γνωριστήκαν γνώσει γνώσι γνώσις γνώστες γνώστη γονάτο γονής γραμματικοί γραμμικοί γραφεί " +
     "γραφειοκρατεία γραφής γραφίς γραφούμε γραφούν γραφούνε γραφτήκαν γραφώ γρήγοροι γρίποι γυαλιστεροί γυμνάζετε γυμναστικοί γυναικά γυναικάς γυναίκεια γυρίζεται γυριστέ γωνιά δάκρια δανέιζα δανέιζαν δανέιζε δανέιζες δανέισα δανείσαν δανέισαν δανέισε δανέισες δανειστήκαν δανικά δαπάναις δασός δεδομένον δείχνεται δεκάρια δεκάτη δέκατοι δένεται δεντρά δεντρό δευτέρου δεχτή δεχτοί δήγμα δηλωθήκαν " +
     "δηλώνεται δηλώσαν δήλωσετε δημαγωγεί δήμαρχου δημιουργείστε δημιουργείται δημιουργό δημιουργοί δημιουργούμαι δημοκρατικοί δημοκρατικώς δημοσιά δημοσία δημοσιεύσαν δημοτικοί δήμω διαβαστήκαν διαβεβαιώνεται διακόπτεται διακόπτη διακόπτης διαλέγεται διαλεκτό διαλεκτός διάλεξις διάλυμα διαμορφώνεται διαρκείς διάσιμο διατάζεται διατυπώνεται διαφθείρεται διαφορετικώς διαφωνείται διαφωνούμαι " +
     "διαχειριστείς διαψεύδεται διευκρινήσεις διευκρινίζεται δικαστεί δικαστήκαν δικαστικώς δίνη δίνης διοικείτε διορθώνεται διορίζεται διορίσαν διόρυσσα διορύσσαμε διόρυσσαν διορύσσατε διόρυσσε διορύσσει διορύσσεις διόρυσσες διορύσσεται διορύσσετε διορύσσουμε διορύσσουν διορύσσω διπλανοί διπλασία διπλοί διπλωματικοί διχάζεται δίψας διώχνεται δοκιμάζεται δοκιμάσαν δοκιμαστή δολοφονείστε δολοφονείται " +
     "δολοφονηθήκαν δολοφονούμαι δομεί δοσίλογος δοσίλογων δόσις δουλεία δουλείας δουλείες δουλεύεται δούλη δραστηρίοτητες δράστις δρομαία δρομαίας δυικά δυικές δυική δυικό δυικοί δυϊκοί δυικός δυικούς δύναμαι δύναται δύνεται δύνη δύνης δύνονται δυόμιση δύσεις δύσις δωσίλογη έβαλλα έβαλλαν έβαλλε έβαλλες εβένους έγγειες έγγειος εγγονοί έγγραφες εγγράφω εγκαταλείπεται εγκατασταθήκαν εγκρίνεται εθνικοί " +
     "εθνικώς ειδέ ειδές ειδικοί ειδικώς ειδοποιηθήκαν είνε ειπωθήκαν ειπωμένη ειπωμένης ειπωμένο ειπωμένοι εισβάλει εισβάλεις εισβάλετε εισβάλουμε εισβάλουν εισβάλω εισέβαλλε είτα είχος είωση εκδίκησις εκδοσή έκδοτη έκδοτης εκδώσεις έκθεσις εκίνο εκκλησιά εκκλησιάς έκλεγε εκλεγεί εκλεγείς εκλεγούμε εκλεγούν εκλεγούνε εκλεγώ εκλεκτοί έκλινα έκλιναν έκλινε έκλινες έκλισα έκλισαν έκλισε έκλισες έκλυσε " +
     "εκπαίδευσις εκπροσωπείτε εκτελείται εκτελεστέ εκτελούμαι εκτίμα εκτιμάτε εκτό εκτοξεύετε έκτος ελαία ελατέ ελαφρείς ελαφροί ελάχιστη ελέγχεται ελέγχο ελευθέρα ελευθεριά ελευθέρια ελευθέριας ελευθέρους ελευθερώνετε έλλειπαν έλλειπε έλλειπες ελληνικοί ελληνιστικοί ελπίζεται έλυνα έλυνες έμμειναν έμμεινε έμμενε έμμηνα έμμηνε έμμηνες εμπορία έμπυρη έμπυροι έμπυρος εμφανείς εμφανίζετε εναντία εναντίων " +
     "ενδιαφερόμενη ενεργεία ενεργείας ενήλικους ενημερώνεται ενημέρωσις ένια ενισχύεται εννοείται εννοούμαι ενοικιάζετε ένοικους ένοιωθαν ένοιωσα ένοιωσε ένορκη ενοχλείστε ενοχλείται ενοχλούμαι εντοπίζεται ενωθήκαν ένωσις εξαιρεθήκαν εξαιρετικοί έξαλλου εξαντλείστε εξαντλείται εξαντλήσαν εξαντλούμαι εξαρτάτε εξαφανίζετε εξαφανίζομε εξέτασις εξηγείστε εξηγείται εξηγούμαι εξήμισι έξης εξορίζεται εξόριστη " +
     "εξοριστήκαν εξυπηρετείται εξυπηρέτησις εξυπηρετούμαι εξωτερικόν επαγγελματικώς έπαινο επαινούμαι επανάλαβε επανάληψι επανάστασις επαρκεί επαρκείς επέβαλλαν επέβαλλε επενδύεται έπεσαι επιβάλει επιβάλεις επιβάλετε επιβάλλεται επιβάλουμε επιβάλουν επιβάλω επιβεβαιώνεται επιβιώσαν επικράτειας επίμονη επινοείται επινοούμαι επιπλέων επισημαίνεται επίσκεψι επίσκεψις επιστημονικοί επιστρέφεται " +
     "επισυνάπτεται επιτάφιου επιτελούς επιχείριση επομένη επώνυμο εργαζόμενη έργον έργω ερευνά ερεύνα ερευνάς ερχόμενοι ερωτάς έσεις έστο έσχατη εταιρία εταιρίας εταιρίες ετέρας ετία έτοια ετοιμάζετε ετοιμάζομε έτυμα έτυμες έτυμη έτυμο έτυμοι έτυμος ευγνώμον ευρό ευρωπαϊκοί ευχαριστείστε ευχαριστείται ευχαρίστηση ευχαριστούμαι εφαρμόζεται εφαρμοστή εφαρμοστοί έφεδρη έφηβη εφορεία έφορους έχεται ζαριά " +
     "ζαχαρής ζάχαρις ζέστα ζεσταίνομε ζηλεύεται ζημία ζήση ζήσης ζητείστε ζήτω ζίλια ζώον ηδέα ήκος ηλεκτρονικοί ήμερα ήμερες ήρεμοι ηρώα ήσαστε ήσσον ήσσων ήσων ητάνε ηττημένη θάμπος θαυμάζεται θαυμαστέ θεατρικοί θεματικοί θεμελιώδεις θερμώς θέσει θέσις θεσπίζεται θετικοί θεωρεία θεωρήστε θεωρό θεωροί θλίψει θλίψι θρησκευτικοί θύει θυμηθήκαν θύμησες θύμο θύμος θύρα ιατρικοί ίδαμε ιδανικοί ίδες ιδία " +
     "ιδιαιτέρα ιδικά ιδικές ιδική ιδικοί ιδικός ιδικούς ιδιόκτητες ιδιόκτητη ιδιόκτητης ιδιότης ιδίποδα ιδιωτικώς ιδρύεται ιερής ιεροί ικανώς ικογένειες ικοδομήθηκαν ικονομαχία ικονομική ικονομικός ικονομικών ίκος ίκοσι ιλικό ίμαι ίμαστε ίναι ιντερνέτ ίπαν ίππε ιπποτροφεία ιπποτροφία ιρήνη ισαγγελέα ισαγγελέας ίσαι ίσαστε ισιτήρια ισιτήριο ισπανικοί ίστε ιστορική ιστορικόν ισχίο ισχίον ισχίων ισχύον " +
     "ισχυρώς ιταλικοί ίχαμε ίχαν ίχατε ίχες ιώνια καήκαν καθαριστή καθαρώς καθεμιά κάθετε καθημερινοί καθιερώνεται καθίσαν καθιστέ καθολικοί καινό καινοί καιρώ κακώς κάλε καλείται καλεσμένη καλήμερα κάλιο καλλίτερες καλλίτερη καλλίτερο καλλίτεροι καλλίτερος καλλίτερους κάλο κάλοι καλοκαιριά καλοκαιρία κάλος καλούμαι καλύπτετε κάλω κάλως καμάρα καμάρας καμμένα καμμένη καμμένοι κάνη κάνης κανίς κάννη " +
     "κάννης κάνονας κανονιά κανονικοί καπνίζαν καπνίζεται κάποιων καρά καρδία καρεκλά καταδικάζεται καταδικάσαν καταθέτεται καταθέτη καταθέτης καταλαβαίνεται καταναλώνεται καταναλώσαν κατανοείστε κατανοείται κατανοούμαι καταπληκτικοί καταργείστε καταργείται καταργηθήκαν καταργούμαι κατασκευάζεται κατασκευαστή κατασκευαστήκαν κατάστασις καταστραφήκαν καταστρέφεται κατεβάζεται κατεβαίναν κατεβεί κατέβη " +
     "κατεβούμε κατεβώ κατηγορείστε κατηγορείται κατηγόρια κατηγορούμαι κατοικείτε κατοχυρώνεται καύσοι καφετή κείνα κενοί κεντρικοί κεντρικώς κενώ κεράσι κερδίζεται κεφαλαίο κηρία κηρίου κινά κινεί κινηματόγραφο κίνησις κινώ κιρρώσεις κίρρωση κλαπήκαν κλέβεται κλέη κλειδώνεται κλειστεί κλειστώ κλεφτές κλεφτή κλεφτήκαν κλεφτής κλήδονα κλήδονες κλήμα κληρονομία κληρονομικώς κλήσις κλίναμε κλίνατε κλίνει " +
     "κλίνεις κλίνεται κλίνετε κλίνη κλίνης κλίνοντας κλίνουμε κλίνουν κλίνω κλίσαμε κλίσατε κλίσει κλίσετε κλίση κλίσης κλίσις κλισμένα κλισμένη κλισμένο κλισμένοι κλισμένος κλίσουμε κλίσουν κλίστε κλιστεί κλίστηκε κλιστώ κλίσω κλύδωνα κλωστεί κλώστη κόβεται κοιλία κοιμηθήκαν κοινοβουλευτικοί κοινωνικοί κοινώς κοιτά κοιτάζεται κοκάλα κόκκορα κολάι κόλλας κολύμπα κολώνα κολώνες κόμα κομουνισμό " +
     "κομουνιστές κομουνιστής κομουνιστικό κομουνιστικού κομουνιστικών κοπήκαν κόροι κοροϊδεύεται κορωνοϊού κουράζετε κουράζομε κουτές κουτή κουτοί κόψη κόψης κόψι κόψις κρατείστε κράτησις κρατούμενη κρεββάτι κρήτικη κρήτικο κρητικοί κριθή κριμένα κριμένη κριμένο κριμένοι κριμένος κρίνο κρίσει κρίσι κρίσις κριτικό κριτικοί κριτών κρύβεται κρυφτή κρυφτοί κτιστή κτιστήκαν κτιστοί κυβερνάται κυβερνείστε " +
     "κυβέρνησις κύκλω κυλά κυλλά κυλλό κυλώ κύμαινα κυνός κυπελάκι κύρια κυρίαρχοι κύριας κύριες κυριεύεται κυρός κωδικά κώλυσα κωλύσαμε κώλυσαν κωλύσατε κώλυσε κωλύσει κωλύσεις κώλυσες κωλύσετε κωλύσουμε κωλύσουν κωλύστε κωλύσω κώμα κώματα κώματος λαδί λαδιά λάθει λακωνικοί λάμιας λαμπρού λάου λατινικοί λατρεύεται λαχανά λαχταρά λέγετε λέγομε λεγομένη λεγόμενοι λείνει λείνεις λείνεται λείνω λείπεται " +
     "λειπόμαστε λείσαμε λειτουργείται λειτουργό λειτουργοί λειτουργούμαι λεμέ λεμονί λεμονιά λέξει λέξι λέξις λέον λερός λεύκη λεύτερη λεύτερης λεωφορείον λήγον λήγων λησμόνει λησμονείστε λησμονείται λησμονήσαν λησμονούμαι λίγης λίγον λίθοι λιμένος λίνο λίπη λιπών λογία λογικοί λογού λογούς λοιμός λοιπών λούεις λούκια λύγα λύγος λύνεται λύτρα μαγειρεύεται μαζεύαν μαζευτήκαν μαθαίνεται μαθέ μαθηματική " +
     "μαίνεται μακάριου μακροί μακροχρονίου μακρυά μανά μανή μανής μάννα μανός μαντεύαν μαντεύεται μαρμάρινοι μαρτυρά μαρτύρα μαρτυράς ματέ μαχαιριά μεγάλως μειώνεται μελαγχολικοί μέλει μελή μελί μέλιτος μέλλει μέλλων μενετέ μερική μεσογειακοί μεσόγειου μέσοι μεσοποτάμια μεσώ μεταγενέστεροι μεταδίδεται μετακομίζεται μεταλλικοί μετάνοιας μετανοιώνετε μετανοιώνουν μετανοιώσει μετανοιώσουν μέταξα μέταξας " +
     "μεταρρύθμισις μετατρέπεται μεταφερθήκαν μετρά μετρηθήκαν μετρώ μήλειοι μηλιών μηνά μηνάς μήνη μήνης μήνις μήτε μητρικοί μηχανική μίγμα μικροτέρα μικρότεροι μιλίων μίλου μίνα μίνας μίνες μίνι μισείται μισής μισός μισούμαι μίτοι μοιράζετε μοιραστής μολυβί μολύνεται μονά μονάχο μονάχος μονάχους μονάχων μονές μονή μονό μονοί μονός μουρμούρησε μουρμουρίζεται μουσικοί μπαταριά μύδι μύλο μύλος μύλου " +
     "μύνης μύρα μυστικοί μύστρα μυώσεις μύωση νάνε νεογέννητοι νεότερη νευρά νεώτερη νεώτεροι νικήσαν νιώθεται νοιώθει νοιώθεις νοιώθετε νοιώθουμε νοιώθουν νοιώθω νοιώσει νοιώσεις νοιώσετε νοιώσουμε νοιώσουν νοιώσω νομίζεται νομική νομό νομοί νόμον νομός νομού νομούς νόμω νομών νόνα νοτιά ντύνετε ντύνομε νύκα νυχιά νώμο νώμοι νώμος νώμου νώμους νώμων νώτο ξαδέλφι ξαίνει ξαίνω ξαναβλέπεται ξανάγραψε " +
     "ξαναρθώ ξεκλειδώνεται ξεκουράζετε ξενιτειά ξέρη ξεσηκώνετε ξεχάσαν ξεχαστήκαν ξεχωρίζαν ξεχωρίζεται ξιπόλητος ξοδεύεται ξύπνα ξυπόλυτος ξυρό οδηγείστε οδηγείται οδηγούμαι όδου οίδα οικογενείας οικονομικοί οικονομικώς οίνε οίτα ολιγαρχικοί ολίγης ολόι ολύμπιου όλως ομολογείστε ομολογείται ομολογούμαι ομορφότεροι ομπρελά ονομάζετε ονομάζομε όντος οξείς όπια όπιο όπιον οπίου οπίων όποιας όποιες " +
     "όποιοι οποίον όποιου όποιους όποιων οποιωνδήποτε οπού οράρια οράριο οργανώνεται οργάνωσις ορέα όρεια ορίζεται ορκίζετε ορκιστήκαν ορός ορούς όρυζα όρυζες όρυσσα ορύσσαμε όρυσσαν ορύσσατε όρυσσε ορύσσει ορύσσεις όρυσσες ορύσσεται ορύσσετε ορύσσουμε ορύσσουν ορύσσω ούρα ουρανιά ουράνια όχημα παθός παιδικοί πάιζαν πάιζε παίζεται παίσαμε παίσατε παίσει παίσεις παίσετε παίσουμε παίσουν παίστε παίσω " +
     "παλαιοτέρα πάλη πάλλει πανάγια πάνια παντελείς παντρεύετε παντρεύομε παντρευτήκαν παπαδάκι πάπας παπιά παππάς πάππου πάππους παραβιάζεται παραβλέπεται παραγγελιά παράγωγη παράγωγης παραγωγοί παραδίνετε παραδίνομε παραθέτεται παραιτείτε παραιτηθήκαν παραιτήστε παραιτούμε παρακαλείται παρακαλούμαι παραλείπεται παραλήψεις παράληψη παράλια παράλιες παραμυθία παράστασις παραφράζεται παρελθών " +
     "παρήγγειλλα παρηγορείστε παρηγορείται παρηγορούμαι παρκάρεται παρουσιάζεται πάρτη παρών πάσα πάσας πάσι πατέ πάτερα πάτερων πατησιών πεθάναν πείθεται πειθώ πειράζεται πείρε πείρες πείρος πέμπτοι περάσαν περαστέ περιβάλλων περιγράφεται περιγραφούν περιούσια περιπλάνησις περισσοτέρους περιφρονούμαι πετρά πετυχαίνεται πηγαίναν πηγεμό πιάνεται πιθανώς πίθο πίθοι πικρά πικροί πίλοι πίλος πίλου πίνα " +
     "πινάκα πινάκας πίνεται πίρε πίρος πίσης πισινά πιστή πιστικό πιστικός πίττα πίττες πλακά πλανητής πλένομε πλέων πληγεί πληγώνεται πληθύς πλήρεις πληρωθήκαν πλιθί πλίθος πλίθων πλοίον πλυθήκαν πνευμονία πνιγεί πνίγετε πνίγη ποδηλατών ποιείται ποιείτε ποίησις ποικίλει ποικίλλει ποικίλοι ποιούμαι ποιούμε πόλι πόλις πολίτικα πολίτικες πολίτικη πολίτικης πολίτικο πολίτικοι πολίτικος πολίτικου " +
     "πολίτικους πολίτικων πολιτικώς πολίτις πολλής πολλοίς πολλωνία πόλοι πολυεθνικοί πολύπλοκοι πολώνια πόνα πόρρω πορτοκαλί πορτοκαλιά ποσόν ποταμιά ποτηριά ποτίζεται πότο πουληθήκαν πούλι πούλια πραγματείες πρακτικοί πράξει πρίγκηπας προαιρετικοί προβλέπεται προγονοί προγονός προγονούς προγονών προεδρευομένη προειδοποιείστε προειδοποιείται προειδοποιούμαι προεκλογικοί προηγουμένη προηγούμενοι " +
     "προηγούμενον προηγουμένων προϊών προκαλείται προκαλούμαι προκείμενου προνομία προνόμια προοδευτική προοπτικοί προσεχείς προσέχεται προσθετά προσθέτεται προσλαμβάνεται προστατεύεται προστατευτήκαν προσφέρεται πρόσφορα πρόσφορες προσφυγές προταθήκαν πρότασις προτάσσεις προτείνεται πρότερων προτίμα προτιμάται προϋποθέτεται προφανείς προφορικώς πρωία πρωταγωνιστεί πτύσει πτύσσει πτυχίω πτωχικοί πυγές " +
     "πυγή πύθια πύρα πύρες πύρος πυρρός πωλεί πωλείς πωλείτε πώλοι πωλών πώρο πώροι πώρος πώρους ραβδίου ραδιοφωνικοί ράπτει ράφει ρεαλιστικοί ρεζίλη ρεφραίν ρήξις ρίγας ριζά ριθμό ρίμα ρίματα ρίματος ριμάτων ρίχνεται ρολό ρότα ρώσικη ρωσικοί ρωτάται σαϊτών σακουλές σβήνεται σβηστώ σηκοί σηκωθήκαν σηκώνετε σηκώνομε σημερινοί σήριαλ σίγα σιδερό σιδηροδρομικοί σιδηρόδρομων σιμίτι σκάση σκέπη σκεποί " +
     "σκεφτήκαν σκληρώς σκοινί σκοπεύεται σκοπώ σκοτωθήκαν σκοτώνεται σκυλούς σοβαρώς σοβιετικοί σοδιά σολομό σολομός σολομού σόμα σπανέ σπανία σπαρτή σπαρτής σπαστήκαν σπείρω σπηλαίο σπήλια σπουδάζεται σταθήκαν σταλθήκαν σταλινική σταματήσαν στάσι στάσις στατιστικοί στεγή στέλνεται στενοί στενώς στεφάνη στήλη στήλης στηρίζετε στιγματίζεται στιλό στίξει στοιχειά στοιχειό στοίχοι στοίχος στοίχου στοίχους " +
     "στολίζεται στρατηγεί στρατηγώ στρατί στραφήκαν στύλε στύλο στύλοι στωική συγγράφεις συγγραφής συγκεκριμένως σύγκλειση σύγκληση σύγκλυση συγχρόνων συγχωρείστε συγχωρούμαι συζητείστε συζήτησι συζήτησις συκή σύκο συλλαμβάνεται σύλληψις συμβάλει συμβάλεις συμβάλετε συμβάλλεται συμβάλουμε συμβάλουν συμβάλω συμβολικώς συμβουλεύεται σύμμαχη συμμέτοχη συμπληρώνεται συμφέρων συμφιλίωσις συμφωνείστε " +
     "συμφωνείται σύμφωνη συμφωνήσαν συμφωνούμαι συνάδελφη συναντάται συναντηθήκαν συναντήσαν συνάντησις σύνδεσις συνεδρία συνέλευσις συνεπάγετε συνεπεία συνέπια συνέπιες συνεχεία συνεχιστή συνηθίζεται συνθέτη συνοδός συνοψίζεται συνταγματικώς σύντομοι συντρόφια σύντροφοι σύρια σύρω σύσκεψις συστήνεται συχαίνεσαι συχαίνεστε συχαίνεται συχαίνομαι συχαινόμαστε συχαίνονται συχνοί σχεδία σχέσει σχέσις " +
     "σχολειά σχολειό σχολειού σχόλες σχόλη σχόλης σχολιάζεται σώζεται σωθήκαν τάκοι ταμία τάξει τάξις ταράζετε τάσι τάσσει ταφή ταχείς τείνω τεκμηριώνεται τέλει τέλειωναν τέλειωνε τελειώνεται τέλειωσα τελειώσαν τέλειωσαν τέλειωσε τέλειωσες τελευταίως τέλι τέλια τέλιο τέλιος τεραστία τεραστίου τέταρτοι τεχνητοί τεχνικώς τηλεφωνά τηλεφώνα τηρεί τίμα τιμωρείτε τόλμα τονίζεται τόννος τόννους τουρκιά " +
     "τούρκικα τούρκικες τούρκικη τούρκικο τουρκικοί τούρκικος τραγικοί τραίνα τραίνο τραίνου τραυματίζεται τραυματιστήκαν τρεχάτε τριαντάρια τρίτοι τρόμε τρομεροί τρόπω τρούλλο τροφοί τρυπά τρυφεροί τρώγετε τρωτέ τσακωθήκαν τσακώνετε τσαντίζετε τσουγκρίζεται τυροί τύφλα τυχαίως τύχω υγειά υδρείο ύδρευσις υπάλληλη υπάρχον υπαρχών ύπατε υπέβαλλα υπέβαλλε υπενθυμίζεται υπερασπίζετε υπερασπίζομε υπερβάλει " +
     "υπερβάλετε υπερβάλλεται υπερβάλουμε υπερβάλουν υπερορία υπερορίες υπεροχή υποβάλεις υποβάλουμε υπογραμμίζεται υπογραφεί υπογραφούμε υπογραφούν υπογραφώ υπογράψαν υπόγυιο υπογυίου υποθέτεται υπολογιστεί υπομένεται υπομονετική υπονοείται υπονοούμαι υποστηρίζεται υπόσχετε υποταγεί ύπουλοι υπουργεί υπουργόν υπουργώ υποχρεωτικώς υστέρα υστερών ύστερων ύφεσις υψηλοί φαιδρό φάκελλο φάκελλοι φάκελλος φανέ " +
     "φανήκαν φανό φανοί φαντάζετε φαντασιακοί φάσης φάσις φείλει φέρι φέρνεται φερτέ φευγάτε φηγοί φιλέ φιλές φιλί φίλια φιλικώς φίλον φιλοξενούμενη φλυτζάνια φοβερώς φοβηθήκαν φοιτά φόρα φόρας φόρες φορολογικοί φόρον φράσει φράσις φράσσει φράσσεις φροντίζεται φτάνεται φτιάξη φτιάξης φτιάχνεται φτώχια φυλάει φυλακίζεται φυλακισμένη φυλάμε φυλάς φυλάτε φυλάω φύλησα φυλήσαμε φύλησαν φυλήσατε φύλησε " +
     "φυλήσει φυλήσεις φύλησες φυλήσετε φυλήσουμε φυλήσουν φυλήστε φυλήσω φύλλισα φυλλίσαμε φύλλισαν φυλλίσατε φύλλισε φυλλίσει φυλλίσεις φύλλισες φυλλίσετε φυλλίσουμε φυλλίσουν φυλλίστε φυλλίσω φύλλον φύλλου φύλλων φύλο φύλον φύλου φυλούσα φυλούσαμε φυλούσαν φυλούσατε φυλούσε φυλούσες φυλώ φύλων φύσει φυσικώς φωνάζεται φωτά φωτεινοί φωτογραφεία χαθήκαν χαίρει χαίρετε χαιρέτισε χαιρετίσει χαίρομε " +
     "χαλάσαν χάλι χαμηλοί χάνι χάννο χάννοι χάνο χάνοι χαρήκαν χαρίζεται χάροι χαρτώνει χασέ χάση χάσης χάσι χάσις χείλια χεριά χηλή χηλοί χιμώ χορειών χορεύεται χορική χορικοί χορικός χορώ χρειαστήκαν χρεωκοπία χρήσει χρησιμοποιείστε χρησιμοποιούμαι χρηστής χρηστό χρηστός χρηστού χρηστώ χρίσει χρίση χριστιανή χριστιανικοί χριστώ χριστών χρόνιας χρόνον χρόνω χρώστα χτιστή χτιστοί χτυπήσαν χυλοί χωρά " +
     "χωράς χωρείς χωρία χώρια χωριάτικοι χωρική χωρίο χωριστέ χωριστήκαν χωροφυλακές χωρώ ψαλτής ψαριά ψάχνεται ψέμματα ψήλη ψήλος ψηλότεροι ψήλους ψήφησα ψηφήσαμε ψήφησαν ψηφήσατε ψήφησε ψηφήσει ψηφήσεις ψήφησες ψηφήσετε ψηφήσουμε ψηφήσουν ψηφήστε ψηφήσω ψηφίζεται ψηφίσαν ψιθυρίζεται ψιλό ψιλοί ψιλός ψιλότερη ψιλότερο ψιλότεροι ψιλότερος ψιλούς ψιλώ ψιλώσει ψύχη ώλος ωραιότεροι ώρια ώρυα ώσοι ώσος " +
     "ώσους").split(" ").forEach(function (w) { o[w] = 1; });
    return o;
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
    TASKS: TASKS, AI_TYPES: AI_TYPES, lengua: "griego moderno", lt: "el-GR", letras: "a-z", palabra: "[\\u0370-\\u037d\\u037f-\\u0383\\u0386\\u0388-\\u03ffA-Za-z\\u00c0-\\u00ff]+", rasgos: RASGOS, reglas: reglas, llano: llano,
    mira: "tildes, casos, género, concordancia, aspecto del verbo (aoristo o imperfecto), θα y να, pronombres y su lugar, voz en -μαι, preposiciones, léxico, castellano metido",
    // the gender of the nouns taught with their article («η γυναίκα»)
    aprende: function (d, LEX) {
      LEX.generos = {}; LEX.formaV = {};
      (d.weeks || []).forEach(function (x) { (x.vocab || []).concat(x.mas || []).forEach(function (v) {
        var m = /^(ο|η|το) (\S+)$/.exec(String(v[0]).toLowerCase()), n = m && m[2];
        if (n) LEX.generos[n] = LEX.generos[n] && LEX.generos[n] !== m[1] ? null : m[1];
      }); });
      formas(d, LEX);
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
