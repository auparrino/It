/* «¿Por qué va así?» del griego: preguntas de gramática dentro de las lecturas de
   las semanas 3 a 26. t: palabra marcada; n: cuál de sus apariciones; w: semana
   cuya lección explica la regla; a: la razón correcta. */
(function (root) { "use strict"; root.GRAMLET_DATA = {
  "w-03": [
    { t: "μικρό", n: 1, w: 3, q: "¿Por qué dice *μικρό* y no «μικρή», si es «la casa»?",
      o: ["porque Sócrates es varón", "porque σπίτι es neutro", "porque tras είναι no cambia"], a: 1,
      x: "El adjetivo copia el género griego del sustantivo: *το σπίτι* es neutro, entonces *μικρό*." },
    { t: "ο", n: 2, w: 3, q: "¿Por qué dice *Ο Σωκράτης* y no «Σωκράτης» solo?",
      o: ["porque se habla de él", "porque se lo está llamando", "porque está en plural"], a: 0,
      x: "Los nombres propios llevan artículo cuando hablás de la persona; cuando la llamás, no." }
  ],
  "w-03b": [
    { t: "την", n: 1, w: 2, q: "¿Por qué dice *από την Αργεντινή* y no «από Αργεντινή»?",
      o: ["porque el país es el sujeto", "porque Αργεντινή es neutro", "porque los países llevan artículo"], a: 2,
      x: "En griego los países llevan artículo, y no se saca después de *από*: *από την Αργεντινή*, *από το Μεξικό*." },
    { t: "αυτή", n: 1, w: 3, q: "¿Por qué dice *αυτή είναι η καρέκλα* y no «αυτό»?",
      o: ["porque la dueña es una mujer", "porque καρέκλα es femenino", "porque τραπέζι es femenino"], a: 1,
      x: "El demostrativo concuerda con lo que señala: *αυτός* (masculino), *αυτή* (femenino), *αυτό* (neutro)." }
  ],
  "w-04": [
    { t: "στην", n: 1, w: 4, q: "¿Por qué dice *στην Αθήνα* y no «στο Αθήνα»?",
      o: ["porque Αθήνα es femenino", "porque Αθήνα es neutro", "porque Αθήνα es masculino"], a: 0,
      x: "«En» lleva pegado el artículo del lugar: *στην* con femeninos, *στο* con neutros, *στον* con masculinos." },
    { t: "γράφει", n: 2, w: 4, q: "¿Por qué dice *γράφει* y no «γράφεις»?",
      o: ["porque se le habla a él", "porque escriben los dos", "porque el que escribe es él"], a: 2,
      x: "En los verbos como *γράφω*, *-εις* es «vos» y *-ει* es «él, ella»: los separa una sola *ς*." }
  ],
  "w-04b": [
    { t: "στο", n: 1, w: 4, q: "¿Por qué dice *στο Μπουένος Άιρες* y no «στην», como en *στην Κρήτη*?",
      o: ["porque acá la ciudad es plural", "porque acá la ciudad es neutra", "porque acá la ciudad es femenina"], a: 1,
      x: "Se dice *το Μπουένος Άιρες*, neutro: por eso *στο*. *η Κρήτη* es femenino: *στην Κρήτη*." },
    { t: "δεν", n: 2, w: 4, q: "¿Por qué dice *δεν καταλαβαίνω* y no «όχι καταλαβαίνω»?",
      o: ["porque es un «no» suelto", "porque viene después de αλλά", "porque niega un verbo"], a: 2,
      x: "*δεν* es el «no» que va delante del verbo; *όχι* es el «no» suelto de la respuesta." }
  ],
  "w-05": [
    { t: "το", n: 1, w: 5, q: "¿Por qué dice *πίνει το κρασί* y no «τον κρασί», si en castellano es «el vino»?",
      o: ["porque el vino es el sujeto", "porque κρασί es femenino", "porque κρασί es neutro"], a: 2,
      x: "En acusativo solo el masculino usa *τον*; el neutro queda igual: *το κρασί*." },
    { t: "ο", n: 4, w: 5, q: "¿Por qué dice *ο βάρβαρος* y no «τον βάρβαρο», si está detrás del verbo?",
      o: ["porque él es el que toma", "porque él es lo que se toma", "porque μόνο lo pide así"], a: 0,
      x: "El caso marca el papel, no el lugar: el que hace la acción va en nominativo, aunque esté al final." }
  ],
  "w-05b": [
    { t: "έναν", n: 1, w: 5, q: "¿Por qué dice *έναν καφέ* y no «ένας καφές»?",
      o: ["porque el café es lo que quiere", "porque el café es el sujeto", "porque el café es neutro"], a: 0,
      x: "Lo que querés, tomás o tenés va en acusativo: *ένας* pasa a *έναν* y el nombre pierde la *-ς*." },
    { t: "έχετε", n: 1, w: 4, q: "¿Por qué Anna dice *Έχετε* y no «Έχεις», si le habla a una sola persona?",
      o: ["porque pide varios postres", "porque la trata de usted", "porque habla también por Nikos"], a: 1,
      x: "La forma de «ustedes» (*-ετε*) sirve también para tratar de usted a una sola persona." }
  ],
  "w-06": [
    { t: "στην", n: 2, w: 6, q: "¿Por qué dice *κοντά στην* y no «κοντά από την», si es «cerca de»?",
      o: ["porque κοντά va sin preposición", "porque κοντά se une con σε", "porque από es para personas"], a: 1,
      x: "*κοντά* va con *σε* y *μακριά*, con *από*: el «de» de «cerca de» no se traduce." },
    { t: "ένας", n: 1, w: 6, q: "¿Por qué dice *Υπάρχει ένας μεγάλος δρόμος* y no «έναν μεγάλο δρόμο»?",
      o: ["porque la calle es el sujeto", "porque la calle es el objeto", "porque δρόμος no cambia nunca"], a: 0,
      x: "Con *υπάρχει*, lo que hay es el sujeto: va en nominativo, *ένας δρόμος*." }
  ],
  "w-06b": [
    { t: "σε", n: 1, w: 6, q: "¿Por qué acá *σε* va suelto y no pegado, como en *στην τράπεζα*?",
      o: ["porque πλατεία es neutro", "porque σε nunca se pega", "porque detrás va μια, no την"], a: 2,
      x: "*σε* se pega a *τον, την, το*; con *ένας, μια, ένα* queda suelto: *σε μια πλατεία*." },
    { t: "με", n: 2, w: 6, q: "¿Por qué dice *Με το λεωφορείο* y no «Στο λεωφορείο»?",
      o: ["porque dice dónde está ella", "porque dice en qué se viaja", "porque dice con quién viaja"], a: 1,
      x: "El transporte va con *με* + artículo: *με το λεωφορείο*. *στο λεωφορείο* es estar adentro." }
  ],
  "w-07": [
    { t: "ένας", n: 1, w: 5, q: "¿Por qué dice *ένας Αθηναίος* y no «έναν Αθηναίο», si está detrás del verbo?",
      o: ["porque es el que pregunta", "porque es a quien le preguntan", "porque ρωτάει pide acusativo"], a: 0,
      x: "El que hace la acción va en nominativo, vaya delante o detrás del verbo: *ρωτάει ένας Αθηναίος*." },
    { t: "πεινάει", n: 1, w: 7, q: "¿Por qué dice solo *Πεινάει* y no usa *έχει* («tiene hambre»)?",
      o: ["porque el hambre es el sujeto", "porque la pregunta va sin verbo", "porque ya es «tener hambre»"], a: 2,
      x: "*πεινάω* ya quiere decir «tengo hambre», y *διψάω*, «tengo sed»: no se arman con *έχω*." }
  ],
  "w-07b": [
    { t: "στις", n: 1, w: 7, q: "¿Por qué dice *στις επτά* y no «επτά» solo?",
      o: ["porque dice qué hora es", "porque dice a qué hora", "porque dice cuántas horas"], a: 1,
      x: "«A las…» es *στις* + la hora (a la una, *στη μία*). «Son las…» es *είναι* + el número solo." },
    { t: "τη", n: 1, w: 7, q: "¿Por qué dice *Τη Δευτέρα* y no «Στη Δευτέρα»?",
      o: ["porque el lunes es el sujeto", "porque el lunes es neutro", "porque el día va sin preposición"], a: 2,
      x: "Para decir cuándo, el día va en acusativo y sin preposición: *τη Δευτέρα*, *το Σάββατο*." }
  ],
  "w-08": [
    { t: "της", n: 1, w: 8, q: "¿Por qué dice *η μητέρα της* y no «η μητέρα του»?",
      o: ["porque toda madre lleva της", "porque el hijo es Alejandro", "porque la hija es una mujer"], a: 2,
      x: "El posesivo mira al dueño, no a la cosa: *της* es «de ella»; *του*, «de él»." },
    { t: "τα", n: 1, w: 8, q: "¿Por qué dice *Τα μαθήματα* y no «Οι μαθήματα»?",
      o: ["porque μάθημα es neutro", "porque μάθημα es femenino", "porque Aristóteles da una sola"], a: 0,
      x: "Los neutros en *-μα* hacen el plural en *-ματα* y llevan *τα*: *το μάθημα*, *τα μαθήματα*." }
  ],
  "w-08b": [
    { t: "οικογένειά", n: 1, w: 8, q: "¿Por qué *οικογένειά* lleva acá dos acentos?",
      o: ["porque μου se apoya en ella", "porque está en plural", "porque es un neutro"], a: 0,
      x: "Con acento en la antepenúltima, la palabra gana otro en la última al sumarle *μου, του…*: *η οικογένειά μου*." },
    { t: "χρονών", n: 1, w: 8, q: "¿Por qué dice *είναι πέντε χρονών* y no «έχει πέντε χρόνια»?",
      o: ["porque todavía no los cumplió", "porque la edad va con είμαι", "porque los años son del padre"], a: 1,
      x: "La edad se dice con *είμαι* + número + *χρονών*: en griego los años no se «tienen»." }
  ],
  "w-09": [
    { t: "τους", n: 1, w: 9, q: "¿Por qué dice *για τους νόμους* y no «για οι νόμοι»?",
      o: ["porque las leyes son el sujeto", "porque για pide acusativo", "porque las leyes son de ellos"], a: 1,
      x: "Después de *για, με, σε, από* va acusativo; en masculino plural, *οι νόμοι* pasa a *τους νόμους*." },
    { t: "αρέσει", n: 1, w: 9, q: "¿Por qué dice *αρέσει*, en singular, si les gusta a muchos?",
      o: ["porque lo que gusta es uno solo", "porque Αθηναίοι es singular", "porque πολύ pide el singular"], a: 0,
      x: "El sujeto de *αρέσει* es lo que gusta: una cosa, *αρέσει*; varias, *αρέσουν*." }
  ],
  "w-09b": [
    { t: "πατάτες", n: 1, w: 9, q: "¿Por qué dice *ένα κιλό πατάτες*, sin nada para el «de»?",
      o: ["porque las papas son el sujeto", "porque el «de» está en κιλό", "porque la cantidad va pegada"], a: 2,
      x: "La cantidad y la cosa van una al lado de la otra, sin preposición: *ένα κιλό πατάτες*." },
    { t: "πράσινα", n: 1, w: 9, q: "¿Por qué dice *πράσινα μήλα* y no «πράσινες», si son «las manzanas»?",
      o: ["porque el verde no cambia", "porque μήλο es neutro", "porque μήλα es singular"], a: 1,
      x: "El adjetivo copia el género griego: *το μήλο* es neutro, y en plural va *πράσινα μήλα*." }
  ],
  "w-10": [
    { t: "σηκώνονται", n: 1, w: 10, q: "¿Por qué no hay una palabra aparte para el «se» de «se levantan»?",
      o: ["porque está en la terminación", "porque el sujeto ya lo dice", "porque levantan otra cosa"], a: 0,
      x: "En los verbos en *-μαι* el «me, te, se» va adentro de la terminación: *σηκώνονται*, «se levantan»." },
    { t: "δεν", n: 1, w: 10, q: "¿Por qué dice *Ποτέ δεν πάνε* y no «Ποτέ πάνε»?",
      o: ["porque dos «no» hacen un «sí»", "porque ποτέ es acá «cuándo»", "porque ποτέ no saca el δεν"], a: 2,
      x: "*ποτέ* («nunca») va con *δεν* aunque esté adelante, al revés que en «nunca van»." }
  ],
  "w-10b": [
    { t: "μέρα", n: 1, w: 10, q: "¿Por qué dice *μέρα*, en singular, si es «todos los días»?",
      o: ["porque habla de un solo día", "porque κάθε pide singular", "porque μέρα no tiene plural"], a: 1,
      x: "*κάθε* es «cada»: lo que sigue va en singular y sin artículo, *κάθε μέρα*." },
    { t: "φίλους", n: 1, w: 9, q: "¿Por qué dice *με τους φίλους* y no «με οι φίλοι»?",
      o: ["porque los amigos son el sujeto", "porque του los pone en plural", "porque με pide acusativo"], a: 2,
      x: "Detrás de *με* va acusativo; los masculinos en *-οι* pasan a *-ους*: *με τους φίλους*." }
  ],
  "w-11": [
    { t: "να", n: 1, w: 11, q: "¿Por qué dice *μπορεί να είναι* y no pone un infinitivo, como «puede ser»?",
      o: ["porque να es acá un «no»", "porque να es un artículo", "porque el griego no lo tiene"], a: 2,
      x: "El griego moderno no tiene infinitivo: va *να* + verbo conjugado, *μπορεί να είναι*." },
    { t: "μιλήσει", n: 2, w: 11, q: "¿Por qué dice *να μιλήσει* y no «να μιλάει»?",
      o: ["porque es hablar una vez, entero", "porque es hablar todos los días", "porque es algo que ya pasó"], a: 0,
      x: "Después de *να*, para una acción entera va el tema del aoristo: *μιλάω*, *να μιλήσω*." }
  ],
  "w-11b": [
    { t: "πάμε", n: 1, w: 11, q: "¿Por qué dice *Θέλεις να πάμε* y no «Θέλεις να πας»?",
      o: ["porque irían los dos", "porque iría ella sola", "porque iría él solo"], a: 0,
      x: "Después de *να* el verbo lleva su propia persona: *θέλεις* es «vos»; *πάμε*, «nosotros»." },
    { t: "πρέπει", n: 2, w: 11, q: "¿Por qué dice *Πρέπει να πάρουμε* y no «Πρέπουμε»?",
      o: ["porque habla de ella sola", "porque πρέπει no cambia", "porque está en pasado"], a: 1,
      x: "*πρέπει* es igual para todos; la persona la marca el verbo de *να*: *πρέπει να πάρουμε*." }
  ],
  "w-12": [
    { t: "μείνουν", n: 1, w: 12, q: "¿Por qué dice *θα μείνουν* y no «θα μένουν»?",
      o: ["porque es una costumbre", "porque es un hecho de una vez", "porque es algo que ya pasó"], a: 1,
      x: "Para un hecho de una sola vez, *θα* va con el tema del aoristo: *μένω*, *θα μείνω*." },
    { t: "τον", n: 2, w: 12, q: "¿Por qué dice *τον Σεπτέμβριο* y no «στον Σεπτέμβριο»?",
      o: ["porque el mes va sin preposición", "porque septiembre es el sujeto", "porque septiembre es neutro"], a: 0,
      x: "«En septiembre» va en acusativo y sin preposición: *τον Σεπτέμβριο*, como *το καλοκαίρι*." }
  ],
  "w-12b": [
    { t: "διαβατήριό", n: 1, w: 8, q: "¿Por qué *διαβατήριό* lleva un segundo acento?",
      o: ["porque está en plural", "porque es femenino", "porque lo sigue μου"], a: 2,
      x: "La palabra con acento en la antepenúltima gana otro en la última delante de *μου, σου, του…*" },
    { t: "γιάννη", n: 1, w: 3, q: "¿Por qué dice *Γιάννη* y no «Γιάννης»?",
      o: ["porque Anna habla de él", "porque Anna le habla a él", "porque él es lo que falta"], a: 1,
      x: "Al llamar a un varón, los nombres en *-ης* y *-ας* pierden la *-ς*: *Γιάννη!*, *Κώστα!*" }
  ],
  "w-13": [
    { t: "έτρεξε", n: 1, w: 13, q: "¿Por qué *έτρεξε* empieza con *έ-*, si el verbo es *τρέχω*?",
      o: ["porque el acento la necesita", "porque el verbo es futuro", "porque el verbo está negado"], a: 0,
      x: "Si el aoristo queda corto, se agrega *έ-* para llevar el acento: *έτρεξε*, pero *τρέξαμε*." },
    { t: "νικήσαμε", n: 1, w: 13, q: "¿Por qué el acento va en *-κή-* en *Νικήσαμε* y en *νί-* en *νίκησαν*?",
      o: ["porque está en presente", "porque perdió una sílaba", "porque va tercero desde el final"], a: 2,
      x: "En el aoristo el acento cae en la antepenúltima: *νίκησαν*, pero *νικήσαμε*, con una sílaba más." }
  ],
  "w-13b": [
    { t: "την", n: 3, w: 7, q: "¿Por qué dice *Την Κυριακή*, pero *Το Σάββατο*?",
      o: ["porque el domingo es el sujeto", "porque solo el sábado es neutro", "porque el domingo es plural"], a: 1,
      x: "Los días son femeninos, menos *το Σάββατο*. Para decir cuándo, van en acusativo y sin preposición." },
    { t: "φάγαμε", n: 1, w: 13, q: "¿Por qué dice *φάγαμε*, sin la *έ-* de *έφαγα*?",
      o: ["porque está en futuro", "porque es otro verbo", "porque ya tiene tres sílabas"], a: 2,
      x: "La *έ-* está para llevar el acento; con tres sílabas ya no hace falta: *έφαγα*, *φάγαμε*." }
  ],
  "w-14": [
    { t: "την", n: 2, w: 14, q: "¿Por qué dice *την έψαξε*, si ya había dicho *Την απάντηση*?",
      o: ["porque la respuesta es el sujeto", "porque son dos respuestas", "porque el objeto va adelante"], a: 2,
      x: "Si el objeto va adelante para hablar de él, el pronombre lo repite: «la respuesta no la buscó»." },
    { t: "τα", n: 2, w: 14, q: "¿Por qué dice *τα βρήκαμε* y no «τους βρήκαμε», si son «los libros»?",
      o: ["porque βιβλία es neutro", "porque βιβλία es femenino", "porque son varios los que buscan"], a: 0,
      x: "El pronombre copia el género griego: *τα βιβλία* es neutro, entonces *τα*, no *τους*." }
  ],
  "w-14b": [
    { t: "στα", n: 1, w: 9, q: "¿Por qué dice *στα γυαλιά* y no «στο γυαλιά»?",
      o: ["porque γυαλιά es plural", "porque γυαλιά es femenino", "porque κινητό es plural"], a: 0,
      x: "*σε* se pega también al artículo plural: *στους*, *στις*, *στα*. «Los anteojos» es *τα γυαλιά*." },
    { t: "με", n: 2, w: 14, q: "¿Por qué dice *να με πάρεις* y no «να πάρεις με», como en «llamarme»?",
      o: ["porque με es acá «con»", "porque va delante de su verbo", "porque με es el sujeto"], a: 1,
      x: "Con *να*, *θα* y *δεν*, el pronombre queda justo delante de su verbo: *να με πάρεις*." }
  ],
  "w-15": [
    { t: "του", n: 1, w: 15, q: "¿Por qué dice *του δήμου* y no «από τον δήμο»?",
      o: ["porque dice de qué lugar viene", "porque dice de quién es el poder", "porque dice a quién se lo dan"], a: 1,
      x: "El «de» de posesión no se traduce con *από*: va el genitivo solo, *η εξουσία του δήμου*." },
    { t: "αθήνας", n: 1, w: 15, q: "¿Por qué dice *Αθήνας*, con *-ς*, si la ciudad es *η Αθήνα*?",
      o: ["porque está en genitivo", "porque está en plural", "porque es el sujeto"], a: 0,
      x: "Los femeninos en *-α* y *-η* suman una *-ς* en genitivo: *η Αθήνα*, *της Αθήνας*." }
  ],
  "w-15b": [
    { t: "στο", n: 2, w: 15, q: "¿Por qué dice *πάνω στο τραπέζι* y no «πάνω του τραπεζιού»?",
      o: ["porque la mesa es femenina", "porque la mesa es el sujeto", "porque πάνω va con σε"], a: 2,
      x: "Con un sustantivo, «encima de» es *πάνω σε* + acusativo, y «debajo de», *κάτω από*: sin genitivo." },
    { t: "οκτωβρίου", n: 1, w: 15, q: "¿Por qué dice *Οκτωβρίου* y no «Οκτώβριος»?",
      o: ["porque octubre es el sujeto", "porque es «12 de octubre»", "porque octubre es plural"], a: 1,
      x: "En la fecha el mes va en genitivo, que hace de «de»: *στις 12 Οκτωβρίου*." }
  ],
  "w-16": [
    { t: "τους", n: 2, w: 16, q: "¿Por qué dice *τους την έδωσε* y no «την τους έδωσε»?",
      o: ["porque a quién va antes que qué", "porque el plural va adelante", "porque los pobres son el sujeto"], a: 0,
      x: "Con dos pronombres, primero a quién y después qué: *τους την έδωσε*, «se la dio»." },
    { t: "τα", n: 6, w: 16, q: "¿Por qué dice *τα έδωσε* y no «το έδωσε», si es «el dinero»?",
      o: ["porque χρήματα es femenino", "porque το es para personas", "porque χρήματα es plural"], a: 2,
      x: "«El dinero» es neutro plural en griego, *τα χρήματα*: el pronombre es *τα*." }
  ],
  "w-16b": [
    { t: "της", n: 1, w: 16, q: "¿Por qué dice *Τι θα της πάρουμε* y no «Τι θα την πάρουμε»?",
      o: ["porque ella es el regalo", "porque el regalo es para ella", "porque δώρο es femenino"], a: 1,
      x: "*της* dice a quién o para quién; *την* es «la», lo que recibe la acción." },
    { t: "δικό", n: 1, w: 16, q: "¿Por qué Katerina dice *δικό μου* y no «δική μου», si ella es mujer?",
      o: ["porque δικό no cambia nunca", "porque el dueño es Nikos", "porque concuerda con la cosa"], a: 2,
      x: "*δικός* concuerda con la cosa, *το πορτοφόλι*; al dueño lo dice *μου*: *το δικό μου*." }
  ],
  "w-17": [
    { t: "γνώρισε", n: 1, w: 17, q: "¿Por qué *Γνώρισε* es acá «conocé» y no «conoció»?",
      o: ["porque habla de Platón", "porque pasó hace siglos", "porque te habla a vos"], a: 2,
      x: "En muchos verbos el imperativo y el aoristo de «él» se escriben igual, *γνώρισε*: lo aclara la situación." },
    { t: "μην", n: 1, w: 17, q: "¿Por qué dice *μην φας* y no «δεν φας»?",
      o: ["porque es una prohibición", "porque cuenta algo que no pasa", "porque contesta una pregunta"], a: 0,
      x: "Para prohibir va *μην* + la forma de *να*: *μην φας*. *δεν* niega lo que pasa o pasó." }
  ],
  "w-17b": [
    { t: "τα", n: 3, w: 17, q: "¿Por qué dice *Βάλ' τα* y no «τα βάλε»?",
      o: ["porque el verbo es una orden", "porque τα es un artículo", "porque la orden es negativa"], a: 0,
      x: "Con el imperativo el pronombre va detrás: *βάλ' τα*. Con *μην* vuelve adelante: *μην τα βάλεις*." },
    { t: "παππού", n: 1, w: 15, q: "¿Por qué dice *του παππού* y no «του παππούς»?",
      o: ["porque μου le saca la -ς", "porque en genitivo pierde la -ς", "porque παππούς es neutro"], a: 1,
      x: "Los masculinos en *-ας, -ης, -ες, -ους* pierden la *-ς* en genitivo: *ο παππούς*, *του παππού*." }
  ],
  "w-18": [
    { t: "τη", n: 1, w: 14, q: "¿Por qué dice *τη στέλνουν*, si ya había dicho *την αρρώστια*?",
      o: ["porque la enfermedad es el sujeto", "porque el objeto va adelante", "porque se la mandan a una mujer"], a: 1,
      x: "El objeto puesto adelante se repite con el pronombre: «la enfermedad la mandan los dioses»." },
    { t: "πόσες", n: 1, w: 18, q: "¿Por qué dice *Πόσες μέρες* y no «Πόσο μέρες»?",
      o: ["porque concuerda con μέρες", "porque concuerda con πυρετό", "porque el enfermo es una mujer"], a: 0,
      x: "*πόσος* concuerda con lo que se cuenta: *πόσες μέρες*, *πόσα χάπια*, *πόσοι φίλοι*." }
  ],
  "w-18b": [
    { t: "ο", n: 1, w: 18, q: "¿Por qué dice *την πονάει ο λαιμός* y no «τον λαιμό»?",
      o: ["porque la garganta es el objeto", "porque λαιμός no tiene acusativo", "porque la garganta es el sujeto"], a: 2,
      x: "Con *πονάει*, lo que duele es el sujeto, en nominativo; la persona va con *με, σε, την…*" },
    { t: "τρεις", n: 1, w: 18, q: "¿Por qué dice *τρεις φορές* y no «τρία φορές»?",
      o: ["porque φορά es neutro", "porque φορά es femenino", "porque φορά es masculino"], a: 1,
      x: "El 1, el 3 y el 4 toman el género de lo contado: *τρεις φορές*, pero *τρία χάπια*." }
  ],
  "w-19": [
    { t: "γεννήθηκε", n: 1, w: 19, q: "¿Por qué dice *γεννήθηκε* y no «γέννησε»?",
      o: ["porque nació él", "porque tuvo un hijo él", "porque lo hacía siempre"], a: 0,
      x: "«Nacer» es de los verbos en *-μαι*: su aoristo lleva *-θηκε*. *γέννησε* es «dio a luz»." },
    { t: "μαθητών", n: 1, w: 15, q: "¿Por qué dice *των μαθητών* y no «τους μαθητές»?",
      o: ["porque los libros son para ellos", "porque los libros hablan de ellos", "porque los libros son de ellos"], a: 2,
      x: "El dueño va en genitivo; en plural es *των* + *-ων* para los tres géneros: *των μαθητών*." }
  ],
  "w-19b": [
    { t: "σηκώθηκα", n: 1, w: 19, q: "¿Por qué dice *Σηκώθηκα* solo, sin nada para el «me» de «me levanté»?",
      o: ["porque levantó otra cosa", "porque ya está en el verbo", "porque lo aclara αμέσως"], a: 1,
      x: "Muchos verbos en *-μαι* hacen el aoristo en *-θηκα*, que ya incluye el «me»: *σηκώθηκα*." },
    { t: "μου", n: 4, w: 18, q: "¿Por qué dice *μου τηλεφώνησε* y no «με τηλεφώνησε»?",
      o: ["porque μου es el sujeto", "porque el que llama soy yo", "porque τηλεφωνώ dice a quién"], a: 2,
      x: "*τηλεφωνώ* pide el «a quién»: *μου τηλεφώνησε*. *καλώ*, en cambio, lleva acusativo: *με κάλεσε*." }
  ],
  "w-20": [
    { t: "πλήρωνε", n: 1, w: 20, q: "¿Por qué dice *πλήρωνε* y no «πλήρωσε»?",
      o: ["porque pagó una sola vez", "porque todavía le debe", "porque era la costumbre"], a: 2,
      x: "El imperfecto cuenta lo que se hacía seguido: *πλήρωνε*, «pagaba». *πλήρωσε* es «pagó»." },
    { t: "το", n: 8, w: 14, q: "¿Por qué dice *το ετοίμαζε* y no «τον ετοίμαζε», si habla de un varón?",
      o: ["porque αγόρι es neutro", "porque πόλη es neutro", "porque πόλεμο es neutro"], a: 0,
      x: "El pronombre copia el género de la palabra, no el de la persona: *το αγόρι*, *το παιδί*." }
  ],
  "w-20b": [
    { t: "παππούδες", n: 1, w: 20, q: "¿Por qué el plural es *παππούδες* y no «παπποί»?",
      o: ["porque los en -ούς suman -δες", "porque μου le agrega -δες", "porque detrás de με cambia"], a: 0,
      x: "Los masculinos con acento final en *-άς, -ές, -ούς* suelen sumar *-δες*: *παππούδες*, *ψαράδες*, *καφέδες*." },
    { t: "πια", n: 1, w: 20, q: "¿Por qué dice *δεν ψαρεύει πια* y no usa *ήδη* para el «ya»?",
      o: ["porque empezó hace poco", "porque antes pescaba y dejó", "porque pescó hace un rato"], a: 1,
      x: "«Ya no» es *δεν … πια*. *ήδη* es el «ya» de lo que está hecho: «ya llegué»." }
  ],
  "w-21": [
    { t: "περπατούσε", n: 1, w: 21, q: "¿Por qué dice *περπατούσε* y no «περπάτησε»?",
      o: ["porque lo hizo aquel día", "porque lo hacía día tras día", "porque lo hizo de golpe"], a: 1,
      x: "Con *κάθε μέρα* y lo que se repetía va el imperfecto: *περπατούσε*, «caminaba»." },
    { t: "δεν", n: 1, w: 21, q: "¿Por qué dice *Κανένας δεν ήξερε* y no «Κανένας ήξερε»?",
      o: ["porque κανένας no saca el δεν", "porque acá κανένας es «alguien»", "porque es una pregunta"], a: 0,
      x: "Con *κανένας* el *δεν* se queda aunque *κανένας* vaya adelante, al revés que en «nadie sabía»." }
  ],
  "w-21b": [
    { t: "έβγαινα", n: 1, w: 21, q: "¿Por qué dice *Καθώς έβγαινα* y no «Καθώς βγήκα»?",
      o: ["porque la salida ya había terminado", "porque salía de ahí cada día", "porque la salida estaba en curso"], a: 2,
      x: "En el pasado, con *καθώς* y *ενώ* («mientras») va el imperfecto: muestra la acción por dentro." },
    { t: "μου", n: 3, w: 16, q: "¿Por qué dice *μου είπε* y no «με είπε»?",
      o: ["porque μου va con Ρώμη", "porque me lo dice a mí", "porque habla de mí"], a: 1,
      x: "*μου* es «a mí»: *μου είπε*, «me dijo». *με* es el objeto directo: *με είδε*, «me vio»." }
  ],
  "w-22": [
    { t: "μόνο", n: 1, w: 22, q: "¿Por qué dice *μόνο του* y no «μόνος του»?",
      o: ["porque el que queda solo es otro", "porque el que queda solo es él", "porque es acá «solamente»"], a: 0,
      x: "*μόνος* concuerda con quien queda solo: *τον στρατιώτη* está en acusativo, entonces *μόνο του*." },
    { t: "ακούω", n: 1, w: 22, q: "¿Por qué dice *Θα ακούω* y no «Θα ακούσω»?",
      o: ["porque lo promete para una vez", "porque ακούω tiene un solo tema", "porque lo promete para siempre"], a: 2,
      x: "*θα* + el tema del presente es algo que se repite o dura; con el del aoristo, algo de una vez." }
  ],
  "w-22b": [
    { t: "πηγαίνω", n: 1, w: 22, q: "¿Por qué dice *θα πηγαίνω* y no «θα πάω»?",
      o: ["porque iría una sola vez", "porque iría varias veces", "porque πάω no tiene futuro"], a: 1,
      x: "«Ir» tiene una forma larga para lo que se repite: *θα πηγαίνω*. Para una sola vez, *θα πάω*." },
    { t: "φας", n: 1, w: 22, q: "¿Por qué dice *όταν φας* y no «όταν να φας»?",
      o: ["porque Kostas ya comió", "porque φας es una orden", "porque όταν va sin να"], a: 2,
      x: "Para algo de una vez que todavía no pasó, *όταν* y *μόλις* van con el tema del aoristo, sin *να*." }
  ],
  "w-23": [
    { t: "από", n: 4, w: 23, q: "¿Por qué dice *περισσότεροι από* y no «περισσότεροι που»?",
      o: ["porque dice de dónde vienen", "porque pregunta cuántos son", "porque está comparando"], a: 2,
      x: "El «que» de «más que» es *από* + acusativo: *περισσότεροι από τους πολίτες*." },
    { t: "όπως", n: 1, w: 23, q: "¿Por qué dice *όπως ήθελε* y no «σαν ήθελε»?",
      o: ["porque detrás hay un verbo", "porque detrás hay un sustantivo", "porque pregunta de qué manera"], a: 0,
      x: "«Como» delante de un verbo es *όπως*: *όπως ήθελε*. Para «como un…» va *σαν*: *σαν στρατιώτης*." }
  ],
  "w-23b": [
    { t: "πολλή", n: 1, w: 23, q: "¿Por qué dice *πολλή κίνηση* y no «πολύ κίνηση»?",
      o: ["porque κίνηση es femenino", "porque κίνηση es plural", "porque es acá «muy»"], a: 0,
      x: "Delante de un sustantivo, *πολύς* concuerda: *πολλή κίνηση*. Con un adjetivo o un verbo queda *πολύ*." },
    { t: "το", n: 2, w: 23, q: "¿Por qué dice *το μεγαλύτερο* y no «μεγαλύτερο» solo?",
      o: ["porque es «más grande que»", "porque es «el más grande»", "porque es «muy grande»"], a: 1,
      x: "El superlativo es el comparativo con artículo: *μεγαλύτερο*, «más grande»; *το μεγαλύτερο*, «el más grande»." }
  ],
  "w-24": [
    { t: "που", n: 1, w: 24, q: "¿Por qué dice *βιβλίο που χάθηκε* y no «βιβλίο ότι χάθηκε»?",
      o: ["porque dice qué piensa alguien", "porque dice qué libro es", "porque dice dónde está"], a: 1,
      x: "El «que» pegado a un sustantivo, el que describe, es *που*: *ένα βιβλίο που χάθηκε*." },
    { t: "ότι", n: 1, w: 24, q: "¿Por qué dice *νομίζουν ότι* y no «νομίζουν που»?",
      o: ["porque sigue lo que se cree", "porque sigue lo que se quiere", "porque describe a πολλοί"], a: 0,
      x: "Lo que se sabe, se dice o se cree va con *ότι*: *νομίζουν ότι…* *που* va detrás de un sustantivo." }
  ],
  "w-24b": [
    { t: "να", n: 1, w: 24, q: "¿Por qué dice *αποφάσισε να κλείσει* y no «αποφάσισε ότι κλείσει»?",
      o: ["porque es algo que ya se hizo", "porque es algo que se cree", "porque es algo que se quiere hacer"], a: 2,
      x: "Lo que se quiere, se decide o se pide va con *να* + verbo; *ότι* trae una información." },
    { t: "αν", n: 1, w: 24, q: "¿Por qué dice *Δεν ξέρω αν* y no «Δεν ξέρω ότι»?",
      o: ["porque es algo seguro", "porque es una duda", "porque es un deseo"], a: 1,
      x: "El «si» de la duda es *αν*: *δεν ξέρω αν είναι αλήθεια*. *ότι* trae algo que se da por hecho." }
  ],
  "w-25": [
    { t: "τις", n: 1, w: 25, q: "¿Por qué dice *τις … ψήφους* y no «τους … ψήφους», si termina en *-ους*?",
      o: ["porque ψήφος es femenino", "porque ψήφος es neutro", "porque ψήφους es singular"], a: 0,
      x: "*η ψήφος* termina en *-ος*, pero es femenina: *η ψήφος*, *τις ψήφους*." },
    { t: "βαρέθηκα", n: 1, w: 25, q: "¿Por qué dice *βαρέθηκα* y no «βαριόμουν»?",
      o: ["porque se hartaba cada tanto", "porque se va a hartar", "porque llegó a hartarse"], a: 2,
      x: "*βαρέθηκα*, aoristo, es «me harté»: algo que pasó. *βαριόμουν*, imperfecto, es «me aburría»." }
  ],
  "w-25b": [
    { t: "για", n: 1, w: 25, q: "¿Por qué dice *παραπονιέται για* y no «παραπονιέται από», si es «se queja de»?",
      o: ["porque el clima es el sujeto", "porque el verbo va con για", "porque se queja en favor de otro"], a: 1,
      x: "«Quejarse de» es *παραπονιέμαι για* + acusativo: *παραπονιέται για τον καιρό*." },
    { t: "βαριούνται", n: 1, w: 25, q: "¿Por qué dice *βαριούνται* y no «βαριένται», si es *βαριέται* en singular?",
      o: ["porque el sujeto es neutro", "porque está en pasado", "porque en «ellos» va -ιούνται"], a: 2,
      x: "En *-ιέμαι* la *ε* se va en «nosotros» y en «ellos»: *βαριόμαστε*, *βαριούνται*." }
  ],
  "w-26": [
    { t: "τον", n: 1, w: 14, q: "¿Por qué *τον περίμενε ο Λεωνίδας* es «Leónidas lo esperaba a él» y no al revés?",
      o: ["porque τον señala a Leónidas", "porque el sujeto va primero", "porque ο Λεωνίδας es nominativo"], a: 2,
      x: "El caso dice quién hace qué: *ο Λεωνίδας* es el sujeto, aunque vaya atrás; *τον*, el objeto." },
    { t: "έβλεπε", n: 1, w: 21, q: "¿Por qué dice *την έβλεπε* y no «την είδε»?",
      o: ["porque miraba mientras ocurría", "porque la miró un instante", "porque la vio cuando terminó"], a: 0,
      x: "El imperfecto muestra la acción en curso: *την έβλεπε*, «la miraba»; *είδε* sería «vio»." }
  ],
  "w-26b": [
    { t: "την", n: 2, w: 26, q: "¿Por qué dice *Επισκεφτήκαμε την Ακρόπολη* y no «στην Ακρόπολη»?",
      o: ["porque el verbo va sin σε", "porque la Acrópolis es el sujeto", "porque la vieron de lejos"], a: 0,
      x: "*επισκέπτομαι* lleva acusativo directo, sin *σε*: *επισκέφτηκα την Ακρόπολη*, *τη γιαγιά μου*." },
    { t: "μείνω", n: 1, w: 22, q: "¿Por qué dice *θα μείνω* y no «θα μένω», si va a durar un mes?",
      o: ["porque lo ve como una costumbre", "porque lo ve como un hecho entero", "porque lo ve como algo pasado"], a: 1,
      x: "Que algo dure no obliga al tema del presente: una estadía vista entera es *θα μείνω*." }
  ]
}; })(typeof window !== "undefined" ? window : globalThis);
