/* La escucha de la semana (docs/js/escucha.js), sobre los textos de dictogloss_data.js.
 * cambios: [lo que se oye, lo que está escrito, qué cambia]; piezas: [lo que dice, [parecida, por qué no], [parecida, por qué no]].
 * Lo controla tools/lib/test_escucha.js. */
(function (root) {
  "use strict";
  root.ESCUCHA_DATA = {
    2: {
      cambios: [
        ["Καλημέρα", "Καλησπέρα", "Saluda con *καλημέρα*, «buen día». *Καλησπέρα* es «buenas tardes»."],
        ["Ελλάδα", "Κύπρο", "Dice que es de *Ελλάδα*, Grecia. *Κύπρο* es Chipre."],
        ["Αθήνα", "Πάτρα", "La mamá es de Atenas, *Αθήνα*. *Πάτρα* es otra ciudad, Patras."],
        ["Αυτός", "Εκείνος", "Dice *αυτός*, «éste», porque lo tiene al lado. *Εκείνος* es «aquél»."],
        ["πολύ καλά", "αρκετά καλά", "Está *πολύ καλά*, muy bien. *Αρκετά καλά* es «bastante bien»."],
        ["Χαίρω", "Ευχαριστώ", "*Χαίρω πολύ* es «mucho gusto». *Ευχαριστώ πολύ* es «muchas gracias»."]
      ],
      piezas: [
        ["Με λένε Σοφία", ["Τη λένε Σοφία", "*Τη λένε* es «ella se llama». Sofía habla de sí misma: *με λένε*."], ["Με λες Σοφία", "*Με λες* es «me decís», hablándole a una sola persona. Para presentarse se dice *με λένε*."]],
        ["Αυτός είναι", ["Αυτή είναι", "*Αυτή* se usa para una mujer. Martín es varón: *αυτός*."], ["Αυτό είναι", "*Αυτό* es «esto», para una cosa. Acá suena una *ς* al final: habla de una persona."]],
        ["Είμαστε", ["Είστε", "*Είστε* es «ustedes son». Sofía se cuenta adentro: *είμαστε*, «somos»."], ["Ήμασταν", "*Ήμασταν* es «éramos». Siguen siendo amigos: *είμαστε*."]],
        ["σε λένε", ["σας λένε", "*Σας* es para tratar de usted o hablarles a varios. Acá le habla de vos a una persona: *σε*."], ["τη λένε", "*Τη λένε* pregunta el nombre de otra mujer. La pregunta es para vos: *σε*."]],
        ["Τι κάνεις", ["Τι κάνει", "*Τι κάνει* es «qué hace», otra persona. Con la *ς* final te habla a vos."], ["Τι κάνετε", "*Τι κάνετε* es para usted o para varios. Acá tutea: *κάνεις*."]],
        ["Γεια σου", ["Γεια σας", "*Γεια σας* saluda a varios o trata de usted. A una persona de confianza, *γεια σου*."], ["Γεια μας", "*Γεια μας* es «salud», al brindar. Acá se despide de vos."]]
      ]
    },
    3: {
      cambios: [
        ["πόρτα", "κουζίνα", "Lo chico es la puerta, *πόρτα*. *Κουζίνα* es cocina."],
        ["μεγάλο", "ανοιχτό", "La ventana es grande, *μεγάλο*. *Ανοιχτό* es «abierta»."],
        ["καρέκλα", "λάμπα", "Hay una silla, *καρέκλα*, no una lámpara."],
        ["καλός", "παλιός", "Es un buen amigo, *καλός*. *Παλιός* es «viejo», de hace mucho."],
        ["ήλιος", "ουρανός", "Lo lindo es el sol, *ήλιος*. *Ουρανός* es el cielo."],
        ["κινητό", "βιβλίο", "No es la llave: es un celular, *κινητό*. *Βιβλίο* es un libro."]
      ],
      piezas: [
        ["Τι είναι αυτό", ["Πού είναι αυτό", "*Πού* pregunta dónde está. Acá pregunta qué es: *τι*."], ["Τι είναι αυτός", "*Αυτός* preguntaría por un varón. Para una cosa se dice *αυτό*."]],
        ["Το παράθυρο", ["Τα παράθυρα", "*Τα παράθυρα* son «las ventanas». Acá es una sola: *το*."], ["Του παραθύρου", "*Του παραθύρου* es «de la ventana». Acá la ventana es de la que se habla: *το παράθυρο*."]],
        ["Εδώ είναι", ["Εκεί είναι", "*Εκεί* es «allá». Muestra algo que tiene cerca: *εδώ*."], ["Εδώ ήταν", "*Ήταν* es «estaba». Las cosas están ahora: *είναι*."]],
        ["ένας καλός φίλος", ["μια καλή φίλη", "*Μια καλή φίλη* es una buena amiga. Nikos es varón."], ["δύο καλοί φίλοι", "*Δύο καλοί φίλοι* son dos buenos amigos. Acá presenta a uno solo."]],
        ["Αυτή είναι", ["Αυτή ήταν", "*Ήταν* es «era». María está ahí: *είναι*."], ["Αυτές είναι", "*Αυτές* es «éstas», varias mujeres. María es una sola: *αυτή*."]],
        ["δεν είναι το κλειδί", ["δεν είναι τα κλειδιά", "*Τα κλειδιά* son «las llaves». Busca una sola: *το κλειδί*."], ["δεν είναι το κλουβί", "*Κλουβί* es «jaula». Lo que busca es la llave, *κλειδί*."]]
      ]
    },
    4: {
      cambios: [
        ["τώρα", "φέτος", "Dice *τώρα*, «ahora». *Φέτος* es «este año»."],
        ["μικρό", "παλιό", "La mesa es chica, *μικρό*. *Παλιό* es «vieja»."],
        ["μεγάλο", "ωραίο", "La ventana es grande, *μεγάλο*. *Ωραίο* es «linda»."],
        ["μαθαίνει", "μιλάει", "María está aprendiendo, *μαθαίνει*. *Μιλάει* es «habla»."],
        ["Ξέρω", "Μιλάω", "Pregunta si sabe griego, *ξέρω*. *Μιλάω* es «hablo»."],
        ["εδώ", "πάλι", "Pregunta qué escribe ahí, *εδώ*. *Πάλι* es «otra vez»."]
      ],
      piezas: [
        ["μένει στην Αθήνα", ["μένω στην Αθήνα", "*Μένω* es «vivo yo». Se habla de Nikos: *μένει*."], ["έμενε στην Αθήνα", "*Έμενε* es «vivía». Dice dónde vive: *μένει*."]],
        ["Δεν έχει", ["Δεν έχω", "*Δεν έχω* es «no tengo». El que no tiene escritorio es Nikos: *έχει*."], ["Δεν έχεις", "*Δεν έχεις* es «no tenés». No le habla a él, habla de él."]],
        ["διαβάζει το βιβλίο", ["διαβάζω το βιβλίο", "*Διαβάζω* es «leo». La que lee es María: *διαβάζει*."], ["διαβάζει τα βιβλία", "*Τα βιβλία* son «los libros». Lee uno solo: el de Nikos."]],
        ["τι γράφεις", ["τι γράφει", "*Τι γράφει* es «qué escribe él». María le habla a Nikos de vos: *γράφεις*."], ["τι γράφετε", "*Τι γράφετε* es para usted o para varios. Acá lo tutea."]],
        ["Εγώ γράφω", ["Εσύ γράφεις", "*Εσύ γράφεις* es «vos escribís». Nikos habla de sí mismo: *εγώ γράφω*."], ["Εγώ έγραφα", "*Έγραφα* es «escribía». Lo cuenta en presente: *γράφω*."]],
        ["Ξέρεις πολύ καλά", ["Ξέρω πολύ καλά", "*Ξέρω* es «sé yo». Nikos le contesta a María: *ξέρεις*."], ["Ξέρει πολύ καλά", "*Ξέρει* es «sabe ella». Con la *ς* final le habla a María."]]
      ]
    },
    5: {
      cambios: [
        ["Πειραιά", "Βόλο", "Trabaja en el Pireo, *Πειραιά*. *Βόλο* es otra ciudad, Volos."],
        ["Τώρα", "Σήμερα", "Dice *τώρα*, «ahora». *Σήμερα* es «hoy»."],
        ["σαλάτα", "σούπα", "Elena quiere una ensalada, *σαλάτα*, no una sopa."],
        ["τυρί", "βούτυρο", "Pan con queso, *τυρί*. *Βούτυρο* es manteca."],
        ["ζάχαρη", "γάλα", "El café es sin azúcar, *ζάχαρη*. *Γάλα* es leche."],
        ["πέντε", "τρία", "Pablo tiene cinco euros, *πέντε*, no tres."]
      ],
      piezas: [
        ["με έναν φίλο", ["με μια φίλη", "*Με μια φίλη* es «con una amiga». Pablo es varón: *έναν φίλο*."], ["με τον φίλο", "*Τον φίλο* es «el amigo», uno ya conocido. Acá lo presenta: «un amigo»."]],
        ["Δεν θέλει γλυκό", ["Δεν θέλω γλυκό", "*Δεν θέλω* es «no quiero». El que no quiere es Pablo: *θέλει*."], ["Δεν θέλει γλυκά", "*Γλυκά* son «dulces», en general. Acá no quiere un postre."]],
        ["θέλει έναν καφέ", ["θέλει τον καφέ", "*Τον καφέ* es «el café», uno del que ya se habló. Pide uno: *έναν*."], ["θέλεις έναν καφέ", "*Θέλεις* es «querés». Se habla de Pablo: *θέλει*."]],
        ["Τον λογαριασμό", ["Τους λογαριασμούς", "*Τους λογαριασμούς* son «las cuentas». Pide una sola."], ["Ο λογαριασμός", "*Ο λογαριασμός* es la forma de «la cuenta llega». Al pedirla se dice *τον λογαριασμό*."]],
        ["Πόσο κάνει", ["Πόσο κάνουν", "*Κάνουν* pregunta por varias cosas. La cuenta es una: *κάνει*."], ["Πόσα κάνεις", "*Πόσα κάνεις* es «cuántos hacés». Acá pregunta el precio."]],
        ["Ευχαριστώ πολύ", ["Ευχαριστούμε πολύ", "*Ευχαριστούμε* es «les agradecemos», varios. Agradece Pablo solo."], ["Ευχαριστεί πολύ", "*Ευχαριστεί* es «agradece», otra persona. El que habla dice *ευχαριστώ*."]]
      ]
    },
    6: {
      cambios: [
        ["Συγγνώμη", "Παρακαλώ", "Arranca con «perdón», *συγγνώμη*. *Παρακαλώ* es «por favor»."],
        ["πλατεία", "παραλία", "El hotel está cerca de la plaza, *πλατεία*. *Παραλία* es la playa."],
        ["τράπεζα", "ταβέρνα", "Dobla en el banco, *τράπεζα*, no en la taberna."],
        ["δίπλα", "κοντά", "Está al lado, *δίπλα*. *Κοντά* es «cerca»."],
        ["Ευχαριστώ", "Αντίο", "Se despide agradeciendo, *ευχαριστώ*. *Αντίο* es «chau»."],
        ["πλοίο", "ταξί", "Lo que hay es un barco, *πλοίο*: volvió al puerto."]
      ],
      piezas: [
        ["πού είναι το ξενοδοχείο", ["πού είναι τα ξενοδοχεία", "*Τα ξενοδοχεία* son «los hoteles». Busca uno: *το*."], ["ποιο είναι το ξενοδοχείο", "*Ποιο* es «cuál». Pregunta dónde está: *πού*."]],
        ["Πας ευθεία", ["Πάω ευθεία", "*Πάω* es «voy». Le explican el camino a él: *πας*, «vas»."], ["Πάμε ευθεία", "*Πάμε* es «vamos». No lo acompañan: *πας*."]],
        ["στην τράπεζα", ["στις τράπεζες", "*Στις τράπεζες* es «en los bancos». Acá hay uno solo."], ["από την τράπεζα", "*Από την τράπεζα* es «desde el banco». Dice dónde doblar: *στην*."]],
        ["υπάρχει ένα φαρμακείο", ["υπάρχουν δύο φαρμακεία", "*Υπάρχουν δύο* es «hay dos». Hay una sola farmacia: *ένα*."], ["υπήρχε ένα φαρμακείο", "*Υπήρχε* es «había». La farmacia está ahora: *υπάρχει*."]],
        ["πας με τα πόδια", ["πάω με τα πόδια", "*Πάω* es «voy». Le contestan cómo llega él: *πας*."], ["πάτε με τα πόδια", "*Πάτε* es para usted o para varios. Acá lo tutean."]],
        ["Είναι μακριά", ["Είναι μακρύ", "*Μακρύ* es «largo». Pregunta si queda lejos: *μακριά*."], ["Είναι μικρή", "*Μικρή* es «chica». Pregunta por la distancia."]]
      ]
    },
    7: {
      cambios: [
        ["Τρίτη", "Τετάρτη", "Tiene clase el martes, *Τρίτη*. *Τετάρτη* es miércoles."],
        ["επτά", "έξι", "La clase es a las siete y media, *επτά*, no a las seis."],
        ["μετρό", "λεωφορείο", "Va en subte, *μετρό*. *Λεωφορείο* es colectivo."],
        ["ρωτάω", "γελάω", "Pregunta mucho, *ρωτάω*. *Γελάω* es «me río»."],
        ["πεινάμε", "διψάμε", "Tienen hambre, *πεινάμε*. *Διψάμε* es «tenemos sed»."],
        ["Παρασκευή", "Κυριακή", "El viernes, *Παρασκευή*, se levanta tarde. *Κυριακή* es domingo."]
      ],
      piezas: [
        ["έχω μάθημα", ["έχει μάθημα", "*Έχει* es «tiene», otra persona. El que habla dice *έχω*."], ["είχα μάθημα", "*Είχα* es «tenía». Cuenta lo de todas las semanas: *έχω*."]],
        ["περπατάει", ["περπατάω", "*Περπατάω* es «camino yo». La que camina es Sofía: *περπατάει*."], ["περπατάνε", "*Περπατάνε* es «caminan». Camina ella sola."]],
        ["Μιλάμε μία ώρα", ["Μιλάνε μία ώρα", "*Μιλάνε* es «hablan ellos». El que cuenta también habla: *μιλάμε*."], ["Μιλάτε μία ώρα", "*Μιλάτε* es «ustedes hablan». Acá es «hablamos»."]],
        ["παρά τέταρτο", ["και τέταρτο", "*Και τέταρτο* es «y cuarto». *Παρά* es «menos»."], ["παρά πέντε", "*Παρά πέντε* es «menos cinco». Dice «menos cuarto»."]],
        ["πάμε στην ταβέρνα", ["πάνε στην ταβέρνα", "*Πάνε* es «van ellos». Va también el que habla: *πάμε*."], ["πήγαμε στην ταβέρνα", "*Πήγαμε* es «fuimos», una vez. Cuenta la costumbre: *πάμε*."]],
        ["ξυπνάω αργά", ["ξυπνάει αργά", "*Ξυπνάει* es «se despierta», otra persona. Habla de sí: *ξυπνάω*."], ["ξυπνάμε αργά", "*Ξυπνάμε* es «nos despertamos». El viernes habla solo de sí."]]
      ]
    },
    8: {
      cambios: [
        ["γονείς", "θείοι", "Los que viven en Atenas son los padres, *γονείς*. *Θείοι* son tíos."],
        ["Αθήνα", "Πάτρα", "Viven en Atenas, *Αθήνα*. *Πάτρα* es Patras."],
        ["ψηλός", "αδύνατος", "El padre es alto, *ψηλός*. *Αδύνατος* es «flaco»."],
        ["κοντή", "όμορφη", "La madre es baja, *κοντή*. *Όμορφη* es «linda»."],
        ["τρία", "δύο", "Los hermanos tienen tres hijos, *τρία*, no dos."],
        ["χωριό", "νησί", "La casa está en el pueblo, *χωριό*. *Νησί* es isla."]
      ],
      piezas: [
        ["Αυτή είναι η οικογένειά μου", ["Αυτή είναι η οικογένειά σου", "*Σου* es «tu». El que presenta su propia familia dice *μου*."], ["Αυτή ήταν η οικογένειά μου", "*Ήταν* es «era». La presenta ahora: *είναι*."]],
        ["Οι γονείς μου", ["Οι γονείς μας", "*Μας* es «nuestros». Habla en nombre propio: *μου*."], ["Οι γονείς του", "*Του* es «de él». Son los padres del que habla: *μου*."]],
        ["έχουν τρία παιδιά", ["έχουμε τρία παιδιά", "*Έχουμε* es «tenemos». Los que tienen hijos son los hermanos: *έχουν*."], ["είχαν τρία παιδιά", "*Είχαν* es «tenían». Los tienen ahora: *έχουν*."]],
        ["η γιαγιά μας", ["η γιαγιά μου", "*Μου* es «mi». Son los abuelos de todos los hermanos: *μας*."], ["η γιαγιά σας", "*Σας* es «de ustedes». Habla de su propia abuela."]],
        ["ο σκύλος σου", ["ο σκύλος του", "*Του* es «de él». Le pregunta al abuelo directamente: *σου*."], ["ο σκύλος μας", "*Μας* es «nuestro». El chico le dice «tu perro»."]],
        ["είμαστε εκατό", ["είστε εκατό", "*Είστε* es «ustedes son». El abuelo se cuenta a sí mismo: *είμαστε*."], ["ήμασταν εκατό", "*Ήμασταν* es «éramos». Saca la cuenta de hoy: *είμαστε*."]]
      ]
    },
    9: {
      cambios: [
        ["ψάρια", "αυγά", "Compran pescado fresco, *ψάρια*. *Αυγά* son huevos."],
        ["λάδι", "ξίδι", "Compran aceite, *λάδι*. *Ξίδι* es vinagre."],
        ["πράσινες", "μικρές", "No quiere los tomates verdes, *πράσινες*. *Μικρές* son «chicos»."],
        ["μήλα", "λεμόνια", "Son dos kilos de manzanas, *μήλα*, no de limones."],
        ["δώδεκα", "έντεκα", "Ya son las doce, *δώδεκα*. *Έντεκα* es once."],
        ["σαλάτα", "σούπα", "Quiere la ensalada de la abuela, *σαλάτα*, no la sopa."]
      ],
      piezas: [
        ["με τη γιαγιά μου", ["με τη γιαγιά σου", "*Σου* es «tu». Va con su propia abuela: *μου*."], ["με τη γιαγιά μας", "*Μας* es «nuestra». Habla solo de sí: *μου*."]],
        ["της αρέσουν", ["του αρέσουν", "*Του* es «a él». A la que le gustan es a la abuela: *της*."], ["μας αρέσουν", "*Μας* es «a nosotros». Habla de los gustos de ella."]],
        ["Εγώ αγοράζω", ["Εγώ αγόρασα", "*Αγόρασα* es «compré». Lo cuenta como si pasara ahora: *αγοράζω*."], ["Εσύ αγοράζεις", "*Εσύ* es «vos». El que compra es el que habla: *εγώ*."]],
        ["Μου αρέσει", ["Σου αρέσει", "*Σου* es «a vos». Dice que le gusta a quien habla: *μου*."], ["Μου αρέσουν", "*Αρέσουν* es para varias cosas. Lo que le gusta es una: la feria."]],
        ["πεινάω", ["πεινάει", "*Πεινάει* es «tiene hambre», otra persona. Habla de sí: *πεινάω*."], ["πεινάμε", "*Πεινάμε* es «tenemos hambre». Acá lo dice solo por sí."]],
        ["Πάμε στο σπίτι", ["Πάμε από το σπίτι", "*Από το σπίτι* sería «pasemos por casa». Quiere ir a casa: *στο*."], ["Πας στο σπίτι", "*Πας* es «vas». Quiere que vayan juntos: *πάμε*."]]
      ]
    },
    10: {
      cambios: [
        ["κρεβάτι", "δωμάτιο", "La gata va a la cama, *κρεβάτι*. *Δωμάτιο* es la pieza."],
        ["μιλάει", "παίζει", "Dice que le habla, *μιλάει*. *Παίζει* es «juega»."],
        ["ντύνομαι", "χτενίζομαι", "Se viste, *ντύνομαι*. *Χτενίζομαι* es «me peino»."],
        ["τραπέζι", "ψυγείο", "La gata está arriba de la mesa, *τραπέζι*, no de la heladera."],
        ["δουλειά", "σχολή", "Va al trabajo, *δουλειά*. *Σχολή* es la facultad."],
        ["βράδυ", "μεσημέρι", "Vuelve a la noche, *βράδυ*. *Μεσημέρι* es mediodía."]
      ],
      piezas: [
        ["εγώ σηκώνομαι", ["εγώ σηκώνω", "*Σηκώνω* es «levanto» otra cosa. Levantarse uno es *σηκώνομαι*."], ["εσύ σηκώνεσαι", "*Εσύ* es «vos». Habla de su propia mañana: *εγώ*."]],
        ["η γάτα μου σηκώνεται", ["η γάτα μου σηκώνει", "*Σηκώνει* es «levanta» algo. La gata se levanta ella: *σηκώνεται*."], ["η γάτα μου σηκωνόταν", "*Σηκωνόταν* es «se levantaba». Cuenta lo de cada día de ahora."]],
        ["κάθεται δίπλα μου", ["κάθονται δίπλα μου", "*Κάθονται* es «se sientan». La gata es una: *κάθεται*."], ["κάθεται δίπλα σου", "*Σου* es «tuyo». Se sienta al lado del que habla: *μου*."]],
        ["πλένομαι", ["πλένεται", "*Πλένεται* es «se lava», otra persona. Habla de sí: *πλένομαι*."], ["πλένω", "*Πλένω* es «lavo» algo. Lavarse uno es *πλένομαι*."]],
        ["κοιμάται", ["κοιμάμαι", "*Κοιμάμαι* es «duermo yo». La que duerme es la gata: *κοιμάται*."], ["κοιμόταν", "*Κοιμόταν* es «dormía». Cuenta en presente: *κοιμάται*."]],
        ["Χρειάζομαι", ["Χρειάζεται", "*Χρειάζεται* es «necesita». El que pide dormir es el que habla."], ["Χρειαζόμαστε", "*Χρειαζόμαστε* es «necesitamos». Lo dice solo por sí."]]
      ]
    },
    11: {
      cambios: [
        ["εννέα", "οκτώ", "La película es a las nueve y media, *εννέα*, no a las ocho."],
        ["νωρίς", "σήμερα", "Hay que sacar las entradas temprano, *νωρίς*. *Σήμερα* es «hoy»."],
        ["διαβάσω", "δουλέψω", "María tiene que estudiar, *διαβάσω*. *Δουλέψω* es «trabajar»."],
        ["δίπλα", "κοντά", "Vive al lado del cine, *δίπλα*. *Κοντά* es «cerca»."],
        ["βλέπω", "ακούω", "Desde la ventana ve la película, *βλέπω*. *Ακούω* es «oigo»."],
        ["σπίτι", "μπαλκόνι", "Invita a su casa, *σπίτι*, no dice «al balcón»."]
      ],
      piezas: [
        ["Θέλουμε να πάμε", ["Θέλουν να πάνε", "*Θέλουν* es «quieren ellos». El que habla está incluido: *θέλουμε*."], ["Θέλαμε να πάμε", "*Θέλαμε* es «queríamos». Lo quieren ahora."]],
        ["να πάρουμε", ["να πάρετε", "*Να πάρετε* es «que saquen ustedes». Las sacan entre todos: *πάρουμε*."], ["να πάρουν", "*Να πάρουν* es «que saquen ellos». Acá es «que saquemos»."]],
        ["μπορείς να έρθεις", ["μπορεί να έρθει", "*Μπορεί να έρθει* es «puede venir» ella, o «quizás venga». Acá le pregunta a María de vos."], ["μπορείτε να έρθετε", "*Μπορείτε* es para varios o para usted. Le habla solo a María."]],
        ["δεν μπορώ", ["δεν μπορεί", "*Δεν μπορεί* es «no puede». Contesta María por sí misma: *μπορώ*."], ["δεν μπορούσα", "*Δεν μπορούσα* es «no podía». No puede ahora."]],
        ["δεν μας λέει", ["δεν μου λέει", "*Μου* es «a mí». Les oculta algo a todos: *μας*."], ["δεν μας λένε", "*Λένε* es «dicen». La que calla es María sola."]],
        ["Δεν χρειάζεται να πληρώσω", ["Δεν χρειάζεται να πληρώσει", "*Να πληρώσει* es «que pague ella». María habla de sí: *πληρώσω*."], ["Δεν χρειάζεται να πληρώσεις", "*Να πληρώσεις* es «que pagues vos». Habla de sí misma."]]
      ]
    },
    12: {
      cambios: [
        ["φίλο", "ξάδελφό", "Viaja con un amigo, *φίλο*. *Ξάδελφο* es primo."],
        ["δέκα", "δώδεκα", "Se quedan diez días, *δέκα*, no doce."],
        ["πρωί", "μεσημέρι", "Van a nadar a la mañana, *πρωί*. *Μεσημέρι* es mediodía."],
        ["ψάρι", "παγωτό", "Cada noche, pescado, *ψάρι*. *Παγωτό* es helado."],
        ["έτοιμη", "γεμάτη", "La valija está lista, *έτοιμη*. *Γεμάτη* es «llena»."],
        ["βιβλίο", "λεξικό", "Lleva un libro, *βιβλίο*. *Λεξικό* es diccionario."]
      ],
      piezas: [
        ["Θα φύγω", ["Θα φύγει", "*Θα φύγει* es «se va a ir», otra persona. Habla de sí: *φύγω*."], ["Θα φύγεις", "*Θα φύγεις* es «te vas a ir». El que viaja es el que habla."]],
        ["θα πάω", ["θα πας", "*Θα πας* es «vas a ir». Habla de su propio viaje: *πάω*."], ["θα πάμε", "*Θα πάμε* es «vamos a ir», varios. En esa frase habla solo de sí."]],
        ["Θα ταξιδέψω", ["Θα ταξιδέψει", "*Θα ταξιδέψει* es «va a viajar», otra persona. Acá es «voy a viajar»."], ["Θα ταξιδεύω", "*Θα ταξιδεύω* es «voy a estar viajando» seguido. Es un viaje: *ταξιδέψω*."]],
        ["Θα μείνουμε", ["Θα μείνουν", "*Θα μείνουν* es «se van a quedar ellos». Se quedan él y su amigo: *μείνουμε*."], ["Θα μέναμε", "*Θα μέναμε* es «nos quedaríamos». El plan es seguro."]],
        ["θα κολυμπήσουμε", ["θα κολυμπήσετε", "*Θα κολυμπήσετε* es «van a nadar ustedes». Se incluye: *κολυμπήσουμε*."], ["θα κολυμπούσαμε", "*Θα κολυμπούσαμε* es «nadaríamos». Cuenta un plan, no un deseo."]],
        ["θα γυρίσω", ["θα γυρίσει", "*Θα γυρίσει* es «va a volver», otra persona. Habla de sí: *γυρίσω*."], ["θα γύριζα", "*Θα γύριζα* es «volvería». La vuelta es segura."]]
      ]
    },
    14: {
      cambios: [
        ["πρωί", "μεσημέρι", "Los guardó a la mañana, *πρωί*. *Μεσημέρι* es mediodía."],
        ["αυτοκίνητο", "γραφείο", "Los buscó en el auto, *αυτοκίνητο*. *Γραφείο* es la oficina o el escritorio."],
        ["δωμάτιο", "μπαλκόνι", "Subió a la pieza, *δωμάτιο*, no al balcón."],
        ["βγήκε", "έφυγε", "La gata salió, *βγήκε*. *Έφυγε* es «se fue»."],
        ["πλατεία", "αγορά", "Bajó a la plaza, *πλατεία*. *Αγορά* es el mercado."],
        ["Νίκο", "Γιώργο", "El que ve es Nikos, *Νίκο*, no Giorgos."]
      ],
      piezas: [
        ["Τα έβαλα", ["Το έβαλα", "*Το* es «lo», una sola cosa. Los anteojos en griego son varios: *τα*."], ["Τα έβαλε", "*Έβαλε* es «puso», otra persona. Los guardó el que habla: *έβαλα*."]],
        ["Τα έψαξα", ["Τα έψαξε", "*Έψαξε* es «buscó», otra persona. Los buscó el que habla."], ["Τον έψαξα", "*Τον έψαξα* es «lo busqué», a un varón. Busca los anteojos: *τα*."]],
        ["με κοίταξε", ["με κοίταξες", "*Με κοίταξες* es «me miraste». La que miró es la gata: *κοίταξε*."], ["σε κοίταξε", "*Σε* es «a vos». La gata mira al que habla: *με*."]],
        ["Τι ψάχνεις", ["Τι ψάχνει", "*Τι ψάχνει* es «qué busca». Nikos le habla de vos: *ψάχνεις*."], ["Τι έψαχνες", "*Έψαχνες* es «buscabas». Lo está buscando ahora."]],
        ["να τα βρω", ["να το βρω", "*Το* es para una sola cosa. Habla de los anteojos: *τα*."], ["να τα βρει", "*Να τα βρει* es «que los encuentre» otro. El que no puede es el que habla."]],
        ["Τα έχεις", ["Τα έχω", "*Τα έχω* es «los tengo». Nikos le contesta: «los tenés»."], ["Το έχεις", "*Το* es para una sola cosa. Los anteojos son *τα*."]]
      ]
    },
    15: {
      cambios: [
        ["πλατεία", "εκκλησία", "La casa está detrás de la plaza, *πλατεία*, no de la iglesia."],
        ["κουζίνας", "αυλής", "La puerta abierta es la de la cocina, *κουζίνας*. *Αυλής* es del patio."],
        ["μπαλκόνι", "παράθυρο", "Ve el mar desde el balcón, *μπαλκόνι*. *Παράθυρο* es ventana."],
        ["Χθες", "Προχθές", "Fue ayer, *χθες*. *Προχθές* es anteayer."],
        ["παππού", "θείου", "Las cartas son del abuelo, *παππού*. *Θείου* es del tío."],
        ["άφησα", "έβαλα", "Las dejó ahí, *άφησα*. *Έβαλα* es «puse»."]
      ],
      piezas: [
        ["της γιαγιάς μου", ["της γιαγιάς σου", "*Σου* es «tu». Es la abuela del que habla: *μου*."], ["της γιαγιάς του", "*Του* es «de él». Habla de su propia abuela."]],
        ["οι γάτες των γειτόνων", ["οι γάτες του γείτονα", "*Του γείτονα* es «del vecino», uno. Son de varios vecinos: *των γειτόνων*."], ["τις γάτες των γειτόνων", "*Τις γάτες* sería si alguien hiciera algo con ellas. Acá las gatas entran solas: *οι*."]],
        ["μπαίνουν και βγαίνουν", ["μπαίνει και βγαίνει", "*Μπαίνει* es «entra» una. Son varios gatos."], ["μπαίναν και βγαίναν", "*Μπαίναν* es «entraban». Pasa ahora, siempre."]],
        ["βρήκα μια", ["βρήκε μια", "*Βρήκε* es «encontró», otra persona. La encontró el que habla."], ["βρήκαμε μια", "*Βρήκαμε* es «encontramos». Estaba solo: *βρήκα*."]],
        ["Δεν τα διάβασα", ["Δεν το διάβασα", "*Το* es «lo», una cosa. Son varias cartas: *τα*."], ["Δεν τα διάβαζα", "*Διάβαζα* es «leía», seguido. Acá no las leyó esa vez."]],
        ["έκλεισα", ["έκλεισε", "*Έκλεισε* es «cerró», otra persona. Cerró el que habla: *έκλεισα*."], ["έκλεισαν", "*Έκλεισαν* es «cerraron». Estaba solo."]]
      ]
    },
    16: {
      cambios: [
        ["άντρα", "αδελφό", "Se la mostró al marido, *άντρα*. *Αδελφό* es hermano."],
        ["κάρτα", "κορδέλα", "La mandó con una tarjeta, *κάρτα*. *Κορδέλα* es una cinta."],
        ["ντουλάπα", "τσάντα", "La guardó en el ropero, *ντουλάπα*. *Τσάντα* es un bolso."],
        ["Χθες", "Προχθές", "El santo fue ayer, *χθες*. *Προχθές* es anteayer."],
        ["λουλούδια", "γλυκά", "Le llevó flores, *λουλούδια*. *Γλυκά* son cosas dulces."],
        ["μικρό", "ακριβό", "El regalo es chico, *μικρό*. *Ακριβό* es «caro»."]
      ],
      piezas: [
        ["μου χάρισε", ["του χάρισε", "*Του* es «a él». La vela se la regalan al que habla: *μου*."], ["μου χάρισες", "*Χάρισες* es «regalaste». Habla de Anna, no con ella."]],
        ["Δεν μου αρέσουν", ["Δεν μου αρέσει", "*Αρέσει* es para una cosa. Habla de las velas en general: *αρέσουν*."], ["Δεν σου αρέσουν", "*Σου* es «a vos». Habla de sus propios gustos: *μου*."]],
        ["το έδωσα", ["το έδωσε", "*Έδωσε* es «dio», otra persona. La regaló el que habla: *έδωσα*."], ["τα έδωσα", "*Τα* es «las», varias. Es una sola vela: *το*."]],
        ["το έστειλε", ["του έστειλε", "*Του έστειλε* es «le mandó» a él. Acá lo que mandó es la vela: *το*."], ["το έστειλα", "*Έστειλα* es «mandé yo». La mandó el marido: *έστειλε*."]],
        ["της έφερε", ["του έφερε", "*Του* es «a él». Las cosas son para Anna: *της*."], ["της έφερα", "*Έφερα* es «llevé yo». Las llevó Giorgos: *έφερε*."]],
        ["το άνοιξε", ["το άνοιξα", "*Άνοιξα* es «abrí». Lo abre Anna: *άνοιξε*."], ["την άνοιξε", "*Την* es para algo femenino en griego. El regalo, *το δώρο*, lleva *το*."]]
      ]
    },
    17: {
      cambios: [
        ["ντομάτες", "πατάτες", "Pregunta por los tomates, *ντομάτες*. *Πατάτες* son papas."],
        ["μέρα", "βράδυ", "Hay que hablar todos los días, *μέρα*. *Βράδυ* es «noche»."],
        ["γείτονά", "δάσκαλό", "Habla con tu vecino, *γείτονά*. *Δάσκαλό* es maestro."],
        ["νέες", "δύσκολες", "Anotá las palabras nuevas, *νέες*. *Δύσκολες* son las difíciles."],
        ["ψυγείο", "γραφείο", "El papel va en la heladera, *ψυγείο*, no en el escritorio."],
        ["συνταγή", "σούπα", "Cociná una receta, *συνταγή*. *Σούπα* es sopa."]
      ],
      piezas: [
        ["Θέλεις να μάθεις", ["Θέλει να μάθει", "*Θέλει* es «quiere él». El consejo te habla a vos: *θέλεις*."], ["Θέλετε να μάθετε", "*Θέλετε* es para usted o varios. Acá te tutea."]],
        ["Μην ανοίξεις", ["Μην ανοίγεις", "*Μην ανοίγεις* es «no andes abriendo», o «dejá de abrir». Acá aconseja para una vez: *ανοίξεις*."], ["Μην ανοίξει", "*Μην ανοίξει* es «que no abra» él. Te habla a vos."]],
        ["Πήγαινε", ["Πηγαίνετε", "*Πηγαίνετε* es «vayan» o «vaya usted». Acá te tutea."], ["Πήγαινα", "*Πήγαινα* es «yo iba». Es un consejo: «andá»."]],
        ["ρώτησε", ["ρώτησα", "*Ρώτησα* es «pregunté». Acá te dice «preguntá»: *ρώτησε*."], ["ρωτάει", "*Ρωτάει* es «pregunta él». Te está dando una indicación."]],
        ["Γράψε", ["Γράψτε", "*Γράψτε* es «escriban» o «escriba usted». Acá te habla de vos."], ["Γράφεις", "*Γράφεις* es «escribís». Para pedirte que escribas dice *γράψε*."]],
        ["μην πεις", ["μην πει", "*Μην πει* es «que no diga» él. El consejo es para vos: *πεις*."], ["μην πούμε", "*Μην πούμε* es «no digamos». Te lo dice a vos solo."]]
      ]
    },
    18: {
      cambios: [
        ["Κυριακή", "Τετάρτη", "Le duele desde el domingo, *Κυριακή*. *Τετάρτη* es miércoles."],
        ["πυρετό", "βήχα", "Tiene un poco de fiebre, *πυρετό*. *Βήχα* es tos."],
        ["πέντε", "έξι", "Fue a las cinco, *πέντε*, no a las seis."],
        ["μία", "μισή", "La doctora tardó una hora, *μία*. *Μισή* sería media hora."],
        ["τσάι", "γάλα", "Le recomiendan té, *τσάι*. *Γάλα* es leche."],
        ["φάρμακο", "σιρόπι", "Le dio un remedio, *φάρμακο*. *Σιρόπι* es jarabe."]
      ],
      piezas: [
        ["με πονάει", ["σε πονάει", "*Σε* es «a vos». Al que le duele es al que habla: *με*."], ["με πονούσε", "*Πονούσε* es «dolía», antes. Todavía le duele: *πονάει*."]],
        ["πήγα στις", ["πήγε στις", "*Πήγε* es «fue», otra persona. Fue el que habla: *πήγα*."], ["πάω στις", "*Πάω* es «voy». Ya pasó: *πήγα*."]],
        ["μου είπε", ["του είπε", "*Του* es «a él». Se lo dicen al que cuenta: *μου*."], ["μου είπαν", "*Είπαν* es «dijeron». Habló un solo señor: *είπε*."]],
        ["Πρέπει να πιεις", ["Πρέπει να πιει", "*Να πιει* es «que tome» otro. El consejo es para vos: *πιεις*."], ["Πρέπει να πίνεις", "*Να πίνεις* es tomar seguido, como costumbre. Se oye *πιεις*, por esta vez."]],
        ["να φας", ["να φάω", "*Να φάω* es «que coma yo». Le dice «que comas»: *φας*."], ["να φάει", "*Να φάει* es «que coma» otro. Se lo dice a la cara."]],
        ["μου έδωσε", ["του έδωσε", "*Του* es «a él». El remedio es para el que habla: *μου*."], ["μου έδωσαν", "*Έδωσαν* es «dieron». Se lo dio la doctora sola: *έδωσε*."]]
      ]
    },
    19: {
      cambios: [
        ["έξι", "επτά", "Se levantó a las seis, *έξι*, no a las siete."],
        ["γρήγορα", "αμέσως", "Se preparó rápido, *γρήγορα*. *Αμέσως* es «enseguida»."],
        ["μία", "μισή", "Hizo una hora de cola, *μία*. *Μισή* sería media."],
        ["βαλίτσα", "ζακέτα", "Se sentó en la valija, *βαλίτσα*. *Ζακέτα* es un saco."],
        ["δάσκαλος", "ναύτης", "El del juego es un maestro, *δάσκαλος*. *Ναύτης* es marinero."],
        ["φίλοι", "παρέα", "Se hicieron amigos, *φίλοι*. *Γίναμε παρέα* sería «nos juntamos»."]
      ],
      piezas: [
        ["σηκώθηκα στις", ["σηκώθηκε στις", "*Σηκώθηκε* es «se levantó», otra persona. Habla de sí: *σηκώθηκα*."], ["σηκωθήκαμε στις", "*Σηκωθήκαμε* es «nos levantamos». Estaba solo."]],
        ["Στάθηκα", ["Στάθηκε", "*Στάθηκε* es «se paró», otra persona. El de la cola es el que habla."], ["Σταθήκαμε", "*Σταθήκαμε* es «nos paramos». Hizo la cola solo."]],
        ["δεν έφυγε", ["δεν έφυγα", "*Δεν έφυγα* es «no me fui». El que no salió es el barco: *έφυγε*."], ["δεν έφευγε", "*Δεν έφευγε* es «no salía», seguido. Cuenta que ese día no salió."]],
        ["σκέφτηκα", ["σκέφτηκε", "*Σκέφτηκε* es «pensó», otra persona. Piensa en su madre el que habla."], ["σκεφτόμουν", "*Σκεφτόμουν* es «estaba pensando». Acá fue un momento: *σκέφτηκα*."]],
        ["Δίπλα μου κάθισε", ["Δίπλα του κάθισε", "*Του* es «de él». El maestro se sienta al lado del que habla: *μου*."], ["Δίπλα μας κάθισε", "*Μας* es «nuestro». Hasta ahí estaba solo: *μου*."]],
        ["τελειώσαμε", ["τελείωσαν", "*Τελείωσαν* es «terminaron ellos». Él también jugaba: *τελειώσαμε*."], ["τελειώναμε", "*Τελειώναμε* es «estábamos terminando». Acá la terminaron."]]
      ]
    },
    20: {
      cambios: [
        ["λιμάνι", "εργοστάσιο", "El padre trabajaba en el puerto, *λιμάνι*, no en una fábrica."],
        ["βράδυ", "πρωί", "Se lo decía cada noche, *βράδυ*. *Πρωί* es mañana."],
        ["απόγευμα", "μεσημέρι", "Fue una tarde, *απόγευμα*. *Μεσημέρι* es mediodía."],
        ["δέντρο", "παράθυρο", "La vio bajo el árbol, *δέντρο*. *Παράθυρο* es ventana."],
        ["παλιό", "βαρύ", "La bicicleta era vieja, *παλιό*. *Βαρύ* es «pesada»."],
        ["γιος", "ανιψιός", "Ahora la tiene el hijo, *γιος*. *Ανιψιός* es sobrino."]
      ],
      piezas: [
        ["ήθελα ένα", ["ήθελε ένα", "*Ήθελε* es «quería él». El que quería la bici es el que habla: *ήθελα*."], ["θέλω ένα", "*Θέλω* es «quiero». Es un recuerdo de los ocho años: *ήθελα*."]],
        ["είχαν ποδήλατα", ["έχουν ποδήλατα", "*Έχουν* es «tienen». Habla de antes: *είχαν*."], ["είχα ποδήλατα", "*Είχα* es «yo tenía». Las bicis eran de los otros chicos."]],
        ["έτρεχα πίσω τους", ["έτρεχε πίσω τους", "*Έτρεχε* es «corría él». Corría el que habla: *έτρεχα*."], ["έτρεχα πίσω του", "*Του* es «de él». Corría detrás de varios chicos: *τους*."]],
        ["μου έλεγε", ["του έλεγε", "*Του* es «a él». El padre le hablaba al que cuenta: *μου*."], ["μου είπε", "*Είπε* es «dijo», una vez. Se lo repetía cada noche: *έλεγε*."]],
        ["το είδα", ["την είδα", "*Την είδα* es «la vi», con algo femenino en griego. La bici, *το ποδήλατο*, lleva *το*."], ["το είδε", "*Είδε* es «vio», otra persona. La vio el que habla."]],
        ["το αγαπούσα", ["την αγαπούσα", "*Την* sería querer a una mujer, o algo femenino. Quiere la bicicleta, *το ποδήλατο*."], ["το αγαπάω", "*Αγαπάω* es «quiero», hoy. Habla de cuando era chico."]]
      ]
    },
    21: {
      cambios: [
        ["ξαφνικά", "πάλι", "La luz se cortó de golpe, *ξαφνικά*. *Πάλι* es «otra vez»."],
        ["πόδι", "χέρι", "Se golpeó el pie, *πόδι*. *Χέρι* es la mano."],
        ["καρέκλα", "ντουλάπα", "Se golpeó con la silla, *καρέκλα*, no con el ropero."],
        ["λίγο", "πολύ", "Se asustó un poco, *λίγο*. *Πολύ* es «mucho»."],
        ["αυλή", "είσοδο", "No había nadie en el patio, *αυλή*. *Είσοδο* es la entrada."],
        ["Κάτω", "Εκεί", "La olla estaba abajo, *κάτω*. *Εκεί* es «ahí»."]
      ],
      piezas: [
        ["εγώ διάβαζα", ["εγώ διάβασα", "*Διάβασα* es «leí», y ya está. Estaba leyendo cuando pasó: *διάβαζα*."], ["εγώ διαβάζω", "*Διαβάζω* es «leo». Cuenta algo que ya pasó."]],
        ["χτύπησε την πόρτα", ["χτύπησα την πόρτα", "*Χτύπησα* es «golpeé yo». El que golpea es alguien: *χτύπησε*."], ["χτυπούσε την πόρτα", "*Χτυπούσε* es «estaba golpeando». Fue un golpe: *χτύπησε*."]],
        ["Δεν περίμενα", ["Δεν περίμενε", "*Περίμενε* es «esperaba él». El que no esperaba es el que habla."], ["Δεν περιμένω", "*Περιμένω* es «espero». Está contando lo que pasó."]],
        ["υπήρχε μια", ["υπάρχει μια", "*Υπάρχει* es «hay». Cuenta lo que había esa noche: *υπήρχε*."], ["υπήρχε η", "*Η* es «la», una olla ya conocida. Acá aparece una cualquiera: *μια*."]],
        ["σε σκέφτηκα", ["σε σκέφτηκε", "*Σε σκέφτηκε* es «pensó en vos» otra persona. La vecina habla de sí: *σκέφτηκα*."], ["τον σκέφτηκα", "*Τον* es «en él». La nota le habla directo: *σε*."]],
        ["Έφαγα όλη", ["Έφαγε όλη", "*Έφαγε* es «comió», otra persona. La comió el que habla: *έφαγα*."], ["Φάγαμε όλη", "*Φάγαμε* es «comimos». Estaba solo."]]
      ]
    },
    22: {
      cambios: [
        ["λίγο", "πολύ", "Va a leer un poco, *λίγο*, antes de dormir. *Πολύ* es «mucho»."],
        ["μηνύματά", "γράμματά", "No va a mirar los mensajes, *μηνύματά*. *Γράμματά* son cartas."],
        ["πρωινό", "μάθημα", "Hasta terminar el desayuno, *πρωινό*. *Μάθημα* es la clase."],
        ["έξω", "μακριά", "El celular va afuera de la pieza, *έξω*. *Μακριά* es «lejos»."],
        ["μητέρα", "γιαγιά", "Llama a la madre, *μητέρα*. *Γιαγιά* es la abuela."],
        ["μήνυμα", "τηλέφωνο", "Con una carta y no con un mensaje, *μήνυμα*. No nombra el teléfono."]
      ],
      piezas: [
        ["Πήρα μια", ["Πήρε μια", "*Πήρε* es «tomó», otra persona. La decisión es del que habla: *πήρα*."], ["Παίρνω μια", "*Παίρνω* es «tomo». La decisión ya está tomada: *πήρα*."]],
        ["θα μένει", ["θα μείνει", "*Θα μείνει* es «se va a quedar» esa vez. Es para siempre: *μένει*."], ["θα μένω", "*Θα μένω* es «me voy a quedar yo». El que queda afuera es el celular."]],
        ["θα διαβάζω", ["θα διαβάσω", "*Θα διαβάσω* es «voy a leer» una vez. Va a ser costumbre: *διαβάζω*."], ["θα διαβάζει", "*Θα διαβάζει* es de otra persona. Habla de sí: *διαβάζω*."]],
        ["πριν κοιμηθώ", ["πριν κοιμηθεί", "*Κοιμηθεί* es de otra persona. El que se duerme es el que habla."], ["πριν κοιμηθείς", "*Πριν κοιμηθείς* es «antes de que te duermas». Habla de sí."]],
        ["θα της το εξηγήσω", ["θα του το εξηγήσω", "*Του* es «a él». Se lo explica a la madre: *της*."], ["θα της το εξηγήσει", "*Θα εξηγήσει* es que lo va a explicar otro. Lo explica el que habla."]],
        ["θα σου γράψω", ["θα σας γράψω", "*Σας* es para usted o varios. Acá te tutea: *σου*."], ["θα μου γράψεις", "*Θα μου γράψεις* es al revés: «me vas a escribir»."]]
      ]
    },
    23: {
      cambios: [
        ["πράσινη", "πλούσια", "Él dice que Naxos es más verde, *πράσινη*. *Πλούσια* es «rica» de plata."],
        ["πατάτες", "ντομάτες", "Se jacta de las papas, *πατάτες*. *Ντομάτες* son tomates."],
        ["πόλη", "εκκλησία", "Ella habla de la ciudad, *πόλη*, no de la iglesia."],
        ["γλυκά", "φαγητά", "Los más ricos son los dulces, *γλυκά*. *Φαγητά* son las comidas."],
        ["άλλο", "μακρινό", "Fueron a otra isla, *άλλο*. *Μακρινό* es «lejana»."],
        ["μητέρες", "αδελφές", "No se lo dijeron a las madres, *μητέρες*. *Αδελφές* son hermanas."]
      ],
      piezas: [
        ["Εκείνος λέει", ["Εκείνη λέει", "*Εκείνη* es ella. El que habla primero es Manolis: *εκείνος*."], ["Εκείνοι λένε", "*Εκείνοι λένε* es «ellos dicen». Habla él solo."]],
        ["Έχουμε το ψηλότερο", ["Έχουν το ψηλότερο", "*Έχουν* es «tienen». Manolis habla de su isla: «tenemos»."], ["Είχαμε το ψηλότερο", "*Είχαμε* es «teníamos». La montaña sigue ahí."]],
        ["πιο όμορφη", ["πιο όμορφο", "*Όμορφο* iría con *το νησί*. Habla de Siros, que es «ella»: *όμορφη*."], ["πιο όμορφα", "*Όμορφα* es para varias cosas, o «más lindamente». Habla de una isla."]],
        ["Τους άρεσε", ["Της άρεσε", "*Της* es «a ella». Les gustó a los dos: *τους*."], ["Μας άρεσε", "*Μας* es «a nosotros». Lo cuenta otro, no ellos."]],
        ["από τα δικά τους", ["από τα δικά του", "*Του* es «de él». Son las islas de los dos: *τους*."], ["από τα δικά μας", "*Μας* es «nuestras». El que cuenta no es de ahí."]],
        ["Δεν το είπαν", ["Δεν το είπε", "*Είπε* es «dijo» uno. Callan los dos: *είπαν*."], ["Δεν τους είπαν", "*Τους* es «a ellos». Lo que no contaron es eso: *το*."]]
      ]
    },
    24: {
      cambios: [
        ["ωραίες", "παλιές", "Las fotos son lindas, *ωραίες*. *Παλιές* es «viejas»."],
        ["ψέματα", "υπερβολές", "El primero dice que son mentiras, *ψέματα*. *Υπερβολές* son exageraciones."],
        ["πιστεύει", "λέει", "El segundo cree, *πιστεύει*. *Λέει* es «dice»."],
        ["ρωτάει", "φωνάζει", "Le pregunta al dueño, *ρωτάει*. *Φωνάζει* es «llama a los gritos»."],
        ["γελάει", "απαντάει", "El dueño se ríe, *γελάει*. *Απαντάει* es «contesta»."],
        ["πέρσι", "χθες", "El diario es del año pasado, *πέρσι*. *Χθες* es ayer."]
      ],
      piezas: [
        ["τη διαβάζουν όλοι", ["τον διαβάζουν όλοι", "*Τον* sería para algo masculino en griego. *Η εφημερίδα* lleva *τη*."], ["τη διάβαζαν όλοι", "*Διάβαζαν* es «leían». Todavía la leen."]],
        ["επειδή τις γράφει", ["επειδή τη γράφει", "*Τη* es «la», una sola. Se refiere a las noticias: *τις*."], ["επειδή τις γράφουν", "*Γράφουν* es «escriben». Las escribe el diario, uno solo."]],
        ["δεν ξέρει", ["δεν ξέρω", "*Δεν ξέρω* es «no sé». El que duda es el tercero: *ξέρει*."], ["δεν ήξερε", "*Ήξερε* es «sabía». Cuenta en presente."]],
        ["τους εξηγεί", ["του εξηγεί", "*Του* es «a él». Les explica a los tres: *τους*."], ["μας εξηγεί", "*Μας* es «a nosotros». El que cuenta no está entre ellos."]],
        ["που διαβάζετε", ["που διαβάζατε", "*Διαβάζατε* es «leían antes». Lo están leyendo ahora."], ["που διαβάζουμε", "*Διαβάζουμε* es «leemos». El dueño les dice «que leen ustedes»."]],
        ["Την κρατάω", ["Την κρατάει", "*Κρατάει* es «guarda» otro. La guarda el dueño, que habla: *κρατάω*."], ["Τις κρατάω", "*Τις* es «las», varias. Se refiere a un diario: *την*."]]
      ]
    },
    25: {
      cambios: [
        ["βαριόνταν", "μάλωναν", "Los chicos se aburrían, *βαριόνταν*. *Μάλωναν* es «se peleaban»."],
        ["έτρωγε", "μιλούσε", "La abuela se apenaba porque nadie comía, *έτρωγε*. *Μιλούσε* es «hablaba»."],
        ["μικρός", "ξάδελφος", "El que lo imita es el más chico, *μικρός*. *Ξάδελφος* es primo."],
        ["σπίτι", "χωριό", "Se juntan en la casa, *σπίτι*. *Χωριό* es pueblo."],
        ["μουσική", "διάθεση", "Depende de la música, *μουσική*. *Διάθεση* son las ganas."],
        ["έφερε", "έκοψε", "La abuela trajo el postre, *έφερε*. *Έκοψε* es «cortó»."]
      ],
      piezas: [
        ["συναντιόμαστε", ["συναντιόμασταν", "*Συναντιόμασταν* es «nos juntábamos». Lo siguen haciendo."], ["συναντιούνται", "*Συναντιούνται* es «se juntan ellos». El que cuenta también va."]],
        ["δεν είχε κανένας", ["δεν έχει κανένας", "*Έχει* es «tiene». Fue el domingo pasado: *είχε*."], ["δεν είχε κανέναν", "*Κανέναν* sería «no tenía a nadie». Acá nadie tenía ganas: *κανένας*."]],
        ["παραπονιόταν", ["παραπονιόμουν", "*Παραπονιόμουν* es «me quejaba yo». El que se quejaba es el tío."], ["παραπονιόνταν", "*Παραπονιόνταν* es «se quejaban». Es el tío solo."]],
        ["τον λυπήθηκε", ["τον λυπήθηκα", "*Λυπήθηκα* es «me dio lástima» a mí. La que se apiadó es la abuela."], ["τη λυπήθηκε", "*Τη* es «ella». El que bailaba mal es el abuelo: *τον*."]],
        ["να τον μιμείται", ["να τον μιμούνται", "*Μιμούνται* es «lo imitan» varios. Imita el chico solo."], ["να με μιμείται", "*Με* es «a mí». Imita al abuelo: *τον*."]],
        ["δεν βαρέθηκε", ["δεν βαρέθηκα", "*Βαρέθηκα* es «me aburrí». Habla de todos con *κανένας*: *βαρέθηκε*."], ["δεν βαριόταν", "*Βαριόταν* es «se estaba aburriendo», seguido. Lo cuenta de una vez: desde ahí, nadie."]]
      ]
    },
    27: {
      cambios: [
        ["τρία", "δύο", "Crió tres hijos, *τρία*, no dos."],
        ["Πέρσι", "Φέτος", "Fue el año pasado, *πέρσι*. *Φέτος* es este año."],
        ["ιστορία", "φιλοσοφία", "Estudia historia, *ιστορία*, no filosofía."],
        ["πέντε", "τέσσερα", "Ya aprobó cinco materias, *πέντε*, no cuatro."],
        ["μιλάνε", "γελάνε", "Dejan de hablar, *μιλάνε*. *Γελάνε* es «se ríen»."],
        ["βιβλίο", "κεφάλαιο", "No leyó el libro, *βιβλίο*. *Κεφάλαιο* es el capítulo."]
      ],
      piezas: [
        ["έχει δουλέψει", ["είχε δουλέψει", "*Είχε δουλέψει* es «había trabajado». Cuenta lo que ella lleva hecho: *έχει*."], ["έχω δουλέψει", "*Έχω* es «yo he». Se habla de la señora Eleni."]],
        ["δεν είχε πάει", ["δεν έχει πάει", "*Δεν έχει πάει* sería que todavía no fue. Ahora ya va: *είχε*."], ["δεν είχα πάει", "*Είχα* es «yo había». No habla ella."]],
        ["έδωσε", ["έδωσα", "*Έδωσα* es «di yo». La que rindió es ella: *έδωσε*."], ["δίνει", "*Δίνει* es «rinde», ahora. Eso fue el año pasado."]],
        ["νόμιζαν ότι", ["νόμιζε ότι", "*Νόμιζε* es «creía» uno. Los que creían son los estudiantes."], ["νόμιζα ότι", "*Νόμιζα* es «yo creía». Lo creían ellos."]],
        ["κάθισε δίπλα τους", ["κάθισε δίπλα του", "*Του* es «de él». Se sienta junto a varios: *τους*."], ["κάθισαν δίπλα τους", "*Κάθισαν* es «se sentaron». Se sienta ella sola."]],
        ["έχω διαβάσει", ["έχει διαβάσει", "*Έχει* es «ha» otra persona. Habla de sí misma: *έχω*."], ["είχα διαβάσει", "*Είχα διαβάσει* es «había leído», antes de otra cosa. Dice que hasta hoy no lo leyó."]]
      ]
    },
    28: {
      cambios: [
        ["συμφώνησαν", "γέλασαν", "Todos estuvieron de acuerdo, *συμφώνησαν*. *Γέλασαν* es «se rieron»."],
        ["κάπνισμα", "παρκάρισμα", "Prohíben fumar, *κάπνισμα*. *Παρκάρισμα* es estacionar."],
        ["ποδήλατα", "καρότσια", "No dejan las bicicletas, *ποδήλατα*. *Καρότσια* son cochecitos."],
        ["προβλήματα", "έξοδα", "Antes se charlaban los problemas, *προβλήματα*. *Έξοδα* son gastos."],
        ["Ιανουαρίου", "Φεβρουαρίου", "La reunión fue en enero, *Ιανουαρίου*, no en febrero."],
        ["διαβάζουν", "κοιτάζουν", "Los vecinos solo leen, *διαβάζουν*. *Κοιτάζουν* es «miran»."]
      ],
      piezas: [
        ["υπάρχουν πολλές", ["υπήρχαν πολλές", "*Υπήρχαν* es «había». Los carteles están ahora."], ["υπάρχουν λίγες", "*Λίγες* es «pocas». Se queja de que son muchas."]],
        ["Δεν επιτρέπονται", ["Δεν επιτρέπεται", "*Επιτρέπεται* es para una sola cosa. Las bicicletas son varias."], ["Δεν επιτρέπουν", "*Δεν επιτρέπουν* es «no dejan» ellos. El cartel dice «no se permiten»."]],
        ["γράφονται", ["γράφεται", "*Γράφεται* es para uno solo. Se habla de los carteles."], ["γράφτηκαν", "*Γράφτηκαν* es «fueron escritos» una vez. Siguen apareciendo."]],
        ["δεν χρειάζονταν", ["δεν χρειάζονται", "*Χρειάζονται* es «se necesitan», hoy. Habla de antes."], ["δεν χρειαζόταν", "*Χρειαζόταν* es para una sola cosa. Las reglas son varias."]],
        ["παίρνονταν", ["παίρνονται", "*Παίρνονται* es «se toman», hoy. Así era antes: *παίρνονταν*."], ["πάρθηκαν", "*Πάρθηκαν* es «se tomaron» una vez. Era la costumbre."]],
        ["πρότεινα", ["πρότεινε", "*Πρότεινε* es «propuso» otro. La propuesta es del que habla."], ["προτείνω", "*Προτείνω* es «propongo», ahora. Lo cuenta de la reunión de enero: *πρότεινα*."]]
      ]
    },
    29: {
      cambios: [
        ["παλιά", "απλή", "La idea era muy vieja, *παλιά*. *Απλή* es «sencilla»."],
        ["κοντά", "δίπλα", "Dice «cerca», *κοντά*. *Δίπλα* es «al lado»."],
        ["Χρησιμοποιήθηκαν", "Αγοράστηκαν", "Las máquinas se usaron. *Αγοράστηκαν* es «se compraron»."],
        ["άνθρωποι", "εργάτες", "Trabajaron miles de personas, *άνθρωποι*. *Εργάτες* son obreros."],
        ["μεγάλα", "καινούργια", "Los que no entran son los barcos grandes, *μεγάλα*, no los nuevos."],
        ["τουριστών", "ψαράδων", "Son las lanchas de los turistas, no de los pescadores, *ψαράδων*."]
      ],
      piezas: [
        ["να περνάνε", ["να περάσουν", "*Να περάσουν* es pasar una vez. La idea es que pasen siempre: *περνάνε*."], ["να περνάει", "*Να περνάει* es para uno solo. Son *τα πλοία*."]],
        ["σταμάτησαν", ["σταμάτησε", "*Σταμάτησε* es para una sola cosa. Pararon las obras, *τα έργα*."], ["σταματούσαν", "*Σταματούσαν* es «paraban» a cada rato. Pararon una vez."]],
        ["κατασκευάστηκε", ["κατασκευάστηκαν", "Eso es «fueron construidos», varios. El canal es uno."], ["κατασκευαζόταν", "*Κατασκευαζόταν* es «se estaba construyendo». Cuenta la obra entera, terminada."]],
        ["δούλεψαν", ["δούλευαν", "*Δούλευαν* es «estaban trabajando» o «trabajaban» seguido. Cuenta la obra como algo cerrado."], ["δουλέψαμε", "*Δουλέψαμε* es «trabajamos». El que cuenta no estuvo."]],
        ["δεν χωράνε", ["δεν χωράει", "*Δεν χωράει* es para uno. Son los barcos grandes."], ["δεν χωρούσαν", "*Χωρούσαν* es «entraban», antes. Habla de hoy."]],
        ["επισκευάστηκε", ["επισκευάστηκαν", "Eso es «fueron reparados». Se arregló el canal, uno."], ["επισκευαζόταν", "*Επισκευαζόταν* es «se estaba arreglando». Ya lo arreglaron."]]
      ]
    },
    30: {
      cambios: [
        ["ψυγείο", "ντουλάπι", "Lo atado es la heladera, *ψυγείο*. *Ντουλάπι* es la alacena."],
        ["βρύση", "σόμπα", "Hay que golpear la canilla, *βρύση*. *Σόμπα* es la estufa."],
        ["χέρια", "εργαλεία", "Lo hizo con las manos, *χέρια*. *Εργαλεία* son herramientas."],
        ["τραγουδώντας", "σφυρίζοντας", "Trabaja cantando, *τραγουδώντας*. *Σφυρίζοντας* es silbando."],
        ["γυναίκα", "κόρη", "La que llama es la esposa, *γυναίκα*. *Κόρη* es la hija."],
        ["μέσα", "πίσω", "El técnico miró adentro, *μέσα*. *Πίσω* es atrás."]
      ],
      piezas: [
        ["όλα δουλεύουν", ["όλα δούλευαν", "*Δούλευαν* es «andaban», antes. Siguen andando."], ["όλοι δουλεύουν", "*Όλοι* es «todos» de personas. Lo que anda son las cosas: *όλα*."]],
        ["χτυπώντας την", ["χτυπώντας τον", "*Τον* sería a un varón, o algo masculino. *Η βρύση* lleva *την*."], ["χτυπώντας τα", "*Τα* es «las», varias. Golpea una canilla."]],
        ["τα έχει όλα", ["τα είχε όλα", "*Είχε* es «había». Las cosas siguen así: *έχει*."], ["το έχει όλο", "*Το έχει όλο* sería «lo tiene entero», una cosa. Habla de todo lo de la casa."]],
        ["έμεινε με", ["έμεινα με", "*Έμεινα* es «me quedé yo». El de la boca abierta es el técnico."], ["έμενε με", "*Έμενε* es «se quedaba» un largo rato o seguido. Fue la reacción: *έμεινε*."]],
        ["Ποιος το έχει", ["Ποιος τα έχει", "*Τα* es para varias cosas. Pregunta por el lavarropas: *το*."], ["Ποιος το είχε", "*Είχε* es «había». El arreglo está a la vista: *έχει*."]],
        ["δεν θα μπορούσα", ["δεν θα μπορούσε", "*Μπορούσε* es de otra persona. El técnico habla de sí."], ["δεν θα μπορέσω", "*Δεν θα μπορέσω* es «no voy a poder». Dice «no podría»."]]
      ]
    },
    31: {
      cambios: [
        ["Σύρο", "Νάξο", "La casa sería en Siros, *Σύρο*, no en Naxos."],
        ["τίποτα", "πολλά", "La madre no gastaría nada, *τίποτα*. *Πολλά* es «mucho»."],
        ["γρήγορο", "ακριβό", "El auto que quiere es rápido, *γρήγορο*. *Ακριβό* es caro."],
        ["αδελφός", "θείος", "El del auto es el hermano, *αδελφός*. *Θείος* es tío."],
        ["μία", "μισή", "Se pelearon una hora, *μία*. *Μισή* sería media."],
        ["πλούσιοι", "τρελοί", "Los vecinos creerían que son ricos, *πλούσιοι*, no locos."]
      ],
      piezas: [
        ["θα αγοράσουμε", ["θα αγοράζαμε", "*Θα αγοράζαμε* es «compraríamos». La madre lo dice como algo posible: *αγοράσουμε*."], ["θα αγοράσουν", "*Θα αγοράσουν* es «van a comprar ellos». Es la familia que habla."]],
        ["Αν ήμουν", ["Αν ήσουν", "*Αν ήσουν* es «si fueras vos». El padre se pone él en el lugar: *ήμουν*."], ["Αν ήμασταν", "*Ήμασταν* es «fuéramos». Habla solo de sí."]],
        ["δεν θα ξόδευα", ["δεν θα ξόδευε", "*Ξόδευε* es de otra persona. «Yo no gastaría»: *ξόδευα*."], ["δεν θα ξοδέψω", "*Δεν θα ξοδέψω* es «no voy a gastar». Está imaginando: «no gastaría»."]],
        ["Αν μας άκουγαν", ["Αν σας άκουγαν", "*Σας* es «a ustedes». El que cuenta es de la familia: *μας*."], ["Αν μας άκουσαν", "*Αν μας άκουσαν* es «si nos oyeron» de verdad. Acá imagina: *άκουγαν*."]],
        ["το είχε αγοράσει", ["το έχει αγοράσει", "*Έχει* es «ha». Cuenta lo que pasó aquel día: *είχε*."], ["τα είχε αγοράσει", "*Τα* es «los», varios. El billete es uno: *το*."]],
        ["θα είχαμε χωρίσει", ["θα είχατε χωρίσει", "*Είχατε* es «ustedes». La abuela se incluye: *είχαμε*."], ["θα είχαν χωρίσει", "*Είχαν* es «ellos». Les habla a los suyos y se cuenta."]]
      ]
    },
    32: {
      cambios: [
        ["ωραία", "καλά", "Lo elogia: toca muy lindo, *ωραία*. *Καλά* es «bien»."],
        ["έντεκα", "δέκα", "Le pide parar a las once, *έντεκα*, no a las diez."],
        ["ξυπνάει", "κλαίει", "El bebé se despierta, *ξυπνάει*. *Κλαίει* es «llora»."],
        ["απόγευμα", "πρωί", "Le propone tocar a la tarde, *απόγευμα*. *Πρωί* es la mañana."],
        ["δεύτερο", "τέταρτο", "Vive en el segundo piso, *δεύτερο*, no en el cuarto."],
        ["Μπαχ", "Μότσαρτ", "Al bebé le gusta Bach, *Μπαχ*, no Mozart."]
      ],
      piezas: [
        ["θα ήθελα", ["θα ήθελε", "*Θα ήθελε* es «querría» otra persona. La nota la firma el que pide: *ήθελα*."], ["θα θέλαμε", "*Θα θέλαμε* es «querríamos». Acá escribe en singular."]],
        ["θα μπορούσατε", ["θα μπορούσαμε", "*Μπορούσαμε* es «podríamos nosotros». El pedido es para él: *μπορούσατε*."], ["θα μπορούσαν", "*Θα μπορούσαν* es «podrían ellos». Le habla al vecino de usted."]],
        ["που σας ενοχλώ", ["που σας ενοχλεί", "*Ενοχλεί* es «molesta» otra cosa. Se disculpa por sí: *ενοχλώ*."], ["που σε ενοχλώ", "*Σε* es de vos. La nota lo trata de usted: *σας*."]],
        ["θα σας ακούγαμε", ["θα σας ακούσουμε", "*Θα σας ακούσουμε* es «lo vamos a escuchar». Es una sugerencia: «escucharíamos»."], ["θα μας ακούγατε", "*Θα μας ακούγατε* es al revés: «nos escucharían ustedes»."]],
        ["να έπαιζα", ["να έπαιζε", "*Έπαιζε* es de otra persona. Desea tocar el que escribe: *έπαιζα*."], ["να παίξω", "*Να παίξω* es «tocar» de verdad, o «déjeme tocar». Es un deseo imposible: *έπαιζα*."]],
        ["του αρέσει", ["της αρέσει", "*Της* es «a ella». El bebé, *το μωρό*, lleva *του*."], ["του αρέσουν", "*Αρέσουν* es para varias cosas. Le gusta Bach, uno."]]
      ]
    },
    33: {
      cambios: [
        ["Τη Δευτέρα", "Την Πέμπτη", "La abuela lo contó el lunes, *Δευτέρα*. *Πέμπτη* es jueves."],
        ["βράδυ", "πρωί", "Tosió a la noche, *βράδυ*. *Πρωί* es la mañana."],
        ["αμέσως", "σήμερα", "Que vaya enseguida, *αμέσως*. *Σήμερα* es hoy."],
        ["απόγευμα", "μεσημέρι", "La abuela llamó a la tarde, *απόγευμα*, no al mediodía."],
        ["τηλέφωνό", "κινητό", "Sonó el teléfono, *τηλέφωνό*. *Κινητό* es el celular."],
        ["φάω", "πιω", "Le dice que coma algo, *φάω*. *Πιω* es «tome», de beber."]
      ],
      piezas: [
        ["μού είπε ότι", ["σου είπε ότι", "*Σου* es «a vos». La abuela se lo dice al que cuenta: *μου*."], ["μου είπαν ότι", "*Είπαν* es «dijeron». Habló la abuela sola."]],
        ["της ανέφερα", ["του ανέφερα", "*Του* es «a él». Llamó a la tía: *της*."], ["της ανέφερε", "*Ανέφερε* es «mencionó» otro. Lo contó el que habla: *ανέφερα*."]],
        ["προειδοποίησε", ["προειδοποίησα", "*Προειδοποίησα* es «avisé yo». Avisó la tía: *προειδοποίησε*."], ["προειδοποίησαν", "*Προειδοποίησαν* es «avisaron». Avisó una sola persona."]],
        ["τον ρώτησαν", ["τη ρώτησαν", "*Τη* es «a ella». Le preguntan al primo: *τον*."], ["τον ρώτησα", "*Ρώτησα* es «pregunté yo». Preguntan en el hospital."]],
        ["δεν ήξερε", ["δεν ήξερα", "*Ήξερα* es «yo sabía». El que admite no saber es el primo."], ["δεν ήξεραν", "*Ήξεραν* es «sabían ellos». Habla de uno."]],
        ["την έψαχναν", ["τον έψαχναν", "*Τον* es un varón. Buscaban a la abuela: *την*."], ["την έψαχνε", "*Έψαχνε* es «buscaba» uno. La buscaban todos."]]
      ]
    },
    34: {
      cambios: [
        ["κτιρίου", "χώρου", "Habla del tamaño del edificio, *κτιρίου*. *Χώρου* es del lugar, del espacio."],
        ["κυβέρνηση", "εφημερίδα", "La carta fue al gobierno, *κυβέρνηση*, no al diario."],
        ["σαφής", "απλή", "Dicen que la solución es clara, *σαφής*. *Απλή* es «sencilla»."],
        ["μήνα", "χρόνου", "Se sabrá a fin de mes, *μήνα*. *Χρόνου* es del año."],
        ["μαθητές", "φοιτητές", "Los que cuidan son alumnos de escuela, *μαθητές*, no universitarios."],
        ["δύο", "τρεις", "Cada uno hace dos horas, *δύο*, no tres."]
      ],
      piezas: [
        ["να κλείσει", ["να κλείνει", "*Να κλείνει* es cerrar a cada rato. Peligra cerrar de una vez: *κλείσει*."], ["να κλείσουν", "*Να κλείσουν* es para varios. La biblioteca es una."]],
        ["των βιβλίων", ["του βιβλίου", "*Του βιβλίου* es «del libro», uno. Cuenta cuántos libros hay."], ["τα βιβλία", "*Τα βιβλία* es «los libros», sin «de». Dice «el número de los libros»."]],
        ["πρέπει να πληρώνει", ["πρέπει να πληρώσει", "*Να πληρώσει* es pagar una vez. Los sueldos son cada mes: *πληρώνει*."], ["πρέπει να πληρώνουν", "*Να πληρώνουν* es para varios. Paga *το κράτος*, uno."]],
        ["θα ανακοινωθεί", ["θα ανακοινωθούν", "*Θα ανακοινωθούν* es para varias cosas. La decisión es una."], ["ανακοινώθηκε", "*Ανακοινώθηκε* es «se anunció». Todavía no pasó."]],
        ["ο καθένας", ["η καθεμία", "*Η καθεμία* es «cada una», solo mujeres. Hay chicos y abuelos."], ["τον καθένα", "*Τον καθένα* es «a cada uno». Son ellos los que hacen el turno: *ο*."]],
        ["να μας ακούσουν", ["να σας ακούσουν", "*Σας* es «a ustedes». Quieren que los escuchen a ellos: *μας*."], ["να μας ακούσει", "*Να ακούσει* es «que escuche» uno. Esperan que oigan varios."]]
      ]
    },
    35: {
      cambios: [
        ["Αθήνα", "Πελοπόννησο", "Dice que Hidra está cerca de Atenas, *Αθήνα*, no del Peloponeso."],
        ["εύκολη", "φτηνή", "La vida no siempre es fácil, *εύκολη*. *Φτηνή* es barata."],
        ["κανόνας", "νόμος", "No quieren que cambie la regla, *κανόνας*. *Νόμος* es la ley."],
        ["καθαρός", "δροσερός", "El aire es limpio, *καθαρός*. *Δροσερός* es fresco."],
        ["θάλασσα", "καμπάνα", "Se oye el mar, *θάλασσα*. *Καμπάνα* es la campana."],
        ["ηρεμία", "ομορφιά", "Cuesta cuidar la calma, *ηρεμία*. *Ομορφιά* es la belleza."]
      ],
      piezas: [
        ["δεν κυκλοφορούν", ["δεν κυκλοφορεί", "*Δεν κυκλοφορεί* es para uno. Son los autos, varios."], ["δεν κυκλοφορούσαν", "*Κυκλοφορούσαν* es «circulaban». Habla de hoy."]],
        ["Απαγορεύονται", ["Απαγορεύεται", "*Απαγορεύεται* es para una sola cosa. Se habla de los autos."], ["Απαγορεύτηκαν", "*Απαγορεύτηκαν* es «se prohibieron» un día. Dice cómo es ahora."]],
        ["φορτώνονται", ["φορτώνεται", "*Φορτώνεται* es para una. Son las valijas."], ["φορτώνουν", "*Φορτώνουν* es «cargan» ellos algo. Las valijas «se cargan»."]],
        ["ανεβαίνουν", ["ανεβαίνει", "*Ανεβαίνει* es «sube» uno. Suben los visitantes."], ["ανεβαίνουμε", "*Ανεβαίνουμε* es «subimos». El que cuenta no es un visitante."]],
        ["να αλλάξει", ["να αλλάζει", "*Να αλλάζει* es cambiar a cada rato. No quieren el cambio: *αλλάξει*."], ["να αλλάξουν", "*Να αλλάξουν* es para varias cosas. La regla es una."]],
        ["προστατεύεται", ["προστατεύονται", "*Προστατεύονται* es para varias cosas. Se cuida una: la calma."], ["προστατευόταν", "*Προστατευόταν* es «se protegía». Habla de ahora."]]
      ]
    },
    36: {
      cambios: [
        ["παλιός", "καλός", "El padre fue carpintero hace años, *παλιός*. *Καλός* es «bueno»."],
        ["εταιρεία", "τράπεζα", "Cerró la empresa, *εταιρεία*. *Τράπεζα* es un banco."],
        ["δασκάλα", "νοσοκόμα", "Después pide una maestra, *δασκάλα*, no una enfermera."],
        ["ξενοδοχείο", "σχολείο", "Luego pide un hotel, *ξενοδοχείο*. *Σχολείο* es una escuela."],
        ["ιστοσελίδα", "μαγαζί", "Tiene página web, *ιστοσελίδα*. *Μαγαζί* es un local."],
        ["δύο", "τρεις", "Son dos socios, *δύο*, no tres."]
      ],
      piezas: [
        ["Όταν έκλεισε", ["Όταν έκλεινε", "*Όταν έκλεινε* es «mientras estaba cerrando». Quedó sin trabajo después del cierre."], ["Όταν κλείσει", "*Όταν κλείσει* es «cuando cierre», en el futuro. Ya cerró."]],
        ["έμεινε άνεργη", ["έμεινα άνεργη", "*Έμεινα* es «quedé yo». Se habla de Fotiní."], ["έμενε άνεργη", "*Έμενε* es «seguía» un tiempo. Cuenta el momento en que quedó sin trabajo."]],
        ["Το ξεκλείδωσε", ["Τα ξεκλείδωσε", "*Τα* es para varias cosas. Abrió una sola: el taller, *το εργαστήριο*."], ["Το ξεκλείδωσα", "*Ξεκλείδωσα* es «abrí yo». Abrió ella: *ξεκλείδωσε*."]],
        ["της ζήτησε", ["του ζήτησε", "*Του* es «a él». Le piden a Fotiní: *της*."], ["της ζήτησαν", "*Ζήτησαν* es «pidieron». Primero pide una vecina sola."]],
        ["της δουλειάς της", ["της δουλειάς του", "*Του* es «de él». Es el trabajo de ella: *της*."], ["της δουλειάς σου", "*Σου* es «tu». No le habla a ella."]],
        ["χρωστάει", ["χρωστάω", "*Χρωστάω* es «debo yo». La que debe todo es ella."], ["χρωστούσε", "*Χρωστούσε* es «debía». Lo dice de hoy."]]
      ]
    },
    37: {
      cambios: [
        ["βιβλίο", "περιοδικό", "A él le gustó el libro, *βιβλίο*. *Περιοδικό* es una revista."],
        ["μουσική", "γυμναστική", "Peleaban por la música, *μουσική*, no por la gimnasia."],
        ["Στοκχόλμη", "Γενεύη", "El trabajo está en Estocolmo, *Στοκχόλμη*, no en Ginebra, *Γενεύη*."],
        ["θύμωσα", "μάλωσα", "Al principio se enojó, *θύμωσα*. *Μάλωσα* es «me peleé»."],
        ["βράδυ", "πρωί", "Hablan cada noche, *βράδυ*. *Πρωί* es la mañana."],
        ["συνάντησε", "θυμήθηκε", "Cuentan a quién vieron, *συνάντησε*. *Θυμήθηκε* es «recordó»."]
      ],
      piezas: [
        ["Εμένα μου άρεσε", ["Εσένα σου άρεσε", "Eso es «a vos te gustó». Habla de lo que le pasó: *εμένα μου*."], ["Εμάς μας άρεσε", "Eso es «a nosotros». La risa le gustó a quien cuenta."]],
        ["εκείνου του άρεσε", ["εκείνης της άρεσε", "Eso es «a ella». El que mira el libro es Nikos: *εκείνου*."], ["εκείνου του άρεσαν", "*Άρεσαν* es para varias cosas. Le gustó un libro."]],
        ["τσακωνόμασταν", ["τσακώνονταν", "*Τσακώνονταν* es «se peleaban ellos». El que cuenta es uno de los dos."], ["τσακωνόμαστε", "*Τσακωνόμαστε* es «nos peleamos», hoy. Habla de esos dos años."]],
        ["με τον εαυτό μου", ["με τον εαυτό του", "Eso es «consigo mismo», él. El enojo es de quien cuenta: *μου*."], ["με τον εαυτό σου", "Eso es «con vos mismo». Habla de sí."]],
        ["εκείνος μου λείπει", ["εκείνη μου λείπει", "*Εκείνη* es «ella». Extraña a Nikos: *εκείνος*."], ["εκείνος μου λέει", "*Μου λέει* es «me dice». Lo que pasa es que lo extraña: *λείπει*."]],
        ["Δεν του το έχω πει", ["Δεν της το έχω πει", "*Της* es «a ella». El que no sabe es Nikos: *του*."], ["Δεν του το είχα πει", "*Είχα πει* es «había dicho». Todavía no lo sabe: *έχω*."]]
      ]
    },
    38: {
      cambios: [
        ["εκκλησία", "πλατεία", "Vuelven de la iglesia, *εκκλησία*. *Πλατεία* es la plaza."],
        ["τραπέζι", "τζάκι", "Se sientan alrededor de la mesa, *τραπέζι*. *Τζάκι* es el hogar a leña."],
        ["γαμπρό", "γιο", "Le ganó al yerno, *γαμπρό*. *Γιο* es el hijo."],
        ["Κάθε Πάσχα", "Κάθε φορά", "Gana cada Pascua, *Πάσχα*. *Κάθε φορά* es «cada vez»."],
        ["νονό", "παππού", "Hasta al padrino, *νονό*, no al abuelo."],
        ["έπεσε", "γλίστρησε", "El huevo se le cayó, *έπεσε*. *Γλίστρησε* es «se resbaló»."]
      ],
      piezas: [
        ["αφού γυρίσαμε", ["αφού γυρίσατε", "*Γυρίσατε* es «volvieron ustedes». El que cuenta también fue."], ["αφού γύρισαν", "*Γύρισαν* es «volvieron ellos». Es «volvimos»: *γυρίσαμε*."]],
        ["καθίσαμε", ["καθίσανε", "*Καθίσανε* es «se sentaron ellos». El que cuenta está en la mesa."], ["καθόμασταν", "*Καθόμασταν* es «estábamos sentados». Cuenta el momento de sentarse."]],
        ["του άλλου", ["της άλλης", "*Της άλλης* es «de la otra», solo mujer. La regla vale para cualquiera."], ["των άλλων", "*Των άλλων* es «de los otros». Se juega de a dos."]],
        ["το δικό του", ["το δικό της", "*Της* es «de ella». La regla habla de *όποιος*, que lleva *του*."], ["το δικό σου", "*Σου* es «el tuyo». No le habla a nadie en particular."]],
        ["τα καταφέρνεις", ["τα καταφέρνει", "*Καταφέρνει* es «lo logra» otra persona. Le preguntan a la abuela de vos."], ["τα καταφέραμε", "*Τα καταφέραμε* es «lo logramos». La que gana es la abuela."]],
        ["μας ευχήθηκε", ["σας ευχήθηκε", "*Σας* es «a ustedes». El que cuenta recibe el deseo: *μας*."], ["μου ευχήθηκε", "*Μου* es «a mí» solo. Les desea a todos."]]
      ]
    },
    40: {
      cambios: [
        ["λεωφορεία", "φορτηγά", "Se desvían los colectivos, *λεωφορεία*. *Φορτηγά* son camiones."],
        ["παραλίας", "αγοράς", "Van a pasar por la costanera, *παραλίας*. *Αγοράς* es del mercado."],
        ["δύο", "τρεις", "La oficina atiende hasta las dos, *δύο*, no hasta las tres."],
        ["κράτος", "υπουργείο", "Paga el Estado, *κράτος*. *Υπουργείο* es un ministerio."],
        ["καταστήματα", "γραφεία", "Son los empleados de los comercios, *καταστήματα*. *Γραφεία* son oficinas."],
        ["χέρι", "μολύβι", "Lo escribió a mano, *χέρι*. *Μολύβι* es lápiz."]
      ],
      piezas: [
        ["θα μείνει", ["θα μένει", "*Θα μένει* es «va a estar quedando», seguido. Es un período con fin: *μείνει*."], ["θα μείνουν", "*Θα μείνουν* es para varias cosas. La plaza es una."]],
        ["θα περνούν", ["θα περάσουν", "*Θα περάσουν* es pasar una vez. Van a pasar todos los días: *περνούν*."], ["θα περνά", "*Θα περνά* es para uno solo. Son los colectivos."]],
        ["το οποίο λειτουργεί", ["ο οποίος λειτουργεί", "*Ο οποίος* señalaría al intendente. Lo que atiende es la oficina, *το γραφείο*."], ["η οποία λειτουργεί", "*Η οποία* pide una palabra con *η*. *Γραφείο* lleva *το*."]],
        ["του οποίου", ["της οποίας", "*Της οποίας* pide una palabra con *η*. Se refiere a *το έργο*."], ["των οποίων", "*Των οποίων* es para varias cosas. La obra es una."]],
        ["δεν έχουν λόγο", ["δεν έχει λόγο", "*Δεν έχει* es de uno. Son varios empleados."], ["δεν είχαν λόγο", "*Είχαν* es «tenían». El aviso habla de ahora."]],
        ["Ποιας χρονιάς", ["Ποια χρονιά", "*Ποια χρονιά* es «¿qué año?» a secas. Acá completa la fecha: «¿de qué año?»."], ["Ποιες χρονιές", "*Ποιες χρονιές* es «qué años». Pregunta por uno."]]
      ]
    },
    41: {
      cambios: [
        ["δουλεύουν", "λείπουν", "A esa hora muchos trabajan, *δουλεύουν*. *Λείπουν* es «no están»."],
        ["τουρίστες", "φοιτητές", "Los que no conocen la regla son los turistas, no los estudiantes."],
        ["συνήθεια", "παράδοση", "Ella dice que no es solo costumbre, *συνήθεια*. *Παράδοση* es tradición."],
        ["ζέστη", "υγρασία", "Habla del calor, *ζέστη*. *Υγρασία* es la humedad."],
        ["αντίθετη", "διαφορετική", "Ella opina lo contrario, *αντίθετη*. *Διαφορετική* es «distinta»."],
        ["έξι", "επτά", "Van a seguir a las seis, *έξι*, no a las siete."]
      ],
      piezas: [
        ["υποστηρίζει ότι", ["υποστηρίζουν ότι", "*Υποστηρίζουν* es «sostienen». Lo dice Thanasis solo."], ["υποστήριζε ότι", "*Υποστήριζε* es «sostenía». Cuenta su opinión de ahora."]],
        ["δεν τον ξέρουν", ["δεν τον ξέρει", "*Δεν ξέρει* es de uno. Los que no saben son los turistas."], ["δεν την ξέρουν", "*Την* pide una palabra con *η*. Habla de *ο κανόνας*: *τον*."]],
        ["Κατά τη γνώμη της", ["Κατά τη γνώμη του", "*Του* es «de él». Es la opinión de Eleni: *της*."], ["Κατά τη γνώμη μου", "*Μου* es «mi». El que cuenta no opina."]],
        ["κανείς δεν σκέφτεται", ["κανείς δεν σκεφτόταν", "*Σκεφτόταν* es «pensaba», antes. Lo dice en general."], ["κανείς δεν σκέφτηκε", "*Σκέφτηκε* es «pensó» una vez. Es algo que pasa siempre."]],
        ["κατέληξαν σε", ["κατέληξε σε", "*Κατέληξε* es de uno. Acuerdan los dos."], ["καταλήξαμε σε", "*Καταλήξαμε* es «llegamos». El que cuenta no discutía."]],
        ["θα συνεχίσουν", ["θα συνεχίζουν", "*Θα συνεχίζουν* es «van a seguir y seguir». Es retomar a una hora: *συνεχίσουν*."], ["θα συνεχίσει", "*Θα συνεχίσει* es de uno. Siguen los dos."]]
      ]
    },
    42: {
      cambios: [
        ["πρωί", "μεσημέρι", "La supuesta renuncia fue a la mañana, *πρωί*, no al mediodía."],
        ["άρθρα", "βίντεο", "Se habían publicado tres notas, *άρθρα*, no tres videos."],
        ["σχόλια", "μηνύματα", "Hubo decenas de comentarios, *σχόλια*. *Μηνύματα* son mensajes."],
        ["μικρά", "πλάγια", "Con letra chica, *μικρά*. *Πλάγια* es letra inclinada."],
        ["συντάκτης", "πολιτικός", "Lo dijo un redactor, *συντάκτης*, no un político."],
        ["τρέχει", "πετάει", "El rumor corre, *τρέχει*. *Πετάει* es «vuela»."]
      ],
      piezas: [
        ["να παραιτήθηκε", ["να παραιτήθηκαν", "*Παραιτήθηκαν* es de varios. Renuncia un ministro."], ["να παραιτηθεί", "*Να παραιτηθεί* sería que va a renunciar. Dicen que ya renunció."]],
        ["πριν επιβεβαιωθεί", ["πριν επιβεβαιωθούν", "*Επιβεβαιωθούν* es para varias cosas. La noticia es una."], ["πριν επιβεβαιώσει", "*Επιβεβαιώσει* es «que confirme» alguien. La noticia es la que «se confirma»."]],
        ["διέψευσε τη φήμη", ["διέψευσε τις φήμες", "*Τις φήμες* son «los rumores». Era uno."], ["διέδωσε τη φήμη", "*Διέδωσε* es «difundió». La oficina hace lo contrario: lo niega."]],
        ["είχαν δημοσιευτεί", ["έχουν δημοσιευτεί", "*Έχουν* es «han», hasta hoy. Cuenta hasta aquel momento: *είχαν*."], ["θα δημοσιευτούν", "*Θα δημοσιευτούν* es «se van a publicar». Ya habían salido."]],
        ["αναμένεται να γραφτεί", ["αναμένεται να γραφτούν", "*Γραφτούν* es para varias cosas. La corrección es una."], ["αναμενόταν να γραφτεί", "*Αναμενόταν* es «se esperaba». Todavía se espera."]],
        ["Όπως δήλωσε", ["Όπως δήλωσα", "*Δήλωσα* es «declaré yo». Lo dijo un redactor."], ["Όπως δήλωναν", "*Δήλωναν* es «declaraban» varios. Habló uno, una vez."]]
      ]
    },
    43: {
      cambios: [
        ["σαράντα", "τριάντα", "Bajó un cuarenta por ciento, *σαράντα*, no treinta."],
        ["δέκα", "πέντε", "El costo subió diez, *δέκα*, no cinco."],
        ["τρίτο", "τέταρτο", "La familia se queda un tercio, *τρίτο*. *Τέταρτο* es un cuarto."],
        ["έλλειμμα", "πρόβλημα", "La cuenta da déficit, *έλλειμμα*. *Πρόβλημα* es un problema."],
        ["ψωμί", "πιάτο", "Le puso aceite en el pan, *ψωμί*, no en el plato."],
        ["παππούς", "πατέρας", "Los plantó tu abuelo, *παππούς*, no tu padre."]
      ],
      piezas: [
        ["μάζεψε έξι", ["μάζεψα έξι", "*Μάζεψα* es «coseché yo». Cosechó el tío: *μάζεψε*."], ["μάζευε έξι", "*Μάζευε* es «cosechaba» siempre. Habla de un año: *μάζεψε*."]],
        ["μειώθηκε κατά", ["μειώθηκαν κατά", "*Μειώθηκαν* es para varias cosas. Bajó la producción."], ["μειωνόταν κατά", "*Μειωνόταν* es «venía bajando». Da el resultado del año."]],
        ["το κρατάει", ["τα κρατάει", "*Τα* es para varias cosas. Habla de una sola parte: *το ένα τρίτο*."], ["το κρατάνε", "*Κρατάνε* es «guardan». El sujeto es la familia, una."]],
        ["του απέδειξα", ["της απέδειξα", "*Της* es «a ella». Se lo demostró al tío: *του*."], ["του απέδειξε", "*Απέδειξε* es «demostró» otro. Lo demostró el que habla."]],
        ["με άκουσε", ["με άκουγε", "*Άκουγε* es «estaba escuchando». Cuenta que lo escuchó hasta el final."], ["σε άκουσε", "*Σε* es «a vos». Escuchó al que cuenta: *με*."]],
        ["τα φύτεψε", ["το φύτεψε", "*Το* es para uno. Son los árboles: *τα*."], ["τα φύτεψα", "*Φύτεψα* es «planté yo». Los plantó el abuelo."]]
      ]
    },
    44: {
      cambios: [
        ["αίτησή", "υπόθεσή", "Escribe por su solicitud, *αίτησή*. *Υπόθεσή* es su caso."],
        ["Μαρτίου", "Μαΐου", "Presentó todo en marzo, *Μαρτίου*, no en mayo."],
        ["έγκυρα", "γνήσια", "Le piden que sean válidos, *έγκυρα*. *Γνήσια* es «auténticos»."],
        ["12", "21", "Es la oficina doce, *δώδεκα*, no la veintiuno."],
        ["νόμο", "κανονισμό", "Cita la ley, *νόμο*. *Κανονισμό* es el reglamento."],
        ["θέμα", "αίτημα", "Pide que miren el asunto, *θέμα*. *Αίτημα* es un pedido."]
      ],
      piezas: [
        ["σας γράφω", ["σας έγραφα", "*Σας έγραφα* es «le escribía». Le está escribiendo ahora."], ["σου γράφω", "*Σου* es de vos. A un director se lo trata de usted: *σας*."]],
        ["κατέθεσα", ["κατέθεσε", "*Κατέθεσε* es «presentó» otro. Presentó el que firma."], ["καταθέτω", "*Καταθέτω* es «presento». Ya lo hizo en marzo."]],
        ["Μου ζητήθηκε", ["Σου ζητήθηκε", "*Σου* es «a vos». Se lo pidieron al que escribe: *μου*."], ["Μου ζητήθηκαν", "*Ζητήθηκαν* es para varias cosas. Le pidieron un certificado."]],
        ["για να την εκδώσει", ["για να τον εκδώσει", "*Τον* pide una palabra con *ο*. *Η βεβαίωση* lleva *την*."], ["για να την εκδώσουν", "*Εκδώσουν* es de varios. La que emite es la oficina."]],
        ["να εξετάσετε", ["να εξετάσουν", "*Να εξετάσουν* es «que miren ellos». Le habla al director."], ["να εξετάζετε", "*Να εξετάζετε* es mirar seguido. Pide que lo mire esta vez."]],
        ["να μου χορηγήσετε", ["να μας χορηγήσετε", "*Μας* es «a nosotros». Pide solo para sí."], ["να του χορηγήσετε", "*Του* es «a él». El que pide es el que escribe."]]
      ]
    },
    45: {
      cambios: [
        ["νωρίς", "το πρωί", "Empezó temprano, *από νωρίς*. *Από το πρωί* es «desde la mañana»."],
        ["σπίτι", "μπάνιο", "Limpió la casa, *σπίτι*, no solo el baño."],
        ["κρέας", "ψάρι", "Se quemó la carne, *κρέας*. *Ψάρι* es pescado."],
        ["μισή", "μία", "Llegaron media hora antes, *μισή*. *Μία* sería una hora."],
        ["ψυγείο", "ντουλάπι", "El padre abrió la heladera, *ψυγείο*, no la alacena."],
        ["ντομάτες", "πατάτες", "Encontró tomates, *ντομάτες*. *Πατάτες* son papas."]
      ],
      piezas: [
        ["έβαλα τα δυνατά μου", ["έβαλε τα δυνατά του", "Eso es que se esmeró él, otra persona. Habla de sí."], ["έβαζα τα δυνατά μου", "*Έβαζα* es «me esmeraba» siempre. Fue ese sábado."]],
        ["τα έκανα θάλασσα", ["τα έκανε θάλασσα", "*Έκανε* es de otra persona. El que metió la pata es el que cuenta."], ["τα κάναμε θάλασσα", "*Κάναμε* es «hicimos». Cocinaba solo."]],
        ["άρχισε να βρέχει", ["άρχιζε να βρέχει", "*Άρχιζε* es «estaba empezando». Cuenta que en ese momento largó."], ["θα αρχίσει να βρέχει", "Eso es «va a empezar a llover». Ya pasó."]],
        ["Η μητέρα της", ["Η μητέρα του", "*Του* es «de él». Es la madre de Anna: *της*."], ["Η μητέρα μου", "*Μου* es «mi». La que disimula es la suegra."]],
        ["μας έφτιαξε", ["μου έφτιαξε", "*Μου* es «a mí» solo. La tortilla es para todos: *μας*."], ["σας έφτιαξε", "*Σας* es «a ustedes». El que cuenta también comió."]],
        ["έφαγα πόρτα", ["έφαγε πόρτα", "*Έφαγε* es de otra persona. El suegro habla de sí."], ["έφαγες πόρτα", "*Έφαγες* es «te comiste». Habla de su primera vez."]]
      ]
    },
    46: {
      cambios: [
        ["επτά", "έξι", "Habían quedado a las siete, *επτά*, no a las seis."],
        ["αυτοκίνητο", "ποδήλατο", "Se le habrá roto el auto, *αυτοκίνητο*, no la bicicleta."],
        ["τρεις", "πέντε", "Los plantó tres veces, *τρεις*, no cinco."],
        ["Μία", "Μισή", "Los espera hace una hora, *μία*. *Μισή* sería media."],
        ["καφενείο", "μαγαζί", "Esperaba en el café, *καφενείο*. *Μαγαζί* es un negocio."],
        ["Νίκος", "Γιώργος", "El que cierra el asunto es Nikos, *Νίκος*, no Giorgos."]
      ],
      piezas: [
        ["Σιγά μην έρθει", ["Σιγά μην έρθω", "*Έρθω* es «yo venga». Duda de que venga Manolis."], ["Σιγά μην ήρθε", "Eso duda de que ya haya venido. Duda de que vaya a venir: *έρθει*."]],
        ["Μήπως έπαθε", ["Μήπως έπαθες", "*Έπαθες* es «te pasó». Pregunta por el que falta."], ["Μήπως έπαθαν", "*Έπαθαν* es «les pasó». Falta uno solo."]],
        ["Θα του χάλασε", ["Θα της χάλασε", "*Της* es «a ella». Hablan de Manolis: *του*."], ["Θα του χαλάσει", "*Θα του χαλάσει* es «se le va a romper». Supone que ya se rompió."]],
        ["μην τον κοροϊδεύεις", ["μην την κοροϊδεύεις", "*Την* es «la», una mujer. Es por Manolis: *τον*."], ["μην τον κοροϊδεύετε", "*Κοροϊδεύετε* es para varios. Se lo dice a uno."]],
        ["μας έχει στήσει", ["μας είχε στήσει", "*Είχε* es «había», antes de otra cosa. Cuenta las veces hasta hoy."], ["με έχει στήσει", "*Με* es «a mí». Los plantó al grupo: *μας*."]],
        ["σας περιμένω", ["σας περίμενα", "*Περίμενα* es «esperaba». Lo dice como algo que sigue: *περιμένω*."], ["σε περιμένω", "*Σε* es a uno solo. Les habla a los dos: *σας*."]]
      ]
    },
    47: {
      cambios: [
        ["Κατερίνα", "Ελένη", "La que sospecha de Aris es Katerina, *Κατερίνα*, no Eleni."],
        ["επτά", "οκτώ", "Fue entre las doce y las siete, *επτά*, no las ocho."],
        ["ποτήρι", "πιάτο", "Se rompió un vaso, *ποτήρι*. *Πιάτο* es un plato."],
        ["αργά", "νωρίς", "Quizá volvió tarde, *αργά*. *Νωρίς* es temprano."],
        ["συζητήσαμε", "ψάξαμε", "Por más que lo charlaron, *συζητήσαμε*. *Ψάξαμε* es «buscamos»."],
        ["μάθουν", "βρουν", "Algún día se van a enterar, *μάθουν*. *Βρουν* es «encuentren»."]
      ],
      piezas: [
        ["το έφαγε", ["το έφαγα", "*Έφαγα* es «comí yo». Habla de quien sea que lo comió."], ["τα έφαγε", "*Τα* es para varias cosas. El postre es uno: *το*."]],
        ["να μπήκε", ["να μπήκαν", "*Μπήκαν* es de varios. Habla de un solo culpable."], ["να μπαίνει", "*Να μπαίνει* es que entra seguido. Fue esa noche."]],
        ["δεν θα άγγιζε", ["δεν θα άγγιζα", "*Άγγιζα* es «yo tocaría». Se cuenta lo que dijo Aris de él."], ["δεν θα αγγίξει", "*Δεν θα αγγίξει* es «no va a tocar», a futuro. Habla de aquella noche."]],
        ["θα το είχε πετάξει", ["θα το έχει πετάξει", "*Θα το έχει* sería una suposición de hoy. Stelios la hizo entonces: *είχε*."], ["θα τα είχε πετάξει", "*Τα* es para varias cosas. Habla del postre: *το*."]],
        ["είτε το θέλω", ["είτε το θέλει", "*Θέλει* es «quiera» otra persona. Habla de sí: *θέλω*."], ["είτε το θέλουν", "*Θέλουν* es «quieran ellos». El que quiere o no es el que cuenta."]],
        ["δεν είπα", ["δεν είπε", "*Είπε* es «dijo» otro. El que se calló es el que cuenta."], ["δεν είπαν", "*Είπαν* es «dijeron». Calló uno solo."]]
      ]
    },
    48: {
      cambios: [
        ["Αθήνας", "Πάτρας", "El negocio está en Atenas, *Αθήνας*, no en Patras."],
        ["πρώτη", "τελευταία", "La dedicatoria está en la primera página, *πρώτη*, no en la última."],
        ["ξενιτιά", "εξορία", "*Ξενιτιά* es vivir lejos de la patria. *Εξορία* es el destierro, a la fuerza."],
        ["ημερομηνία", "σημείωση", "Al lado había una fecha, *ημερομηνία*. *Σημείωση* es una nota."],
        ["μυθιστόρημα", "διήγημα", "Lo lee como una novela, *μυθιστόρημα*. *Διήγημα* es un cuento."],
        ["ποιητής", "συγγραφέας", "Habla del poeta, *ποιητής*. *Συγγραφέας* es el escritor."]
      ],
      piezas: [
        ["να μην ξεχάσει", ["να μην ξεχάσεις", "*Να μην ξεχάσεις* es «que no te olvides». Habla de Marta: *ξεχάσει*."], ["να μην ξεχνάει", "*Να μην ξεχνάει* es «que no ande olvidando». La dedicatoria dice *ξεχάσει*."]],
        ["αν γύρισε", ["αν γύρισα", "*Γύρισα* es «volví yo». La duda es sobre Marta."], ["αν γυρίσει", "*Αν γυρίσει* es «si vuelve», a futuro. Pregunta si volvió."]],
        ["είχε υπογραμμίσει", ["έχει υπογραμμίσει", "*Έχει* es «ha». Lo hizo antes de que encontrara el libro: *είχε*."], ["είχα υπογραμμίσει", "*Είχα* es «yo había». Lo subrayó otra persona."]],
        ["προσπαθώ να φανταστώ", ["προσπαθεί να φανταστεί", "Eso es lo que intenta otra persona. Habla de sí."], ["προσπαθούσα να φανταστώ", "*Προσπαθούσα* es «intentaba». Lo sigue haciendo."]],
        ["δεν το δίνει", ["δεν το δίνουν", "*Δίνουν* es de varios. El que da o no es el poeta."], ["δεν του δίνει", "*Του* es «a él». Lo que da es el sentido: *το*."]],
        ["όσοι το κράτησαν", ["όσοι τα κράτησαν", "*Τα* es para varias cosas. Habla de un libro, *το βιβλίο*: *το*."], ["όσοι το κρατούσαν", "*Κρατούσαν* es «lo estaban teniendo». Cuenta a los que pasaron y ya lo soltaron."]]
      ]
    },
    49: {
      cambios: [
        ["γιατρός", "ερευνητής", "Lo presenta como médico, *γιατρός*. *Ερευνητής* es investigador."],
        ["απλό", "νέο", "La manera es sencilla, *απλό*. *Νέο* es nueva."],
        ["νωρίς", "εύκολα", "Detecta temprano, *νωρίς*. *Εύκολα* es «fácilmente»."],
        ["εργαστήριο", "νοσοκομείο", "Trabajaron en el laboratorio, *εργαστήριο*, no en el hospital."],
        ["θεωρία", "ιδέα", "La teoría era de él, *θεωρία*. *Ιδέα* es la idea."],
        ["διάγνωση", "εξέταση", "Dice «diagnóstico», *διάγνωση*. *Εξέταση* es un estudio médico."]
      ],
      piezas: [
        ["γεννήθηκε το", ["γεννήθηκα το", "*Γεννήθηκα* es «nací yo». Habla del médico."], ["γεννιέται το", "*Γεννιέται* es «nace». Cuenta la fecha como pasado."]],
        ["με τη γυναίκα του", ["με τη γυναίκα μου", "*Μου* es «mi». El locutor habla de otro: *του*."], ["με τις γυναίκες του", "*Τις γυναίκες* son varias. Se fue con Andrómaca."]],
        ["εκείνος πουλούσε", ["εκείνοι πουλούσαν", "Eso es «ellos vendían». Las alfombras las vendía él."], ["εκείνος πούλησε", "*Πούλησε* es «vendió» una vez. Era su trabajo de entonces."]],
        ["δούλεψαν μαζί", ["δούλευαν μαζί", "*Δούλευαν* es «estaban trabajando». Lo cuenta como una etapa entera."], ["δούλεψε μαζί", "*Δούλεψε* es de uno. Trabajaron los dos."]],
        ["τα δικά της", ["τα δικά του", "*Του* es «de él». Las muestras son de Andrómaca: *της*."], ["τα δικά μας", "*Μας* es «nuestras». El locutor no dio muestras."]],
        ["που έχει σώσει", ["που είχε σώσει", "*Είχε σώσει* es «había salvado», hasta un momento del pasado. Sigue salvando."], ["που έχουν σώσει", "*Έχουν* es de varios. Lo que salva es el diagnóstico."]]
      ]
    },
    50: {
      cambios: [
        ["έννοια", "ιστορία", "La charla trataba del concepto, *έννοια*. *Ιστορία* es la historia."],
        ["όρου", "θέματος", "Seguían en la definición del término, *όρου*. *Θέματος* es del tema."],
        ["πρόεδρος", "γραμματέας", "El que toma notas es el presidente, *πρόεδρος*, no el secretario."],
        ["περιοδικό", "βιβλίο", "Alguien leía una revista, *περιοδικό*. *Βιβλίο* es un libro."],
        ["φράσεις", "προτάσεις", "Resume en dos frases, *φράσεις*. *Προτάσεις* es «oraciones», y también «propuestas»."],
        ["ομιλία", "στιγμή", "Fue la mejor charla, *ομιλία*. *Στιγμή* es momento."]
      ],
      piezas: [
        ["θα είμαι σύντομος", ["θα είναι σύντομος", "*Θα είναι* es «va a ser» otro. Habla de sí: *είμαι*."], ["θα ήμουν σύντομος", "*Θα ήμουν* es «sería». Lo promete sin condiciones."]],
        ["ήμασταν ακόμα", ["ήταν ακόμα", "*Ήταν* es «estaban» ellos o «estaba» él. El que cuenta está en la sala."], ["ήσασταν ακόμα", "*Ήσασταν* es «ustedes estaban». No le habla a nadie."]],
        ["Κάποιος διάβαζε", ["Κάποιος διάβασε", "*Διάβασε* es «leyó» entero. Estaba leyendo mientras tanto."], ["Κάποιοι διάβαζαν", "Eso es «algunos leían». Era uno."]],
        ["σώπασε", ["σώπασα", "*Σώπασα* es «me callé yo». El que se calla es el orador."], ["σωπάσαμε", "*Σωπάσαμε* es «nos callamos». Habla del orador solo."]],
        ["να του αφαιρέσεις", ["να της αφαιρέσεις", "*Της* pide una palabra con *η*. Se refiere a *ο λόγος*."], ["να του αφαιρέσει", "*Αφαιρέσει* es «que quite» otro. Lo dice en general con «vos»."]],
        ["Τον χειροκροτήσαμε", ["Τον χειροκρότησαν", "*Χειροκρότησαν* es «aplaudieron ellos». El que cuenta también."], ["Τη χειροκροτήσαμε", "*Τη* es «ella». El orador es varón: *τον*."]]
      ]
    },
    51: {
      cambios: [
        ["δρόμο", "σταθμό", "No podía leer ni un cartel en la calle, *δρόμο*. *Σταθμό* es la estación."],
        ["Σήμερα", "Χθες", "Terminó hoy, *σήμερα*. *Χθες* es ayer."],
        ["προσχέδιο", "κείμενο", "El lleno de errores era el borrador, *προσχέδιο*. *Κείμενο* es el texto."],
        ["δέκα", "είκοσι", "Más que diez reglas, *δέκα*, no veinte."],
        ["ορθογραφία", "προφορά", "No se ponen de acuerdo en cómo se escribe, *ορθογραφία*. *Προφορά* es pronunciación."],
        ["έμαθα", "άρχισα", "Aprendió a leer los carteles, *έμαθα*. *Άρχισα* es «empecé»."]
      ],
      piezas: [
        ["δεν μπορούσα", ["δεν μπορώ", "*Δεν μπορώ* es «no puedo». Hoy ya puede: habla de antes."], ["δεν μπορούσε", "*Μπορούσε* es de otra persona. Habla de sí."]],
        ["να παραδεχτώ", ["να παραδεχτεί", "*Παραδεχτεί* es «que admita» otro. Lo admite el que habla."], ["να παραδεχτείς", "*Να παραδεχτείς* es «que admitas vos». Es su propio balance."]],
        ["ξέχασα τόνους", ["ξέχασε τόνους", "*Ξέχασε* es de otra persona. El borrador es suyo: *ξέχασα*."], ["ξεχνούσα τόνους", "*Ξεχνούσα* es «me olvidaba» siempre. Habla de ese borrador."]],
        ["με βοήθησε", ["σε βοήθησε", "*Σε* es «a vos». La ayuda fue para quien cuenta: *με*."], ["με βοηθάει", "*Βοηθάει* es «ayuda», en general. Habla de las correcciones que ya recibió."]],
        ["δεν τελειώνει ποτέ", ["δεν τελείωσε ποτέ", "*Τελείωσε* es «terminó». Lo dice como algo que vale siempre."], ["δεν τελειώνουν ποτέ", "*Τελειώνουν* es de varias. Habla de una lengua."]],
        ["δεν έφτασα", ["δεν έφτασε", "*Έφτασε* es «llegó» otro. Habla de sí: *έφτασα*."], ["δεν φτάνω", "*Δεν φτάνω* es «no llego». Dice que todavía no llegó."]]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
