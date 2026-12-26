/*
 * «Taller» (docs/js/taller.js): del griego, lo que más cuesta de entrada y no
 * se va: dónde cae la fuerza (y que se mueve: αγοράζω, αγόρασα), el «mi» que
 * va detrás, los μου, το entre δεν, θα, να y el verbo, y una vez o seguido.
 * Control: node tools/lib/test_taller.js
 */
(function (root) {
  "use strict";
  root.TALLER_DATA = {
    lugar: [
      [3, 7, "Το {μικρό} σπίτι είναι εκεί.", "La casa chica está ahí.", "Cómo es la cosa va entre el artículo y la palabra: «la chica casa»."],
      [4, 4, "Εγώ {δεν} μιλάω ελληνικά.", "Yo no hablo griego.", "*Δεν* va pegado delante del verbo."],
      [8, 0, "Το σπίτι {μου} είναι μικρό.", "Mi casa es chica.", "«Mi» va detrás: *το σπίτι μου*, «la casa mía»."],
      [8, 0, "Η μητέρα {σου} είναι εδώ;", "¿Tu mamá está acá?", "«Tu» va detrás de la palabra, y el artículo no se saca."],
      [8, 1, "Ο αδελφός {της} είναι γιατρός.", "El hermano de ella es médico.", "«Su» va detrás: *ο αδελφός της*."],
      [9, 3, "Δεν {μου} αρέσει ο καφές.", "No me gusta el café.", "*Μου* va entre *δεν* y el verbo, como «me»."],
      [10, 6, "{} Δεν πίνω {ποτέ} καφέ {}.", "Nunca tomo café.", "*Ποτέ* va suelto en varios lugares, pero nunca entre *δεν* y el verbo."],
      [11, 8, "Προσπαθώ να {μην} αργήσω.", "Trato de no llegar tarde.", "Detrás de *να*, el «no» es *μην*, y va en el medio."],
      [12, 2, "Αύριο δεν {θα} είμαι εδώ.", "Mañana no voy a estar acá.", "Primero *δεν*, después *θα*."],
      [14, 2, "Δεν {τον} ξέρω.", "No lo conozco.", "*Τον* va entre *δεν* y el verbo."],
      [14, 2, "Δεν θα {την} δω σήμερα.", "Hoy no la voy a ver.", "El orden es *δεν, θα, την* y el verbo."],
      [14, 2, "Θέλω να {σε} δω.", "Te quiero ver.", "En castellano «te» puede saltar adelante; en griego no sale de detrás de *να*."],
      [14, 4, "Αυτός {ο} άνθρωπος είναι καλός.", "Este hombre es bueno.", "Con «este» el artículo no se va: *αυτός ο*."],
      [16, 0, "Αύριο {του} τηλεφωνώ.", "Mañana lo llamo (a él).", "*Του* va delante del verbo."],
      [16, 3, "Η Άννα μου {το} έδωσε.", "Anna me lo dio.", "Primero a quién, *μου*; después qué, *το*."],
      [16, 3, "Δεν {μου} το είπε.", "No me lo dijo.", "*Δεν, μου, το* y el verbo: el mismo orden que en castellano."],
      [17, 3, "Πες {μου} την αλήθεια!", "¡Decime la verdad!", "En la orden, *μου* va detrás, suelto."],
      [17, 4, "Μην {του} το πεις!", "¡No se lo digas!", "En la prohibición vuelven adelante: *του το*."],
      [18, 2, "Σήμερα {με} πονάει το κεφάλι.", "Hoy me duele la cabeza.", "*Με* va delante del verbo."],
      [24, 1, "Ο φίλος που {του} μίλησα είναι εδώ.", "El amigo al que le hablé está acá.", "*Που* no cambia: «a quién» lo dice *του*, delante del verbo."],
      [27, 1, "Δεν {τον} έχω δει.", "No lo vi.", "La palabrita va delante de *έχω*, no en el medio."],
      [27, 1, "Το βιβλίο {το} έχω διαβάσει.", "El libro lo leí.", "La cosa adelante, y *το* la repite delante de *έχω*."],
      [31, 3, "Αν είχα χρόνο, {θα} ερχόμουν.", "Si tuviera tiempo, iría.", "*Θα* va en la parte de «iría». La parte de «si tuviera» va sin *θα*."],
      [37, 0, "Την ταινία {την} είδα χθες.", "La película la vi ayer.", "La cosa adelante, y *την* la repite delante del verbo."],
      [37, 1, "Στη Μαρία {της} το είπα.", "A María se lo dije.", "*Της* repite «a María», y va antes de *το*."],
      [37, 3, "Εμένα {μου} αρέσει η θάλασσα.", "A mí me gusta el mar.", "*Εμένα* remarca, y *μου* sigue delante del verbo."]
    ],
    fuerza: [
      [1, 3, "κα·λη·*μέ*·ρα", "buen día", "*Καλημέρα*: el acento escrito dice siempre dónde va la fuerza."],
      [1, 3, "ευ·χα·ρι·*στώ*", "gracias", "*Ευχαριστώ*: al final."],
      [1, 3, "πα·ρα·κα·*λώ*", "por favor", "*Παρακαλώ*: al final."],
      [5, 6, "*τρά*·πε·ζα", "banco", "*Τράπεζα*, el banco; *τραπέζι*, la mesa."],
      [5, 6, "τρα·*πέ*·ζι", "mesa", "*Τραπέζι*, la mesa; *τράπεζα*, el banco."],
      [10, 1, "ση·κω·*νό*·μα·στε", "nos levantamos", "*Σηκωνόμαστε*: con «nosotros» la fuerza se corre a *νό*."],
      [10, 1, "ερ·*χό*·μα·στε", "venimos", "*Έρχομαι* la lleva al principio; *ερχόμαστε*, en *χό*."],
      [13, 1, "α·*γό*·ρα·σα", "compré", "*Αγοράζω*, *αγόρασα*: en el pasado la fuerza se corre hacia atrás."],
      [13, 1, "*μί*·λη·σα", "hablé", "*Μιλάω*, *μίλησα*: tres sílabas desde el final."],
      [13, 1, "*πλή*·ρω·σα", "pagué", "*Πληρώνω*, *πλήρωσα*: la fuerza se corre hacia atrás."],
      [13, 2, "*έ*·γρα·ψα", "escribí", "*Γράφω* es corto: se agrega la *έ*, y ahí va la fuerza."],
      [15, 1, "αν·*θρώ*·που", "del hombre", "*Άνθρωπος*, pero *του ανθρώπου*: se corre una sílaba."],
      [15, 4, "μα·*θή*·μα·τα", "lecciones", "*Μάθημα*, *μαθήματα*: una sílaba más, y la fuerza se corre."],
      [19, 0, "ση·*κώ*·θη·κα", "me levanté", "*Σηκώθηκα*: tres sílabas desde el final."],
      [19, 0, "κοι·*μή*·θη·κα", "me dormí", "*Κοιμήθηκα*: tres sílabas desde el final."],
      [20, 2, "μι·*λού*·σα", "hablaba", "*Μιλούσα*, hablaba; *μίλησα*, hablé."],
      [20, 3, "ερ·*χό*·μουν", "venía", "*Ερχόμουν*: la fuerza va en *χό*."],
      [23, 2, "κα·*λύ*·τε·ρος", "mejor", "*Καλός*, *καλύτερος*: tres sílabas desde el final."],
      [25, 3, "βα·*ρέ*·θη·κα", "me aburrí", "*Βαριέμαι*, *βαρέθηκα*: cambia, y la fuerza va en *ρέ*."],
      [34, 1, "προ·*βλή*·μα·τος", "del problema", "*Πρόβλημα*, pero *του προβλήματος*: se corre."],
      [34, 1, "*πρό*·βλη·μα", "problema", "*Πρόβλημα*: en griego va al principio, no como en castellano."]
    ],
    cartel: [
      [1, 2, "ΤΑΞΙ", "taxi", ["cerrado", "banco"], "*Ταξί*: *Ξ* es «x». En mayúsculas no se escribe el acento."],
      [6, 2, "ΦΑΡΜΑΚΕΙΟ", "farmacia", ["fábrica", "comisaría"], "*Φαρμακείο*: *Φ* es «f», y *Ρ*, «r»."],
      [6, 2, "ΤΡΑΠΕΖΑ", "banco", ["trapecio", "mesa libre"], "*Τράπεζα* es el banco. Se parece a *τραπέζι*, la mesa."],
      [6, 2, "ΜΕΤΡΟ", "subte", ["un metro de tela", "salida"], "*Μετρό*, con la fuerza al final: en mayúsculas no se ve."],
      [6, 2, "ΞΕΝΟΔΟΧΕΙΟ", "hotel", ["zona de extranjeros", "restaurante"], "*Ξενοδοχείο*: *ξένος* es el de afuera, y ahí lo reciben."],
      [15, null, "ΑΝΟΙΧΤΟ", "abierto", ["cerrado", "a la noche"], "*Ανοιχτό* viene de *ανοίγω*, abrir."],
      [15, null, "ΚΛΕΙΣΤΟ", "cerrado", ["abierto", "con llave adentro"], "*Κλειστό* viene de *κλείνω*, cerrar."],
      [23, null, "ΣΤΑΣΗ", "parada", ["estación de tren", "estatua"], "*Η στάση* es donde para el colectivo; la estación es *σταθμός*."],
      [25, null, "ΕΞΟΔΟΣ", "salida", ["entrada", "éxito"], "*Έξοδος*: *έξω*, afuera, y *οδός*, camino. De ahí viene «éxodo»."],
      [28, 5, "ΕΙΣΟΔΟΣ", "entrada", ["salida", "piso alto"], "*Είσοδος*: *εις*, hacia adentro, y *οδός*, camino."],
      [28, 5, "ΑΠΑΓΟΡΕΥΕΤΑΙ ΤΟ ΚΑΠΝΙΣΜΑ", "prohibido fumar", ["zona para fumar", "prohibido entrar"], "*Απαγορεύεται* es «está prohibido», y *κάπνισμα*, fumar."],
      [28, 5, "ΕΝΟΙΚΙΑΖΕΤΑΙ", "se alquila", ["se vende", "se busca"], "*Ενοικιάζεται*: *ενοίκιο* es el alquiler."],
      [28, 5, "ΠΩΛΕΙΤΑΙ", "se vende", ["se alquila", "pulido"], "*Πωλείται*: es *πουλάω*, vender, en la forma de los carteles."],
      [50, null, "ΠΡΟΣΟΧΗ", "cuidado, atención", ["próximamente", "prohibido el paso"], "*Προσοχή* es atención, y en un cartel, «¡cuidado!»."]
    ],
    contesta: [
      [5, 0, "Τι θέλεις;", "Que un café.", "Έναν καφέ. ~ Θέλω έναν καφέ. ~ Έναν καφέ, παρακαλώ.", "Un café.", "Aunque falte *θέλω*, *ένας* pasa a *έναν*, y *καφές* pierde la *-ς*."],
      [6, 0, "Πού είσαι;", "Que en casa. (το σπίτι)", "Στο σπίτι. ~ Είμαι στο σπίτι. ~ Σπίτι. ~ Είμαι σπίτι.", "En casa.", "*Σε* más *το*: *στο*."],
      [9, 3, "Σου αρέσει ο καφές;", "Que sí, en tres palabras.", "Ναι, μου αρέσει. ~ Μου αρέσει. ~ Μου αρέσει πολύ. ~ Ναι, μου αρέσει πολύ. ~ Ναι, μ' αρέσει.", "Sí, me gusta.", "*Σου* pasa a *μου*, y el verbo no cambia."],
      [9, 3, "Σου αρέσουν οι ντομάτες;", "Que sí, en tres palabras.", "Ναι, μου αρέσουν. ~ Μου αρέσουν. ~ Μου αρέσουν πολύ. ~ Ναι, μου αρέσουν πολύ. ~ Ναι, μ' αρέσουν.", "Sí, me gustan.", "Son varias: *αρέσουν*."],
      [14, 2, "Ξέρεις τον Νίκο;", "Que sí, sin repetir «Νίκο».", "Ναι, τον ξέρω. ~ Τον ξέρω.", "Sí, lo conozco.", "*Τον* va delante del verbo."],
      [14, 2, "Ξέρεις τη Μαρία;", "Que no, sin repetir «Μαρία».", "Όχι, δεν την ξέρω. ~ Δεν την ξέρω.", "No, no la conozco.", "*Δεν*, después *την*, y el verbo."],
      [15, 5, "Τίνος είναι το βιβλίο;", "Que de María.", "Της Μαρίας. ~ Είναι της Μαρίας.", "De María.", "«De María»: *της*, y la palabra suma una *-ς*."],
      [15, 5, "Τίνος είναι το αυτοκίνητο;", "Que de Nikos.", "Του Νίκου. ~ Είναι του Νίκου.", "De Nikos.", "«De Nikos»: *του*, y *Νίκος* pasa a *Νίκου*."],
      [16, 3, "Έδωσες το βιβλίο στη Μαρία;", "Que sí, sin repetir ni el libro ni María.", "Ναι, της το έδωσα. ~ Της το έδωσα.", "Sí, se lo di.", "Primero *της*, después *το*, y el verbo."],
      [27, 1, "Έχεις δει την ταινία;", "Que sí, sin repetir «την ταινία».", "Ναι, την έχω δει. ~ Την έχω δει. ~ Ναι, την είδα. ~ Την είδα.", "Sí, la vi.", "*Την* va delante de *έχω*."]
    ],
    pieza: [
      { id: "el-i", week: 8, b: 4, t: "Las cinco «i»", q: "Suenan igual. ¿Cuál se escribe acá?", oir: 1, es: "η, ι, οι, ει, υ: la elige la palabra, no el oído", ops: ["η", "ι", "οι", "ει", "υ"],
        dice: { "η": "*-η* es de las femeninas: *η φίλη*, *η πόλη*.", "ι": "*-ι* es de las que llevan *το*: *το σπίτι*, *το παιδί*.", "οι": "*-οι* es de varios masculinos: *οι φίλοι*.", "ει": "*-ει* es de un verbo con «él» o «ella»: *μένει*.", "υ": "*-υ* al final hay pocas, y se aprenden: *βράδυ*, *πολύ*." }, pasos: [
        ["Η φίλ___ μου είναι εδώ.", "η", "Mi amiga está acá.", "*Η* adelante y una sola: es femenina, con *-η*."],
        ["Οι φίλ___ μου είναι εδώ.", "οι", "Mis amigos están acá.", "*Οι* adelante: son varios, y la palabra termina igual que el artículo."],
        ["Το σπίτ___ είναι μικρό.", "ι", "La casa es chica.", "Con *το*, si al final suena «i», casi siempre es *-ι*."],
        ["Ο Νίκος μέν___ στην Αθήνα.", "ει", "Nikos vive en Atenas.", "Es lo que hace él: un verbo, con *-ει*."],
        ["Η πόλ___ είναι μεγάλη.", "η", "La ciudad es grande.", "Es femenina, *η πόλη*: con *-η*."],
        ["Έρχομαι το βράδ___.", "υ", "Vengo a la noche.", "*Το βράδυ* es de las pocas con *-υ*: hay que recordarla."],
        ["Οι δρόμ___ είναι μικροί.", "οι", "Las calles son chicas.", "*Ο δρόμος*, *οι δρόμοι*: varios masculinos."],
        ["Η Άννα έχ___ έναν αδελφό.", "ει", "Anna tiene un hermano.", "Lo que hace ella: un verbo, con *-ει*."]] },
      { id: "el-oe", week: 10, b: 0, t: "La «o» y la «e», de dos maneras", q: "Suenan igual de a dos. ¿Cuál se escribe acá?", oir: 1, es: "ω u ο, αι o ε", ops: ["ω", "ο", "αι", "ε"],
        dice: { "ω": "*-ω* es de un verbo con «yo»: *πίνω*.", "ο": "*-ο* es de las que llevan *το*: *το βιβλίο*.", "αι": "*-αι* cierra los verbos en *-μαι, -σαι, -ται*.", "ε": "*-ε* cierra los verbos con «nosotros» y «ustedes»: *μένουμε, μένετε*." }, pasos: [
        ["Πίν___ καφέ.", "ω", "Tomo café.", "Un verbo con «yo»: *-ω*."],
        ["Το βιβλί___ είναι εδώ.", "ο", "El libro está acá.", "Una cosa con *το*: *-ο*."],
        ["Σηκώνομ___ στις εφτά.", "αι", "Me levanto a las siete.", "«Me levanto» termina en *-μαι*: con *αι*."],
        ["Μένουμ___ στην Αθήνα.", "ε", "Vivimos en Atenas.", "Con «nosotros», *-ουμε*: con *ε*."],
        ["Εσείς τι θέλετ___;", "ε", "¿Ustedes qué quieren?", "Con «ustedes», *-ετε*: con *ε* al final."],
        ["Ο Νίκος σηκώνετ___ αργά.", "αι", "Nikos se levanta tarde.", "«Se levanta»: *-εται*, con *αι*. Con *ε* sería de «ustedes»."],
        ["Εγώ μέν___ εδώ.", "ω", "Yo vivo acá.", "Un verbo con «yo»: *-ω*."]] },
      { id: "el-poly", week: 23, b: 5, t: "Πολύ, πολλή, πολλοί", q: "Suenan igual. ¿Cuál se escribe acá?", oir: 1, es: "muy, mucha, muchos: los tres suenan «polí»", ops: ["πολύ", "πολλή", "πολλοί"],
        dice: { "πολύ": "*Πολύ* es «muy», o «mucho» con un verbo o con una cosa de *το*.", "πολλή": "*Πολλή* es «mucha»: con una femenina.", "πολλοί": "*Πολλοί* es «muchos»: varios masculinos, cuando ellos hacen algo." }, pasos: [
        ["Το σπίτι είναι ___ ωραίο.", "πολύ", "La casa es muy linda.", "«Muy» no cambia nunca: *πολύ*, con una sola *λ*."],
        ["Σήμερα έχει ___ ζέστη.", "πολλή", "Hoy hace mucho calor.", "*Η ζέστη* es femenina: *πολλή*."],
        ["Εδώ μένουν ___ φοιτητές.", "πολλοί", "Acá viven muchos estudiantes.", "Son varios, y ellos viven acá: *πολλοί*."],
        ["Δουλεύω ___.", "πολύ", "Trabajo mucho.", "Con un verbo, *πολύ*."],
        ["Έχω ___ δουλειά.", "πολλή", "Tengo mucho trabajo.", "*Η δουλειά* es femenina, aunque «trabajo» no lo sea: *πολλή*."],
        ["Ήρθαν ___ τουρίστες.", "πολλοί", "Vinieron muchos turistas.", "Varios, y son los que vinieron: *πολλοί*."],
        ["Αυτό το βιβλίο μου αρέσει ___.", "πολύ", "Este libro me gusta mucho.", "Con un verbo, *πολύ*."]] },
      { id: "el-grafetai", week: 28, b: 0, t: "Γράφετε o γράφεται", q: "Las dos primeras suenan igual. ¿Cuál va?", oir: 1, es: "ustedes escriben, o se escribe", ops: ["γράφετε", "γράφεται", "γράφονται"],
        dice: { "γράφετε": "*Γράφετε* es «ustedes escriben».", "γράφεται": "*Γράφεται* es «se escribe», una sola cosa.", "γράφονται": "*Γράφονται* es «se escriben», varias." }, pasos: [
        ["Πώς ___ αυτή η λέξη;", "γράφεται", "¿Cómo se escribe esta palabra?", "La palabra se escribe: *-ται*, con *αι*."],
        ["Εσείς ___ πολύ ωραία.", "γράφετε", "Ustedes escriben muy lindo.", "Lo hacen ustedes: *-τε*, con *ε*."],
        ["Πώς ___ αυτές οι λέξεις;", "γράφονται", "¿Cómo se escriben estas palabras?", "Son varias palabras: *γράφονται*."],
        ["Η λέξη «φίλοι» ___ με «οι».", "γράφεται", "La palabra «φίλοι» se escribe con «οι».", "Una sola palabra, y se escribe: *γράφεται*."],
        ["Παιδιά, τι ___;", "γράφετε", "Chicos, ¿qué escriben?", "Les hablás a ellos: *γράφετε*."]] },
      { id: "el-nikos", week: 15, b: 1, t: "Las caras de Nikos", q: "¿Cómo va el nombre acá?", es: "Νίκος, Νίκο, Νίκου", ops: ["Νίκος", "Νίκο", "Νίκου"],
        dice: { "Νίκος": "*Νίκος*, con *-ς*, es cuando él hace algo o es algo.", "Νίκο": "*Νίκο*, sin la *-ς*, es cuando algo le pasa a él, o cuando lo llamás.", "Νίκου": "*Νίκου* es «de Nikos»." }, pasos: [
        ["Ο ___ είναι στη δουλειά.", "Νίκος", "Nikos está en el trabajo.", "Habla de lo que hace él: con *-ς*."],
        ["Ξέρω τον ___.", "Νίκο", "Conozco a Nikos.", "*Τον*, y la palabra pierde la *-ς*."],
        ["Το σπίτι του ___ είναι μεγάλο.", "Νίκου", "La casa de Nikos es grande.", "«De Nikos»: *του*, y *-ου*."],
        ["Καλημέρα, ___!", "Νίκο", "¡Buen día, Nikos!", "Lo llamás: sin artículo y sin la *-ς*."],
        ["Πάω σινεμά με τον ___.", "Νίκο", "Voy al cine con Nikos.", "Detrás de *με*, igual que con *ξέρω*: sin *-ς*."],
        ["Με λένε Άννα, και αυτός είναι ο ___.", "Νίκος", "Me llamo Anna, y él es Nikos.", "Con *είναι*, el nombre va con *-ς*."],
        ["Η αδελφή του ___ μένει εδώ.", "Νίκου", "La hermana de Nikos vive acá.", "«De Nikos»: *του Νίκου*."]] },
      { id: "el-grafo", week: 22, b: 0, t: "Una vez o seguido, ayer o mañana", q: "¿Una vez o seguido? ¿Ya pasó o viene?", es: "έγραψα, έγραφα, θα γράψω, θα γράφω", ops: ["έγραψα", "έγραφα", "θα γράψω", "θα γράφω"],
        dice: { "έγραψα": "*Έγραψα*: una vez, y ya pasó.", "έγραφα": "*Έγραφα*: seguido, y ya pasó.", "θα γράψω": "*Θα γράψω*: una vez, y todavía no.", "θα γράφω": "*Θα γράφω*: seguido, de acá en más." }, pasos: [
        ["Χθες ___ στη Μαρία.", "έγραψα", "Ayer le escribí a María.", "Ayer, una vez: *έγραψα*."],
        ["Όταν ήμουν μικρός, ___ στη Μαρία κάθε μέρα.", "έγραφα", "Cuando era chico, le escribía a María todos los días.", "Antes, y todos los días: *έγραφα*."],
        ["Αύριο το πρωί ___ στη Μαρία.", "θα γράψω", "Mañana a la mañana le voy a escribir a María.", "Mañana, una vez: *θα γράψω*."],
        ["Από αύριο ___ στη Μαρία κάθε μέρα.", "θα γράφω", "Desde mañana le voy a escribir a María todos los días.", "Va a ser costumbre: *θα γράφω*."],
        ["Το 2010 ___ ένα βιβλίο.", "έγραψα", "En 2010 escribí un libro.", "Llevó mucho, pero se cuenta como una sola cosa, terminada."],
        ["___ ένα μήνυμα όταν χτύπησε το τηλέφωνο.", "έγραφα", "Estaba escribiendo un mensaje cuando sonó el teléfono.", "Era lo que estaba pasando de fondo: *έγραφα*."]] },
      { id: "el-ston", week: 6, b: 0, t: "En el, en la, al, a la", q: "¿Con qué artículo se pega acá?", es: "στον, στην, στο", ops: ["στον", "στην", "στο"],
        dice: { "στον": "*Στον* va con las de *ο*.", "στην": "*Στην* va con las de *η*.", "στο": "*Στο* va con las de *το*." }, pasos: [
        ["Ο Νίκος είναι ___ σπίτι.", "στο", "Nikos está en casa.", "*Το σπίτι*: *στο*."],
        ["Η Μαρία δουλεύει ___ τράπεζα.", "στην", "María trabaja en el banco.", "*Η τράπεζα*: *στην*, aunque «banco» sea masculina."],
        ["Πάω ___ Πειραιά.", "στον", "Voy al Pireo.", "*Ο Πειραιάς*: *στον*. «En» y «a» son lo mismo."],
        ["Μένω ___ Αθήνα.", "στην", "Vivo en Atenas.", "*Η Αθήνα*: las ciudades también llevan artículo."],
        ["Το πλοίο είναι ___ λιμάνι.", "στο", "El barco está en el puerto.", "*Το λιμάνι*: *στο*."],
        ["Τρώμε ___ ταβέρνα.", "στην", "Comemos en la taberna.", "*Η ταβέρνα*: *στην*."]] },
      { id: "el-den", week: 17, b: 4, t: "Los dos «no»", q: "«No»: ¿cuál va acá?", es: "δεν, μην, όχι", ops: ["δεν", "μην", "όχι"],
        dice: { "δεν": "*Δεν* niega un verbo: lo que no pasa.", "μην": "*Μην* prohíbe, o va detrás de *να*.", "όχι": "*Όχι* es el «no» que contesta solo." }, pasos: [
        ["___ ξέρω τον Νίκο.", "δεν", "No conozco a Nikos.", "Niega lo que pasa: *δεν*."],
        ["___ ανοίξεις την πόρτα!", "μην", "¡No abras la puerta!", "Prohíbe: *μην*."],
        ["Θέλεις καφέ; – ___, ευχαριστώ.", "όχι", "¿Querés café? — No, gracias.", "Contesta solo: *όχι*."],
        ["Μπορείς να ___ έρθεις αύριο.", "μην", "Podés no venir mañana.", "Detrás de *να*: *μην*."],
        ["Αύριο ___ θα έρθω.", "δεν", "Mañana no voy a venir.", "Con *θα*, *δεν*, y va antes."],
        ["Παιδιά, ___ φύγετε ακόμα!", "μην", "¡Chicos, no se vayan todavía!", "Prohíbe, aunque sean varios: *μην*."]] },
      { id: "el-treis", week: 18, b: 4, t: "Tres y tres, cuatro y cuatro", q: "El número copia a la cosa: ¿cuál va?", es: "τρεις, τρία, τέσσερις, τέσσερα", ops: ["τρεις", "τρία", "τέσσερις", "τέσσερα"],
        dice: { "τρεις": "*Τρεις* va con masculinas y femeninas.", "τρία": "*Τρία* va con las de *το*.", "τέσσερις": "*Τέσσερις* va con masculinas y femeninas.", "τέσσερα": "*Τέσσερα* va con las de *το*." }, pasos: [
        ["Έχω ___ παιδιά. (3)", "τρία", "Tengo tres hijos.", "*Το παιδί*: *τρία*."],
        ["Περίμενα ___ ώρες. (3)", "τρεις", "Esperé tres horas.", "*Η ώρα*: *τρεις*."],
        ["Έχω ___ βιβλία. (4)", "τέσσερα", "Tengo cuatro libros.", "*Το βιβλίο*: *τέσσερα*."],
        ["Έχω ___ φίλους. (4)", "τέσσερις", "Tengo cuatro amigos.", "*Ο φίλος*: *τέσσερις*."],
        ["Θέλω ___ εισιτήρια. (3)", "τρία", "Quiero tres entradas.", "*Το εισιτήριο*: *τρία*, aunque «entrada» sea femenina."],
        ["Ήρθαν ___ γυναίκες. (4)", "τέσσερις", "Vinieron cuatro mujeres.", "*Η γυναίκα*: *τέσσερις*."]] },
      { id: "el-que", week: 24, b: 3, t: "Los «que» y el «si» del griego", q: "«Que» o «si»: ¿cuál va acá?", es: "που, ότι, να, αν", ops: ["που", "ότι", "να", "αν"],
        dice: { "που": "*Που* describe a la persona o la cosa de antes.", "ότι": "*Ότι* va detrás de lo que se cree, se dice o se sabe.", "να": "*Να* va detrás de lo que se quiere o se pide.", "αν": "*Αν* es el «si» de la duda." }, pasos: [
        ["Νομίζω ___ ο Νίκος έχει δίκιο.", "ότι", "Creo que Nikos tiene razón.", "Lo que creés: *ότι*."],
        ["Θέλω ___ έρθει ο Νίκος.", "να", "Quiero que venga Nikos.", "Lo que querés: *να*."],
        ["Ο άνθρωπος ___ μένει δίπλα είναι γιατρός.", "που", "El hombre que vive al lado es médico.", "Describe a ese hombre: *που*."],
        ["Δεν ξέρω ___ θα έρθει.", "αν", "No sé si va a venir.", "Una duda de sí o no: *αν*."],
        ["Ο γιατρός μού είπε ___ πίνω πολύ νερό.", "να", "El médico me dijo que tomara mucha agua.", "No te contó algo: te lo pidió. *Να*."],
        ["Η Άννα λέει ___ είναι κουρασμένη.", "ότι", "Anna dice que está cansada.", "Lo que cuenta: *ότι*."],
        ["Το βιβλίο ___ διαβάζω είναι καλό.", "που", "El libro que leo es bueno.", "Dice qué libro: *που*."]] }
    ],
    crece: [
      { id: "el-na", week: 11, b: 0, t: "Quiero comprar, tengo que comprar", de: "Αγοράζω ψωμί.", es: "να, y la otra forma del verbo", pasos: [
        ["Empezá con «Θέλω να»: una vez.", "Θέλω να αγοράσω ψωμί. ~ Θέλω ν' αγοράσω ψωμί.", "Quiero comprar pan.", "Detrás de *να*, una sola vez: *αγοράσω*."],
        ["Cambiá «Θέλω» por «Πρέπει».", "Πρέπει να αγοράσω ψωμί. ~ Πρέπει ν' αγοράσω ψωμί.", "Tengo que comprar pan.", "*Πρέπει* no cambia nunca: la persona la dice *αγοράσω*."],
        ["Ahora, que tiene que comprarlo Anna. (al final: η Άννα)", "Πρέπει να αγοράσει ψωμί η Άννα. ~ Πρέπει ν' αγοράσει ψωμί η Άννα. ~ Πρέπει να αγοράσει η Άννα ψωμί. ~ Πρέπει η Άννα να αγοράσει ψωμί. ~ Η Άννα πρέπει να αγοράσει ψωμί.", "Anna tiene que comprar pan.", "Cambia solo el segundo verbo: *αγοράσει*."]] },
      { id: "el-tha", week: 12, b: 2, t: "Voy a ir, no voy a ir", de: "Πάω στην Κρήτη.", es: "θα, y δεν delante", pasos: [
        ["Pasalo a lo que viene.", "Θα πάω στην Κρήτη.", "Voy a ir a Creta.", "*Θα* delante del verbo, y nada más."],
        ["Decí que no.", "Δεν θα πάω στην Κρήτη.", "No voy a ir a Creta.", "Primero *δεν*, después *θα*."],
        ["Preguntáselo a un amigo, sin «δεν», y empezá con «Πότε».", "Πότε θα πας στην Κρήτη;", "¿Cuándo vas a ir a Creta?", "*Θα* no se separa del verbo: *θα πας*."]] },
      { id: "el-chthes", week: 13, b: 1, t: "Compré, no compré, ¿qué compraste?", de: "Αγοράζω ψωμί.", es: "el pasado, y la fuerza que se corre", pasos: [
        ["Contalo ayer, empezando con «Χθες».", "Χθες αγόρασα ψωμί.", "Ayer compré pan.", "*Αγοράζω*, *αγόρασα*: la fuerza se corre hacia atrás."],
        ["Decí que no.", "Χθες δεν αγόρασα ψωμί.", "Ayer no compré pan.", "*Δεν* va pegado al verbo."],
        ["Preguntale a un amigo qué compró ayer. (Τι…)", "Τι αγόρασες χθες;", "¿Qué compraste ayer?", "Cambia el final: *αγόρασες*."]] },
      { id: "el-ton", week: 14, b: 2, t: "Lo veo, quiero verlo", de: "Βλέπω τον Νίκο.", es: "τον, y su lugar", pasos: [
        ["Cambiá «τον Νίκο» por la palabrita.", "Τον βλέπω.", "Lo veo.", "*Τον* va delante del verbo."],
        ["Decí que no.", "Δεν τον βλέπω.", "No lo veo.", "*Δεν* antes de *τον*."],
        ["Decí que querés verlo, sin «δεν».", "Θέλω να τον δω.", "Quiero verlo.", "Entre *να* y el verbo: nunca pegado atrás."]] },
      { id: "el-tisto", week: 16, b: 3, t: "Se lo doy, se lo di", de: "Δίνω το βιβλίο στη Μαρία.", es: "της το, en ese orden", pasos: [
        ["Cambiá «στη Μαρία» por la palabrita.", "Της δίνω το βιβλίο.", "Le doy el libro.", "A ella: *της*, delante del verbo."],
        ["Cambiá también «το βιβλίο».", "Της το δίνω.", "Se lo doy.", "Primero a quién, después qué."],
        ["Contalo ayer. (sin «χθες»)", "Της το έδωσα.", "Se lo di.", "Las dos quedan delante del verbo."],
        ["Decí que no.", "Δεν της το έδωσα.", "No se lo di.", "*Δεν* abre, y nada se mueve."]] },
      { id: "el-otan", week: 21, b: 2, t: "Leía, y sonó el teléfono", de: "Διαβάζω. Χτυπάει το τηλέφωνο.", es: "el fondo y lo que pasó", pasos: [
        ["Contalo ayer, con «όταν»: «Leía cuando sonó…».", "Διάβαζα όταν χτύπησε το τηλέφωνο. ~ Διάβαζα, όταν χτύπησε το τηλέφωνο.", "Leía cuando sonó el teléfono.", "*Διάβαζα* es el fondo; *χτύπησε*, lo que pasó."],
        ["Dala vuelta: empezá con «Όταν».", "Όταν χτύπησε το τηλέφωνο, διάβαζα. ~ Όταν χτύπησε το τηλέφωνο διάβαζα. ~ Όταν το τηλέφωνο χτύπησε, διάβαζα.", "Cuando sonó el teléfono, leía.", "*Όταν* va con lo que pasó."],
        ["Empezá con «Ενώ».", "Ενώ διάβαζα, χτύπησε το τηλέφωνο. ~ Ενώ διάβαζα χτύπησε το τηλέφωνο. ~ Ενώ διάβαζα, το τηλέφωνο χτύπησε.", "Mientras leía, sonó el teléfono.", "*Ενώ* va con el fondo: *διάβαζα*."]] },
      { id: "el-aspecto", week: 22, b: 0, t: "Una vez o seguido", de: "Γράφω στον Νίκο.", es: "γράψω, γράφω, έγραφα", pasos: [
        ["Mañana, una vez. (Αύριο)", "Αύριο θα γράψω στον Νίκο.", "Mañana le voy a escribir a Nikos.", "Una vez: *θα γράψω*."],
        ["Desde ahora, todos los días. (Κάθε μέρα)", "Κάθε μέρα θα γράφω στον Νίκο. ~ Θα γράφω στον Νίκο κάθε μέρα.", "Todos los días le voy a escribir a Nikos.", "Seguido: *θα γράφω*."],
        ["Antes, todos los días. (Κάθε μέρα)", "Κάθε μέρα έγραφα στον Νίκο. ~ Έγραφα στον Νίκο κάθε μέρα.", "Todos los días le escribía a Nikos.", "Seguido, y en el pasado: *έγραφα*."],
        ["Ayer, una vez. (Χθες)", "Χθες έγραψα στον Νίκο.", "Ayer le escribí a Nikos.", "Una vez, y en el pasado: *έγραψα*."]] },
      { id: "el-oti", week: 24, b: 2, t: "Creo que viene, quiero que venga", de: "Ο Νίκος έρχεται.", es: "ότι, να, αν", pasos: [
        ["Empezá con «Νομίζω».", "Νομίζω ότι ο Νίκος έρχεται. ~ Νομίζω ότι έρχεται ο Νίκος.", "Creo que Nikos viene.", "Lo que se cree: *ότι*, y el verbo no cambia."],
        ["Ahora con «Θέλω».", "Θέλω να έρθει ο Νίκος. ~ Θέλω ο Νίκος να έρθει. ~ Θέλω να 'ρθει ο Νίκος.", "Quiero que venga Nikos.", "Lo que se quiere: *να*, con *έρθει*."],
        ["Ahora con «Δεν ξέρω»: no sabés si viene.", "Δεν ξέρω αν ο Νίκος έρχεται. ~ Δεν ξέρω αν έρχεται ο Νίκος. ~ Δεν ξέρω αν θα έρθει ο Νίκος. ~ Δεν ξέρω αν ο Νίκος θα έρθει.", "No sé si viene Nikos.", "La pregunta de sí o no: *αν*."]] },
      { id: "el-chtistike", week: 29, b: 0, t: "La casa fue construida", de: "Έχτισαν το σπίτι το 1900.", es: "χτίστηκε, χτίστηκαν, θα χτιστεί", pasos: [
        ["Empezá por «Το σπίτι».", "Το σπίτι χτίστηκε το 1900. ~ Το σπίτι κτίστηκε το 1900.", "La casa fue construida en 1900.", "*Έχτισαν* pasa a *χτίστηκε*, en una sola palabra."],
        ["Pasalo a varias casas.", "Τα σπίτια χτίστηκαν το 1900. ~ Τα σπίτια κτίστηκαν το 1900.", "Las casas fueron construidas en 1900.", "Son varias: *χτίστηκαν*."],
        ["Ahora, que se va a construir una casa acá. (Εδώ)", "Εδώ θα χτιστεί ένα σπίτι. ~ Εδώ θα κτιστεί ένα σπίτι. ~ Θα χτιστεί ένα σπίτι εδώ.", "Acá se va a construir una casa.", "Con *θα*, la fuerza va al final: *χτιστεί*."]] },
      { id: "el-an", week: 31, b: 6, t: "Si tengo, si tuviera, si hubiera tenido", de: "Έχω χρόνο. Έρχομαι.", es: "los tres αν", pasos: [
        ["Unilas con «Αν»: puede pasar, y vas a ir. (con «θα» en la segunda parte)", "Αν έχω χρόνο, θα έρθω. ~ Αν έχω χρόνο θα έρθω. ~ Αν έχω χρόνο, θα 'ρθω.", "Si tengo tiempo, voy a ir.", "Puede pasar: *αν έχω*, y *θα* en la otra."],
        ["Imaginalo: «Si tuviera tiempo, iría».", "Αν είχα χρόνο, θα ερχόμουν. ~ Αν είχα χρόνο θα ερχόμουν.", "Si tuviera tiempo, iría.", "Las dos en pasado: *είχα*, *θα ερχόμουν*."],
        ["Ya no fue: «Si lo hubiera sabido, habría ido». (το είχα μάθει)", "Αν το είχα μάθει, θα είχα έρθει. ~ Αν το είχα μάθει θα είχα έρθει. ~ Αν το είχα μάθει, θα ερχόμουν.", "Si lo hubiera sabido, habría ido.", "*Είχα* en las dos, y *θα* solo en la segunda."]] },
      { id: "el-eipe", week: 33, b: 0, t: "Dijo que, preguntó si, me dijo que esperara", de: "«Είμαι κουρασμένος.»", es: "lo que dijo otro, sin mover el tiempo", pasos: [
        ["Contalo: «Είπε ότι…».", "Είπε ότι είναι κουρασμένος. ~ Είπε ότι ήταν κουρασμένος.", "Dijo que estaba cansado.", "Cambia la persona, y el tiempo se queda: *είναι*."],
        ["Contá esto: «Είσαι κουρασμένος;». (Με ρώτησε…)", "Με ρώτησε αν είμαι κουρασμένος. ~ Με ρώτησε αν ήμουν κουρασμένος.", "Me preguntó si estaba cansado.", "De sí o no: *αν*."],
        ["Contá esto: «Περίμενε!». (Μου είπε…)", "Μου είπε να περιμένω.", "Me dijo que esperara.", "Un pedido: *να*, y el que espera sos vos."]] },
      { id: "el-to", week: 37, b: 0, t: "El libro lo leí", de: "Διάβασα το βιβλίο.", es: "adelantar, y repetir", pasos: [
        ["Cambiá «το βιβλίο» por la palabrita.", "Το διάβασα.", "Lo leí.", "*Το* delante del verbo."],
        ["Ahora poné la cosa adelante, y dejá la palabrita.", "Το βιβλίο το διάβασα.", "El libro lo leí.", "Se dice dos veces: *το βιβλίο* y *το*."],
        ["Decí que no.", "Το βιβλίο δεν το διάβασα.", "El libro no lo leí.", "*Δεν* va antes de *το*, no al principio."]] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
