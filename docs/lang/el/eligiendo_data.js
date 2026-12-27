/*
 * Leer eligiendo, en griego: los lugares de cada lectura donde se elige la
 * forma (js/eligiendo.js).  Es la gramática de la semana de la lectura, donde
 * la oración a la vista decide.
 *
 *   id de la lectura: [["trozo copiado del texto con la *forma*", "la que compite", "por qué, en una línea"], …]
 */
(function (root) {
  "use strict";
  root.ELIGIENDO_DATA = {
    // ── Semanas 3 a 9: el género, el nominativo y el acusativo, σε y με ──
    "w-03": [
      ["Η Αθήνα είναι *μια* μεγάλη", "ένα", "Habla de una ciudad: *πόλη* termina en *-η*, es femenina: *μια*."],
      ["Ο Σωκράτης *δεν* είναι πλούσιος", "όχι", "Delante del verbo, «no» es *δεν*; *όχι* es el «no» suelto."],
      ["αλλά είναι *καλός* φίλος", "καλό", "*φίλος* es masculino, y el adjetivo lo copia: *καλός*."],
      ["Αλλά πού είναι *το* βιβλίο", "ο", "«El libro» en griego es neutro: *-ο* sin *-ς*, *το βιβλίο*."],
      ["μια *μεγάλη* ερώτηση", "μεγάλο", "*ερώτηση* termina en *-η*: femenina, y el adjetivo también."],
      ["Και αυτό είναι πολύ *σοφό*", "σοφός", "Lo sabio es *αυτό* («eso»), neutro: *σοφό*. De él sería *σοφός*."]
    ],
    "w-03b": [
      ["Δεν είναι *μεγάλο*, αλλά", "μεγάλη", "Habla de la casa, y *το σπίτι* es neutro: *μεγάλο*, como *ωραίο*."],
      ["Η πόρτα είναι *μικρή* και", "μικρό", "*Η πόρτα* es femenina: *μικρή*."],
      ["ο ήλιος είναι *καλός*", "καλό", "*ο ήλιος*, con *ο* y con *-ς*, es masculino: *καλός*."],
      ["Εδώ είναι *ένα* βιβλίο", "ένας", "*βιβλίο* termina en *-ο*: neutro, *ένα*. *ένας* es para los masculinos."],
      ["Το κινητό είναι *καινούριο*", "καινούριος", "El celular es neutro en griego (*το κινητό*): *καινούριο*."],
      ["Η θάλασσα *δεν* είναι κοντά", "όχι", "Con un verbo detrás, *δεν*; *όχι* va suelto, como respuesta."]
    ],
    "w-04": [
      ["από την Αθήνα και μένει *στην* Αθήνα", "στο", "*η Αθήνα* es femenina: «en Atenas» es *στην Αθήνα*."],
      ["αλλά ο Σωκράτης *δεν* γράφει", "όχι", "Hay un verbo detrás: *δεν γράφει*."],
      ["*Το* όνομα είναι", "Ο", "«El nombre» termina en *-μα*: es neutro, *το όνομα*."],
      ["Είναι από μια *μικρή* πόλη", "μικρό", "*πόλη* es femenina y el adjetivo la copia: *μικρή*."],
      ["Τώρα μένει στην Αθήνα και *μαθαίνει* στην", "μαθαίνω", "Sigue hablando de él, como en *μένει*: la terminación es *-ει*. *-ω* es «yo»."],
      ["*Διαβάζει* πολύ. Είναι", "Διαβάζω", "Nadie dice «yo»: el que lee es Aristóteles, y «él» termina en *-ει*."]
    ],
    "w-04b": [
      ["Τώρα μένει *στο* Μπουένος Άιρες", "στην", "Buenos Aires es neutro en griego: *στο Μπουένος Άιρες*."],
      ["είναι ένα *μεγάλο* ποτάμι", "μεγάλος", "«Río» termina en *-ι*: es neutro, *ένα μεγάλο ποτάμι*."],
      ["Η δουλειά είναι *καλή*", "καλό", "El trabajo es femenino en griego (*η δουλειά*): *καλή*."],
      ["και τώρα *μαθαίνει* ισπανικά", "μαθαίνω", "Es la misma persona de *ξέρει*: «ella», *-ει*."],
      ["Τι *κάνεις*, Ελένη", "κάνει", "Le habla a Eleni, de vos: *-εις*. *κάνει* sería «ella»."],
      ["αλλά δεν *καταλαβαίνω* τίποτα", "καταλαβαίνει", "Contesta por ella misma, como en *Διαβάζω*: «yo», *-ω*."]
    ],
    "w-05": [
      ["Ο Αγάθων έχει *ένα* συμπόσιο", "έναν", "*συμπόσιο* es neutro, y el neutro no cambia en acusativo: *ένα*. *έναν* es solo del masculino."],
      ["Αλλά *ο* Έλληνας δεν πίνει", "τον", "El griego es el que no toma: sujeto, con su *-ς* y con *ο*."],
      ["πίνει μόνο *ο* βάρβαρος", "τον", "Va detrás del verbo, pero es el que toma: *βάρβαρος*, con *-ς*, pide *ο*."],
      ["Ο *Σωκράτης* είναι και αυτός", "Σωκράτη", "Con *ο* el nombre conserva la *-ς*: es el sujeto."],
      ["Τι είναι *ο* έρωτας", "τον", "Con *είναι* no hay acusativo: *ο έρωτας*."],
      ["με αυτό *το* όνομα", "τον", "«El nombre» es neutro: *το όνομα*, igual que *αυτό*."]
    ],
    "w-05b": [
      ["Το καφενείο είναι *μικρό*", "μικρός", "*Το καφενείο* es neutro: *μικρό*, sin *-ς*."],
      ["Εγώ θέλω *έναν* καφέ", "ένας", "El café es lo que quiere: acusativo, *έναν καφέ*."],
      ["Και εγώ *ένα* τσάι", "έναν", "El té es neutro (*-ι*): *ένα*. La *-ν* es solo del masculino."],
      ["Ένα γλυκό και *ένα* νερό", "μία", "El agua es neutra en griego (*το νερό*): *ένα*."],
      ["Ο Νίκος πίνει *τον* καφέ", "ο", "El café es lo que toma, y perdió la *-ς*: *τον καφέ*."],
      ["είναι πολύ *καλό*", "καλός", "Lo rico es el dulce, *το γλυκό*: neutro, *καλό*."],
      ["*Τον* λογαριασμό, παρακαλώ", "Ο", "Un pedido va en acusativo aunque no digas «quiero»: *τον λογαριασμό*."]
    ],
    "w-06": [
      ["είναι στην Αθήνα, κοντά *στην* Ακρόπολη", "από την", "«Cerca de» es *κοντά σε*: *κοντά στην Ακρόπολη*. Con *από* va *μακριά*."],
      ["Υπάρχει *ένας* μεγάλος δρόμος", "έναν", "Lo que «hay» es el sujeto de *υπάρχει*: nominativo, *ένας μεγάλος δρόμος*."],
      ["Δίπλα *στην* αγορά είναι", "στο", "*η αγορά* es femenina: *στην*."],
      ["Πάει *στη* στοά", "στον", "«El pórtico» es femenino en griego, *η στοά*: *στη*."],
      ["το γραφείο είναι *η* αγορά", "την", "Con *είναι* los dos van en nominativo: *η αγορά*."]
    ],
    "w-06b": [
      ["αλλά δεν ξέρει πού *είναι* το φαρμακείο", "υπάρχει", "Pregunta dónde está algo con su artículo: *είναι*. *υπάρχει* es «hay»."],
      ["Συγγνώμη, *υπάρχει* φαρμακείο", "είναι", "«¿Hay una farmacia?», cualquiera, sin artículo: *υπάρχει*."],
      ["Ναι, υπάρχει *ένα* και", "ένας", "Una farmacia, *το φαρμακείο*: neutro, *ένα*."],
      ["*Στην* τράπεζα πάτε δεξιά", "Στο", "El banco es femenino en griego (*η τράπεζα*): *στην*."],
      ["και απέναντι *από το* ξενοδοχείο", "στο", "«Enfrente de» es *απέναντι από*. Con *σε* van *δίπλα* y *κοντά*."],
      ["Πάτε *με* τα πόδια", "σε", "Cómo vas se dice con *με*: *με τα πόδια*, a pie."],
      ["*Καλό* δρόμο", "Καλός", "*δρόμο*, sin *-ς*, está en acusativo, y el adjetivo lo copia: *καλό*."]
    ],
    "w-07": [
      ["σε ένα πιθάρι, κοντά *στην* αγορά", "από την", "«Cerca de» es *κοντά σε*, no *κοντά από*."],
      ["ξυπνάει νωρίς και *περπατάει*", "περπατάω", "Es el mismo que se despierta, «él»: *-άει*. *-άω* es «yo»."],
      ["Μια μέρα, *στις* δώδεκα", "τις", "«A las doce»: la hora lleva *σε*, *στις*."],
      ["ρωτάει *ένας* Αθηναίος", "έναν", "Va detrás del verbo, pero es el que pregunta: sujeto, *ένας Αθηναίος*."],
      ["Ψάχνω *έναν* άνθρωπο", "ένας", "Lo que busca va en acusativo: *έναν άνθρωπο*, sin *-ς*."],
      ["Ένας *άλλος* Διογένης γράφει", "άλλο", "Es el que escribe: sujeto, todo con *-ς*."]
    ],
    "w-07b": [
      ["Συνήθως ξυπνάει *στις* επτά", "τις", "«A las siete»: *στις*. Sin *σε* van los días, no las horas."],
      ["πάει στη δουλειά *με το* λεωφορείο", "στο", "En qué viajás se dice con *με*: *με το λεωφορείο*."],
      ["*Τη* Δευτέρα και την Τετάρτη", "Στη", "El día va sin preposición: *τη Δευτέρα*, «el lunes»."],
      ["Την Τρίτη *το* βράδυ", "στο", "La parte del día también va sola: *το βράδυ*, «a la noche»."],
      ["στις πέντε και *μισή*", "μισό", "La hora es femenina (*η ώρα*): *πέντε και μισή*."],
      ["*Το* Σάββατο είναι ελεύθερη", "Τη", "El sábado es el único día neutro: *το Σάββατο*."],
      ["Αγαπάει πολύ *την* Κυριακή", "η", "El domingo es lo que ella quiere: acusativo, *την*."]
    ],
    "w-08": [
      ["Ο πατέρας *του*, ο Φίλιππος", "της", "El padre de Alejandro, de él: *του*. *της* es «de ella»."],
      ["έχει μία αδελφή, *την* Κλεοπάτρα", "η", "Es la hermana que tiene: acusativo, igual que *μία αδελφή*."],
      ["αλλά η μητέρα *της* είναι άλλη", "του", "La madre de Tesalónica, de ella: *της*."],
      ["θέλει έναν *καλό* δάσκαλο", "καλός", "El maestro es lo que quiere: *έναν καλό δάσκαλο*, los tres en acusativo."],
      ["*Τα* μαθήματα δεν είναι", "Οι", "*μάθημα* es neutro, y el plural neutro lleva *τα*. *οι* es para masculinos y femeninos."]
    ],
    "w-08b": [
      ["Ο *ψηλός* άντρας", "ψηλό", "El adjetivo copia a *ο άντρας*, nominativo: *ψηλός*."],
      ["Δίπλα είναι *η* μητέρα μου", "την", "La madre es la que está al lado: sujeto, *η*, aunque vaya detrás de *είναι*."],
      ["*Τα* αδέλφια μου είναι", "Οι", "«Los hermanos» es neutro plural en griego: *τα αδέλφια*."],
      ["Η γυναίκα *του* είναι από", "της", "La mujer de Petros, de él: *του*."],
      ["Δεν είναι *νέοι*, αλλά", "νέος", "Son dos, el abuelo y la abuela: plural, *νέοι*."],
      ["Εγώ *δεν* είμαι στη φωτογραφία", "όχι", "Con el verbo detrás, *δεν*. *Εγώ όχι* sería sin verbo."]
    ],
    "w-09": [
      ["Στην αρχαία Αθήνα *οι* Αθηναίοι", "τους", "Los atenienses son los que compran: sujeto, *οι Αθηναίοι*."],
      ["Τα φρέσκα ψάρια είναι *ακριβά*", "ακριβοί", "*τα ψάρια* es neutro plural: *-α*, no *-οι*."],
      ["για τους *νόμους*, για τον πόλεμο", "νόμοι", "Después de *για* va acusativo: *οι νόμοι* → *τους νόμους*."],
      ["Αυτό τους *αρέσει* πολύ", "αρέσουν", "Lo que gusta es *αυτό*, una cosa: *αρέσει*. *τους* es a quiénes."],
      ["είναι το μέρος για *τους* πολίτες", "τις", "*ο πολίτης* es masculino: *τους πολίτες*, aunque termine en *-ες*."]
    ],
    "w-09b": [
      ["Τα φρούτα και τα λαχανικά είναι *φρέσκα*", "φρέσκες", "Las frutas y las verduras son neutras en griego (*τα*): *φρέσκα*."],
      ["Πόσο *κάνουν* οι ντομάτες", "κάνει", "Son varias: *Πόσο κάνουν οι ντομάτες;*"],
      ["Είναι από την Κρήτη, πολύ *καλές*", "καλοί", "Habla de *οι ντομάτες*, femenino plural: *καλές*."],
      ["Έχετε *πράσινα* μήλα", "πράσινες", "La manzana es neutra (*το μήλο*): *πράσινα μήλα*."],
      ["Δεν μου *αρέσουν* πολύ", "αρέσει", "Lo que no le gusta son *τα πορτοκάλια*, varias: *αρέσουν*."],
      ["Μετά αγοράζει *μαύρες* ελιές", "μαύρα", "*η ελιά, οι ελιές*: femenino plural, *μαύρες*."]
    ],
    // ── Semanas 10 a 14: los verbos en -μαι, να, θα, el aoristo, lo / la ──
    "w-10": [
      ["ένα σπίτι με έναν *μεγάλο* κήπο", "μεγάλος", "Después de *με*, acusativo: *έναν μεγάλο κήπο*."],
      ["Εκεί μένει με τους *φίλους* του", "φίλοι", "Con *με* va acusativo: *οι φίλοι* → *τους φίλους*."],
      ["πίνουν νερό και *κάθονται* στον κήπο", "κάθεται", "Son los amigos, los mismos de *πίνουν*: *-ονται*."],
      ["*Ποτέ δεν* πάνε στην αγορά", "Ποτέ", "En griego «nunca» lleva siempre *δεν*, también cuando va primero."],
      ["και αυτό είναι *μια* γιορτή", "ένα", "Copia a *γιορτή*, femenina, y no a *αυτό*: *μια γιορτή*."],
      ["Η ιδέα *του* είναι αυτή", "της", "Es la idea de Epicuro, de él: *του*."],
      ["όταν έρχεται *ο* θάνατος", "τον", "La muerte es la que viene: sujeto, *ο θάνατος*, aunque vaya detrás."]
    ],
    "w-10b": [
      ["Κάθε *μέρα* σηκώνεται", "μέρες", "«Todos los días» es *κάθε* + singular: *κάθε μέρα*."],
      ["*Πλένεται*, ντύνεται και", "Πλένει", "«Se lava»: el «se» está en *-εται*. *Πλένει* es lavar otra cosa."],
      ["Πάει στο πανεπιστήμιο *με το* λεωφορείο", "στο", "El medio de transporte va con *με*."],
      ["έρχεται στο σπίτι πολύ *κουρασμένος*", "κουρασμένο", "El cansado es Alexis, no la casa: *κουρασμένος*."],
      ["*Ποτέ δεν* κοιμάται", "Ποτέ", "*Ποτέ* necesita *δεν* aunque vaya adelante: «nunca se duerme»."],
      ["*Τη* Δευτέρα θυμάμαι", "Στη", "El día de la semana va sin *σε*: *τη Δευτέρα*."]
    ],
    "w-11": [
      ["Μια γυναίκα δεν μπορεί *να είναι* πολίτης", "είναι", "«No puede ser»: entre los dos verbos va *να*, no hay infinitivo."],
      ["Μπορεί *να πάει* στην Εκκλησία", "πάει", "«Puede ir» se dice *μπορεί να πάει*, con *να*."],
      ["Κάθε *πολίτης* μπορεί να", "πολίτες", "*κάθε* va siempre con singular: *κάθε πολίτης μπορεί*."],
      ["Πρέπει να ξέρει τον *νόμο*", "νόμος", "La ley es lo que tiene que saber: acusativo, *τον νόμο*."],
      ["Ένας πολίτης *δεν* θέλει να", "μην", "El primer verbo se niega con *δεν*; *μην* va después de *να*."],
      ["αυτός ο άντρας δεν είναι *ήσυχος*", "ήσυχο", "*ο άντρας* es masculino y es el sujeto: *ήσυχος*, con *-ς*."]
    ],
    "w-11b": [
      ["Πρέπει να *διαβάσω*: αύριο", "διαβάζω", "Después de *να*, una sola vez entera: el tema con σ, *διαβάσω*."],
      ["Τι ταινία θέλεις να *δούμε*", "βλέπουμε", "*βλέπω* cambia de tema después de *να*: *να δούμε*. Es una película, una vez."],
      ["Αρχίζει *στις* εννέα", "τις", "«A las nueve»: la hora lleva *σε*."],
      ["Πρέπει να *πάρουμε* εισιτήρια", "παίρνουμε", "Las entradas de hoy, una vez: *παίρνω* → *να πάρω*."],
      ["*Όχι*, μπορούμε να πάρουμε", "Δεν", "Contesta «no», suelto, antes de la coma: *όχι*."],
      ["Μετά θέλεις να *φάμε* κάτι", "τρώμε", "Una comida, esta noche: *τρώω* → *να φάω*."],
      ["Αλλά *δεν* θέλω να είμαι", "μην", "Se niega el primer verbo: *δεν θέλω*. *μην* iría después de *να*."]
    ],
    "w-12": [
      ["με έναν πολύ *μεγάλο* στρατό", "μεγάλος", "Después de *με*, acusativo: *έναν μεγάλο στρατό*."],
      ["Το μαντείο στους *Δελφούς*", "Δελφοί", "*οι Δελφοί*; después de *σε*, acusativo: *στους Δελφούς*."],
      ["Οι Αθηναίοι *δεν θα* μείνουν", "θα δεν", "La negación va delante de todo: *δεν θα μείνουν*."],
      ["Οι γυναίκες και τα παιδιά θα *φύγουν*", "φεύγουν", "Se van una vez, antes de la batalla: *θα* + *φύγω*, no *φεύγω*."],
      ["αλλά εκεί δεν θα έχουν *χώρο*", "χώρος", "El espacio es lo que no van a tener: acusativo, *χώρο*."],
      ["Οι Πέρσες θα *πάρουν* την Αθήνα", "παίρνουν", "Una vez: *παίρνω* → *θα πάρω*."],
      ["στη Σαλαμίνα, θα *χάσουν*", "χάνουν", "Es una batalla sola, en septiembre: *χάνω* → *θα χάσω*."]
    ],
    "w-12b": [
      ["*Τον* Αύγουστο η Άννα", "Στον", "El mes va sin preposición: *τον Αύγουστο*, «en agosto»."],
      ["Θα *φύγουν* από τον Πειραιά", "φεύγουν", "Un viaje, una vez: *φεύγω* → *θα φύγω*."],
      ["Θα *μείνουν* δέκα μέρες", "μένουν", "Diez días y se vuelven, algo entero: *μένω* → *θα μείνω*."],
      ["κάνει ζέστη και δεν *βρέχει* ποτέ", "βρέξει", "Pasa todos los agostos: presente. *βρέξει* necesita *θα* o *να* delante."],
      ["θα κολυμπήσουν και θα *φάνε*", "τρώνε", "El primer día, una vez: *τρώω* → *θα φάω*."],
      ["Και πότε θα *γυρίσουμε*", "γυρίζουμε", "La vuelta es una sola: *γυρίζω* → *θα γυρίσω*."],
      ["*Τη* Δευτέρα θα είμαστε", "Στη", "«El lunes» va sin *σε*: *τη Δευτέρα*."]
    ],
    "w-13": [
      ["οι Πέρσες *ήρθαν* στην Ελλάδα", "έρθουν", "Pasó en 490 a. C.: aoristo, *ήρθαν*. *έρθουν* solo va con *θα* o *να*."],
      ["Οι Αθηναίοι δεν *έμειναν* στην πόλη", "μείνουν", "Ya pasó, como *πήγαν*: *έμειναν*. Con *θα* sería *δεν θα μείνουν*."],
      ["Οι Πέρσες *πήραν* τα πλοία τους", "παίρνουν", "Va con *έφυγαν*, terminado: *παίρνω* → *πήρα*."],
      ["ένας Αθηναίος *έτρεξε* από", "τρέξει", "«Corrió», como *είπε* y *πέθανε*. *τρέξει* pide *θα* o *να*."],
      ["Άλλοι *έγραψαν* την ιστορία", "γράψουν", "Lo escribieron, ya pasó: *-αν* y la *έ-* adelante. *γράψουν* es de *θα* y *να*."],
      ["ο Σπύρος Λούης, έφτασε *πρώτος*", "πρώτο", "El primero es él, el sujeto: *πρώτος*, con *-ς*."]
    ],
    "w-13b": [
      ["διάβασα λίγο και το μεσημέρι *πήγα*", "πάω", "Es el sábado que pasó, como *διάβασα*: *πάω* → *πήγα*."],
      ["Το απόγευμα πήγαμε μαζί στο μουσείο και *είδαμε*", "δούμε", "*βλέπω* → *είδα* en pasado. *δούμε* va con *θα* y *να*."],
      ["*Ήρθαν* πολλοί φίλοι", "Έρθουν", "«Vinieron», y ya terminó: *ήρθαν*. *έρθουν* necesita *θα* o *να*."],
      ["Την Κυριακή *κάναμε* μια", "κάνουμε", "Pasado: *-αμε*. *κάνουμε*, con *-ουμε*, es presente."],
      ["Δεν κολυμπήσαμε, αλλά *φάγαμε*", "φάμε", "Pasado, como *κολυμπήσαμε*: *τρώω* → *έφαγα*, *φάγαμε*."],
      ["μια κυρία *βρήκε* το κινητό", "βρει", "Lo encontró: *βρίσκω* → *βρήκα*. *βρει* va con *θα* y *να*."],
      ["Χθες το βράδυ *ήμουν* πολύ", "είμαι", "*Χθες* es ayer: el pasado de *είμαι* es *ήμουν*."]
    ],
    "w-14": [
      ["Από εκεί ήταν *ο* Θαλής", "τον", "Tales es el que era de ahí: sujeto, *ο*, aunque cierre la oración."],
      ["Την απάντηση δεν *την* έψαξε", "το", "La respuesta es femenina en griego también (*η απάντηση*): *την*."],
      ["δεν έγραψε βιβλία, ή δεν *τα* βρήκαμε", "τους", "Los libros son neutros (*τα βιβλία*): «los» es *τα*."],
      ["Οι στρατιώτες κοίταξαν τον ουρανό, *άφησαν* τα όπλα", "αφήσουν", "Pasado, como *κοίταξαν*: *-αν*. *αφήσουν* pide *θα* o *να*."],
      ["Λέει ότι ο Θαλής *το* είπε", "τον", "«Lo dijo», eso: el «lo» de una idea es *το*. *τον* es un hombre."],
      ["Μια γυναίκα *τον* βλέπει", "του", "Lo ve a él: acusativo, *τον*. *του* es «de él»."],
      ["με όλους τους *φιλοσόφους*", "φιλόσοφοι", "Después de *με*, acusativo plural: *τους φιλοσόφους*."]
    ],
    "w-14b": [
      ["Χθες το βράδυ *βγήκα* με", "βγω", "Pasó ayer: *βγαίνω* → *βγήκα*. *βγω* va con *θα* y *να*."],
      ["το κινητό μου και δεν *το* βρίσκω", "τον", "El celular es neutro (*το κινητό*): *το*."],
      ["Κοίταξα στις τσέπες μου: *βρήκα*", "βρω", "Pasado, como *κοίταξα*: *βρήκα*. *βρω* va con *θα* y *να*."],
      ["Μπορείς να *με* πάρεις", "εμένα", "Pegado al verbo va el pronombre corto: *να με πάρεις*. *εμένα* resalta y va suelto."],
      ["*Ακούσαμε* κάτι μακριά", "Ακούσουμε", "Ya pasó: *-αμε*. *ακούσουμε* necesita *θα* o *να*."],
      ["Μήπως *τα* είδες", "τις", "Las llaves son neutras (*τα κλειδιά*): *τα*."],
      ["*Την* πήρα αμέσως τηλέφωνο", "Τον", "Llama a María, a ella: *την*."]
    ],
    // ── Semanas 15 a 22: el genitivo, a quién, el imperativo, los pasados ──
    "w-15": [
      ["Ο δήμος είναι ο λαός *μιας* πόλης", "μια", "«De una ciudad»: genitivo, *μια πόλη* → *μιας πόλης*."],
      ["Δημοκρατία είναι η εξουσία του *δήμου*", "δήμος", "«Del pueblo»: *ο δήμος* → *του δήμου*."],
      ["την πολιτική ζωή *της* Αθήνας", "την", "La vida «de» Atenas: genitivo, *της Αθήνας*, con *-ς*."],
      ["σε πολλούς μικρούς *δήμους*", "δήμοι", "Después de *σε*, acusativo: *πολλούς μικρούς δήμους*."],
      ["ήταν «ο Νίκος από *τον* δήμο", "του", "*από* pide acusativo: *από τον δήμο*. El genitivo iría sin preposición."],
      ["ίσως ήρθε αργότερα: *τη* βρίσκουμε", "το", "«La encontramos», la palabra: *η λέξη*, femenina, *τη*."],
      ["τα κοινά πράγματα *των* πολιτών", "τους", "«De los ciudadanos»: genitivo plural, *των πολιτών*."]
    ],
    "w-15b": [
      ["στον τρίτο όροφο *μιας* παλιάς", "μια", "El piso «de un» edificio, femenino en griego: *μιας παλιάς πολυκατοικίας*."],
      ["μια γειτονιά *της* Αθήνας", "την", "Un barrio «de» Atenas: genitivo, *της Αθήνας*."],
      ["τον λογαριασμό του *ρεύματος*", "ρεύμα", "«De la luz»: *το ρεύμα* → *του ρεύματος*, con una sílaba más."],
      ["ανάμεσα *στο* κρεβάτι", "από το", "«Entre» es *ανάμεσα σε… και σε…*: *στο κρεβάτι και στο παράθυρο*."],
      ["είναι ακόμα κάτω *από το* κρεβάτι", "στο", "«Debajo de» es *κάτω από*. Con *σε* va *πάνω*."],
      ["και τα μπαλκόνια *των* άλλων", "τα", "«De las otras casas»: genitivo plural, *των άλλων σπιτιών*."],
      ["*Στις* 12 Οκτωβρίου", "Τις", "La fecha con número lleva *σε*: *στις 12 Οκτωβρίου*."]
    ],
    "w-16": [
      ["από έναν πλούσιο και δεν *τα* επέστρεψε", "το", "La plata es plural en griego (*τα χρήματα*): *δεν τα επέστρεψε*."],
      ["έδωσαν την εξουσία *στον* Σόλωνα", "τον", "A quién se lo dieron: *σε* + acusativo, *στον Σόλωνα*. Lo dado es *την εξουσία*."],
      ["Πρώτα έσβησε τα χρέη *των* φτωχών", "τους", "Las deudas «de los» pobres: genitivo plural, *των φτωχών*."],
      ["ο Σόλων δεν *τους την* έδωσε", "την τους", "Primero a quién (*τους*) y después qué (*την*, la tierra): «se la»."],
      ["πίσω τα χρήματά τους: δεν *τους τα* έδωσε", "τους την", "Lo que pidieron es la plata, *τα χρήματα*: *τους τα*."],
      ["δεν μπορούν να *του* πουν", "τον", "«Decirle» a él: a quién va en genitivo, *του*."]
    ],
    "w-16b": [
      ["οι φίλοι έρχονται στο σπίτι, *σου* φέρνουν", "σε", "Te traen algo a vos: a quién es *σου*. *σε* es «te» directo, como en *σε βλέπω*."],
      ["Τι θα *της* πάρουμε", "την", "Qué le compramos a ella: a quién, *της*. Lo comprado es *τι*."],
      ["*Μου το* είπε χθες", "Το μου", "Como en castellano, «me lo dijo»: primero a quién, después qué."],
      ["Πάλι; *Μου* χρωστάς", "Με", "«Me debés» algo a mí: a quién, *μου*."],
      ["Θα *σου τα* επιστρέψω", "σου το", "Son veinte euros, plural: *τα*."],
      ["*Της το* έδωσαν στην πόρτα", "Την το", "«Se lo dieron» a ella: a quién va en genitivo, *της*."],
      ["Μπορείς να δώσεις το ένα *στον* Νίκο", "τον", "A quién, con el nombre: *σε* + acusativo, *στον Νίκο*."]
    ],
    "w-17": [
      ["Στους Δελφούς ήταν ο ναός *του* θεού", "τον", "El templo «del» dios: genitivo, *του θεού*."],
      ["«*Γνώρισε* τον εαυτό σου»", "Γνωρίσεις", "Es una orden: el imperativo termina en *-ε*. *Γνωρίσεις* necesita *να* o *θα*."],
      ["«Τίποτα υπερβολικό»: *μην* φας", "δεν", "«No comas»: para prohibir, *μην*. *δεν* cuenta lo que no pasa."],
      ["το «Γνώθι σαυτόν» *δεν* είναι", "μην", "Cuenta que no es un consejo, no prohíbe nada: *δεν*."],
      ["«*Μάθε* ποιος είσαι»", "Μάθεις", "El dios da una orden: *μάθε*. *Μάθεις* pide *να* o *θα*."],
      ["η συμβουλή είναι ακόμα καλή. *Δοκίμασε*", "Δοκιμάσεις", "«¡Probá!»: imperativo, *-ε*, con el acento más atrás."]
    ],
    "w-17b": [
      ["Η συνταγή *της* γιαγιάς μου", "τη", "La receta «de» mi abuela: genitivo, *της γιαγιάς*."],
      ["«*Πάρε* δύο μεγάλες", "Πάρεις", "La receta manda: imperativo, *πάρε*. *Πάρεις* va con *να*, *θα* o *μην*."],
      ["Πλύνε τα λαχανικά και *κόψ' τα*", "τα κόψε", "Con el imperativo el pronombre va detrás, como en «cortalas»."],
      ["ένα μεγάλο κομμάτι: μην *την κόψεις*", "κόψ' την", "Prohibición: *μην* + la forma de *να*, y el pronombre vuelve adelante."],
      ["Μην *βάλεις* μαρούλι", "βάλε", "Después de *μην* no va el imperativo: *βάλε*, pero *μην βάλεις*."],
      ["*Φέρε* τη σαλάτα στο τραπέζι", "Φέρεις", "Otra orden, como *φάε*: *φέρε*."],
      ["μέσα στο λάδι του *πιάτου*", "πιάτο", "El aceite «del» plato: *το πιάτο* → *του πιάτου*."]
    ],
    "w-18": [
      ["την αρρώστια τη στέλνουν *οι* θεοί", "τους", "Van al final, pero son los que mandan la enfermedad: sujeto, *οι θεοί*."],
      ["*Πόσες* μέρες έχει πυρετό", "Πόσους", "El día es femenino en griego (*η μέρα*): *πόσες μέρες*."],
      ["η αιτία είναι στον εγκέφαλο *του* ανθρώπου", "τον", "El cerebro «del» hombre: genitivo, *του ανθρώπου*."],
      ["τουλάχιστον, να *μην* του κάνει", "δεν", "Después de *να*, «no» es *μην*."],
      ["*Τον* λέμε «όρκο", "Το", "El juramento es masculino (*ο όρκος*): *τον*."],
      ["αλλά δεν ξέρουμε *ποιος* τον έγραψε", "ποιον", "Quién lo escribió, el que hace la acción: *ποιος*."]
    ],
    "w-18b": [
      ["Από προχθές *την* πονάει", "τον", "«Le duele» a Katerina, a ella: *την πονάει*. *τον πονάει* sería a él."],
      ["«Σήμερα δεν μπορώ να *έρθω*»", "έρχομαι", "Hoy, una vez: *έρχομαι* → *να έρθω*."],
      ["Χθες πήρα ένα χάπι, αλλά δεν *με* βοήθησε", "μου", "*βοηθάω* lleva a quién ayuda en acusativo: *με βοήθησε*."],
      ["*Ανοίξτε* το στόμα σας", "Ανοίξετε", "Orden de usted: *-τε* pegado al tema, *ανοίξτε*. *Ανοίξετε* pide *να* o *θα*."],
      ["αυτό το φάρμακο *τρεις* φορές", "τρία", "*η φορά* es femenina: *τρεις φορές*. *τρία* es para los neutros."],
      ["Και *μην* οδηγήσετε", "δεν", "El médico prohíbe: *μην*."],
      ["Το βράδυ *της* τηλεφώνησε", "την", "*τηλεφωνώ* es «llamarle» a alguien: a quién, *της*."]
    ],
    "w-19": [
      ["Ο Σωκράτης *γεννήθηκε* στην Αθήνα", "γέννησε", "«Nació»: *γεννήθηκε*, de los en *-μαι*. *γέννησε* es «parió»."],
      ["αλλά εγώ βοηθάω *τους* ανθρώπους", "στους", "*βοηθάω* lleva acusativo solo, sin *σε*: *βοηθάω τους ανθρώπους*."],
      ["ένα πρωί *στάθηκε* και σκέφτηκε", "στέκεται", "Una mañana, y va con *σκέφτηκε*: pasado, *στέκομαι* → *στάθηκα*."],
      ["Το άλλο πρωί *προσευχήθηκε*", "προσευχηθεί", "Ya pasó, como *έφυγε*: *-θηκε*. La forma en *-θεί* va con *θα* y *να*."],
      ["Δεν *δέχτηκε* ποτέ χρήματα", "δεχτεί", "Pasado: *δέχομαι* → *δέχτηκα*. *δεχτεί* necesita *θα* o *να*."],
      ["Τον ξέρουμε από τα βιβλία *των* μαθητών", "τους", "Los libros «de los» discípulos: genitivo plural, *των*."]
    ],
    "w-19b": [
      ["*Σηκώθηκα* αμέσως", "Σήκωσα", "«Me levanté»: *σηκώνομαι* → *σηκώθηκα*. *Σήκωσα* es levantar una cosa."],
      ["Η ουρά ήταν μεγάλη: *στάθηκα*", "σταθώ", "Ya pasó: *στάθηκα*. *σταθώ* va con *θα* y *να*."],
      ["Ο υπάλληλος *με* κοίταξε", "μου", "Me miró a mí, directo: *με*. *μου* es para lo que me dan o me dicen."],
      ["Το *θυμήθηκα* αμέσως", "θυμηθώ", "«Me acordé»: *θυμάμαι* → *θυμήθηκα*. *θυμηθώ* pide *θα* o *να*."],
      ["και τελικά *κοιμήθηκα* δύο ώρες", "κοιμηθώ", "Pasado, como *κάθισα*: *κοιμήθηκα*."],
      ["Το βράδυ *μου* τηλεφώνησε η Άννα", "με", "*τηλεφωνώ* lleva a quién en genitivo: *μου τηλεφώνησε*."],
      ["Αύριο θα *σηκωθώ* νωρίς", "σηκώθηκα", "Después de *θα*: sacás *-ηκα* y ponés *-ώ*, *θα σηκωθώ*."]
    ],
    "w-20": [
      ["Ο πατέρας *πλήρωνε* τον δάσκαλο", "πλήρωσε", "Era lo de todos los años, como *μάθαιναν*: «pagaba», imperfecto."],
      ["*Πήγαιναν* σε τρεις δασκάλους", "Πήγαν", "«Iban», una costumbre: *πηγαίνω* → *πήγαιναν*. *Πήγαν* es «fueron», una vez."],
      ["Τα κορίτσια *έμεναν* στο σπίτι", "έμειναν", "Se quedaban siempre: tema del presente, *μένω* → *έμενα*."],
      ["Ζούσε, έτρωγε και *κοιμόταν*", "κοιμήθηκε", "Sigue la lista de costumbres, *ζούσε, έτρωγε*: imperfecto."],
      ["και *έπαιρναν* ένα μόνο ρούχο", "πήραν", "Uno por año (*τον χρόνο*): se repetía, *έπαιρναν*."],
      ["τα παιδιά δεν είναι μόνο *του* πατέρα", "τον", "Son «del» padre: genitivo, *του πατέρα*, como *της πόλης*."],
      ["και η πόλη πρέπει να *τα* μαθαίνει", "τους", "Los chicos son neutros (*τα παιδιά*): *τα*."]
    ],
    "w-20b": [
      ["Όταν ήμουν παιδί, *περνούσα*", "πέρασα", "*κάθε καλοκαίρι*: se repetía, imperfecto."],
      ["έμενα τρεις μήνες με τους *παππούδες*", "παππούς", "«Mis abuelos»: *ο παππούς* → *οι παππούδες*, con una sílaba más."],
      ["*Ξυπνούσε* στις τέσσερις", "Ξύπνησε", "Era su rutina, como *έφευγε*: «se despertaba»."],
      ["Εγώ *κοιμόμουν* ακόμα", "κοιμήθηκα", "«Todavía dormía»: *ακόμα* muestra algo que duraba."],
      ["Τους κεφτέδες της *τους* θυμάμαι", "τις", "«Las albóndigas» son masculinas en griego (*οι κεφτέδες*): *τους*."],
      ["Το βράδυ *καθόμασταν* κάτω", "καθίσαμε", "Noche tras noche, como *έλεγε*: imperfecto."],
      ["Τώρα ο παππούς δεν ψαρεύει *πια*", "ακόμα", "Antes pescaba y ahora no: «ya no» es *δεν… πια*. *δεν… ακόμα* es «todavía no»."]
    ],
    "w-21": [
      ["Για πολλά χρόνια *περπατούσε* κάθε μέρα", "περπάτησε", "*κάθε μέρα*: se repetía, imperfecto."],
      ["Κανένας *δεν ήξερε* την απάντηση", "ήξερε", "«Nadie sabía»: en griego *κανένας* lleva *δεν* aunque vaya primero."],
      ["Οι δικαστές τον *βρήκαν* ένοχο", "έβρισκαν", "Es el veredicto, una sola vez, como *ψήφισαν*: aoristo."],
      ["Μετά ο Μέλητος *ζήτησε* ποινή", "ζητούσε", "El paso siguiente del juicio, como *είπε*: aoristo."],
      ["Ο Σωκράτης *έμεινε* στη φυλακή", "έμενε", "Un mes y se terminó: un plazo cerrado va en aoristo."],
      ["ήθελε να *τον* βοηθήσει", "του", "*βοηθάω* lleva acusativo: *τον βοηθάω*."],
      ["Ένα βράδυ *ήπιε* το κώνειο", "έπινε", "Una noche, una vez: *ήπιε*, como *πέθανε*."]
    ],
    "w-21b": [
      ["Πέρσι τον Ιούλιο *πήγα* στην Ελλάδα", "πήγαινα", "Un viaje, el año pasado: aoristo, «fui»."],
      ["Περίμενα, διάβαζα, *έπινα* καφέδες", "ήπια", "Lo que iba haciendo mientras esperaba, como *διάβαζα*: imperfecto."],
      ["Ενώ όλοι οι άλλοι *έπαιρναν*", "πήραν", "*ενώ* («mientras») abre el fondo: imperfecto."],
      ["Η βαλίτσα μου δεν ήταν *πουθενά*", "κάπου", "Con *δεν*, «en ningún lado»: *πουθενά*."],
      ["Καθώς *έβγαινα*, έβρεχε", "βγήκα", "*καθώς* («mientras») muestra algo en marcha: «salía»."],
      ["Ξαφνικά *χτύπησε* το κινητό", "χτυπούσε", "*Ξαφνικά* trae un hecho de golpe: aoristo."],
      ["*Κάποιος* την έφερε", "Κανένας", "No hay *δεν*: «alguien la trajo». *Κανένας* lo necesitaría."]
    ],
    "w-22": [
      ["ένα αγόρι *γινόταν* πολίτης", "έγινε", "Le pasaba a cada chico, siglo tras siglo: «se hacía», imperfecto."],
      ["Πρώτα έπρεπε να *δώσει* έναν όρκο", "δίνει", "Un juramento, una vez: *δίνω* → *να δώσω*."],
      ["κάτω από την Ακρόπολη, και *υπόσχονταν*", "υποσχέθηκαν", "Va con *πήγαιναν*, la costumbre: «prometían»."],
      ["Θα *αφήσω* την πατρίδα μεγαλύτερη", "αφήνω", "Dejarla más grande pasa una sola vez, al final: *θα αφήσω*."],
      ["Θα τιμώ τους θεούς *των* πατέρων", "τους", "Los dioses «de» mis padres: genitivo plural, *των πατέρων*."],
      ["Όταν *τελείωναν*, ζούσαν", "τελείωσαν", "Era así con todos, como *ζούσαν*: imperfecto, «cuando terminaban»."]
    ],
    "w-22b": [
      ["«Από Δευτέρα θα *πηγαίνω* στο", "πάω", "*τρεις φορές την εβδομάδα*: una costumbre, *θα* + presente."],
      ["Δεν θα *τρώω* γλυκά κάθε βράδυ", "φάω", "*κάθε βράδυ* es costumbre: *θα τρώω*. *θα φάω* es una vez."],
      ["Και θα *κόψω* το κάπνισμα", "κόβω", "Dejar de fumar se decide una vez: *θα κόψω*."],
      ["*Πήγες* στο γυμναστήριο δύο φορές", "Πήγαινες", "Dos veces contadas y paró: aoristo."],
      ["«Μόλις *τελειώσουν* οι γιορτές", "τελειώνουν", "*μόλις* + algo que todavía no pasó: el tema de una vez, sin *θα*."],
      ["Και πρέπει πρώτα να *φάμε* τη", "τρώμε", "La torta de hoy, una vez: *να φάμε*."],
      ["Αλλά όταν *φας*, θα περπατήσουμε", "τρως", "«Cuando comas», esta vez: el tema de una vez, *φας*. *όταν τρως* es «cuando comés», siempre."]
    ],
    // ── Semanas 23 a 26: comparar, που / ότι / να, los verbos en -ιέμαι ──
    "w-23": [
      ["Αλλά η μία δεν έμοιαζε *με την* άλλη", "από την", "«Parecerse a» es *μοιάζω με* + acusativo. *από* es el «que» de «más… que»."],
      ["αυτός ήταν ο *πιο δίκαιος* τρόπος", "πιο δικαιότερος", "*πιο* o *-ότερος*, uno de los dos: juntos es como «más mejor»."],
      ["Κάθε χρόνο οι πολίτες *διάλεγαν*", "διάλεξαν", "*Κάθε χρόνο*: se repetía, imperfecto."],
      ["Αυτοί είχαν συχνά *περισσότερη* εξουσία", "πιο", "Con un sustantivo, «más» es *περισσότερος*; *πιο* va con adjetivos."],
      ["και η Σπάρτη τον *καλύτερο* στρατό", "καλύτερος", "El ejército es lo que tenía: acusativo, *τον καλύτερο*."],
      ["Ο Αθηναίος πολίτης ζούσε *όπως* ήθελε", "σαν", "Detrás viene un verbo: «como quería», *όπως*. *σαν* va con sustantivos."],
      ["ήταν πολύ περισσότεροι *από* τους πολίτες", "που", "El «que» de «más que» es *από*."]
    ],
    "w-23b": [
      ["Έχει *περισσότερες* δουλειές", "πιο", "«Más trabajos», con un sustantivo: *περισσότερες*. *πιο* va con adjetivos."],
      ["το αεροδρόμιό της είναι *το μεγαλύτερο*", "μεγαλύτερο", "«El más grande del país»: el superlativo es el comparativo con artículo."],
      ["έχει *πολλή* κίνηση", "πολύ", "«Mucho» con un sustantivo concuerda: *η κίνηση*, *πολλή κίνηση*."],
      ["Η ζωή είναι πιο ήσυχη και *λίγο* πιο φτηνή", "λίγη", "«Un poco más barata»: delante de *πιο* es adverbio y no cambia."],
      ["Το καλοκαίρι κάνει ζέστη, *όπως* και", "σαν", "«Igual que en Atenas»: compara dos situaciones, *όπως*. *σαν* va con un sustantivo."],
      ["Είναι πιο μικρή και *από* τις δύο", "που", "«Más chica que las dos»: *πιο… από*."]
    ],
    "w-24": [
      ["Έγραψε ένα βιβλίο *που* χάθηκε", "ότι", "Describe el libro: «que» detrás de un sustantivo es *που*."],
      ["*Επειδή* έγραφε δύσκολα", "Γι' αυτό", "Escribir difícil es la causa: *επειδή*. *γι' αυτό* trae la consecuencia."],
      ["Πολλοί νομίζουν *ότι* ο Ηράκλειτος", "να", "Es lo que creen: *νομίζω ότι*. *να* es para lo que se quiere."],
      ["δεν υπάρχει σε *κανένα* κομμάτι", "κάποιο", "Con *δεν*, «ningún»: *κανένα*."],
      ["λέει ότι σε αυτούς *που* μπαίνουν", "ότι", "«A los que entran»: describe a esas personas, *που*."],
      ["Δεν λέει *ότι* το ποτάμι δεν", "που", "Es lo que (no) dice: detrás de *λέω*, *ότι*."],
      ["Είναι ο τρόπος που υπάρχει *ό,τι* υπάρχει", "ότι", "«Lo que existe»: *ό,τι*, con coma. *ότι* solo presenta lo que se dice o se cree."]
    ],
    "w-24b": [
      ["διάβασες την είδηση *που* έχουν", "ότι", "Describe la noticia: *που*."],
      ["ο δήμος αποφάσισε *να* κλείσει", "ότι", "«Decidió cerrar», algo por hacer: *να* + *κλείσει*. *ότι* llevaría *θα*."],
      ["*Όποιος* θέλει να πάει", "Ποιος", "No pregunta: «el que quiera» es *όποιος*. *Ποιος* es «¿quién?»."],
      ["Εγώ νομίζω *ότι* είναι καλή ιδέα", "να", "Detrás de *νομίζω* viene lo que cree: *ότι*."],
      ["Φοβάμαι *μήπως* χάσουν δουλειά", "ότι", "Miedo de que pase, sin *θα*: *μήπως χάσουν*. Con *ότι* haría falta *θα χάσουν*."],
      ["Δεν ξέρω *αν* είναι αλήθεια", "ότι", "La duda, «no sé si»: *αν*."],
      ["Έχεις δίκιο, *γι' αυτό* ρωτάω", "επειδή", "Preguntar es la consecuencia: *γι' αυτό*, «por eso»."]
    ],
    "w-25": [
      ["μία φορά τον χρόνο, οι πολίτες *αποφάσιζαν*", "αποφάσισαν", "Una vez por año, todos los años: imperfecto."],
      ["Κάθε πολίτης *έγραφε* πάνω", "έγραψε", "Cuenta cómo se hacía siempre: *έγραφε*, «escribía»."],
      ["ενός ανθρώπου που *θεωρούσε* επικίνδυνο", "θεωρούνταν", "Él lo consideraba peligroso: *επικίνδυνο* es objeto. Con *θεωρούνταν* iría *επικίνδυνος*."],
      ["τις περισσότερες ψήφους *έφευγε* από", "έφυγε", "«El que sacaba…, se iba»: la regla de cada año, imperfecto."],
      ["που δεν ήξερε γράμματα *του* έδωσε", "τον", "«Le dio» a él: a quién va en genitivo, *του*."],
      ["Ο Αριστείδης δεν *παραπονέθηκε*", "παραπονεθεί", "Pasado, como *έγραψε*: *παραπονέθηκε*. *παραπονεθεί* pide *θα* o *να*."],
      ["δύο χρόνια μετά, όταν *ήρθαν* οι Πέρσες", "έρχονταν", "Llegaron una vez, y entonces lo llamaron: aoristo."]
    ],
    "w-25b": [
      ["Κανείς *δεν έχει* κέφι", "έχει", "«Nadie tiene»: *κανείς* lleva *δεν* aunque vaya primero."],
      ["επειδή δεν θα *συναντηθεί* με", "συναντήσει", "Con *με*, «encontrarse con»: *συναντιέμαι* → *θα συναντηθώ*. *συναντάω* no lleva *με*."],
      ["Ο πατέρας παραπονιέται *για* τον καιρό", "από", "«Quejarse de» algo es *παραπονιέμαι για*."],
      ["Το απόγευμα τηλεφωνεί *η* γιαγιά", "τη", "La abuela es la que llama: sujeto, aunque vaya detrás."],
      ["«δεν *βαριόμασταν* ποτέ", "βαρεθήκαμε", "Cuenta cómo era de chica, como *παίζαμε*: imperfecto."],
      ["Ο Πέτρος δεν *την* πιστεύει", "της", "«No le cree»: *πιστεύω* lleva a la persona en acusativo, *την*."],
      ["«σήμερα δεν *βαρεθήκαμε* όλη", "βαρεθούμε", "El día ya pasó: aoristo. *βαρεθούμε* necesita *θα* o *να*."]
    ],
    "w-26": [
      ["Το 490 π.Χ. ο στρατός *του* Δαρείου", "τον", "El ejército «de» Darío: genitivo, *του*."],
      ["Οι Αθηναίοι ήταν λιγότεροι, αλλά *έτρεξαν*", "έτρεχαν", "Un hecho de la batalla, como *κέρδισαν*: aoristo."],
      ["με έναν στρατό πολύ *μεγαλύτερο*", "μεγαλύτερος", "Describe a *έναν στρατό*, acusativo detrás de *με*."],
      ["τον περίμενε *ο* Λεωνίδας", "τον", "Leónidas es el que esperaba: sujeto, *ο*. *τον* ya está delante del verbo."],
      ["*Άντεξαν* δύο μέρες", "Άντεχαν", "Dos días y se terminó: plazo cerrado, aoristo."],
      ["σχεδόν άδεια: οι Αθηναίοι *βρίσκονταν*", "βρέθηκαν", "Dónde estaban mientras tanto, como *ήταν*: el fondo, imperfecto."],
      ["τα μεγάλα έργα *των* Ελλήνων", "τους", "Las obras «de los» griegos: genitivo plural, *των*."]
    ],
    "w-26b": [
      ["Δευτέρα. *Φτάσαμε* στην Αθήνα", "Φτάσουμε", "Cuenta lo que pasó: *-αμε*. *Φτάσουμε* necesita *θα* o *να*."],
      ["με έναν οδηγό *που* μιλούσε", "ότι", "Describe al guía: *που*."],
      ["Ένας ναύτης βοήθησε *την* Άννα", "στην", "*βοηθάω* lleva a la persona sin *σε*: *βοήθησε την Άννα*."],
      ["δεν ήταν ήσυχη και η Άννα *φοβήθηκε*", "φοβηθεί", "«Se asustó», ya pasó: *-θηκε*. *φοβηθεί* pide *θα* o *να*."],
      ["Τα χωριά εκεί πάνω είναι πιο ήσυχα *από*", "που", "«Más tranquilos que»: *πιο… από*."],
      ["και ήταν *η καλύτερη* μέρα", "καλύτερη", "«El mejor día del viaje»: el superlativo lleva artículo."],
      ["Του χρόνου θα έρθω ξανά και θα *μείνω*", "μένω", "Un mes entero, una vez: *θα μείνω*."]
    ],
    // ── Semanas 27 a 33: el perfecto, la pasiva, los tres «si», lo que dijo otro ──
    "w-27": [
      ["στην Ακρόπολη έχει *δει* το έργο", "είδε", "Detrás de *έχει* va la forma de *θα δει*: *έχει δει*."],
      ["οι Αθηναίοι τον *ψήφιζαν* στρατηγό", "ψήφισαν", "*κάθε χρόνο*: se repetía, imperfecto."],
      ["Το 447 π.Χ. οι Αθηναίοι *άρχισαν*", "έχουν αρχίσει", "Con la fecha, *το 447*, va el aoristo y no el perfecto."],
      ["οι σύμμαχοι *έδιναν* κάθε χρόνο", "έδωσαν", "Todos los años: «daban», imperfecto."],
      ["οι Αθηναίοι δεν τον *θεωρούν* ήσυχο", "θεωρούνται", "Los atenienses opinan de él: activa, *τον θεωρούν*. La pasiva no lleva *τον*."],
      ["Το 430 *ήρθε* στην Αθήνα", "έχει έρθει", "Hay fecha: aoristo, *ήρθε*."],
      ["Ο Παρθενώνας *είχε τελειώσει*, αλλά", "έχει τελειώσει", "Ya estaba terminado cuando él murió: lo anterior a otro pasado va con *είχε*."]
    ],
    "w-27b": [
      ["*Γεννήθηκα* στην Πάτρα το 1993", "Έχω γεννηθεί", "Con el año, *το 1993*, va el aoristo."],
      ["Πριν τελειώσω τις σπουδές μου, *είχα κάνει*", "έχω κάνει", "Pasó antes de recibirse, que también es pasado: *είχα* + *κάνει*."],
      ["Από το 2016 μέχρι το 2020 *δούλεψα*", "έχω δουλέψει", "Tiene principio y final con fecha: aoristo."],
      ["στη Λισαβόνα, και από τότε *δουλεύω*", "δούλεψα", "«Desde entonces trabajo», y sigue: presente."],
      ["και μέχρι το καλοκαίρι *θα έχω τελειώσει*", "έχω τελειώσει", "El verano no llegó: «voy a haber terminado», con *θα*."],
      ["Πριν το *στείλει*, το διαβάζει", "στέλνει", "*πριν* pide el tema de *να*: *πριν το στείλει*."],
      ["«Αλλά έχεις *αποτύχει* ποτέ", "απέτυχες", "Detrás de *έχεις* va la forma de *θα*: *έχεις αποτύχει*."]
    ],
    "w-28": [
      ["και οι νόμοι δεν *γράφονται* από", "γράφουν", "Las leyes no escriben: las escribe otro (*από λίγους*). Pasiva, *-ονται*."],
      ["η συνέλευση *των* πολιτών", "τους", "La asamblea «de los» ciudadanos: genitivo plural."],
      ["Πριν *φτάσει* μια πρόταση", "φτάνει", "Después de *πριν* va el tema de *να*: *φτάσει*."],
      ["Τα μέλη της δεν *εκλέγονται*", "εκλέγουν", "Los miembros no eligen, a ellos los sortean (*κληρώνονται*): pasiva."],
      ["Με κλήρωση βγαίνουν και *οι* περισσότεροι", "τους", "Son los que salen sorteados: sujeto, aunque vaya detrás del verbo."],
      ["η κλήρωση *θεωρείται* δημοκρατική", "θεωρεί", "El sorteo no opina: «es considerado», *θεωρείται*."],
      ["οι πολίτες *πληρώνονται* για να", "πληρώνουν", "Cobran por ir, y así pueden venir los pobres: pasiva, «les pagan»."]
    ],
    "w-28b": [
      ["«*Απαγορεύεται* το κάπνισμα στις", "Απαγορεύονται", "Lo prohibido es una sola cosa, *το κάπνισμα*: singular, *-εται*."],
      ["Το πάρκινγκ *χρησιμοποιείται* μόνο", "χρησιμοποιεί", "El estacionamiento lo usan otros (*από τους ενοίκους*): pasiva."],
      ["Δεν επιτρέπεται *η* μουσική", "τη", "Lo que no se permite es el sujeto: nominativo, *η μουσική*."],
      ["και ένας άλλος που *του* απαντάει", "τον", "«Le contesta» a él: a quién, *του*."],
      ["«*Απαγορεύονται* τα σκυλιά»", "Απαγορεύεται", "Son varios, *τα σκυλιά*: el verbo concuerda, *-ονται*."],
      ["Δεν *χρειάζεται* να πληρώσεις", "χρειάζεσαι", "«No hace falta que…» es impersonal: *χρειάζεται να*, aunque hable de vos."],
      ["«δεν *απαγορευόταν* τίποτα", "απαγορεύεται", "Habla de cuando era chica, como *κάπνιζαν*: «no se prohibía», imperfecto."]
    ],
    "w-29": [
      ["Ο Παρθενώνας *χτίστηκε* πάνω", "έχτισε", "El templo no construyó nada: «fue construido», *χτίστηκε*."],
      ["του Φειδία, *του* πιο διάσημου", "ο", "Sigue hablando de Fidias, y la aclaración copia el caso: genitivo, *του*."],
      ["όταν η Ακρόπολη *κατακτήθηκε* από", "κατέκτησε", "*από τους Οθωμανούς* dice quién lo hizo: pasiva."],
      ["Οι Οθωμανοί *είχαν βάλει* την", "έχουν βάλει", "La pólvora ya estaba ahí cuando cayó la bomba: *είχαν*."],
      ["και πολλοί τοίχοι *καταστράφηκαν*", "κατέστρεψαν", "Las paredes no destruyeron: quedaron destruidas, *καταστράφηκαν*."],
      ["και το 1816 *πουλήθηκαν* στο", "πούλησαν", "Sigue hablando de las esculturas, como *μεταφέρθηκαν*: «fueron vendidas»."],
      ["Τα γλυπτά όμως δεν έχουν *επιστραφεί*", "επιστράφηκαν", "Detrás de *έχουν* va la forma de *θα*: *έχουν επιστραφεί*."]
    ],
    "w-29b": [
      ["Ένα αρχαίο άγαλμα από μάρμαρο *ανακαλύφθηκε*", "ανακάλυψε", "La estatua no descubrió: «fue descubierta», *-φθηκε*."],
      ["και ειδοποιήθηκαν *οι* αρχαιολόγοι", "τους", "«Fueron avisados los arqueólogos»: en la pasiva son el sujeto, *οι*."],
      ["Θα *μεταφερθεί* στο", "μεταφέρει", "La estatua no lleva nada: «va a ser llevada», pasiva con *θα*."],
      ["Χθες το απόγευμα *συνελήφθη* από", "συνέλαβε", "*από την αστυνομία*: a él lo detuvieron. *συνέλαβε* es «detuvo»."],
      ["στην τσάντα του και θα *επιστραφούν*", "επιστράφηκαν", "Después de *θα*: *-θηκαν* pasa a *-θούν*. Todavía no pasó."],
      ["Δύο άνθρωποι *τραυματίστηκαν* ελαφρά", "τραυμάτισαν", "Ellos no hirieron a nadie: «resultaron heridos», pasiva."],
      ["Ευτυχώς δεν σκοτώθηκε *κανείς*", "κάποιος", "Con *δεν*, «nadie»: *κανείς*."]
    ],
    "w-30": [
      ["Μέσα κάθονται άνθρωποι *δεμένοι*", "δένοντας", "Cómo están, atados: participio en *-μένοι*. *δένοντας* es «atando» algo."],
      ["Έχουν *δεμένα* τα πόδια", "δεμένοι", "Con *έχω* el participio copia al objeto: *τα πόδια*, *δεμένα*."],
      ["περνάνε άλλοι άνθρωποι, *κρατώντας* αγάλματα", "κρατημένοι", "Van llevando estatuas: gerundio, porque ellos hacen la acción."],
      ["*Λυμένος* πια, πρέπει", "Λύνοντας", "Ya desatado, así quedó él: participio. *Λύνοντας* sería «desatando»."],
      ["Στην αρχή, *κλείνοντας* τα μάτια", "κλεισμένος", "«Cerrando los ojos», lo hace él mientras tanto: gerundio."],
      ["«Ανέβηκε και γύρισε με *χαλασμένα* μάτια»", "χαλασμένος", "Los arruinados son los ojos: neutro plural, *χαλασμένα μάτια*."],
      ["η Αθήνα *είχε καταδικάσει* τον", "έχει καταδικάσει", "Pasó antes de que Platón escribiera: anterior a otro pasado, *είχε*."]
    ],
    "w-30b": [
      ["Η πόρτα έμεινε *κλειδωμένη*", "κλειδώνοντας", "Cómo quedó la puerta: participio, *-μένη*, de acuerdo con *η πόρτα*."],
      ["για πέντε λεπτά και, *φεύγοντας*", "φεύγει", "«Yéndose, me dijo»: dos cosas a la vez, gerundio."],
      ["ότι αυτή η βλάβη δεν *καλύπτεται*", "καλύπτει", "La avería no cubre: «no está cubierta» (*από την εγγύηση*), pasiva."],
      ["είναι καινούριος και *δεμένος*", "δεμένο", "Habla del caño, *ο σωλήνας*: masculino, como *καινούριος*."],
      ["Έχω τα ρούχα μου *κλεισμένα*", "κλείσει", "«Tengo la ropa encerrada»: *έχω* + objeto + participio, que copia a *τα ρούχα*."],
      ["πέντε μέρες τώρα και, *περιμένοντας*", "περιμένω", "«Mientras espero, lavo a mano»: gerundio entre comas."],
      ["και να *μου* επιστρέψετε", "με", "«Devolverme» la plata: a quién va en genitivo, *μου*."]
    ],
    "w-31": [
      ["Τη συζήτηση την περιγράφει *ο* ιστορικός", "τον", "La charla va primero, pero el que la cuenta es él: sujeto, *ο*."],
      ["«Αν *παραδοθείτε*, θα ζήσετε", "θα παραδοθείτε", "Después del *αν* de condición no va *θα*: «si se rinden»."],
      ["«Αν μας *αφήσετε* ουδέτερους", "αφήνατε", "La otra mitad es *θα είμαστε*, algo que puede pasar: *αν αφήσετε*."],
      ["όλοι οι ουδέτεροι *θα γίνουν*", "θα γίνονταν", "Empieza con *αν μας καταστρέψετε*, posible: futuro común, *θα γίνουν*."],
      ["«Αν σας *αφήναμε* ελεύθερους", "αφήσουμε", "La otra mitad es *θα νόμιζαν*, «creerían»: *αν* + imperfecto."],
      ["σκότωσαν όλους τους άντρες, *πούλησαν*", "πουλήθηκαν", "Los atenienses vendieron a las mujeres: activa. *πουλήθηκαν* es «fueron vendidos»."],
      ["Αν οι Μήλιοι *είχαν υποχωρήσει*", "υποχωρούσαν", "Ya no se puede cambiar, y sigue *θα είχαν ζήσει*: *αν* + *είχαν*."]
    ],
    "w-31b": [
      ["«Αν *κέρδιζα*, θα έκλεινα", "κερδίσω", "Con *θα έκλεινα* («cerraría») va *αν* + imperfecto."],
      ["«Θα *αγόραζα* ένα σπίτι", "αγοράσω", "Sigue imaginando, como *θα ψάρευα*: «compraría», *θα* + imperfecto."],
      ["αν τα *ξοδεύεις* χωρίς", "ξόδευες", "Es una verdad general (*τελειώνουν*, presente): *αν* + presente."],
      ["Αν *ήμουν* στη θέση σου", "είμαι", "No está en su lugar: *αν ήμουν*, y sigue *θα ταξίδευα*."],
      ["«Και αν δεν *κερδίσουμε* τίποτα", "θα κερδίσουμε", "Después del *αν* de condición no va *θα*."],
      ["«Τότε θα *πάμε* στη δουλειά", "πηγαίναμε", "Es lo que va a pasar el lunes, de verdad: futuro, *θα πάμε*."],
      ["Αν *είχα κερδίσει* όταν", "κέρδιζα", "Habla de cuando era joven, y sigue *θα είχα πουλήσει*: *αν* + *είχα*."]
    ],
    "w-32": [
      ["Ας *σκεφτούμε*, λέει", "σκεφτήκαμε", "«Pensemos»: *ας* + la forma que va con *να*."],
      ["μια πόλη, που έχει *ό,τι* χρειάζεται", "ότι", "«Lo que hace falta»: *ό,τι*, con coma."],
      ["Η πόλη *γεννήθηκε* από την ανάγκη", "γέννησε", "«Nació»: *γεννήθηκε*. *γέννησε* es dar a luz a otro."],
      ["πολιτικό ζώο, πιο πολιτικό *από*", "που", "«Más político que las abejas»: *πιο… από*."],
      ["Και αν κάποιος *ζούσε* εντελώς", "ζήσει", "Imagina algo que no es, como *χρειαζόταν* y *θα ήταν*: imperfecto."],
      ["Τότε, γράφει, δεν *θα ήταν* άνθρωπος", "θα είναι", "«No sería»: responde a *αν ζούσε*, con *θα* + imperfecto."],
      ["Θα ήθελε κανείς να ρωτήσει *τον* Αριστοτέλη", "στον", "*ρωτάω* lleva a la persona sin *σε*: «preguntar a» es *ρωτάω τον*."]
    ],
    "w-32b": [
      ["να σας ρωτήσω: θα *μπορούσατε* να", "μπορούσες", "La trata de usted (*σας*): el verbo va en plural, *-ατε*."],
      ["Αν δεν *υπάρχει* διαθέσιμο", "θα υπάρχει", "Después del *αν* de condición no va *θα*."],
      ["και θα ήταν καλύτερα να *μην*", "δεν", "Después de *να*, «no» es *μην*."],
      ["Η πρώτη νύχτα *ακυρώθηκε*", "ακύρωσε", "La noche «fue cancelada»: pasiva, *-θηκε*."],
      ["Αν θέλετε, θα *μπορούσαμε* να", "μπορέσαμε", "«Podríamos»: *θα* + imperfecto. El aoristo no va con *θα*."],
      ["Ας *ελπίσουμε* ότι", "ελπίσαμε", "«Esperemos»: *ας* + la forma de *να*, no el pasado."]
    ],
    "w-33": [
      ["Είπε *ότι* οι κατήγοροί του", "να", "Cuenta lo que dijo, no lo que pidió: *ότι*."],
      ["και ρώτησε *αν* υπάρχει κανείς", "ότι", "Era una pregunta de sí o no: «preguntó si», *αν*."],
      ["δεν κατάλαβε τι ήθελε να πει *ο* θεός", "τον", "El dios es el que quería decir algo: sujeto, *ο*."],
      ["γιατί δεν νόμιζε ότι ξέρει *όσα*", "που", "«Todo lo que no sabía»: *όσα*. *που* necesita un sustantivo delante."],
      ["Ρώτησε *τους* Αθηναίους", "στους", "*ρωτάω* lleva a la persona en acusativo, sin *σε*."],
      ["είπε ότι, αν *είχαν αλλάξει* μόνο", "άλλαζαν", "El juicio ya pasó, y sigue *θα είχε αθωωθεί*: *αν* + *είχαν*."],
      ["αντί για ποινή, είπε ότι *του* αξίζει", "τον", "«Le corresponde» a él: a quién, *του*."]
    ],
    "w-33b": [
      ["Ρώτησε *αν* θα πας την Κυριακή", "ότι", "Era una pregunta de sí o no: *ρώτησε αν*."],
      ["Είπε *να* της τηλεφωνήσεις", "ότι", "Es un pedido, «que la llames»: *να*."],
      ["Ανακοίνωσε *ότι* η συνάντηση", "να", "Es una información, y lleva *θα γίνει*: *ότι*."],
      ["Σου ζήτησε *να μην* αργήσεις", "ότι δεν", "«Que no llegues tarde», un pedido negativo: *να μην*."],
      ["Σου υπενθύμισε ότι *του* χρωστάς", "τον", "«Le debés» plata a él: a quién, *του*."],
      ["*Με* ρώτησε μήπως είσαι", "Μου", "*ρωτάω* lleva a la persona en acusativo: *με ρώτησε*."],
      ["«Αν *τηλεφωνήσει* ξανά", "θα τηλεφωνήσει", "Después del *αν* de condición no va *θα*: «si llama»."]
    ],
    // ── Semanas 34 a 41: las declinaciones cultas, los conectores, ο οποίος ──
    "w-34": [
      ["και τον θρόνο πήρε *ο* γιος του", "τον", "El trono es lo tomado y va adelante; el hijo es el que lo toma: sujeto, *ο*."],
      ["σε ένα έδαφος τεράστιου *μεγέθους*", "μέγεθος", "«De un tamaño enorme»: *το μέγεθος* → *του μεγέθους*."],
      ["όταν τον ρώτησαν σε *ποιον* αφήνει", "ποιος", "«A quién», detrás de *σε*: acusativo, *ποιον*."],
      ["από το 323 μέχρι το 30 π.Χ., *λέγεται*", "λέει", "La época «se llama»: el «se» es la pasiva, *λέγεται*."],
      ["με ένα μεγάλο πλήθος *βιβλίων*", "βιβλία", "«Una multitud de libros»: genitivo plural, *βιβλίων*."],
      ["το μέγεθος της Γης με τη σκιά *ενός*", "ένα", "La sombra «de un» bastón: genitivo, *ενός ραβδιού*."],
      ["άνθρωποι πολλών *εθνών* μιλούσαν", "έθνη", "«De muchos pueblos»: *τα έθνη* → *των εθνών*."]
    ],
    "w-34b": [
      ["Ο Πρόεδρος της Δημοκρατίας *εκλέγεται*", "εκλέγει", "Lo elige el Parlamento (*από τη Βουλή*): pasiva, *-εται*."],
      ["Εμείς, οι πολίτες, με *την* ψήφο", "τον", "*η ψήφος* termina en *-ος*, pero es femenina: *την ψήφο*."],
      ["Συνήθως ο αρχηγός του *κόμματος*", "κόμμα", "El jefe «del partido»: *το κόμμα* → *του κόμματος*."],
      ["το κράτος πληρώνει τον μισθό των *ιερέων*", "ιερείς", "El sueldo «de los curas»: *ο ιερέας* → *των ιερέων*. *ιερείς* es «los curas»."],
      ["είναι ένα παλιό θέμα *συζήτησης*", "συζήτηση", "Un tema «de discusión»: genitivo, *η συζήτηση* → *της συζήτησης*."],
      ["Στην πράξη, κανείς *δεν τιμωρείται*", "τιμωρείται", "«A nadie castigan»: *κανείς* lleva *δεν* aunque vaya primero."],
      ["Αλλά οι απαντήσεις σου ήταν πολύ *σαφείς*", "σαφές", "Son varias y femeninas: *σαφής* → *σαφείς*. *σαφές* es el neutro singular."]
    ],
    "w-35": [
      ["*Παρόλο που* η πόλη είχε χάσει", "Επειδή", "Perdió el poder y aun así siguió siendo la capital de la filosofía: «aunque»."],
      ["*Γι' αυτό* τους έλεγαν", "Επειδή", "La stoa explica el nombre: «por eso». *Επειδή* abriría la causa."],
      ["Δεν μπορούμε να την αλλάξουμε, *άρα*", "γιατί", "Aceptarla es la conclusión: *άρα*, «entonces»."],
      ["Ο Επίκουρος, *όμως*, αγόρασε", "αλλά", "Entre comas, después de la primera palabra, solo va *όμως*. *αλλά* va adelante."],
      ["και να μην ταράζεται η ψυχή, *δηλαδή*", "όμως", "Le pone nombre a lo mismo: «es decir»."],
      ["δίνουν τη μεγαλύτερη ηδονή, *εφόσον*", "ώστε", "Es la condición: «siempre que tengas hambre»."],
      ["αλλά άλλαξαν τόσο *ώστε* σήμερα", "όσο", "«Tanto que»: *τόσο… ώστε*. *όσο* hace pareja para «cuanto más…, más»."]
    ],
    "w-35b": [
      ["«*Αν και* πολλοί παραπονιούνται", "Επειδή", "Se quejan, y aun así el turismo dio vida: «aunque»."],
      ["οι νέοι έφευγαν για την Αθήνα *για να* βρουν", "για", "«Para encontrar»: delante de un verbo, *για να*."],
      ["Ο τουρισμός δεν είναι πρόβλημα, *εφόσον*", "ώστε", "Es la condición: «siempre que lo organicemos bien»."],
      ["το νησί καταναλώνει τόσο νερό *ώστε*", "όσο", "«Tanta agua que»: *τόσο… ώστε*."],
      ["Δεν έχουμε ποτάμια, *άρα* παίρνουμε", "γιατί", "No tener ríos es la causa; sacar agua del mar, la consecuencia: *άρα*."],
      ["Τα σκουπίδια αυξάνονται κάθε χρόνο, *ενώ*", "ώστε", "Opone dos cosas, mucha basura y poco reciclaje: «mientras que»."],
      ["όσο περισσότεροι επισκέπτες έρχονται, *τόσο*", "όσο", "La segunda mitad de «cuanto más…, más» es *τόσο*."]
    ],
    "w-36": [
      ["ήταν η μορφή *ενός* πράγματος", "ένα", "La forma «de una cosa»: genitivo, *ενός πράγματος*."],
      ["για αυτόν οι ιδέες είναι οι *αληθινές* μορφές", "αλήθεια", "Describe a *μορφές*: adjetivo, *-ινός*. *αλήθεια*, en *-εια*, es el sustantivo."],
      ["είναι η ώρα της *απόφασης*", "απόφαση", "La hora «de la decisión»: los femeninos en *-ση* hacen *της -σης*."],
      ["ήταν η *τέχνη* να οργανώνεις", "τεχνίτης", "*τέχνη* es el arte; con *-ίτης* es la persona, y pediría *ο*."],
      ["για να έχουμε σχολή, *όπως* κάνουμε", "σαν", "Detrás viene un verbo: «como hacemos», *όπως*."],
      ["ένα νησί με τέλεια *πολιτεία*", "πολίτης", "*-ία* es la cosa (el Estado), *-της* la persona. Y *τέλεια* es femenino."],
      ["την έφτιαξε *ένας* Άγγλος", "έναν", "El inglés es el que la armó: sujeto, aunque vaya detrás."]
    ],
    "w-36b": [
      ["Η Ελένη είναι *προγραμματίστρια*", "προγραμματιστής", "La que programa, una mujer: *-τρια*. *-τής* es para un varón."],
      ["έδωσε αυτή τη *δυνατότητα*", "δυνατή", "«Esta posibilidad»: sustantivo, *-τητα*. *δυνατή* es el adjetivo «fuerte»."],
      ["Το πρωί ξυπνάει στις οχτώ, φτιάχνει *ένα*", "έναν", "*ο καφές* es masculino, pero con *-άκι* todo se vuelve neutro: *ένα καφεδάκι*."],
      ["γράφει τον κωδικό της και *ξεκλειδώνει*", "κλειδώνει", "Pone la clave para entrar: *ξε-* deshace, «desbloquea»."],
      ["Η *συνεργασία* δεν είναι πάντα", "συνεργάτης", "La colaboración: *-ία* es la cosa, *-της* la persona, que pediría *ο*."],
      ["και βγαίνει για *μια* βολτίτσα", "ένα", "*-ίτσα* deja el femenino: *η βόλτα* → *μια βολτίτσα*."],
      ["αλλά μερικές μέρες δεν μιλάω με *κανέναν*", "κάποιον", "Con *δεν*, «con nadie»: *κανέναν*."]
    ],
    "w-37": [
      ["Τη νέα πόλη *την* ονόμασαν", "της", "Repite a *τη νέα πόλη*, objeto directo: «la llamaron», *την*. *της* es «a ella le»."],
      ["δεν ονόμαζαν ποτέ τον εαυτό *τους*", "του", "«A sí mismos», los habitantes, varios: *τον εαυτό τους*."],
      ["Αυτό το όνομα το έδωσαν δυτικοί *ιστορικοί*", "ιστορικούς", "Ellos pusieron el nombre: sujeto, *-οι*, aunque cierren la frase."],
      ["τα ελληνικά έγιναν και η γλώσσα του *κράτους*", "κράτος", "La lengua «del Estado»: *το κράτος* → *του κράτους*."],
      ["τον κώδικα τον μελετούν ακόμα *οι* φοιτητές", "τους", "El código va adelante; los que lo estudian son el sujeto: *οι*."],
      ["Τον μεγάλο τρούλο της *τον* βλέπουν", "την", "Repite a *τον τρούλο*, masculino: *τον*."],
      ["αλλά αυτή η ιστορία *γράφτηκε* αιώνες", "έγραψε", "La historia no escribió: «fue escrita», pasiva."]
    ],
    "w-37b": [
      ["«*Εμένα* μου λες ότι", "Εγώ", "«A mí me decís»: el que recibe, no el que habla. *Εμένα μου*."],
      ["«Δεν *με* εμπιστεύεσαι", "μου", "*εμπιστεύομαι* lleva a la persona en acusativo: *με*."],
      ["«*Εσένα* σε εμπιστεύομαι", "Εσύ", "Es a quien le tiene confianza, y lo repite *σε*: *εσένα*."],
      ["Τσακώθηκαν για μία ώρα και είπαν ο ένας *στον*", "τον", "Se dijeron cosas «uno al otro»: a quién, *στον άλλο*."],
      ["Ήταν θυμωμένη, αλλά *της* έλειπε", "τον", "«Lo extrañaba» es «él le faltaba» a ella: *της έλειπε*."],
      ["ντρεπόταν για *τον* εαυτό της", "την", "*ο εαυτός* es masculino aunque hable de una mujer: *τον εαυτό της*."],
      ["ο ένας στον άλλο πριν *θυμώσουμε*", "θυμώνουμε", "*πριν* pide el tema de *να*: *πριν θυμώσουμε*."]
    ],
    "w-38": [
      ["έφτασε μπροστά στα τείχη της *ο* σουλτάνος", "τον", "El sultán es el que llegó: sujeto, aunque vaya detrás."],
      ["Το μεγαλύτερο το είχε φτιάξει *ένας* Ούγγρος", "έναν", "El húngaro lo fabricó: sujeto. El cañón va adelante y se repite con *το*."],
      ["που πρώτα *είχε προτείνει* τη", "έχει προτείνει", "Pasó antes de fabricarlo para el sultán: anterior a otro pasado, *είχε*."],
      ["και κάθε νύχτα οι πολιορκημένοι *έκλειναν*", "έκλεισαν", "*κάθε νύχτα*: se repetía, imperfecto."],
      ["Η τελευταία επίθεση άρχισε πριν *ξημερώσει*", "ξημέρωσε", "*πριν* lleva el tema de *να* también en el pasado: *πριν ξημερώσει*."],
      ["που οργάνωνε την άμυνα, *τραυματίστηκε*", "τραυμάτισε", "A él lo hirieron, y se lo llevaron: pasiva, *-στηκε*."],
      ["ο θρύλος, θα ξυπνήσει και *θα 'ρθει*", "ήρθε", "Una promesa a futuro, como *θα ξυπνήσει*: *θα έρθει*, sin la primera vocal."]
    ],
    "w-38b": [
      ["πιο μεγάλη κι *από* τα Χριστούγεννα", "που", "«Más grande que»: *πιο… από*."],
      ["με κεριά και χωρίς *να μιλάει* κανείς", "μιλώντας", "«Sin que nadie hable»: *χωρίς να* + verbo, nunca gerundio."],
      ["Τη δική μου τη χάρισε *η* νονά μου", "τη", "La madrina es la que regala: sujeto, *η*."],
      ["Γυρίσαμε στο σπίτι με το φως *αναμμένο*", "αναμμένη", "La luz es neutra en griego (*το φως*): *αναμμένο*."],
      ["Μετά φάγαμε μαγειρίτσα, μια σούπα για *όσους*", "όσοι", "«Para los que»: detrás de *για*, acusativo, *όσους*."],
      ["Όποιος *κρατήσει* το αυγό", "κράτησε", "«El que conserve», y todavía no pasó: la forma de *να*. *κράτησε* es «conservó»."],
      ["Του χρόνου *να 'ρθεις* κι εσύ", "να 'ρχεσαι", "Un viaje, el año que viene, una vez: *να έρθεις*, sin la primera vocal."]
    ],
    "w-39": [
      ["Πριν *πάρουν* τα όπλα", "πήραν", "*πριν* lleva el tema de *να* aunque hable del pasado: *πριν πάρουν*."],
      ["Δύο άνθρωποι *τις* έφεραν", "τους", "Trajeron las ideas, femenino (*οι ιδέες*): *τις*."],
      ["και έμαθε τι *είχε γίνει* στη Γαλλία", "έχει γίνει", "Pasó antes de que él se enterara: anterior a otro pasado, *είχε*."],
      ["οι Αυστριακοί τον *συνέλαβαν* στην", "συνελήφθησαν", "Los austríacos lo detuvieron: activa. *συνελήφθησαν* es «fueron detenidos»."],
      ["Τον Ιούνιο του 1798 *θανατώθηκε*", "θανάτωσε", "Lo mataron a él: pasiva, *-θηκε*."],
      ["αλλά τον «Θούριο» τον τραγουδούσαν *οι*", "τους", "El himno va adelante; los que cantaban son el sujeto: *οι*."],
      ["Όταν άρχισε η επανάσταση, έγραψε *ότι*", "αν", "Lo afirmó, no lo preguntó: *έγραψε ότι*."]
    ],
    "w-39b": [
      ["Το 1814 *ιδρύθηκε* στην Οδησσό", "ίδρυσε", "La fundaron tres comerciantes (*από τρεις…*): pasiva."],
      ["Ο σκοπός της ήταν ένας: η ελευθερία του *έθνους*", "έθνος", "La libertad «de la nación»: *το έθνος* → *του έθνους*."],
      ["και η 25η Μαρτίου *γιορτάζεται*", "γιορτάζει", "«Se festeja»: el día no festeja, pasiva."],
      ["Το 1825 ήρθε από την Αίγυπτο *ο* Ιμπραήμ", "τον", "Ibrahim es el que vino: sujeto, *ο*, aunque vaya detrás del verbo."],
      ["έπεσε το Μεσολόγγι, όπου *είχε πεθάνει*", "έχει πεθάνει", "Dos años antes de esa caída: anterior a otro pasado, *είχε*."],
      ["Αν δεν *είχαν βοηθήσει* οι μεγάλες", "βοηθούσαν", "Ya no se puede cambiar, y sigue *θα είχε χαθεί*: *αν* + *είχαν*."],
      ["στο Λονδίνο, οι τρεις δυνάμεις *αναγνώρισαν*", "αναγνωρίστηκαν", "Las potencias reconocen a Grecia, que es el objeto: activa."]
    ],
    "w-40": [
      ["το 1776 στην Κέρκυρα, *η οποία* τότε", "ο οποίος", "*ο οποίος* copia el género de su palabra: *η Κέρκυρα*, *η οποία*."],
      ["Όταν αυτό το κράτος *καταργήθηκε*", "κατάργησε", "El Estado «fue suprimido»: pasiva."],
      ["Η χώρα *την οποία* βρήκε", "η οποία", "El país es lo que él encontró, objeto de *βρήκε*: acusativo, *την οποία*."],
      ["Δεν εμπιστευόταν τους τοπικούς άρχοντες, *οι οποίοι*", "τους οποίους", "Los que habían peleado, sujeto de *είχαν πολεμήσει*: nominativo."],
      ["Στην πόρτα τον περίμεναν *ο* αδερφός", "τον", "El hermano es el que esperaba: sujeto, *ο*."],
      ["αλλά και λόγω *της* πολιτικής", "την", "*λόγω* va con genitivo: *λόγω της διαμάχης*."],
      ["ήταν ο άνθρωπος *ο οποίος* έφτιαξε", "τον οποίο", "El hombre es el que armó las instituciones: sujeto de *έφτιαξε*."]
    ],
    "w-40b": [
      ["Ο Αδαμάντιος Κοραής, ο λόγιος *ο οποίος*", "τον οποίο", "Es el que vivía en París: sujeto de *ζούσε*, *ο οποίος*."],
      ["Τα έγγραφα του κράτους ήταν κείμενα *τα οποία*", "οι οποίοι", "Copia a *κείμενα*, neutro plural; *πολίτες* viene después."],
      ["το βιβλίο «Το ταξίδι μου», *το οποίο*", "ο οποίος", "La bandera fue el libro, no el autor: *το βιβλίο*, *το οποίο*."],
      ["είναι η γλώσσα *στην οποία* είναι", "η οποία", "«En la que están escritos»: hace falta el *σε*, *στην οποία*."],
      ["Οι προοδευτικοί ήταν συνήθως υπέρ *της*", "τη", "*υπέρ* va con genitivo: *υπέρ της δημοτικής*."],
      ["με έναν μόνο τόνο, *με το οποίο*", "το οποίο", "«Con el que escribimos»: el sistema es el medio, *με*."],
      ["Ζει στις εκφράσεις *τις οποίες*", "οι οποίες", "Las expresiones que usamos: objeto de *χρησιμοποιούμε*, acusativo."]
    ],
    "w-41": [
      ["*Αφετέρου* ετοίμασε τη", "Αφενός", "Es el segundo aspecto; el primero abrió con *Αφενός*."],
      ["η Ελλάδα πολέμησε πρώτα εναντίον *των*", "τους", "*εναντίον* va con genitivo: *εναντίον των Οθωμανών*."],
      ["*Επιπλέον*, η γυναίκα του", "Ωστόσο", "Suma otra razón para no pelear contra Alemania: «además»."],
      ["παραιτήθηκε δύο φορές, *αν και*", "επειδή", "Ganó las elecciones y aun así renunció: «aunque»."],
      ["*Ωστόσο*, ο διχασμός δεν", "Επομένως", "Se esperaba que la división terminara y no terminó: «sin embargo»."],
      ["Ενδέχεται και οι δύο απόψεις *να έχουν*", "έχουν", "«Puede que tengan»: *ενδέχεται* pide *να*, aunque quede lejos."]
    ],
    "w-41b": [
      ["*Ωστόσο*, εδώ και πολλά χρόνια", "Επομένως", "La ley obliga y nadie castiga: «sin embargo». No es la consecuencia."],
      ["*Αντίθετα*, σε χώρες όπου", "Συνεπώς", "Opone los países donde sí votan casi todos: «por el contrario»."],
      ["την πλειοψηφία και όχι μόνο *όσους*", "όσοι", "El gobierno «expresa a los que…»: objeto, acusativo, *όσους*."],
      ["*Συνεπώς*, τα κόμματα ακούνε", "Εντούτοις", "Votan sobre todo los mayores; que los escuchen a ellos es la consecuencia."],
      ["η συμμετοχή στις εκλογές είναι μεγάλη· *εντούτοις*", "συνεπώς", "Votan mucho y aun así no está claro que confíen: «sin embargo»."],
      ["πολλοί αμφιβάλλουν *αν* η ψήφος", "να", "«Dudar que» es *αμφιβάλλω αν*, como una pregunta: *να* no va."],
      ["Δεν αμφιβάλλω *ότι* πολλοί", "αν", "Negado, ya no hay duda: *δεν αμφιβάλλω ότι*."]
    ],
    // ── Semanas 42 a 52: la prensa, las cifras, la ley, la historia, el ensayo ──
    "w-42": [
      ["οι νικητές επέτρεψαν *στην* Ελλάδα", "την", "«Le permitieron» a Grecia: a quién, *σε* + acusativo."],
      ["μέσα σε λίγες μέρες και άρχισε *η*", "την", "La retirada es la que empezó: sujeto, aunque vaya detrás del verbo."],
      ["Οι τουρκικές και οι εβραϊκές συνοικίες δεν *κάηκαν*", "έκαψαν", "Los barrios «no se quemaron»: pasiva. *έκαψαν* es quemar otra cosa."],
      ["για την υποχρεωτική ανταλλαγή *πληθυσμών*", "πληθυσμούς", "Estilo de diario: el sustantivo más genitivo, «intercambio de poblaciones»."],
      ["*Εξαιρέθηκαν* οι Έλληνες", "Εξαίρεσαν", "Los griegos de la Ciudad «fueron exceptuados»: son el sujeto, pasiva."],
      ["Σύμφωνα *με την* απογραφή", "από την", "«Según» es *σύμφωνα με* + acusativo."],
      ["Στην Ελλάδα το 1922 *λέγεται*", "λέει", "«Se llama»: el «se» es la pasiva, *λέγεται*."]
    ],
    "w-42b": [
      ["«Κλείνει για τα αυτοκίνητα *η* κεντρική πλατεία»", "την", "El titular pone el verbo adelante; la plaza es la que se cierra: sujeto, *η*."],
      ["«Ο δήμαρχος χαρίζει την πόλη *στους*", "τους", "Regala la ciudad «a los peatones»: a quién, *σε* + acusativo."],
      ["Ο συντάκτης δημοσιεύει και δύο δηλώσεις: *του*", "ο", "Declaraciones «del» intendente: genitivo, como *του προέδρου*."],
      ["Γράφει ότι «*αναμένεται* χάος»", "αναμένονται", "«Se espera caos»: el «se» de la prensa concuerda, y *χάος* es singular."],
      ["αλλά δεν λέει ποιος το *εκτιμά*", "εκτιμάται", "Pregunta quién lo estima: hay sujeto (*ποιος*) y objeto (*το*), activa."],
      ["και μια φήμη: ο δήμαρχος *φέρεται*", "φέρει", "El rumor, «al parecer querría»: *φέρεται να*. *φέρει* es «lleva»."],
      ["έβγαλε νέα ανακοίνωση και *διέψευσε*", "διαψεύστηκε", "La municipalidad desmintió el rumor, que es el objeto: activa."]
    ],
    "w-43": [
      ["των ελληνικών ομολόγων ανέβηκαν τόσο, *που*", "όσο", "«Tanto que»: *τόσο… που* o *τόσο… ώστε*."],
      ["δάνεια εκατόν δέκα *δισεκατομμυρίων*", "δισεκατομμύρια", "Préstamos «de» 110.000 millones: genitivo plural, *-ίων*."],
      ["Λιτότητα σήμαινε μειώσεις *μισθών*", "μισθούς", "Recortes «de sueldos»: el sustantivo más genitivo."],
      ["έχασε περίπου το ένα τέταρτο *της*", "την", "Lo dividido va en genitivo: *το ένα τέταρτο της παραγωγής*."],
      ["Η ανεργία αυξήθηκε από 8% *σε*", "κατά", "De dónde a dónde: *από… σε…*. *κατά* dice cuánto cambió."],
      ["του Αλέξη Τσίπρα, *ο οποίος*", "τον οποίο", "Tsipras es el que prometía: sujeto de *υποσχόταν*, nominativo."],
      ["πάνω από διακόσια πενήντα *δισεκατομμύρια*", "δισεκατομμυρίων", "Después de *από* va acusativo: *δισεκατομμύρια*."]
    ],
    "w-43b": [
      ["την ΕΟΚ, *η οποία* τότε", "την οποία", "La Comunidad es la que tenía seis miembros: sujeto de *είχε*."],
      ["και η συνθήκη *υπογράφηκε*", "υπέγραψε", "El tratado «fue firmado»: pasiva."],
      ["η Ελλάδα έγινε *το δέκατο* μέλος", "ο δέκατος", "*το μέλος* es neutro aunque termine en *-ος*, como *το κράτος*."],
      ["Το ΠΑΣΟΚ του Ανδρέα Παπανδρέου, *το οποίο*", "ο οποίος", "Va con *ήταν κατά της ΕΟΚ*: habla del partido, *το ΠΑΣΟΚ*, neutro."],
      ["ήταν τότε κατά *της* ΕΟΚ", "την", "«Contra» es *κατά* + genitivo. Con acusativo sería «según» o «durante»."],
      ["να έχει έλλειμμα κάτω *από* 3%", "σε", "«Por debajo de» es *κάτω από*."],
      ["αυξήθηκαν πολύ περισσότερο *από* τις", "που", "«Más que las exportaciones»: *περισσότερο από*."]
    ],
    "w-44": [
      ["και πολλοί Έλληνες που *είχαν πολεμήσει*", "έχουν πολεμήσει", "Pelearon antes de sentir eso (*ένιωθαν*): anterior a otro pasado, *είχαν*."],
      ["η εξουσία έμεινε στα χέρια *ενός*", "έναν", "En manos «de un» hombre: genitivo, *ενός ανθρώπου*."],
      ["Ο βασιλιάς έμενε, αλλά οι νόμοι *ψηφίζονταν*", "ψήφιζαν", "Las leyes no votan: «se votaban» (*από μια Βουλή*), pasiva."],
      ["και από μια Γερουσία που διάλεγε *ο*", "τον", "El rey elegía el Senado: sujeto, *ο*, aunque cierre la frase."],
      ["Η Γερουσία *καταργήθηκε*", "κατάργησε", "El Senado «fue suprimido»: pasiva."],
      ["και οι δημόσιοι υπάλληλοι *προστατεύτηκαν*", "προστάτευσαν", "Los empleados «quedaron protegidos»: son el sujeto, pasiva."],
      ["με Πρόεδρο που *εκλέγεται* από", "εκλέγει", "Lo elige el Parlamento (*από τη Βουλή*): pasiva."]
    ],
    "w-44b": [
      ["Δεν είναι λογοτεχνία: είναι *γραμμένο*", "γραμμένη", "Lo escrito es *το Σύνταγμα*, neutro, y no *λογοτεχνία*."],
      ["«Θεμέλιο του *πολιτεύματος* είναι", "πολίτευμα", "El fundamento «del régimen»: *το πολίτευμα* → *του πολιτεύματος*."],
      ["Αν δεν *απαντήσει*, παραβιάζει", "θα απαντήσει", "Después del *αν* de condición no va *θα*."],
      ["και ότι όλοι οι Έλληνες *δικαιούνται* δωρεάν", "οφείλουν", "El Estado la da: los griegos «tienen derecho a» ella. *οφείλουν* es «deben»."],
      ["η ανώτατη εκπαίδευση *παρέχεται*", "παρέχει", "La brindan otros (*από ιδρύματα*): la pasiva de la ley."],
      ["η ψήφος είναι υποχρεωτική, *παρόλο που*", "επειδή", "Es obligatorio y nadie paga multa: «aunque»."],
      ["η τήρηση του *Συντάγματος* επαφίεται", "Σύνταγμα", "El cumplimiento «de la Constitución»: *του Συντάγματος*."]
    ],
    "w-45": [
      ["Τον χειμώνα οι Έλληνες *είχαν νικήσει*", "έχουν νικήσει", "Fue antes de la invasión, que ya es pasado: *είχαν*."],
      ["και στις 27 Απριλίου οι Γερμανοί *μπήκαν*", "έμπαιναν", "Un hecho con su fecha: aoristo, «entraron»."],
      ["Οι κατακτητές *έπαιρναν* τα τρόφιμα", "πήραν", "Todo ese invierno, como *δεν άφηνε*: imperfecto."],
      ["Στους δρόμους της Αθήνας άνθρωποι *πέθαιναν*", "πέθαναν", "*κάθε μέρα*: se repetía, imperfecto."],
      ["πλοία του Ερυθρού Σταυρού άρχισαν να *φέρνουν*", "φέρουν", "Después de *αρχίζω να* va el tema del presente: *φέρνουν*."],
      ["με αντίποινα: για κάθε επίθεση *εκτελούσαν*", "εκτέλεσαν", "Por cada ataque, una y otra vez, como *έκαιγαν*: imperfecto."],
      ["Οι περισσότεροι *δολοφονήθηκαν*", "δολοφόνησαν", "A ellos los mataron: pasiva, *-θηκαν*."]
    ],
    "w-45b": [
      ["Στα «Ηθικά Νικομάχεια» γράφει *ότι*", "να", "Cuenta lo que Aristóteles afirma, no lo que pide: *ότι*."],
      ["ή λίγος χρόνος δεν κάνει *κανέναν*", "κάποιον", "Con *δεν*, «a nadie»: *κανέναν*."],
      ["ένα απειλητικό μήνυμα: αν *μπει* στη", "θα μπει", "«Si entra»: después del *αν* de condición no va *θα*."],
      ["Σύμφωνα με *τον* Πλούταρχο", "του", "*σύμφωνα με* va con acusativo, como todo *με*."],
      ["ο Πύρρος είπε ότι, αν *νικήσει*", "νικούσε", "La otra mitad es *θα χαθεί*, posible: *αν νικήσει*."],
      ["η νίκη που κοστίζει τόσο, *ώστε*", "όσο", "«Tanto que parece derrota»: *τόσο… ώστε*."],
      ["Αυτόν τον θρύλο θυμήθηκαν *οι*", "τους", "La leyenda va adelante; los que la recordaron son el sujeto: *οι*."]
    ],
    "w-46": [
      ["στη Βάρκιζα και οι αντάρτες *παρέδωσαν*", "παραδόθηκαν", "Ellos entregaron las armas, que son el objeto: activa. *παραδόθηκαν* es «se rindieron»."],
      ["χιλιάδες αριστεροί μπήκαν στη φυλακή ή *σκοτώθηκαν*", "σκότωσαν", "*από ένοπλες ομάδες* dice quién lo hizo: a ellos los mataron."],
      ["χωρίς το ΚΚΕ, που αποφάσισε *να μην*", "ότι δεν", "«Decidió no participar»: *αποφασίζω να*, y detrás de *να*, *μην*."],
      ["στον Γράμμο και στο Βίτσι, *όσοι* αντάρτες", "όσους", "«Los que quedaron, pasaron»: son el sujeto, *όσοι*."],
      ["Άλλοι *στάλθηκαν* εξόριστοι", "έστειλαν", "*Άλλοι*, en nominativo, son los mandados al destierro: pasiva."],
      ["ο Εμφύλιος ήταν ένα θέμα *για το οποίο*", "το οποίο", "«Del que nadie hablaba»: *μιλάω για*, y la preposición va delante."],
      ["πόλεμο εναντίον *συμμοριών*", "συμμορίες", "*εναντίον* va con genitivo: *συμμοριών*."]
    ],
    "w-46b": [
      ["*Άντε*, ρε Γιώργο, παίξε", "Μπα", "Lo apura para que juegue: *άντε*, «dale». *Μπα* es «qué va»."],
      ["Δε μου λες, τον Μανώλη *τον είδες*", "είδες", "«A Manolis, ¿lo viste?»: el objeto adelante se repite."],
      ["Ούτε *καν* τον άκουσα", "δα", "«Ni siquiera»: *ούτε καν*. *δα* solo refuerza, como en *όχι δα*."],
      ["Ο Μανώλης; *Σιγά μην* κέρδισε", "Μήπως", "No lo cree, porque nunca compra lotería: «ni ahí que ganó». *Μήπως* preguntaría."],
      ["Και τώρα, που λες, κυκλοφορεί *τάχα*", "άραγε", "Anda «como si fuera» pobre: *τάχα*. *άραγε* va en preguntas."],
      ["Τέλος πάντων. *Μήπως* να πάμε", "Σιγά μην", "Propone con cuidado, y pregunta: *μήπως να…;*. *σιγά μην* no lleva *να*."],
      ["Εγώ το χάνω; *Όχι δα*", "Μάλιστα", "Protesta, porque va ganando: «¡claro que no!». *Μάλιστα* es «sí, señor»."]
    ],
    "w-47": [
      ["*Οποιοδήποτε* βιβλίο, τραγούδι", "Οτιδήποτε", "«Cualquier libro», con un sustantivo: *οποιοδήποτε*. *Οτιδήποτε* va solo, «cualquier cosa»."],
      ["*Απαγορεύτηκε* ακόμα και η", "Απαγόρευσε", "La música (*η μουσική*) es el sujeto: «fue prohibida», pasiva."],
      ["πολλοί *εξορίστηκαν* σε νησιά", "εξόρισαν", "*πολλοί*, en nominativo, son los desterrados: pasiva, *-στηκαν*."],
      ["εναντίον του καθεστώτος, *είτε* ήταν", "ούτε", "«Fuera comunista o demócrata»: *είτε… είτε*."],
      ["Οι φοιτητές όμως δεν *τον* πίστεψαν", "του", "«No le creyeron»: *πιστεύω* lleva a la persona en acusativo."],
      ["*Ακόμα κι αν* βρεθούν νέα", "Αν και", "Quizás aparezcan, quizás no: «aunque aparezcan». *Αν και* es para lo cierto."],
      ["*Όποια* κι αν είναι η γνώμη", "Ποια", "«Sea cual sea»: *όποιος κι αν*, de acuerdo con *η γνώμη*."]
    ],
    "w-47b": [
      ["έκανε πραξικόπημα εναντίον *του* προέδρου", "τον", "*εναντίον* va con genitivo: *εναντίον του προέδρου*."],
      ["και δεν έβρισκαν *ούτε* όπλα", "είτε", "Con *δεν*, «ni armas ni uniformes»: *ούτε… ούτε*."],
      ["Η αλλαγή αυτή *ονομάστηκε*", "ονόμασε", "El cambio no le puso nombre a nada: «fue llamado», pasiva."],
      ["σε πάνω από το ένα τρίτο *του*", "το", "Lo dividido va en genitivo: *το ένα τρίτο του νησιού*."],
      ["όλα τα κόμματα, *είτε* δεξιά", "ούτε", "«Fueran de derecha o de izquierda», todos podían: *είτε… είτε*. *ούτε* sería «ninguno»."],
      ["και τις κέρδισε με μεγάλη πλειοψηφία *η*", "τη", "El partido es el que ganó: sujeto, aunque cierre la frase. *τις* son las elecciones."],
      ["*Όσο κι αν* συζητάμε", "Ό,τι κι αν", "«Por más que discutamos los errores»: ya hay objeto. *Ό,τι κι αν* es «lo que sea que»."]
    ],
    "w-48": [
      ["«και είπανε *πως* βάρβαροι", "να", "Cuentan una noticia: *πως*, igual que *ότι*. *να* sería un pedido."],
      ["/ να εύχεσαι *νάναι* μακρύς", "είναι", "«Desear que sea»: *νάναι* es *να είναι* todo junto. Sin *να* no se puede."],
      ["αν μέν' η *σκέψις* σου υψηλή", "σκέψης", "Es el sujeto, con *η*: la forma culta de *η σκέψη*. *σκέψης* es «del pensamiento»."],
      ["/ αν *δεν* τους κουβανείς", "μην", "Después de *αν*, «no» es *δεν*. *μην* va con *να* y para prohibir."],
      ["/ και *τες* καλές πραγμάτειες", "τους", "*τες* es la forma vieja de *τις*: *καλές* es femenino plural."],
      ["ήδη θα το κατάλαβες η Ιθάκες τι *σημαίνουν*", "σημαίνει", "*η Ιθάκες* es la grafía de Kavafis para *οι Ιθάκες*: son varias."]
    ],
    "w-48b": [
      ["Ο Νίκος Καζαντζάκης *γεννήθηκε* στο", "γέννησε", "«Nació»: *γεννήθηκε*. *γέννησε* es «dio a luz»."],
      ["Από τους δύο πήρε μια ιδέα που *δεν άφησε* ποτέ", "άφησε", "*ποτέ* como «nunca» lleva *δεν*."],
      ["Τα ταξίδια του *τα* περιέγραψε", "τους", "Repite a *τα ταξίδια*, neutro plural en griego: *τα*."],
      ["και από τον «Ζορμπά» *γυρίστηκε*", "γύρισε", "La película «fue filmada»: pasiva. *γύρισε η ταινία* sería «volvió»."],
      ["Στην Ελλάδα ο συγγραφέας *κατηγορήθηκε*", "κατηγόρησε", "Lo acusaron a él (*από κληρικούς*): pasiva."],
      ["*Θάφτηκε* στο Ηράκλειο", "Έθαψε", "A él lo enterraron: *θάβω* → *θάφτηκε*. *Έθαψε* es «enterró»."]
    ],
    "w-49": [
      ["σχεδόν τα τέσσερα πέμπτα *του*", "τον", "Lo dividido va en genitivo: «cuatro quintos de la población»."],
      ["πολέμησε με τα όπλα εναντίον *των*", "τους", "*εναντίον* va con genitivo: *εναντίον των Βρετανών*."],
      ["Στη Λευκωσία, *λέγεται*, ένας", "λέει", "«Se dice»: el «se» sin sujeto es la pasiva."],
      ["πραξικόπημα εναντίον του Μακαρίου, που *σώθηκε*", "έσωσε", "Makarios «se salvó»: *σώθηκε*. *έσωσε* es salvar a otro."],
      ["περίπου *χίλιοι* πεντακόσιοι", "χίλια", "*mil* concuerda: *Ελληνοκύπριοι* es masculino, *χίλιοι*."],
      ["δικό τους κράτος στον βορρά, που μόνο *η*", "την", "Turquía es la que lo reconoce: sujeto, *η*."],
      ["μπήκε στην Ευρωπαϊκή Ένωση *χωρισμένη*", "χωρίζοντας", "Cómo estaba la isla, dividida: participio, de acuerdo con *η Κύπρος*."]
    ],
    "w-49b": [
      ["σε ένα αγόρι οκτώ χρονών: *του* έδωσε", "το", "«Le dio» algo al chico: a quién va en genitivo, *του*."],
      ["Σήμερα κανένας γιατρός *δεν θα είχε*", "θα είχε", "«Ningún médico tendría»: *κανένας* lleva *δεν* aunque vaya primero."],
      ["Σήμερα *η* μέθοδος έχει", "ο", "*μέθοδος* termina en *-ος*, pero es femenina."],
      ["Στην πρώτη φάση το εμβόλιο *δίνεται*", "δίνει", "La vacuna «se da»: no da nada, pasiva."],
      ["*Δηλαδή*, με άλλα λόγια", "Ωστόσο", "Va a repetir lo mismo más simple, como avisa *με άλλα λόγια*."],
      ["οι εθελοντές *χωρίζονται* στην τύχη", "χωρίζουν", "A los voluntarios los dividen otros: pasiva."],
      ["από τα πρώτα εμβόλια κατά *του*", "τον", "«Contra» es *κατά* + genitivo."]
    ],
    "w-50": [
      ["Τον Δεκέμβριο του 1945 *έφυγε* για", "έφευγε", "Un viaje con fecha: aoristo."],
      ["Τη μέρα *δούλευε* ως οικονομολόγος", "δούλεψε", "De día una cosa y de noche otra (*έγραφε*), siempre: imperfecto."],
      ["στον διεθνή οργανισμό που σήμερα *λέγεται*", "λέει", "El organismo «se llama»: pasiva, *λέγεται*."],
      ["μοιάζουν περισσότερο *απ' όσο* νομίζουμε", "που", "«Más de lo que creemos»: *περισσότερο από όσο*."],
      ["*Αυτόνομη* είναι η κοινωνία", "Αυτονομία", "Describe a la sociedad: adjetivo, *αυτόνομη*. *αυτονομία* es la cualidad."],
      ["που ξέρει ότι τους νόμους της *τους* έφτιαξε", "τις", "«Las leyes» son masculinas en griego (*ο νόμος*): se repiten con *τους*."],
      ["στην αγορά οι φιλόσοφοι ρωτούσαν *αν*", "ότι", "Una pregunta de sí o no: «preguntaban si»."]
    ],
    "w-50b": [
      ["που δεν διαβάζει ισπανικά, *της* ζήτησε", "την", "«Le pidió» a ella: a quién, *της*."],
      ["Το άρθρο αναφέρεται *σε* δύο", "για", "«Trata de» es *αναφέρεται σε* + acusativo."],
      ["Ο αρθρογράφος υποστηρίζει *ότι*", "να", "Es lo que afirma: *υποστηρίζω ότι*."],
      ["Αυτό το μέτρο οι Αργεντινοί *το* λένε", "τη", "La medida es neutra en griego (*το μέτρο*): se repite con *το*."],
      ["Η Αργεντινή σταμάτησε να *πληρώνει*", "πληρώσει", "Después de *σταματάω να* va el tema del presente."],
      ["Ο αρθρογράφος *τονίζει* ότι και", "αναφέρεται", "«Subraya que»: *τονίζει ότι*. *αναφέρεται* pide *σε* y un tema."],
      ["το ένα τέταρτο του *μεγέθους* της", "μέγεθος", "«Del tamaño»: *το μέγεθος* → *του μεγέθους*."]
    ],
    "w-51": [
      ["*Καταρχάς*, η αθηναϊκή", "Εν κατακλείδι", "Abre el primer argumento: «para empezar». El otro cierra."],
      ["Και μπορούσε να πει ελεύθερα *ό,τι*", "ότι", "«Lo que creía»: *ό,τι*, con coma."],
      ["οι περισσότεροι άρχοντες δεν *εκλέγονταν*", "εξέλεγαν", "A los magistrados no los votaban, los sorteaban: pasiva, como *κληρώνονταν*."],
      ["ότι η κλήρωση είναι δημοκρατική, *ενώ*", "επειδή", "Opone sorteo y elección: «mientras que»."],
      ["Η πόλη δεν εμπιστευόταν τυφλά *κανέναν*", "κάποιον", "Con *δεν*, «en nadie»: *κανέναν*."],
      ["*Ωστόσο*, δεν πρέπει", "Επομένως", "Después de los elogios viene el límite: «sin embargo»."],
      ["*Εν κατακλείδι*, η αθηναϊκή", "Καταρχάς", "Es el último párrafo y saca la conclusión: «para concluir»."]
    ],
    "w-51b": [
      ["*Γράφτηκε* πριν από", "Έγραψε", "Habla de la obra: «fue escrita», pasiva."],
      ["*Όπως* γράφει ο ίδιος, η", "Σαν", "Detrás viene un verbo: «como escribe», *όπως*."],
      ["και περιγράφει τα συμπτώματα *σαν* γιατρός", "όπως", "«Como médico», con un sustantivo solo: *σαν*. *όπως* va con verbo o con artículo."],
      ["*Επιπλέον*, ο αναγνώστης", "Ωστόσο", "Suma otra dificultad del libro a la primera: «además»."],
      ["Μία από τις πιο γνωστές την έκανε *ο*", "τον", "Venizelos es el que la tradujo: sujeto, aunque vaya detrás."],
      ["τα τελευταία χρόνια της ζωής του· *εκδόθηκε*", "εξέδωσε", "La traducción «fue publicada»: pasiva."],
      ["*Εν ολίγοις*: ο Θουκυδίδης", "Καταρχάς", "Resume al final: «en pocas palabras». *Καταρχάς* abre."]
    ],
    "w-52": [
      ["και η Γερμανία, *με την οποία*", "την οποία", "Firmó un acuerdo «con» ella: la preposición va delante de *την οποία*."],
      ["Εκατοντάδες *χιλιάδες* Έλληνες δούλεψαν", "χίλιοι", "«Cientos de miles»: *η χιλιάδα* → *χιλιάδες*. *χίλιοι* es mil justos."],
      ["δεν είχαν την ελληνική ιθαγένεια, *παρόλο που*", "επειδή", "Nacieron acá y aun así no la tenían: «aunque»."],
      ["ο νόμος που τους έδωσε αυτό το δικαίωμα *ψηφίστηκε*", "ψήφισε", "La ley «fue votada»: pasiva."],
      ["οι θάνατοι είναι κάθε χρόνο περισσότεροι *από*", "που", "«Más muertes que nacimientos»: *περισσότεροι από*."],
      ["Κατά *την* κρίση χρέους", "της", "«Durante la crisis»: *κατά* + acusativo. Con genitivo es «contra»."],
      ["Η απάντηση ενδέχεται *να* βρίσκεται", "ότι", "«Puede que esté»: *ενδέχεται να*."]
    ],
    "w-52b": [
      ["αυτού του δρόμου, ο Σωκράτης *περπατούσε*", "περπάτησε", "Pinta la escena de esas semanas, como *ήταν*: imperfecto."],
      ["Πολίτης δεν είναι *όποιος* απλώς", "ποιος", "«El que vive»: *όποιος*. *ποιος* pregunta."],
      ["μιλούσαν ελληνικά, ονόμαζαν ακόμα τον εαυτό *τους*", "του", "«A sí mismos», los bizantinos, varios: *τον εαυτό τους*."],
      ["Οι Ελληνίδες απέκτησαν το δικαίωμα *ψήφου*", "ψήφο", "Derecho «de voto»: genitivo, *η ψήφος* → *της ψήφου*."],
      ["και η Μεταπολίτευση *τα* επέστρεψε", "το", "Devolvió los derechos, plural: *τα πολιτικά δικαιώματα*."],
      ["Κάθε πολίτης ενός *κράτους* μέλους", "κράτος", "«De un Estado miembro»: *το κράτος* → *του κράτους*."],
      ["Η ευρωπαϊκή ιθαγένεια *προστίθεται*", "προσθέτει", "La ciudadanía «se agrega» a la nacional: pasiva."]
    ],
    /* «Ιδέες» (idee_data.js) */
    "i-03": [
      ["*Η* Λέσβος είναι ένα μεγάλο νησί", "Ο", "Termina en *-ος* y sin embargo es femenina, igual que otras islas, *η Ρόδος, η Χίος*."],
      ["Αλλά *ένα* παλιό ποίημα λέει", "μια", "*Ποίημα* termina en *-μα*, y esas palabras son neutras: *ένα ποίημα*."],
      ["Μόνο ένα ποίημα είναι *ολόκληρο*", "ολόκληρη", "Acompaña a *το ποίημα*, que es neutro: *ολόκληρο*."],
      ["Το παλιό χαρτί είναι πάπυρος, και *ο* πάπυρος", "το", "*Πάπυρος* termina en *-ος* y es masculino: *ο πάπυρος*."],
      ["Το *βιβλίο* είναι χαμένο", "βιβλία", "Es uno solo y lleva *το*: *το βιβλίο*. *Βιβλία* son varios."]
    ],
    "i-06": [
      ["Αλλά *στον* Πειραιά ο δρόμος", "στο", "*Ο Πειραιάς* es masculino: *σε* + *τον* = *στον Πειραιά*."],
      ["Πάει ευθεία *στο* λιμάνι", "στην", "*Λιμάνι* termina en *-ι*, es neutro: *στο λιμάνι*."],
      ["το σχέδιο είναι από τον *Ιππόδαμο*", "Ιππόδαμος", "Después de *από* el nombre masculino pierde la *ς*: *από τον Ιππόδαμο*."],
      ["στο κέντρο *υπάρχει* μία μεγάλη", "είναι", "Dice que hay una plaza: *υπάρχει*. *Είναι* dice cómo es o dónde está algo que ya se nombró."],
      ["Εκεί *μένει* ο αγρότης", "μένω", "Habla de él, no de mí: *μένει*. *Μένω* es «vivo»."],
      ["Είναι κοντά στον *σταθμό*", "σταθμός", "Después de *στον* va sin la *ς*: *στον σταθμό*."]
    ],
    "i-09": [
      ["Εκεί έχει μια *μεγάλη* ομάδα", "μεγάλο", "Acompaña a *η ομάδα*, femenina: *μεγάλη*."],
      ["Στον Πυθαγόρα *αρέσουν* οι αριθμοί", "αρέσει", "Lo que gusta son varios, *οι αριθμοί*: *αρέσουν*, como «le gustan»."],
      ["Ακούνε *τον* δάσκαλο πέντε χρόνια", "ο", "El maestro es a quien escuchan: *τον δάσκαλο*. Con *ο* sería el que hace algo."],
      ["*Οι* εχθροί του Πυθαγόρα τρέχουν", "Τους", "Los enemigos son los que corren: *οι εχθροί*. *Τους* es para quien recibe la acción."],
      ["Και οι εχθροί *φτάνουν*", "φτάνει", "*Οι εχθροί* son varios: *φτάνουν*."]
    ],
    "i-12": [
      ["οι γυναίκες δεν μπορούν να *ψηφίσουν*", "ψηφίσει", "Son *οι γυναίκες*, varias: *δεν μπορούν να ψηφίσουν*. *Ψηφίσει* es de una sola."],
      ["Και τώρα τι θα *κάνετε*", "κάνουν", "Le pregunta a ella por todas, «ustedes», y ella contesta *θα κάνουμε*: *θα κάνετε*."],
      ["*Θα* κάνουμε την πόλη ένα μεγάλο", "Να", "Contesta a *τι θα κάνετε* con lo que van a hacer: *θα*. Con *να* sería «hagamos»."],
      ["τα χρήματα και το φαγητό θα *είναι* κοινά", "έχουν", "Dice cómo van a ser las cosas: *θα είναι κοινά*. *Έχουν* es «tener»."],
      ["Και οι *κλέφτες*", "κλέφτης", "*Οι* anuncia varios: *οι κλέφτες*. *Ο κλέφτης* es uno solo."],
      ["Εσύ πρέπει μόνο *να* πας στο δείπνο", "θα", "Lo que uno tiene que hacer va con *πρέπει να*."],
      ["Θα *κάθεται* και αυτός", "κάθονται", "Pregunta por uno, *αυτός*, el esclavo: *θα κάθεται*. *Κάθονται* es de varios."]
    ],
    "i-15": [
      ["Ποια είναι η πατρίδα *του* Ομήρου", "τον", "«La patria de Homero»: de quién, así que va *του Ομήρου*. *Τον Όμηρο* es a quién se ve o se lee."],
      ["ποίημα δίνει τα ονόματα επτά *πόλεων*", "πόλεις", "«Los nombres de siete ciudades»: de qué, en plural: *πόλεων*."],
      ["πήγε στα χωριά *της* Γιουγκοσλαβίας", "την", "«Los pueblos de Yugoslavia»: *της Γιουγκοσλαβίας*."],
      ["με πάνω από δώδεκα χιλιάδες *στίχους*", "στίχοι", "Después de *από* el plural masculino termina en *-ους*: *στίχους*."],
      ["Δεν *έμαθε* το τραγούδι λέξη λέξη", "έμαθα", "Lo hizo él, Avdo: *έμαθε*. *Έμαθα* es «aprendí»."],
      ["η ερώτηση *των* επτά πόλεων", "τις", "«La pregunta de las siete ciudades»: de quiénes, *των*."],
      ["Το στόμα των *ανθρώπων*", "ανθρώπους", "«La boca de la gente»: después de *των* va *-ων*."]
    ],
    "i-18": [
      ["Το «Παπ» είναι η αρχή *ενός* ελληνικού ονόματος", "ένα", "«El comienzo de un nombre»: de qué, y *ένα* pasa a *ενός*."],
      ["Εκείνος πούλησε χαλιά, *εκείνη* έραψε", "εκείνος", "«Él vendió, ella cosió»: la mujer es *εκείνη*."],
      ["Είχαν *διακόσια* πενήντα δολάρια", "διακόσιες", "*Τα δολάρια* es neutro: *διακόσια*. *Διακόσιες* es para femeninos: *διακόσιες δραχμές*."],
      ["Αλλά *ποια* γυναίκα μπορεί", "ποιος", "Pregunta por *η γυναίκα*, femenino: *ποια*."],
      ["Όχι *τρεις* φορές", "τρία", "*Η φορά* es femenina: *τρεις φορές*. *Τρία* va con neutros: *τρία χρόνια*."],
      ["το πανεπιστήμιο δεν *της* έδωσε ποτέ", "την", "«No le dio»: a quién se le da algo va en *της*. *Την* sería «no la dio»."],
      ["αλλά λίγοι *τον* πίστεψαν", "του", "«Pocos le creyeron»: *πιστεύω* toma la persona con *τον*: *τον πίστεψαν*. El castellano engaña con su «le»."]
    ],
    "i-21": [
      ["καμία Ελληνίδα δεν *μπορούσε* να ψηφίσει", "μπόρεσε", "Cuenta cómo eran esos años, una situación que duraba: *δεν μπορούσε*."],
      ["ενώ η Παρρέν *έγραφε* κάθε εβδομάδα", "έγραψε", "*Κάθε εβδομάδα*: lo hacía seguido, *έγραφε*."],
      ["ο Εμμανουήλ Ροΐδης, *έγραψε*: «Υπάρχουν", "έγραφε", "Un artículo, un día de 1896: *έγραψε*."],
      ["τότε δεν το ζητούσε *κανείς*", "κάποιος", "Con *δεν* va *κανείς*, «nadie». *Κάποιος* es «alguien»."],
      ["η κυβέρνηση την *έστειλε* εξορία", "έστελνε", "Pasó una vez, en 1918: *έστειλε*."],
      ["Εκείνη όμως *γύρισε* και συνέχισε", "γύριζε", "Volvió una vez y siguió, dos pasos seguidos: *γύρισε και συνέχισε*."]
    ],
    "i-24": [
      ["Ο Παρμενίδης πίστευε *ότι* τίποτα δεν αλλάζει", "που", "Lo que alguien cree va con *ότι*."],
      ["σκέφτηκε μια ιστορία *που* τους έκοψε", "ότι", "«Una historia que les cortó la risa»: *που* cuenta algo de la historia."],
      ["Επειδή είναι σίγουρος *ότι* θα κερδίσει", "να", "Está seguro de un hecho, «va a ganar»: *ότι*. *Να* es para lo que se quiere."],
      ["Μπορείς όμως *να* πεις", "ότι", "Después de *μπορώ* va siempre *να*: *μπορείς να πεις*."],
      ["Λένε *ότι* ένας φιλόσοφος", "που", "Lo que se dice o se cuenta va con *ότι*: *λένε ότι*."],
      ["Ο Ζήνων δεν ήθελε *να* σταματήσει", "ότι", "Lo que uno quiere va con *να*: *ήθελε να*."],
      ["Ήθελε να σταματήσει εμάς, *που* λέμε", "ότι", "«A nosotros, que decimos»: agrega algo sobre nosotros, *που*."]
    ],
    "i-28": [
      ["χίλια χρόνια κατοικείται μόνο *από* άντρες", "με", "«Habitado por hombres»: quién lo hace, en la pasiva, va con *από*."],
      ["Εκεί *παίρνονται* οι αποφάσεις", "παίρνουν", "Las decisiones «se toman»: *παίρνονται*. *Παίρνουν* sería «ellos toman»."],
      ["όλη η χερσόνησος *μοιράζεται* ανάμεσα", "μοιράζει", "La península «se reparte»: *μοιράζεται*. *Μοιράζει* es el que reparte algo."],
      ["Η είσοδος των γυναικών *απαγορεύεται*", "απαγορεύει", "«La entrada está prohibida»: *απαγορεύεται*. *Απαγορεύει* es el que prohíbe."],
      ["όποια δεν σέβεται το άβατο *τιμωρείται*", "τιμωρεί", "La castigan a ella: *τιμωρείται*. *Τιμωρεί* sería la que castiga."],
      ["η ερώτηση *συζητιέται* συχνά", "συζητάει", "La pregunta «se discute»: *συζητιέται*."],
      ["στο σπίτι τους αποφασίζουν *εκείνοι*", "εκείνους", "Son los que deciden: *εκείνοι*. *Εκείνους* recibe la acción."]
    ],
    "i-30": [
      ["Οι πλάκες δεν ήταν *ψημένες*", "ψημένοι", "Acompaña a *οι πλάκες*, femenino plural: *ψημένες*."],
      ["Ύστερα τα παλάτια *κάηκαν*", "έκαψαν", "Los palacios «se quemaron»: *κάηκαν*. *Έκαψαν* es «ellos quemaron» algo."],
      ["από έναν κόσμο *χαμένο*", "χαμένος", "Va después de *από έναν κόσμο*, así que pierde la *ς* igual que *κόσμο*: *χαμένο*."],
      ["πέρασε χρόνια *μετρώντας* κάθε", "μετρημένη", "«Contando», mientras pasaba el tiempo: *μετρώντας*. *Μετρημένη* es «contada»."],
      ["από μαθητής, *κρυμμένος* κάτω", "κρύβοντας", "«Escondido»: dice cómo estaba él. *Κρύβοντας* es «escondiendo» algo."],
      ["*Ακολουθώντας* τον δρόμο της Κόμπερ", "Ακολουθούσε", "«Siguiendo», y enseguida viene *κατάλαβε*: hace falta el gerundio en *-ώντας*."],
      ["κατάλαβε κάτι *που* δεν το περίμενε", "ότι", "«Algo que no esperaba»: *που* cuenta cómo era ese algo."]
    ],
    "i-32": [
      ["Η γη θα *έπρεπε* να είναι κοινή", "πρέπει", "Es un consejo, «debería»: *θα* + imperfecto, *θα έπρεπε*."],
      ["Όποιος θέλει να δουλέψει, ας *φυτέψει*", "φύτεψε", "«Que plante»: después de *ας* va la misma forma que con *να*, *ας φυτέψει*."],
      ["Ο στρατός θα ήταν καλύτερος αν *είχε*", "έχει", "«Sería mejor si tuviera»: con *θα ήταν*, después de *αν* va el pasado, *είχε*."],
      ["Οι *άλλοι* έλεγαν «είμαστε Ρωμαίοι»", "άλλους", "Son los que lo decían: *οι άλλοι*."],
      ["οι άνθρωποι θα *προσεύχονταν* ξανά", "προσευχόταν", "«La gente rezaría»: *οι άνθρωποι* son varios, *θα προσεύχονταν*."],
      ["*Μακάρι* να ξέραμε", "Πρέπει", "«Ojalá supiéramos»: un deseo imposible, *μακάρι να*. *Πρέπει να ξέραμε* es «seguro que sabíamos», y el libro se quemó."],
      ["κάποιος θα έλεγε: ας το *δοκιμάσουμε*", "δοκιμάσαμε", "«Probémoslo»: con *ας* va la forma de *να δοκιμάσουμε*. *Δοκιμάσαμε* es «ya probamos»."]
    ],
    "i-34": [
      ["στη γλώσσα του *κράτους*", "κράτος", "«La lengua del Estado»: *το κράτος* pasa a *του κράτους*."],
      ["στον αρχηγό ενός *κόμματος*", "κόμμα", "«El jefe de un partido»: *το κόμμα* pasa a *του κόμματος*."],
      ["είπε *ότι* το είχε γράψει εκείνος", "να", "Cuenta un hecho, «dijo que lo había escrito él»: *ότι*. *Είπε να* sería una orden."],
      ["κυβερνάει *όποιος* έχει την πλειοψηφία", "ποιος", "«El que tiene la mayoría»: *όποιος*. *Ποιος* es para preguntar."],
      ["το βάρος του *χρέους* μεγάλωνε", "χρέος", "«El peso de la deuda»: *το χρέος*, *του χρέους*."],
      ["Μάλλον δεν *την* είπε ποτέ", "το", "Retoma *η φράση*, femenina: *την*."],
      ["όποτε κάτι *πάει* στραβά", "πήγε", "*Όποτε*, cada vez, todavía hoy: presente, *πάει στραβά*."]
    ],
    "i-36": [
      ["Το χρώμα *έβγαινε* από τη ρίζα", "βγήκε", "Cuenta cómo se hacía siempre: *έβγαινε*. *Βγήκε* es una sola vez."],
      ["Η *ποιότητα* ήταν εξαιρετική", "ποσότητα", "Habla de lo bueno que era: *ποιότητα*, calidad. *Ποσότητα* es cantidad."],
      ["που *ανταγωνίζονταν* η μία την άλλη", "ανταγωνίστηκαν", "Cuenta cómo era todo al principio, igual que *υπήρχαν*: *ανταγωνίζονταν*, «competían»."],
      ["Στη Βιέννη *είχε* μεταφράσει", "έχει", "Lo había hecho antes de ese momento del relato: *είχε μεταφράσει*."],
      ["Με τα κέρδη δεν *χτίστηκαν* μόνο", "έχτισαν", "Las mansiones «se construyeron»: *χτίστηκαν*. *Έχτισαν* es «ellos construyeron»."],
      ["ήταν ο πρώτος *συνεταιρισμός* του κόσμου", "συνέταιρος", "La institución termina en *-ισμός*: cooperativa. *Συνέταιρος* es la persona, el socio."],
      ["*αρκεί* να δουλεύουμε μαζί", "αρκούν", "«Alcanza con trabajar»: con *να* va siempre en singular, *αρκεί να*."]
    ],
    "i-38": [
      ["εργοστάσια και της *έλειπαν* χέρια", "έλειπε", "Lo que falta son *χέρια*, varias: *έλειπαν*, como «le faltaban»."],
      ["«*Να* προσέχεις!»", "Θα", "En el andén se dicen deseos, *ευχές*, y el deseo va con *να*. *Θα προσέχεις* también se oye, pero es una orden."],
      ["Του χρόνου να *'ρθεις*", "'ρχεσαι", "Que venga una vez, el año que viene: *να έρθεις*, dicho rápido *να 'ρθεις*."],
      ["πολλοί *καθισμένοι* πάνω στη βαλίτσα", "καθισμένους", "Los que viajan sentados son los que hacen el viaje, *πολλοί*: *καθισμένοι*."],
      ["*Τον* φιλοξενούμενο τον καλωσορίζεις", "Ο", "Al huésped lo recibís vos: va *τον*, aunque esté al principio, y *τον* se repite después."],
      ["*Θα* 'θελα να 'μουν εκεί", "Να", "«Me gustaría»: *θα ήθελα*, dicho rápido *θα 'θελα*."],
      ["*είχαν* φύγει πάνω από μισό", "έχουν", "Ya se habían ido cuando Alemania cerró, en 1973: *είχαν φύγει*."]
    ],
    "i-39": [
      ["Ήταν *γραμμένα* στη δημοτική", "γραμμένοι", "Habla de *τα βιβλία*, neutro plural: *γραμμένα*."],
      ["Τότε τα ελληνικά *γράφονταν* με τρεις", "έγραφαν", "El griego «se escribía»: *γράφονταν*. *Έγραφαν* es «ellos escribían»."],
      ["*Ζήτησαν* να φύγει από το πανεπιστήμιο", "Ρώτησαν", "Es pedir que haga algo: *ζήτησαν να*. *Ρώτησαν* es hacer una pregunta: *ρώτησαν αν*."],
      ["Εκείνος απάντησε *ότι* η επιστημονική", "να", "Cuenta lo que él afirmó: *απάντησε ότι*."],
      ["Τον *υποστήριξαν* ποιητές και πολιτικοί", "υποστήριξε", "Los que lo apoyaron vienen después y son varios: *υποστήριξαν*."],
      ["Σαράντα χρόνια *αργότερα*", "πριν", "De 1942 a 1982, más adelante: *αργότερα*."],
      ["*Αν* ζούσες τότε στην Αθήνα", "Όταν", "No viviste ahí, es una suposición, «si vivieras»: *αν*. *Όταν ζούσες* diría que sí."],
      ["θα *ήσουν* ένοχος", "είσαι", "«Serías culpable»: *θα* + imperfecto, *θα ήσουν*."]
    ],
    "i-40": [
      ["Ο αυτοκράτορας Λέων Γ΄, ο *οποίος* πολεμούσε", "οποία", "Habla del emperador, masculino: *ο οποίος*."],
      ["ήταν θυμωμένος λόγω *των* εικόνων", "τις", "*Λόγω*, «a causa de», pide genitivo: *λόγω των εικόνων*."],
      ["Έτσι άρχισε η Εικονομαχία, η *οποία* κράτησε", "οποίος", "Habla de *η Εικονομαχία*, femenina: *η οποία*."],
      ["Όσοι ήταν *κατά* των εικόνων", "υπέρ", "Son los que traen argumentos contra las imágenes: *κατά* + genitivo. *Υπέρ* es a favor."],
      ["Ζούσε έξω *από* την αυτοκρατορία", "σε", "«Fuera de»: *έξω από*."],
      ["όποιος *καίει* μια εικόνα", "καίγεται", "Es el que quema algo: *καίει*. *Καίγεται* es lo que se quema."],
      ["κανείς δεν *θα* έκανε τον κόπο", "να", "«Nadie se molestaría»: después de *αν ήταν*, va *θα έκανε*."]
    ],
    "i-42": [
      ["Ζητούν την *αύξηση* του μεροκάματου", "μείωση", "Había bajado mucho, así que piden que suba: *αύξηση*. *Μείωση* es la baja."],
      ["ανοίγει πυρ κατά *των* διαδηλωτών", "τους", "*Κατά*, «contra», pide genitivo: *κατά των διαδηλωτών*."],
      ["Την επόμενη μέρα *δημοσιεύεται* στην", "δημοσιεύει", "La foto «se publica»: *δημοσιεύεται*. *Δημοσιεύει* es el diario que publica."],
      ["Ο Ρίτσος δεν *της* έδωσε", "την", "«No le dio»: a quién, *της*."],
      ["Μεταξάς *καταργεί* το Σύνταγμα", "καταργείται", "Lo hace él: *καταργεί*. *Καταργείται* es la Constitución, que «es suprimida»."],
      ["που δεν *είχαν* ανοίξει ποτέ", "έχουν", "Antes de aprender la canción nunca habían abierto uno: *είχαν ανοίξει*."]
    ],
    "i-44": [
      ["η ταυτότητα υπάρχει για *να* αποδεικνύει", "ότι", "«Para probar»: el objetivo va con *για να*."],
      ["η αναγραφή του θρησκεύματος *απαγορεύεται*", "απαγορεύει", "«Está prohibido»: *απαγορεύεται*. *Απαγορεύει* es la autoridad que prohíbe."],
      ["δήλωσε ότι θα *εφαρμόσει* την", "εφαρμοστεί", "Lo hace el gobierno, «va a aplicar»: *θα εφαρμόσει*. *Θα εφαρμοστεί* es la decisión, que «se aplicará»."],
      ["Η άλλη *απαντούσε* ότι τα", "απαντάει", "Va con *έλεγε*, el ida y vuelta de aquellos meses: *απαντούσε*."],
      ["η *κενή* γραμμή μιλάει", "κενό", "Acompaña a *η γραμμή*, femenina: *κενή*."],
      ["*είτε* υποχρεωτική είτε προαιρετική", "ούτε", "«Ya sea… o»: *είτε… είτε*. *Ούτε* es «ni»."],
      ["μια χρήσιμη ερώτηση, την *οποία* δικαιούται", "οποίο", "Retoma *η ερώτηση*, femenina: *την οποία*."]
    ],
    "i-45": [
      ["ένας *ξυπόλητος* καμπούρης", "ξυπόλητο", "Es él, el que está ahí parado: *ένας ξυπόλητος*. Sin *ς* es para «veo a un descalzo»."],
      ["*τα* κάνει θάλασσα, τρώει", "το", "La frase hecha lleva *τα*, que no es ninguna cosa: *τα κάνει θάλασσα*."],
      ["Πώς *τα* βγάζει πέρα", "την", "«¿Cómo se las arregla?»: siempre *τα βγάζει πέρα*."],
      ["τον *οποίο* όλοι έλεγαν Μίμαρο", "οποίος", "A él lo llamaban así: *τον οποίο*. *Ο οποίος* sería el que hace algo."],
      ["ο Χατζηαβάτης ζει *κολακεύοντας*", "κολακεύει", "«Vive adulando»: el gerundio, en *-οντας*."],
      ["μερικοί *έπεσαν* από τα σύννεφα", "ανέβηκαν", "«No lo podían creer»: la frase es *πέφτω από τα σύννεφα*, caerse de las nubes."]
    ],
    "i-48": [
      ["Η αδελφή του άντρα της *είχε* πάρει", "έχει", "Es anterior a lo que se cuenta, y todo está en pasado: *είχε πάρει*."],
      ["και μετρούσε ένα ένα *τα* πράγματα", "των", "Es lo que contaba: *τα πράγματα*."],
      ["Ο ίδιος την *ονόμασε* «κοινωνικόν", "ονόμαζε", "Le puso ese nombre una vez, al publicarla: *ονόμασε*."],
      ["η ζωή της ήταν μια σειρά *από* ανθρώπους", "με", "«Una serie de personas»: *μια σειρά από*."],
      ["Ο συγγραφέας δεν *τη* δικαιολογεί", "της", "«No la justifica», a ella: *τη*. *Της* sería «a ella le»."],
      ["*Κυνηγημένη* από τους χωροφύλακες", "Κυνηγώντας", "La persiguen a ella: «perseguida». *Κυνηγώντας* es «persiguiendo»."],
      ["η προίκα *καταργήθηκε* με νόμο", "κατάργησε", "La dote «fue suprimida»: *καταργήθηκε*. *Κατάργησε* es quien la suprimió."],
      ["το βλέμμα με το *οποίο* υποδέχεται", "οποίος", "Retoma *το βλέμμα*, neutro: *με το οποίο*."]
    ],
    "i-51": [
      ["ο άλλος *είχε* φέρει εναντίον της", "έχει", "Es anterior a la pelea, en un relato: *είχε φέρει*."],
      ["*Όποιος* παραβεί τη διαταγή", "Ποιος", "«El que desobedezca»: *όποιος*. *Ποιος* pregunta."],
      ["η υπόθεση φαίνεται *απλή*", "απλώς", "Dice cómo es la historia: *απλή*. *Απλώς* es «simplemente»."],
      ["αν ο Κρέων *ήταν* απλώς κακός", "είναι", "No lo era, es una suposición con *δεν θα άντεχε*: *αν ήταν*."],
      ["*αυτόν* που την υπερασπίστηκε", "αυτός", "Es al que honra: *αυτόν*. *Αυτός* sería el que hace la acción."],
      ["Ο Γερμανός φιλόσοφος Χέγκελ *έβλεπε* εδώ", "έβλεπαν", "Es uno solo, Hegel: *έβλεπε*."],
      ["*Τον* Κρέοντα τον έπαιξε", "Ο", "El que actuó fue Mandela, así que Creonte es lo que él hizo: *τον Κρέοντα*, repetido en *τον*."],
      ["χρειάζεται νόμους *που* ισχύουν", "ότι", "«Leyes que valen para todos»: *που* cuenta algo de las leyes."]
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
