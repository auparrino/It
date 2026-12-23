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
      ["Εδώ *η* θάλασσα δεν είναι", "ο", "«El mar» es femenino en griego: *η θάλασσα*, con *-α*."],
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
      ["Μετά αγοράζει *μαύρες* ελιές", "μαύρα", "*η ελιά, οι ελιές*: femenino plural, *μαύρες*."],
      ["*Της* αρέσει πολύ η λαϊκή", "Του", "Le gusta a Katerina, a ella: *της*."]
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
      ["Από προχθές *την* πονάει", "της", "«Le duele» va en acusativo: *την πονάει ο λαιμός*. El dolido es objeto."],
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
      ["και ο Λύκων, τον *κατηγόρησαν*", "κατηγορούσαν", "*Τότε* trae un hecho: lo acusaron una vez, aoristo."],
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
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
