/*
 * El oído en la oración (4.3): dos oraciones iguales salvo un sonido o el
 * lugar del acento, y las dos quieren decir algo.  Se escuchan sin ver el
 * texto.  En griego el acento cambia la palabra (νόμος, la ley; νομός, la
 * provincia); lo demás son los sonidos que el rioplatense confunde o se come:
 * la -ς final, ζ / σ, β / μπ, θ / δ.
 *
 * { id, week, a, b, ea, eb, son, why }.  Control: node tools/lib/check_expediente.js el
 */
(function (root) {
  "use strict";

  root.OIDO_DATA = [
    { id: "oi-01", week: 4, a: "Τι θέλεις;", b: "Τι θέλει;", ea: "¿Qué querés?", eb: "¿Qué quiere?", son: "-εις / -ει", why: "La *-ς* final se oye entera, sin aspirarla: *θέλεις* es «vos»." },
    { id: "oi-02", week: 8, a: "Το σπίτι του είναι μικρό.", b: "Το σπίτι τους είναι μικρό.", ea: "La casa de él es chica.", eb: "La casa de ellos es chica.", son: "του / τους", why: "Delante de vocal la *-ς* se pega a lo que sigue: *tu íne* o *tus íne*." },
    { id: "oi-03", week: 14, a: "Μπαίνει στις οχτώ.", b: "Βγαίνει στις οχτώ.", ea: "Entra a las ocho.", eb: "Sale a las ocho.", son: "μπαίνει / βγαίνει", why: "*μπ* es una b con los labios cerrados; *βγ* empieza con v y sigue con una y suave." },
    { id: "oi-04", week: 14, a: "Βάζει τα γυαλιά του.", b: "Βγάζει τα γυαλιά του.", ea: "Se pone los anteojos.", eb: "Se saca los anteojos.", son: "βάζει / βγάζει", why: "Entre la v y la a de *βγάζει* hay una *γ*, casi una g de «agua»." },
    { id: "oi-05", week: 15, a: "Έξω είναι ένας σκύλος.", b: "Έξω είναι ένας στύλος.", ea: "Afuera hay un perro.", eb: "Afuera hay un poste.", son: "σκύλος / στύλος", why: "Una sola consonante: k o t, después de la s." },
    { id: "oi-06", week: 15, a: "Το δωμάτιο έχει μόνο κρεβάτι.", b: "Το δωμάτιο έχει μονό κρεβάτι.", ea: "La habitación solo tiene cama.", eb: "La habitación tiene cama de una plaza.", son: "μόνο / μονό", why: "Fuerte adelante, *móno*: «solamente». Fuerte atrás, *monó*: «simple»." },
    { id: "oi-07", week: 16, a: "Δεν μου είπε πότε.", b: "Δεν μου είπε ποτέ.", ea: "No me dijo cuándo.", eb: "Nunca me lo dijo.", son: "πότε / ποτέ", why: "*póte* es «cuándo»; *poté*, «nunca»." },
    { id: "oi-08", week: 16, a: "Διαβάζω πολλά για τη δουλειά στην Αθήνα.", b: "Διαβάζω πολλά για τη δουλεία στην Αθήνα.", ea: "Leo mucho sobre el trabajo en Atenas.", eb: "Leo mucho sobre la esclavitud en Atenas.", son: "δουλειά / δουλεία", why: "*duliá*, dos golpes y fuerte al final, es el trabajo; *dulía*, con la i fuerte, la esclavitud." },
    { id: "oi-09", week: 16, a: "Δεν ξέρω καλά τον νόμο.", b: "Δεν ξέρω καλά τον νομό.", ea: "No conozco bien la ley.", eb: "No conozco bien la provincia.", son: "νόμο / νομό", why: "*nómo* es la ley; *nomó*, la provincia. Son las mismas letras." },
    { id: "oi-10", week: 17, a: "Μίλα ελληνικά.", b: "Μιλά ελληνικά.", ea: "Hablá en griego.", eb: "Habla griego.", son: "μίλα / μιλά", why: "Al revés que en castellano: la orden lleva la fuerza adelante, *míla*; «él habla» es *milá*." },
    { id: "oi-11", week: 17, a: "Παίρνει τα παιδιά στις δύο.", b: "Φέρνει τα παιδιά στις δύο.", ea: "Se lleva a los chicos a las dos.", eb: "Trae a los chicos a las dos.", son: "παίρνει / φέρνει", why: "p o f, y el resto suena igual: *pérni*, *férni*." },
    { id: "oi-12", week: 20, a: "Η Μαρία γέλασε πολύ.", b: "Η Μαρία γέρασε πολύ.", ea: "María se rio mucho.", eb: "María envejeció mucho.", son: "γέλασε / γέρασε", why: "l o r: la *ρ* griega es corta, como la de «pera»." },
    { id: "oi-13", week: 20, a: "Ο χώρος ήταν πολύ ωραίος.", b: "Ο χορός ήταν πολύ ωραίος.", ea: "El lugar era muy lindo.", eb: "El baile era muy lindo.", son: "χώρος / χορός", why: "*ω* y *ο* suenan igual: solo cambia dónde va la fuerza, *jóros* o *jorós*." },
    { id: "oi-14", week: 20, a: "Ο παππούς μου είναι γέρος.", b: "Ο παππούς μου είναι γερός.", ea: "Mi abuelo es viejo.", eb: "Mi abuelo está fuerte y sano.", son: "γέρος / γερός", why: "*yéros*, viejo; *yerós*, fuerte." },
    { id: "oi-15", week: 21, a: "Ο Νίκος διάβαζε το γράμμα.", b: "Ο Νίκος διάβασε το γράμμα.", ea: "Nikos leía la carta.", eb: "Nikos leyó la carta.", son: "διάβαζε / διάβασε", why: "La *ζ* zumba, como una abeja; la *σ* no. Ese zumbido es «leía»." },
    { id: "oi-16", week: 21, a: "Μου έγραφε από την Κρήτη.", b: "Μου έγραψε από την Κρήτη.", ea: "Me escribía desde Creta.", eb: "Me escribió desde Creta.", son: "έγραφε / έγραψε", why: "f sola, «escribía»; ps, «escribió»." },
    { id: "oi-17", week: 22, a: "Θέλω να αγοράζω ψωμί εδώ.", b: "Θέλω να αγοράσω ψωμί εδώ.", ea: "Quiero comprar siempre el pan acá.", eb: "Quiero comprar pan acá (ahora).", son: "αγοράζω / αγοράσω", why: "Con zumbido, *ζ*, es una costumbre; sin zumbido, *σ*, es una vez." },
    { id: "oi-18", week: 23, a: "Φόρα τα παλιά παπούτσια.", b: "Φορά τα παλιά παπούτσια.", ea: "Ponete los zapatos viejos.", eb: "Lleva puestos los zapatos viejos.", son: "φόρα / φορά", why: "*fóra* es la orden; *forá*, lo que hace él o ella." },
    { id: "oi-19", week: 26, a: "Τι ωραία θέα!", b: "Τι ωραία θεά!", ea: "¡Qué linda vista!", eb: "¡Qué linda diosa!", son: "θέα / θεά", why: "*théa*, la vista; *theá*, la diosa." },
    { id: "oi-20", week: 27, a: "Δουλεύει στο εσωτερικό.", b: "Δουλεύει στο εξωτερικό.", ea: "Trabaja en el interior.", eb: "Trabaja en el extranjero.", son: "εσωτερικό / εξωτερικό", why: "*esoterikó*, adentro; *eksoterikó*, con ks, afuera." },
    { id: "oi-21", week: 29, a: "Η γάτα κοιμάται πίσω από το τζάμι.", b: "Η γάτα κοιμάται πίσω από το τζαμί.", ea: "La gata duerme detrás del vidrio.", eb: "La gata duerme detrás de la mezquita.", son: "τζάμι / τζαμί", why: "*dzámi*, el vidrio; *dzamí*, la mezquita." },
    { id: "oi-22", week: 30, a: "Αυτά εδώ είναι χάλια.", b: "Αυτά εδώ είναι χαλιά.", ea: "Esto es un desastre.", eb: "Estas son alfombras.", son: "χάλια / χαλιά", why: "*jália*, un desastre; *jaliá*, alfombras." },
    { id: "oi-23", week: 32, a: "Δεν κατάλαβα τίποτα για το θέμα.", b: "Δεν κατάλαβα τίποτα για το δέμα.", ea: "No entendí nada del tema.", eb: "No entendí nada del paquete.", son: "θέμα / δέμα", why: "*θ* es la z de Madrid, sin voz; *δ* es la d de «nada», con voz." },
    { id: "oi-24", week: 42, a: "Σήμερα έκλεισαν τα σχόλια.", b: "Σήμερα έκλεισαν τα σχολεία.", ea: "Hoy cerraron los comentarios.", eb: "Hoy cerraron las escuelas.", son: "σχόλια / σχολεία", why: "*sjólia*, con la fuerza en la o, los comentarios; *sjolía*, en la i, las escuelas." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
