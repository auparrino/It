# -*- coding: utf-8 -*-
"""Semana 44 — Αξιότιμε κύριε.  El registro administrativo y legal: fórmulas de
carta y de mail formal, αίτηση, βεβαίωση, υπεύθυνη δήλωση; verbos cultos en pasiva
(παρακαλείσθε, απαιτείται, παρέχεται, υποβάλλεται); cómo está escrita una ley
(artículo, párrafo, οφείλει να, δικαιούται να)."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PAS = "Completá con la pasiva en presente."

WEEK = {
    "week": 44,
    "title": "Αξιότιμε κύριε",
    "level": "B2",
    "focus": "El griego de las oficinas y de las leyes: empezar y cerrar una carta formal (Αξιότιμε κύριε, Με εκτίμηση), los papeles de un trámite (η αίτηση, η βεβαίωση, το πιστοποιητικό, τα δικαιολογητικά), la pasiva de los carteles y los formularios (παρακαλείσθε, απαιτείται, παρέχεται, υποβάλλεται) y cómo habla una ley (άρθρο, παράγραφος, οφείλει να, δικαιούται να).",
    "fare": "Escribir un mail formal a una oficina pública, entender qué te pide un formulario, presentar un reclamo por escrito, leer un artículo de una ley y, en las lecturas, la historia de las constituciones griegas de 1844 a 1975 y los derechos que garantiza la de hoy.",
    "tema": "Las fórmulas de la carta formal (αξιότιμε κύριε, με εκτίμηση, με τιμή), los papeles del trámite (η αίτηση, η βεβαίωση, το πιστοποιητικό, το δικαιολογητικό, το έντυπο, η προθεσμία, η σφραγίδα), los verbos de la oficina (καταθέτω, υποβάλλω, εκδίδω, εγκρίνω, υπογράφω) y su pasiva culta (παρακαλείσθε, απαιτείται, παρέχεται, υποβάλλεται); la ley: το άρθρο, η παράγραφος, η διάταξη, οφείλει να, δικαιούται να, νόμιμος, έγκυρος, άκυρος; las constituciones griegas y los derechos del ciudadano",
    "keys": [
        "La carta formal empieza en **vocativo**: *Αξιότιμε κύριε Παπαδόπουλε,* / *Αξιότιμη κυρία Νικολάου,* / *Αξιότιμοι κύριοι,*. Termina con *Με εκτίμηση,* (atentamente) o, en una solicitud a una autoridad, *Με τιμή,*.",
        "Los verbos de la oficina tienen el aumento **adentro**, después del prefijo: *κατέθεσα, υπέβαλα, εξέδωσα, ενέκρινα, υπέγραψα*. Cuando el acento se corre, el aumento cae: *καταθέσαμε, υπογράψαμε*.",
        "*υποβάλλω* lleva λλ en el presente y una sola λ en el aoristo y el subjuntivo: *υπέβαλα, να υποβάλω*.",
        "La pasiva de los carteles es el «se» del castellano y **concuerda**: *απαιτείται διαβατήριο* (se requiere), *απαιτούνται δύο φωτογραφίες* (se requieren). «Se les ruega» a ustedes: *παρακαλείσθε να…*.",
        "La ley habla en **presente**: *Ο Πρόεδρος εκλέγεται από τη Βουλή* («será elegido»).",
        "*οφείλει να* es «está obligado a»; *δικαιούται να* es «tiene derecho a» (*δικαιούμαι*, como *θεωρούμαι*).",
    ],
    "lesson": {
        "intro": "Tarde o temprano, el que vive en Grecia o trabaja con griegos tiene que escribirle a una oficina: pedir un certificado, presentar papeles, reclamar una multa. Ese griego es otro: tiene fórmulas fijas, palabras que en la charla no se oyen y una pasiva antigua que los carteles y los formularios usan todo el tiempo. El castellano te ayuda mucho, porque nuestras oficinas hablan igual: «Estimado señor», «se ruega», «se requiere», «el interesado deberá presentar». Lo que hay que aprender es la forma griega de cada fórmula y dos o tres trampas: el vocativo del encabezado, el aumento escondido de *κατέθεσα* y la concordancia de *απαιτούνται*. Al final, leemos una ley como la leería un abogado: artículo, párrafo, *οφείλει* y *δικαιούται*.",
        "parts": [
            {"h": "La carta formal y los papeles del trámite", "blocks": [0, 1]},
            {"h": "Παρακαλείσθε, απαιτείται: la pasiva de las oficinas", "blocks": [2, 3]},
            {"h": "Cómo habla una ley: άρθρο, οφείλει, δικαιούται", "blocks": [4, 5, 6]},
        ],
        "blocks": [
            {
                "h": "Αξιότιμε κύριε: cómo empieza y cómo termina una carta formal",
                "r": "Una carta formal empieza con ***Αξιότιμε κύριε** Παπαδόπουλε,* o ***Αξιότιμη κυρία** Παπαδοπούλου,* y termina con ***Με εκτίμηση***. En el medio, todo de usted.",
                "table": {"head": ["Parte", "Griego", "Castellano"], "rows": [
                    ["a un señor", "Αξιότιμε κύριε Παπαδόπουλε,", "Estimado señor Papadópoulos:"],
                    ["a una señora", "Αξιότιμη κυρία Νικολάου,", "Estimada señora Nikoláu:"],
                    ["a una oficina", "Αξιότιμοι κύριοι,", "De mi consideración:"],
                    ["el asunto", "Θέμα: Αίτηση για βεβαίωση", "Asunto: Pedido de constancia"],
                    ["para empezar", "Σας γράφω σχετικά με…", "Le escribo en relación con…"],
                    ["para pedir", "Θα ήθελα να σας παρακαλέσω να…", "Quisiera pedirle que…"],
                    ["antes de cerrar", "Ευχαριστώ εκ των προτέρων.", "Gracias de antemano."],
                    ["el cierre", "Με εκτίμηση, / Με τιμή,", "Atentamente, / Saluda a usted atentamente,"],
                ]},
                "ex": [
                    ["*Αξιότιμε κύριε* Παπαδόπουλε, σας γράφω σχετικά με την αίτησή μου.", "Estimado señor Papadópoulos: le escribo en relación con mi solicitud."],
                    ["*Αξιότιμη κυρία* Νικολάου, θα ήθελα να σας παρακαλέσω να μου στείλετε τη βεβαίωση.", "Estimada señora Nikoláu: quisiera pedirle que me mande la constancia."],
                    ["*Αξιότιμοι κύριοι*, με την παρούσα επιστολή ζητώ την επιστροφή των χρημάτων.", "De mi consideración: por la presente pido la devolución del dinero."],
                    ["Ευχαριστώ εκ των προτέρων. *Με εκτίμηση*, Ελένη Γεωργίου", "Gracias de antemano. Atentamente, Eleni Yeoryíu"],
                ],
                "warn": "Con *-ος* se le habla **de** él. Para hablarle **a** él, *-ε*: *κύρι**ε***.",
                "tip": "*Αγαπητέ* es para alguien que ya conocés.",
                "more": ["En una solicitud oficial, al pie, se firma a veces como *Ο αιτών* (el solicitante) o *Η αιτούσα* (la solicitante): son participios cultos como *ο ισχύων* de la semana 40."],
                "q": [
                    q("«Estimado señor Petrou:» es…", "Αξιότιμε κύριε Πέτρου,", ["Αξιότιμε κύριε Πέτρου,", "Αξιότιμος κύριος Πέτρου,", "Αγαπητός κύριος Πέτρου,"],
                      why="Le hablás a él: vocativo, *-ε* en las dos palabras."),
                    q("¿Con qué cerrás un mail formal?", "Με εκτίμηση,", ["Με εκτίμηση,", "Φιλιά,", "Τα λέμε,"],
                      why="*Φιλιά* es «besos» y *Τα λέμε*, «nos vemos»: van entre amigos."),
                    q("En un mail, *Θέμα:* es…", "el asunto", ["el asunto", "el destinatario", "la firma"],
                      why="*Θέμα* es el tema: de qué se trata el mail. El que lo recibe es *ο παραλήπτης*."),
                ],
            },
            {
                "h": "Η αίτηση, η βεβαίωση: los papeles y los verbos del trámite",
                "r": ("En un trámite llenás *το έντυπο*, el formulario, y presentás *η αίτηση*, la solicitud. "
    "Con ella van *τα δικαιολογητικά*, los papeles que piden. Tenés hasta *η προθεσμία*, el "
    "plazo. Te dan *η βεβαίωση*, la constancia, con *η σφραγίδα*, el sello."),
                "p": [("Presentar la solicitud es *καταθέτω* o *υποβάλλω*, y firmarla, *υπογράφω*. La oficina "
     "la aprueba, *εγκρίνω*, y después expide el papel, *εκδίδω*."),
    ("*Υποβάλλω* pierde una *λ* detrás de *να*: *πρέπει να υποβά**λ**ω την αίτηση*, tengo que "
     "presentar la solicitud.")],
                "table": {"head": ["Presente", "Aoristo (yo)", "Aoristo (nosotros)", "Con να / θα"], "rows": [
                    ["καταθέτω (presentar, depositar)", "κατέθεσα", "καταθέσαμε", "να καταθέσω"],
                    ["υποβάλλω (presentar, elevar)", "υπέβαλα", "υποβάλαμε", "να υποβάλω"],
                    ["εκδίδω (expedir, emitir)", "εξέδωσα", "εκδώσαμε", "να εκδώσω"],
                    ["εγκρίνω (aprobar)", "ενέκρινα", "εγκρίναμε", "να εγκρίνω"],
                    ["υπογράφω (firmar)", "υπέγραψα", "υπογράψαμε", "να υπογράψω"],
                ]},
                "ex": [
                    ["Χθες *κατέθεσα* την αίτηση με όλα τα δικαιολογητικά.", "Ayer presenté la solicitud con todos los papeles."],
                    ["Ο δήμος *εξέδωσε* το πιστοποιητικό σε δύο μέρες.", "La municipalidad expidió el certificado en dos días."],
                    ["Η υπηρεσία *ενέκρινε* την αίτησή μου.", "La oficina aprobó mi solicitud."],
                    ["Πρέπει να *υποβάλω* την υπεύθυνη δήλωση μέχρι την Παρασκευή.", "Tengo que presentar la declaración jurada hasta el viernes."],
                    ["*Υπογράψαμε* τη σύμβαση στον συμβολαιογράφο.", "Firmamos el contrato en la escribanía."],
                ],
                "warn": ("Estos verbos llevan un pedacito pegado adelante, y en pasado la *έ-* va justo después: "
    "*κατ**έ**θεσα την αίτηση*, presenté la solicitud. Igual *υπ**έ**γραψα*, firmé."),
                "more": ["En la ventanilla vas a oír también *συμπληρώνω το έντυπο* (llenar el formulario) y *η υπογραφή* (la firma). La oficina de impuestos es *η εφορία*."],
                "q": [
                    q("«Firmé el contrato» es…", "Υπέγραψα τη σύμβαση.", ["Υπέγραψα τη σύμβαση.", "Υπογράφω τη σύμβαση.", "Υπογράφτηκε η σύμβαση."],
                      why="El aumento va adentro, *υπ-έ-γραψα*; *υπογράφτηκε* es «se firmó»."),
                    q("«Tengo que presentar la solicitud»: *Πρέπει να ___ την αίτηση.*", "υποβάλω", ["υποβάλω", "υπέβαλα", "υποβάλλεται"],
                      why="Con *να* va el tema del aoristo, con una sola *λ* y sin aumento: *υποβάλω*."),
                    q("La constancia que te da una oficina es…", "η βεβαίωση", ["η βεβαίωση", "η αίτηση", "η προθεσμία"],
                      why="*βεβαίωση* es lo que te dan; *αίτηση* es lo que pedís y *προθεσμία*, el plazo."),
                ],
            },
            {
                "h": "Παρακαλείσθε, απαιτείται: «se ruega», «se requiere»",
                "r": "En carteles y formularios, ***απαιτείται** διαβατήριο*, se requiere pasaporte, y ***παρακαλείσθε να** περιμένετε*, se les ruega esperar.",
                "table": {"head": ["Forma", "A quién", "Ejemplo"], "rows": [
                    ["παρακαλείται", "a uno (él, ella)", "Παρακαλείται ο κύριος Πέτρου να έρθει στο γραφείο 3."],
                    ["παρακαλούνται", "a varios (ellos)", "Παρακαλούνται οι επιβάτες να κρατούν τα εισιτήριά τους."],
                    ["παρακαλείσθε", "a ustedes, a usted (formal)", "Παρακαλείσθε να περιμένετε στη σειρά σας."],
                    ["απαιτείται", "se requiere (una cosa)", "Απαιτείται διαβατήριο."],
                    ["απαιτούνται", "se requieren (varias)", "Απαιτούνται δύο φωτογραφίες."],
                    ["απαιτήθηκε", "se requirió (aoristo)", "Απαιτήθηκε η υπογραφή και των δύο."],
                ]},
                "ex": [
                    ["*Παρακαλείσθε* να συμπληρώσετε το έντυπο με κεφαλαία γράμματα.", "Se les ruega llenar el formulario en mayúsculas."],
                    ["*Παρακαλούνται* οι ενδιαφερόμενοι να υποβάλουν τα δικαιολογητικά μέχρι τις 30 Ιουνίου.", "Se ruega a los interesados presentar la documentación hasta el 30 de junio."],
                    ["Για την άδεια *απαιτείται* βεβαίωση εργασίας.", "Para el permiso se requiere una constancia de trabajo."],
                    ["Για το διαβατήριο *απαιτούνται* δύο φωτογραφίες.", "Para el pasaporte se requieren dos fotos."],
                ],
                "warn": "Si se piden varias cosas, en plural: ***απαιτούνται** δύο φωτογραφίες*.",
                "q": [
                    q("«Se requieren tres documentos»: *___ τρία δικαιολογητικά.*", "Απαιτούνται", ["Απαιτούνται", "Απαιτείται", "Απαιτούν"],
                      why="Son tres papeles: *-ούνται*; *Απαιτείται* es para uno solo."),
                    q("Un cartel les habla a ustedes: *___ να κλείνετε την πόρτα.*", "Παρακαλείσθε", ["Παρακαλείσθε", "Παρακαλούνται", "Παρακαλείται"],
                      why="Les habla a ustedes: *-σθε*, que concuerda con *κλείνετε*."),
                ],
            },
            {
                "h": "Παρέχεται, υποβάλλεται: la pasiva de los formularios",
                "r": "Nuestros «se presenta», «se expide», «se aprueba»: *υποβάλλ**εται***, *εκδίδ**εται***, *εγκρίν**εται***. En pasado, *εγκρίθ**ηκε***, fue aprobada.",
                "table": {"head": ["Activo", "Pasiva, presente", "Pasiva, aoristo", "Con θα / να"], "rows": [
                    ["παρέχω", "παρέχεται / παρέχονται", "παρασχέθηκε (culto)", "θα παρασχεθεί"],
                    ["υποβάλλω", "υποβάλλεται / υποβάλλονται", "υποβλήθηκε", "θα υποβληθεί"],
                    ["καταθέτω", "κατατίθεται / κατατίθενται", "κατατέθηκε", "θα κατατεθεί"],
                    ["εκδίδω", "εκδίδεται / εκδίδονται", "εκδόθηκε", "θα εκδοθεί"],
                    ["εγκρίνω", "εγκρίνεται / εγκρίνονται", "εγκρίθηκε", "θα εγκριθεί"],
                    ["υπογράφω", "υπογράφεται / υπογράφονται", "υπογράφτηκε", "θα υπογραφτεί"],
                ]},
                "ex": [
                    ["Η αίτηση *υποβάλλεται* ηλεκτρονικά.", "La solicitud se presenta por internet."],
                    ["Στους πολίτες *παρέχονται* δωρεάν πληροφορίες.", "A los ciudadanos se les brinda información gratis."],
                    ["Το πιστοποιητικό *εκδόθηκε* τη Δευτέρα.", "El certificado fue expedido el lunes."],
                    ["Η αίτησή σας *εγκρίθηκε*.", "Su solicitud fue aprobada."],
                    ["Η άδεια *θα εκδοθεί* σε δέκα μέρες.", "El permiso va a ser expedido en diez días."],
                ],
                "warn": "*Παρέχ**εται*** es «se brinda», y *παρέχ**ετε***, «ustedes brindan». Suenan igual.",
                "q": [
                    q("«El certificado fue expedido ayer»: *Το πιστοποιητικό ___ χθες.*", "εκδόθηκε", ["εκδόθηκε", "εξέδωσε", "εκδίδεται"],
                      why="El certificado no expide, lo expiden: *εκδόθηκε*, y ayer ya pasó."),
                    q("«Se brinda ayuda»:", "Παρέχεται βοήθεια.", ["Παρέχεται βοήθεια.", "Παρέχετε βοήθεια.", "Παρέχονται βοήθεια."],
                      why="*Παρέχεται*, con *αι*, es «se brinda». *Παρέχετε* suena igual y es «ustedes brindan»."),
                ],
            },
            {
                "h": "Άρθρο, παράγραφος: cómo está escrita una ley",
                "r": "Una ley, *ο νόμος*, tiene artículos, *το άρθρο*, y párrafos, *η παράγραφος*. Está escrita en presente: *ο Πρόεδρος **εκλέγεται***, el Presidente es elegido.",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["το άρθρο", "el artículo", "Το άρθρο 4 μιλάει για την ισότητα."],
                    ["η παράγραφος", "el párrafo, el inciso", "Διάβασε την παράγραφο 2."],
                    ["η διάταξη", "la disposición", "Η διάταξη ισχύει από το 2020."],
                    ["η νομοθεσία", "la legislación", "Η νομοθεσία για το περιβάλλον άλλαξε."],
                    ["κατοχυρώνω", "garantizar, consagrar", "Το Σύνταγμα κατοχυρώνει το δικαίωμα ψήφου."],
                    ["παραβιάζω", "violar, infringir", "Ο νόμος παραβιάζει το Σύνταγμα."],
                ]},
                "ex": [
                    ["Σύμφωνα με το *άρθρο* 16, *παράγραφος* 4, η παιδεία είναι δωρεάν.", "Según el artículo 16, inciso 4, la educación es gratuita."],
                    ["Ο Πρόεδρος της Δημοκρατίας *εκλέγεται* από τη Βουλή.", "El Presidente de la República es elegido por el Parlamento."],
                    ["Το Σύνταγμα *κατοχυρώνει* την ελευθερία του Τύπου.", "La Constitución garantiza la libertad de prensa."],
                    ["Αυτή η *διάταξη* *παραβιάζει* το Σύνταγμα.", "Esta disposición viola la Constitución."],
                ],
                "warn": "Nosotros escribimos «será elegido». En griego el futuro suena a pronóstico. Y *η παράγραφος* es femenina.",
                "q": [
                    q("En una ley: «El Presidente será elegido por el Parlamento».", "Ο Πρόεδρος εκλέγεται από τη Βουλή.", ["Ο Πρόεδρος εκλέγεται από τη Βουλή.", "Ο Πρόεδρος εκλέγει τη Βουλή.", "Ο Πρόεδρος εκλέγεται τη Βουλή."],
                      why="El que elige va con *από*: *από τη Βουλή*; y las leyes griegas van en presente."),
                    q("«En el inciso 3» es…", "στην παράγραφο 3", ["στην παράγραφο 3", "στον παράγραφο 3", "στο παράγραφο 3"],
                      why="*παράγραφος* es femenina aunque termine en *-ος*: *στην*."),
                ],
            },
            {
                "h": "Οφείλει να, δικαιούται να: el deber y el derecho",
                "r": "***Οφείλει να*** es «está obligado a»: *ο εργοδότης **οφείλει να** πληρώνει*. ***Δικαιούται να***, «tiene derecho a»: *κάθε εργαζόμενος **δικαιούται να** πάρει άδεια*.",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["οφείλει να", "está obligado a, debe", "Κάθε πολίτης οφείλει να πληρώνει τους φόρους του."],
                    ["υποχρεούται να", "está obligado a", "Ο ιδιοκτήτης υποχρεούται να επισκευάσει τη ζημιά."],
                    ["δικαιούται να", "tiene derecho a", "Κάθε εργαζόμενος δικαιούται να πάρει άδεια."],
                    ["δικαιούνται να", "tienen derecho a", "Όλοι οι πολίτες δικαιούνται να υποβάλουν αίτηση."],
                    ["πρέπει να / έχει δικαίωμα να", "lo mismo, en la charla", "Έχεις δικαίωμα να ρωτήσεις."],
                ]},
                "ex": [
                    ["Ο εργοδότης *οφείλει να* πληρώνει τον μισθό στην ώρα του.", "El empleador está obligado a pagar el sueldo a tiempo."],
                    ["Κάθε εργαζόμενος *δικαιούται* άδεια είκοσι μέρες τον χρόνο.", "Todo trabajador tiene derecho a veinte días de licencia por año."],
                    ["Οι πολίτες *δικαιούνται να* ζητήσουν πληροφορίες από τις υπηρεσίες.", "Los ciudadanos tienen derecho a pedir información a las oficinas públicas."],
                    ["Σας *οφείλω* εκατό ευρώ.", "Le debo cien euros."],
                ],
                "warn": "*Οφείλω* obliga, no supone. Para «debe de estar en casa», *πρέπει να είναι* o *θα είναι*.",
                "q": [
                    q("«Tiene derecho a una licencia»: *___ άδεια.*", "Δικαιούται", ["Δικαιούται", "Οφείλει", "Παρέχεται"],
                      why="*Δικαιούται* es tener derecho; *Οφείλει* es tener la obligación."),
                    q("«Debe de estar en casa» (suposición):", "Θα είναι σπίτι.", ["Θα είναι σπίτι.", "Οφείλει να είναι σπίτι.", "Δικαιούται να είναι σπίτι."],
                      why="*Οφείλει* es deber de obligación; para suponer va *θα*."),
                ],
            },
            {
                "h": "Νόμιμος, άκυρος, εκτελεστικός: los adjetivos del derecho",
                "r": "*Νόμιμος*, legal, y *παράνομος*, ilegal. *Έγκυρος*, que vale, y *άκυρος*, que no vale. Los tres poderes son *η νομοθετική*, *η εκτελεστική* y *η δικαστική εξουσία*.",
                "table": {"head": ["Sí", "No", "Ejemplo"], "rows": [
                    ["νόμιμος (legal)", "παράνομος (ilegal)", "Είναι παράνομο να καπνίζεις στο λεωφορείο."],
                    ["έγκυρος (válido)", "άκυρος (nulo)", "Χωρίς υπογραφή η σύμβαση είναι άκυρη."],
                    ["συνταγματικός", "αντισυνταγματικός", "Ο νόμος κρίθηκε αντισυνταγματικός."],
                ]},
                "ex": [
                    ["Το διαβατήριό σου είναι *έγκυρο* μέχρι το 2030.", "Tu pasaporte es válido hasta 2030."],
                    ["Χωρίς υπογραφή, η αίτηση είναι *άκυρη*.", "Sin firma, la solicitud es nula."],
                    ["Είναι *παράνομο* να παρκάρεις εδώ.", "Es ilegal estacionar acá."],
                    ["Η *νομοθετική* εξουσία ανήκει στη Βουλή και στον Πρόεδρο της Δημοκρατίας.", "El poder legislativo le corresponde al Parlamento y al Presidente de la República."],
                    ["Η *εκτελεστική* εξουσία ανήκει στην κυβέρνηση και στον Πρόεδρο.", "El poder ejecutivo le corresponde al gobierno y al Presidente."],
                ],
                "warn": "Un contrato sin firma no es ilegal. Es *άκυρος*: no vale.",
                "q": [
                    q("«Nulo, que no vale» (un voto, un contrato) es…", "άκυρος", ["άκυρος", "παράνομος", "εκτελεστικός"],
                      why="*Ά-κυρος*: sin validez. *Παράνομος* es contra la ley, y no es lo mismo."),
                    q("El poder que hace las leyes es…", "η νομοθετική εξουσία", ["η νομοθετική εξουσία", "η εκτελεστική εξουσία", "η δικαστική εξουσία"],
                      why="*νομοθετική* tiene adentro *νόμος*, la ley: la que las hace."),
                ],
            },
        ],
    },
    "vocab": [
        ["η αίτηση", "la solicitud", "Κατέθεσα την αίτηση στον δήμο χθες."],
        ["η βεβαίωση", "la constancia", "Χρειάζομαι μια βεβαίωση εργασίας για την τράπεζα."],
        ["το πιστοποιητικό", "el certificado", "Το πιστοποιητικό γέννησης εκδίδεται από τον δήμο."],
        ["το δικαιολογητικό", "el documento que acompaña un trámite", "Ποια δικαιολογητικά χρειάζονται για την άδεια;"],
        ["το έντυπο", "el formulario", "Συμπληρώστε το έντυπο με κεφαλαία γράμματα."],
        ["η προθεσμία", "el plazo", "Η προθεσμία για τις αιτήσεις τελειώνει την Παρασκευή."],
        ["η υπηρεσία", "el servicio; la oficina pública", "Η αίτηση υποβάλλεται στην υπηρεσία του δήμου."],
        ["η άδεια", "el permiso; la licencia", "Ο Νίκος έχει άδεια από τη δουλειά την Παρασκευή."],
        ["η εφορία", "la oficina de impuestos", "Πρέπει να πάω στην εφορία για τη φορολογική δήλωση."],
        ["το πρωτόκολλο", "el registro de entrada; el protocolo", "Η αίτησή σας πήρε αριθμό πρωτοκόλλου 2345."],
        ["η σφραγίδα", "el sello", "Η βεβαίωση δεν ισχύει χωρίς σφραγίδα."],
        ["καταθέτω", "presentar; depositar", "Θα καταθέσω τα δικαιολογητικά αύριο το πρωί."],
        ["υποβάλλω", "presentar, elevar", "Υπέβαλα την αίτηση ηλεκτρονικά."],
        ["εκδίδω", "emitir, expedir; publicar", "Ο δήμος εξέδωσε το πιστοποιητικό σε δύο μέρες."],
        ["εγκρίνω", "aprobar", "Η υπηρεσία ενέκρινε την αίτησή μου."],
        ["απαιτώ", "exigir", "Ο νόμος απαιτεί υπογραφή και σφραγίδα."],
        ["παρέχω", "brindar, proveer", "Η υπηρεσία παρέχει πληροφορίες στους πολίτες."],
        ["οφείλω", "deber", "Ο εργοδότης οφείλει να πληρώνει τον μισθό στην ώρα του."],
        ["υπογράφω", "firmar", "Υπογράψτε εδώ, παρακαλώ."],
        ["το δίκαιο", "el derecho", "Το ρωμαϊκό δίκαιο είναι η βάση πολλών ευρωπαϊκών νόμων."],
        ["η νομοθεσία", "la legislación", "Η νομοθεσία για το περιβάλλον άλλαξε πέρσι."],
        ["η διάταξη", "la disposición", "Η διάταξη αυτή ισχύει από το 2020."],
        ["η παράγραφος", "el párrafo; el inciso", "Διάβασε την παράγραφο 2 του άρθρου 5."],
        ["η παράβαση", "la infracción", "Αν παρκάρεις εδώ, κάνεις παράβαση."],
        ["το πρόστιμο", "la multa", "Πλήρωσα πρόστιμο εκατό ευρώ."],
        ["το έγκλημα", "el delito, el crimen", "Η κλοπή είναι έγκλημα."],
        ["η αγωγή", "la demanda judicial; la educación", "Η εταιρεία έκανε αγωγή εναντίον του δήμου."],
        ["η έφεση", "la apelación", "Ο δικηγόρος της θα κάνει έφεση."],
        ["η σύμβαση", "el contrato; el convenio", "Υπέγραψα σύμβαση εργασίας για δύο χρόνια."],
        ["το συμβόλαιο", "el contrato, la escritura", "Το συμβόλαιο του σπιτιού υπογράφεται στον συμβολαιογράφο."],
        ["ο συμβολαιογράφος", "el escribano", "Πήγαμε στον συμβολαιογράφο για το συμβόλαιο."],
        ["η κληρονομιά", "la herencia", "Το σπίτι είναι κληρονομιά από τη γιαγιά μου."],
        ["η ιδιοκτησία", "la propiedad", "Το Σύνταγμα προστατεύει την ιδιοκτησία."],
        ["η ψηφοφορία", "la votación", "Η ψηφοφορία στη Βουλή έγινε το βράδυ."],
        ["ο πρόεδρος", "el presidente", "Ο Πρόεδρος της Δημοκρατίας εκλέγεται από τη Βουλή."],
        ["το κοινοβούλιο", "el parlamento", "Το ελληνικό κοινοβούλιο λέγεται Βουλή."],
        ["η αναθεώρηση", "la revisión; la reforma de la constitución", "Η τελευταία αναθεώρηση του Συντάγματος έγινε το 2019."],
        ["η θητεία", "el mandato; el servicio militar", "Η θητεία του Προέδρου είναι πέντε χρόνια."],
        ["η διάκριση", "la distinción; la discriminación; la separación (de poderes)", "Η διάκριση των εξουσιών είναι βάση της δημοκρατίας."],
        ["νομοθετικός", "legislativo", "Τους νόμους τους ψηφίζει η Βουλή, η νομοθετική εξουσία."],
        ["εκτελεστικός", "ejecutivo", "Η εκτελεστική εξουσία ανήκει στην κυβέρνηση."],
        ["δικαστικός", "judicial", "Η δικαστική εξουσία ανήκει στα δικαστήρια."],
        ["συνταγματικός", "constitucional", "Κάθε πολίτης έχει συνταγματικά δικαιώματα."],
        ["νόμιμος", "legal, legítimo", "Είναι νόμιμο να παρκάρω εδώ;"],
        ["παράνομος", "ilegal", "Είναι παράνομο να καπνίζεις στο λεωφορείο."],
        ["έγκυρος", "válido", "Το διαβατήριό σου είναι έγκυρο μέχρι το 2030."],
        ["άκυρος", "nulo", "Χωρίς υπογραφή, η αίτηση είναι άκυρη."],
        ["κατοχυρώνω", "garantizar, consagrar", "Το Σύνταγμα κατοχυρώνει την ελευθερία του Τύπου."],
        ["παραβιάζω", "violar, infringir", "Αυτός ο νόμος παραβιάζει το Σύνταγμα."],
        ["αξιότιμος", "estimado, distinguido", "Αξιότιμε κύριε Παπαδόπουλε, σας ευχαριστώ για την απάντησή σας."],
    ],
    "items": [
        # parte 0 — la carta formal y los papeles del trámite (1-15)
        ch(0, "Elegí el encabezado de un mail formal a un señor que no conocés.", "___ κύριε Παπαδόπουλε,", "Αξιότιμε", ["Αξιότιμε", "Αξιότιμος", "Αξιότιμη"], "Al que le escribís se le habla en vocativo, como *κύριε*: *αξιότιμε*. *Αξιότιμος* es el nominativo (el castellano «estimado» no cambia y engaña) y *αξιότιμη* es para una señora."),
        ch(0, "Elegí el cierre de un mail a una oficina.", "Ευχαριστώ εκ των προτέρων. ___, Ελένη Γεωργίου", "Με εκτίμηση", ["Με εκτίμηση", "Με αγάπη", "Τα λέμε"], "*Με εκτίμηση* es el «Atentamente» de la carta formal. *Με αγάπη* («con cariño») y *Τα λέμε* («nos vemos») son para amigos."),
        ch(0, "¿Qué papel pedís para demostrar que trabajás en una empresa?", "Χρειάζομαι μια ___ εργασίας για την τράπεζα.", "βεβαίωση", ["βεβαίωση", "αίτηση", "σφραγίδα"], "La constancia de trabajo es *η βεβαίωση εργασίας*: algo que una oficina «asegura» (*βέβαιος*, seguro). *η αίτηση* es lo que vos pedís; *η σφραγίδα*, el sello."),
        ch(0, "Elegí: «Ayer presenté la solicitud».", "Χθες ___ την αίτηση στον δήμο.", "κατέθεσα", ["κατέθεσα", "κατατέθηκε", "καταθέσω"], "En los verbos con prefijo, el aumento va después del prefijo: *κατα-θέτω → κατ-έ-θεσα*. *κατάθεσα* no existe, y *καταθέσω* es el tema de *να / θα*, no un pasado."),
        li(0, "προθεσμία", ["προθεσμία", "προσφορά", "πρωτόκολλο"], "*η προθεσμία*: el plazo, con el acento en -μί-. *προσφορά* es la oferta y *πρωτόκολλο*, el registro de entrada."),
        cz(0, "Completá el encabezado formal a una señora (estimada, muy formal).", "___ κυρία Νικολάου,", "Αξιότιμη", note="Con una señora, *αξιότιμη*: el vocativo femenino es igual al nominativo. Con un señor sería *αξιότιμε*."),
        cz(0, "Completá con el aoristo de υπογράφω (yo).", "___ τη σύμβαση την περασμένη Δευτέρα.", "Υπέγραψα", ["υπέγραψα"], note="*υπο-γράφω → υπ-έ-γραψα*: el aumento entra entre el prefijo y el verbo, y la ο de *υπο-* se cae delante de la ε."),
        cz(0, "Completá con el aoristo de εκδίδω (él).", "Ο δήμος ___ το πιστοποιητικό σε δύο μέρες.", "εξέδωσε", note="*εκ-δίδω → εξ-έ-δωσα*: el aumento va adentro, y la κ de *εκ-* se vuelve ξ delante de vocal (como «ex-» en «exhalar»)."),
        cz(0, "Completá con el aoristo de εγκρίνω (ella).", "Η υπηρεσία ___ την αίτησή μου.", "ενέκρινε", note="*εγ-κρίνω → εν-έ-κρινα*: el aumento entra después del prefijo, que delante de vocal se escribe *εν-*. *εγκρίνω* tiene el *κρίνω* (juzgar) de «crítica» y «criterio»."),
        cz(0, "Completá con υποβάλλω (yo), después de να.", "Πρέπει να ___ την αίτηση μέχρι την Παρασκευή.", "υποβάλω", note="Una vez, antes del viernes: el tema del aoristo, con una sola λ, *να υποβάλω*. La doble λ es del presente, *υποβάλλω*; en el subjuntivo va una sola, como en *να βάλω*."),
        tr(0, "Presenté la solicitud el lunes.", "Κατέθεσα την αίτηση τη Δευτέρα.", ["Έκανα την αίτηση τη Δευτέρα.", "Υπέβαλα την αίτηση τη Δευτέρα.", "Τη Δευτέρα κατέθεσα την αίτηση.", "Τη Δευτέρα υπέβαλα την αίτηση."], "«Presentar» una solicitud es *καταθέτω* o *υποβάλλω*; una vez, en el pasado, aoristo con el aumento adentro: *κατέθεσα*, *υπέβαλα*. «El lunes» es *τη Δευτέρα*, sin preposición."),
        tr(0, "¿Qué documentos hacen falta para el certificado?", "Ποια δικαιολογητικά χρειάζονται για το πιστοποιητικό;", ["Ποια έγγραφα χρειάζονται για το πιστοποιητικό;", "Τι έγγραφα χρειάζονται για το πιστοποιητικό;", "Ποια δικαιολογητικά απαιτούνται για το πιστοποιητικό;", "Τι δικαιολογητικά χρειάζονται για το πιστοποιητικό;", "Για το πιστοποιητικό ποια δικαιολογητικά χρειάζονται;", "Τι δικαιολογητικά απαιτούνται για το πιστοποιητικό;"], "Los papeles de un trámite son *τα δικαιολογητικά*, plural neutro: por eso *ποια* y *χρειάζονται* (hacen falta, en plural, como en castellano)."),
        ty(0, "Escribí el comienzo de un mail formal al señor Papadópoulos (Παπαδόπουλος).", "Estimado señor Papadópoulos:", "Αξιότιμε κύριε Παπαδόπουλε,", ["Αξιότιμε κύριε Παπαδόπουλε"], "Todo en vocativo, porque le hablás a él: *αξιότιμε, κύριε, Παπαδόπουλε*. Los dos puntos del castellano son una coma en griego."),
        fx(0, "Αξιότιμος κύριε Γεωργίου, σας γράφω για την αίτησή μου.", "Αξιότιμος", "Αξιότιμε", "vocativo", "*κύριε* ya está en vocativo: el adjetivo tiene que acompañarlo, *Αξιότιμε*. El castellano «Estimado» no cambia y por eso se escapa el nominativo."),
        di(0, "Αξιότιμη κυρία Νικολάου, σας γράφω σχετικά με την αίτησή μου.", note="*Αξιότιμη* con ο y η al final; *σχετικά* con ε; *αίτησή μου* lleva dos acentos, porque el pronombre se apoya en la palabra."),
        # parte 1 — la pasiva de las oficinas (16-33)
        ch(1, "Elegí: «Se ruega a los pasajeros…».", "___ οι επιβάτες να κρατούν τα εισιτήριά τους.", "Παρακαλούνται", ["Παρακαλούνται", "Παρακαλείται", "Παρακαλούν"], "A los pasajeros (varios) se les ruega: pasiva plural, *παρακαλούνται*. *Παρακαλείται* es para uno solo, y *παρακαλούν* sería «los pasajeros ruegan»."),
        ch(1, "Un cartel les habla a ustedes. Elegí.", "___ να κλείνετε την πόρτα.", "Παρακαλείσθε", ["Παρακαλείσθε", "Παρακαλούνται", "Παρακαλείται"], "*κλείνετε* es «ustedes»: el pedido también, *παρακαλείσθε* («se les ruega»). *Παρακαλούνται* y *παρακαλείται* hablan de otros (ellos, él)."),
        ch(1, "Elegí: «Para el permiso se requieren tres documentos».", "Για την άδεια ___ τρία δικαιολογητικά.", "απαιτούνται", ["απαιτούνται", "απαιτείται", "απαιτούν"], "*τρία δικαιολογητικά* es plural: la pasiva concuerda, *απαιτούνται*. El «se requiere tres documentos» que a veces se oye en castellano en griego no pasa."),
        ch(1, "¿Qué significa?", "Η αίτηση υποβάλλεται ηλεκτρονικά.", "La solicitud se presenta por internet.", ["La solicitud se presenta por internet.", "La solicitud fue presentada por internet.", "Presentá la solicitud por internet."], "*υποβάλλεται* es pasiva en presente: «se presenta». «Fue presentada» sería el aoristo *υποβλήθηκε*, y «presentá» un imperativo."),
        li(1, "απαιτούνται", ["απαιτούνται", "απαιτείται", "απαιτούν"], "*απαιτούνται*: «se requieren», con -ούνται al final. *απαιτείται* es el singular y *απαιτούν*, «exigen»."),
        ch(1, "Elegí: «La solicitud fue aprobada ayer».", "Η αίτηση ___ χθες.", "εγκρίθηκε", ["εγκρίθηκε", "ενέκρινε", "εγκρίνεται"], "Una vez y en pasiva: aoristo pasivo, *εγκρίθηκε*, sin aumento. *ενέκρινε* es activo («aprobó», y entonces la solicitud aprobaría algo) y *εγκρίνεται* es presente."),
        cz(1, PAS + " (παρέχω)", "Στους πολίτες ___ δωρεάν πληροφορίες.", "παρέχονται", note="*πληροφορίες* es plural: «se brindan», *παρέχονται*. La pasiva de *παρέχω* es como la de *γράφω*: -εται, -ονται."),
        cz(1, PAS + " (απαιτώ)", "Για το πιστοποιητικό ___ η ταυτότητά σας.", "απαιτείται", note="Una sola cosa, la identidad: *απαιτείται*, «se requiere». *απαιτώ* es un verbo en -ώ, y su pasiva va como *θεωρείται*."),
        cz(1, PAS + " (υποβάλλω)", "Οι αιτήσεις ___ μέχρι τις 30 Ιουνίου.", "υποβάλλονται", note="*Οι αιτήσεις*, plural: *υποβάλλονται*, «se presentan». En el presente, *υποβάλλω* lleva doble λ."),
        cz(1, "Completá con la forma formal de «se les ruega» (a ustedes).", "___ να περιμένετε στη σειρά σας.", "Παρακαλείσθε", ["Παρακαλείστε", "παρακαλείσθε", "παρακαλείστε"], note="A ustedes, en un cartel: *παρακαλείσθε*, la forma culta con θ. En lo hablado se oye *παρακαλείστε*; las dos valen."),
        cz(1, "Completá con el aoristo pasivo de εκδίδω: «fue expedido».", "Το πιστοποιητικό ___ τη Δευτέρα.", "εκδόθηκε", note="El aoristo pasivo de *εκδίδω* toma el tema de *εξέδωσα*, sin aumento y sin la -ξ-: *εκδόθηκε*."),
        tr(1, "Se requieren dos fotos.", "Απαιτούνται δύο φωτογραφίες.", ["Χρειάζονται δύο φωτογραφίες."], "«Se requieren», plural porque son dos fotos: *απαιτούνται*. En la charla, *χρειάζονται*."),
        tr(1, "Se ruega a los interesados que llamen a la oficina (la oficina pública: η υπηρεσία).", "Παρακαλούνται οι ενδιαφερόμενοι να τηλεφωνήσουν στην υπηρεσία.", ["Οι ενδιαφερόμενοι παρακαλούνται να τηλεφωνήσουν στην υπηρεσία.", "Παρακαλούνται οι ενδιαφερόμενοι να τηλεφωνούν στην υπηρεσία.", "Οι ενδιαφερόμενοι παρακαλούνται να τηλεφωνούν στην υπηρεσία."], "«Se ruega a los interesados»: los interesados son el sujeto de la pasiva, *παρακαλούνται οι ενδιαφερόμενοι* (semana 40). El «que llamen» del castellano es *να* + subjuntivo."),
        ty(1, "Pasá a la pasiva, sin decir quién lo hace.", "Η υπηρεσία εκδίδει τα πιστοποιητικά σε τρεις μέρες.", "Τα πιστοποιητικά εκδίδονται σε τρεις μέρες.", ["Σε τρεις μέρες εκδίδονται τα πιστοποιητικά.", "Εκδίδονται τα πιστοποιητικά σε τρεις μέρες.", "Τα πιστοποιητικά εκδίδονται μέσα σε τρεις μέρες."], "El objeto (*τα πιστοποιητικά*) pasa a ser sujeto, en nominativo, y el verbo va en plural: *εκδίδονται*, «se expiden»."),
        fx(1, "Για την άδεια απαιτείται τρία δικαιολογητικά.", "απαιτείται", "απαιτούνται", "concordancia", "*τρία δικαιολογητικά* es plural, así que el verbo también: *απαιτούνται*. En griego la pasiva concuerda con lo que se requiere."),
        fx(1, "Η αίτηση εγκρίνεται χθες.", "εγκρίνεται", "εγκρίθηκε", "tiempo", "*χθες* pide un pasado de una vez: aoristo pasivo, *εγκρίθηκε* («fue aprobada»). *εγκρίνεται* es presente, «se aprueba»."),
        di(1, "Παρακαλούνται οι ενδιαφερόμενοι να υποβάλουν τα δικαιολογητικά.", note="*παρακαλούνται* con ου y αι; *ενδιαφερόμενοι* con οι al final; *να υποβάλουν* con una sola λ."),
        # parte 2 — cómo habla una ley (34-50)
        ch(2, "En una ley: «El Presidente será elegido por el Parlamento».", "Ο Πρόεδρος της Δημοκρατίας ___ από τη Βουλή.", "εκλέγεται", ["εκλέγεται", "εκλέγει", "εκλέγουν"], "La ley habla en presente y, acá, en pasiva: *εκλέγεται από τη Βουλή*. *εκλέγει* diría que el Presidente elige, y *εκλέγουν* no tiene sujeto."),
        ch(2, "Elegí: «tiene derecho a».", "Κάθε εργαζόμενος ___ να πάρει άδεια.", "δικαιούται", ["δικαιούται", "οφείλει", "απαιτείται"], "«Tener derecho a» es *δικαιούται να*. *οφείλει να* es «está obligado a», lo contrario; *απαιτείται* es «se requiere»."),
        ch(2, "Elegí: «está obligado a».", "Ο εργοδότης ___ να πληρώνει τον μισθό στην ώρα του.", "οφείλει", ["οφείλει", "δικαιούται", "παρέχεται"], "Una obligación de la ley: *οφείλει να*. *δικαιούται* sería un derecho del empleador, y *παρέχεται* es pasiva («se brinda»)."),
        ch(2, "Elegí: «Debe de estar en la oficina» (es una suposición).", "Δεν απαντάει στο κινητό. ___ στο γραφείο.", "Θα είναι", ["Θα είναι", "Οφείλει να είναι", "Δικαιούται να είναι"], "El «deber de» del castellano supone; *οφείλω* solo obliga. Para suponer, *θα* + verbo (semana 32): *θα είναι*."),
        li(2, "παράγραφος", ["παράγραφος", "παράβαση", "πρόεδρος"], "*η παράγραφος*: el párrafo, con el acento en -ρά-. *παράβαση* es la infracción y *πρόεδρος*, el presidente."),
        ch(2, "Elegí el adjetivo.", "Η Βουλή έχει τη ___ εξουσία: ψηφίζει τους νόμους.", "νομοθετική", ["νομοθετική", "εκτελεστική", "δικαστική"], "Votar las leyes es el poder legislativo: *νομοθετική*, de *νόμος* + *θέτω*. *εκτελεστική* las aplica y *δικαστική* juzga."),
        cz(2, "Completá con δικαιούμαι (ellos).", "Όλοι οι εργαζόμενοι ___ να πάρουν άδεια είκοσι μέρες τον χρόνο.", "δικαιούνται", note="*δικαιούμαι* se conjuga como *θεωρούμαι*: ellos, *δικαιούνται*. Es el «tienen derecho a» de la ley."),
        cz(2, "Completá con οφείλω (él).", "Κάθε πολίτης ___ να πληρώνει τους φόρους του.", "οφείλει", note="«Está obligado a», en la ley: *οφείλει να*. El castellano diría «deberá pagar»; el griego, presente."),
        cz(2, "Completá: «Según el artículo 16, inciso 4…».", "Σύμφωνα με το άρθρο 16, ___ 4, η παιδεία είναι δωρεάν.", "παράγραφος", ["παράγραφο"], note="La cita es *άρθρο 16, παράγραφος 4*. Muchos ponen también el acusativo, *παράγραφο*, porque sigue a *σύμφωνα με το άρθρο*: valen las dos."),
        cz(2, "Completá con el contrario de νόμιμος.", "Είναι ___ να καπνίζεις στο λεωφορείο.", "παράνομο", note="Lo contrario de *νόμιμος* es *παράνομος*, lo que está «al costado» de la ley. Con *είναι… να*, neutro: *παράνομο*."),
        cz(2, "Completá con el verbo de «violar, infringir» (él).", "Ο νέος νόμος ___ το Σύνταγμα.", "παραβιάζει", note="«Viola» es *παραβιάζει*: *παρά* (contra) + *βία* (fuerza), «forzar». Lo contrario es *κατοχυρώνει* (garantiza)."),
        tr(2, "El contrato no es válido sin firma (la firma: η υπογραφή).", "Η σύμβαση δεν είναι έγκυρη χωρίς υπογραφή.", ["Το συμβόλαιο δεν είναι έγκυρο χωρίς υπογραφή.", "Χωρίς υπογραφή η σύμβαση δεν είναι έγκυρη.", "Χωρίς υπογραφή το συμβόλαιο δεν είναι έγκυρο.", "Η σύμβαση είναι άκυρη χωρίς υπογραφή.", "Το συμβόλαιο είναι άκυρο χωρίς υπογραφή.", "Χωρίς υπογραφή η σύμβαση είναι άκυρη.", "Χωρίς υπογραφή το συμβόλαιο είναι άκυρο."], "«Válido» es *έγκυρος* y concuerda: *η σύμβαση… έγκυρη*, *το συμβόλαιο… έγκυρο*. «No válido» también es *άκυρος*."),
        tr(2, "Todo ciudadano tiene derecho a votar.", "Κάθε πολίτης δικαιούται να ψηφίζει.", ["Κάθε πολίτης δικαιούται να ψηφίσει.", "Κάθε πολίτης έχει δικαίωμα να ψηφίζει.", "Κάθε πολίτης έχει το δικαίωμα να ψηφίζει.", "Κάθε πολίτης έχει δικαίωμα να ψηφίσει.", "Κάθε πολίτης έχει το δικαίωμα να ψηφίσει."], "«Tiene derecho a» es *δικαιούται να* (o *έχει δικαίωμα να*), y el «votar» del castellano es *να* + subjuntivo."),
        tr(2, "Esta ley viola la Constitución.", "Αυτός ο νόμος παραβιάζει το Σύνταγμα.", ["Ο νόμος αυτός παραβιάζει το Σύνταγμα."], "*παραβιάζω* es «violar» una norma. *ο νόμος* es masculino: *αυτός ο νόμος*, con el artículo, como «esta ley» pide en griego."),
        ty(2, "Reescribí con δικαιούται en lugar de έχει δικαίωμα.", "Ο εργαζόμενος έχει δικαίωμα να πάρει άδεια.", "Ο εργαζόμενος δικαιούται να πάρει άδεια.", ["Δικαιούται να πάρει άδεια ο εργαζόμενος."], note="*έχει δικαίωμα να* (charla) y *δικαιούται να* (ley) dicen lo mismo. No se juntan: ni *έχει δικαιούται*."),
        fx(2, "Ο Πρόεδρος της Δημοκρατίας εκλέγει από τη Βουλή.", "εκλέγει", "εκλέγεται", "voz", "Al Presidente lo eligen: pasiva, *εκλέγεται*, y quién lo hace va con *από*. *εκλέγει* diría que él elige."),
        fx(2, "Η αίτηση χωρίς σφραγίδα είναι παράνομη.", "παράνομη", "άκυρη", "léxico", "Un papel sin sello no está prohibido: no vale. Eso es *άκυρη* (nula). *παράνομη* es «ilegal»."),
        di(2, "Κάθε πολίτης δικαιούται να υποβάλει αίτηση στις υπηρεσίες.", note="*δικαιούται* con ου y αι; *υποβάλει* con una λ (es el subjuntivo); *υπηρεσίες* con η, ε y ιε."),
    ],
    "lecturas": [
        {
            "emoji": "📜",
            "title": "Από το Σύνταγμα του 1844 στο Σύνταγμα του 1975",
            "tema": "historia",
            "grammar": "La pasiva en la historia: καταργήθηκε, καθιερώθηκε, αναθεωρήθηκε, εκλέγεται",
            "text": """
Όταν ο Όθωνας έφτασε στο Ναύπλιο το 1833, η Ελλάδα δεν είχε Σύνταγμα. Ο νεαρός Βαυαρός βασιλιάς και οι σύμβουλοί του από τη Βαυαρία κυβερνούσαν χωρίς Βουλή, και πολλοί Έλληνες που είχαν πολεμήσει στην Επανάσταση ένιωθαν ότι άλλοι είχαν πάρει τον αγώνα τους. Το 1834 η πρωτεύουσα πήγε στην Αθήνα, αλλά η εξουσία έμεινε στα χέρια ενός ανθρώπου.

Τη νύχτα της 3ης Σεπτεμβρίου 1843 ο στρατός της Αθήνας, με αρχηγό τον Δημήτριο Καλλέργη, πήγε μπροστά στο παλάτι. Μαζί του ήρθε και πολύς κόσμος. Ζητούσαν ένα πράγμα: Σύνταγμα. Ο Όθωνας στην αρχή δεν ήθελε, αλλά την ίδια μέρα υποχώρησε. Η πλατεία μπροστά στο παλάτι πήρε τότε το όνομα που έχει ακόμα, πλατεία Συντάγματος, και το παλάτι είναι σήμερα η Βουλή των Ελλήνων.

Το Σύνταγμα του 1844 έκανε την Ελλάδα συνταγματική μοναρχία. Ο βασιλιάς έμενε, αλλά οι νόμοι ψηφίζονταν πια από μια Βουλή εκλεγμένη από τον λαό και από μια Γερουσία που διάλεγε ο βασιλιάς. Ωστόσο, ο Όθωνας συνέχισε να ανακατεύεται στις εκλογές, και το 1862 μια νέα εξέγερση τον έδιωξε από τη χώρα.

Νέος βασιλιάς έγινε ένας πρίγκιπας από τη Δανία, δεκαεπτά χρονών, ο Γεώργιος ο Α΄. Το Σύνταγμα του 1864 ήταν πολύ πιο δημοκρατικό. Η Γερουσία καταργήθηκε και έμεινε μόνο η Βουλή, ενώ όλοι οι άντρες ψήφιζαν. Το πιο σημαντικό ήταν μια αρχή: όλες οι εξουσίες πηγάζουν από το έθνος, όχι από τον βασιλιά. Οι Έλληνες ονόμασαν αυτό το πολίτευμα «βασιλευομένη δημοκρατία». Το 1875 καθιερώθηκε και η αρχή της «δεδηλωμένης»: ο βασιλιάς όφειλε να κάνει πρωθυπουργό αυτόν που έχει την εμπιστοσύνη της Βουλής.

Το 1911, με πρωθυπουργό τον Βενιζέλο, έγινε μια μεγάλη αναθεώρηση. Τα δικαιώματα των πολιτών κατοχυρώθηκαν καλύτερα, το δημοτικό σχολείο έγινε υποχρεωτικό και δωρεάν, και οι δικαστές και οι δημόσιοι υπάλληλοι προστατεύτηκαν από τις αλλαγές κάθε κυβέρνησης.

Ο εικοστός αιώνας όμως ήταν δύσκολος για τα Συντάγματα. Η χώρα έγινε δημοκρατία χωρίς βασιλιά το 1924 και ξανά βασιλεία το 1935· ακολούθησαν η δικτατορία του Μεταξά, ο πόλεμος, ο Εμφύλιος και, από το 1967 ως το 1974, η δικτατορία των συνταγματαρχών. Οι γυναίκες ψήφισαν σε εθνικές εκλογές για πρώτη φορά μόλις το 1956.

Τον Ιούλιο του 1974 η δικτατορία έπεσε. Στις 8 Δεκεμβρίου 1974 έγινε δημοψήφισμα για το πολίτευμα, και σχεδόν το 70% των ψηφοφόρων ψήφισε κατά της βασιλείας. Το 1975 η Βουλή ψήφισε νέο Σύνταγμα: η Ελλάδα είναι από τότε «Προεδρευόμενη Κοινοβουλευτική Δημοκρατία», με Πρόεδρο που εκλέγεται από τη Βουλή. Αυτό το Σύνταγμα ισχύει ακόμα· αναθεωρήθηκε το 1986, το 2001, το 2008 και το 2019. Δεν αλλάζει όμως εύκολα: για κάθε αναθεώρηση χρειάζονται δύο Βουλές, η μία μετά την άλλη.
""",
            "gloss": {
                "ένιωθαν": "sentían (de νιώθω)",
                "ακολούθησαν": "siguieron, vinieron después (de ακολουθώ)",
                "όθωνας": "Otón (Otto de Baviera), rey de Grecia de 1833 a 1862",
                "βαυαρός": "bávaro",
                "σύμβουλοί": "sus consejeros (de ο σύμβουλος)",
                "καλλέργη": "Kallergis (Dimitrios Kallergis, coronel)",
                "γερουσία": "el Senado",
                "ανακατεύεται": "meterse, entrometerse",
                "έδιωξε": "echó (de διώχνω)",
                "πρίγκιπας": "príncipe",
                "πηγάζουν": "emanan, nacen (de πηγάζω; η πηγή: la fuente)",
                "πολίτευμα": "el régimen político, la forma de gobierno",
                "βασιλευομένη": "coronada (literalmente, «reinada»)",
                "δεδηλωμένης": "la «declarada» (la confianza declarada del Parlamento)",
                "προστατεύτηκαν": "fueron protegidos (de προστατεύω)",
                "δικτατορία": "la dictadura",
                "μεταξά": "Metaxás (Ioannis Metaxás, dictador de 1936 a 1941)",
                "συνταγματαρχών": "de los coroneles (de ο συνταγματάρχης)",
                "ψηφοφόρων": "de los votantes (de ο ψηφοφόρος)",
                "προεδρευόμενη": "presidida, con un presidente a la cabeza",
                "κοινοβουλευτική": "parlamentaria",
            },
            "questions": [
                ["Πώς κυβερνούσε ο Όθωνας πριν από το 1843;", ["Χωρίς Βουλή, με συμβούλους από τη Βαυαρία", "Με μια Γερουσία που διάλεγε ο λαός", "Μαζί με τους αρχηγούς της Επανάστασης"], "Χωρίς Βουλή, με συμβούλους από τη Βαυαρία"],
                ["Τι άλλαξε στη Βουλή με το Σύνταγμα του 1864;", ["Καταργήθηκε η Γερουσία", "Ιδρύθηκε η Γερουσία", "Ψήφισαν και οι γυναίκες"], "Καταργήθηκε η Γερουσία"],
                ["Πώς αλλάζει το Σύνταγμα του 1975;", ["Με δύο Βουλές, τη μία μετά την άλλη", "Με δημοψήφισμα όλων των ψηφοφόρων", "Με απόφαση του Προέδρου και της Βουλής"], "Με δύο Βουλές, τη μία μετά την άλλη"],
            ],
            "vf": [
                ["Το παλάτι του Όθωνα είναι σήμερα η Βουλή των Ελλήνων.", "σωστό"],
                ["Στο δημοψήφισμα του 1974 οι περισσότεροι ψήφισαν υπέρ της βασιλείας.", "λάθος", "σχεδόν το 70% των ψηφοφόρων ψήφισε κατά της βασιλείας"],
                ["Ο Γεώργιος ο Α΄ μιλούσε καλά ελληνικά όταν έφτασε στη χώρα.", "δεν αναφέρεται"],
                ["Ο Καλλέργης έγινε αργότερα πρωθυπουργός.", "δεν αναφέρεται"],
                ["Ο Όθωνας πέθανε στη Βαυαρία.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los 5 verbos en aoristo pasivo (-θηκε, -θηκαν, -τηκαν)",
                     "targets": ["καταργήθηκε", "καθιερώθηκε", "κατοχυρώθηκαν", "προστατεύτηκαν", "αναθεωρήθηκε"]},
        },
        {
            "emoji": "⚖️",
            "title": "Τα δικαιώματα του πολίτη",
            "tema": "política",
            "grammar": "El lenguaje de la ley: άρθρο, παράγραφος, οφείλει, δικαιούται, υποχρεούνται, παρέχεται",
            "text": """
Το Σύνταγμα της Ελλάδας έχει 120 άρθρα. Δεν είναι λογοτεχνία: είναι γραμμένο στη γλώσσα του νόμου, με παραγράφους, με «οφείλει» και με «δικαιούται». Αξίζει όμως να το διαβάσει κανείς, γιατί λέει ποιος έχει την εξουσία και τι δεν μπορεί να κάνει με αυτήν. Ας δούμε μερικά άρθρα και μερικές φράσεις από το ίδιο το κείμενο.

Το άρθρο 1 αρχίζει έτσι: «Το πολίτευμα της Ελλάδας είναι Προεδρευόμενη Κοινοβουλευτική Δημοκρατία». Και συνεχίζει: «Θεμέλιο του πολιτεύματος είναι η λαϊκή κυριαρχία». Με άλλα λόγια, το κράτος δεν ανήκει σε κανέναν βασιλιά ούτε σε κανένα κόμμα· όλες οι εξουσίες πηγάζουν από τον λαό.

Το άρθρο 4 λέει ότι «οι Έλληνες είναι ίσοι ενώπιον του νόμου» και ότι οι άντρες και οι γυναίκες έχουν ίσα δικαιώματα και υποχρεώσεις. Το άρθρο 9 κατοχυρώνει κάτι πολύ σημαντικό: το σπίτι του καθενός είναι «άσυλο». Η αστυνομία δεν μπαίνει σε ένα σπίτι όποτε θέλει, αλλά μόνο όπως ορίζει ο νόμος και με την παρουσία δικαστικού.

Ένα άρθρο που αφορά άμεσα την καθημερινή ζωή είναι το 10. Ο καθένας δικαιούται να απευθυνθεί γραπτώς στις αρχές, και οι αρχές οφείλουν να απαντήσουν σύντομα και να εξηγήσουν την απόφασή τους. Δηλαδή, όταν υποβάλλετε μια αίτηση στην εφορία ή στον δήμο, η υπηρεσία δεν μπορεί απλώς να μη σας απαντήσει. Αν δεν απαντήσει, παραβιάζει το Σύνταγμα.

Το άρθρο 16 λέει ότι η παιδεία είναι βασική αποστολή του κράτους και ότι όλοι οι Έλληνες δικαιούνται δωρεάν παιδεία, σε όλες τις βαθμίδες, στα σχολεία και στα πανεπιστήμια του κράτους. Το ίδιο άρθρο ορίζει ότι η ανώτατη εκπαίδευση παρέχεται μόνο από ιδρύματα του Δημοσίου. Γι' αυτό στην Ελλάδα η συζήτηση για τα ιδιωτικά πανεπιστήμια δεν είναι μόνο πολιτικό αλλά και συνταγματικό ζήτημα.

Τα δικαιώματα όμως έρχονται μαζί με υποχρεώσεις. Σύμφωνα με το άρθρο 25, το κράτος δικαιούται να ζητάει από όλους τους πολίτες κοινωνική και εθνική αλληλεγγύη. Και σύμφωνα με το άρθρο 51, η ψήφος είναι υποχρεωτική, παρόλο που σήμερα κανείς δεν πληρώνει πρόστιμο αν δεν ψηφίσει.

Το τελευταίο άρθρο, το 120, κλείνει με μια πολύ γνωστή φράση. Λέει ότι η τήρηση του Συντάγματος επαφίεται στον πατριωτισμό των Ελλήνων, «που δικαιούνται και υποχρεούνται να αντιστέκονται με κάθε μέσο» σε όποιον προσπαθεί να το καταλύσει με τη βία. Το πρώτο μέρος της φράσης υπήρχε και σε παλιότερα Συντάγματα. Το δικαίωμα και η υποχρέωση της αντίστασης όμως γράφτηκαν το 1975, λιγότερο από έναν χρόνο μετά το τέλος της δικτατορίας, και αυτό εξηγεί πολλά.
""",
            "gloss": {
                "λογοτεχνία": "literatura",
                "θεμέλιο": "el fundamento, el cimiento",
                "κυριαρχία": "la soberanía",
                "πολίτευμα": "el régimen político, la forma de gobierno",
                "πολιτεύματος": "del régimen político",
                "πηγάζουν": "emanan, nacen (de πηγάζω; η πηγή: la fuente)",
                "ενώπιον": "ante, delante de",
                "άσυλο": "asilo, lugar inviolable",
                "ορίζει": "establece, dispone (de ορίζω)",
                "όποτε": "cuando sea, cada vez que",
                "γραπτώς": "por escrito",
                "δικαστικού": "de un funcionario judicial",
                "απευθυνθεί": "dirigirse (de απευθύνομαι)",
                "αρχές": "las autoridades (también «los principios»)",
                "αποστολή": "la misión",
                "βαθμίδες": "los niveles (de la enseñanza)",
                "ανώτατη": "superior (η ανώτατη εκπαίδευση: la educación universitaria)",
                "ιδρύματα": "instituciones (de το ίδρυμα)",
                "αλληλεγγύη": "la solidaridad",
                "βία": "la violencia, la fuerza",
                "δικτατορίας": "de la dictadura",
                "αντίστασης": "de la resistencia (de η αντίσταση)",
                "τήρηση": "el cumplimiento, el respeto",
                "επαφίεται": "queda confiada (culto)",
                "αντιστέκονται": "resistir (de αντιστέκομαι)",
                "καταλύσει": "derribar, abolir (de καταλύω)",
            },
            "questions": [
                ["Τι λέει το άρθρο 10;", ["Ότι οι αρχές οφείλουν να απαντούν", "Ότι το σπίτι του καθενός είναι άσυλο", "Ότι όλοι δικαιούνται δωρεάν παιδεία"], "Ότι οι αρχές οφείλουν να απαντούν"],
                ["Από ποιον παρέχεται η ανώτατη εκπαίδευση, σύμφωνα με το άρθρο 16;", ["Από ιδρύματα του Δημοσίου", "Από ιδιωτικά πανεπιστήμια", "Από όλα τα πανεπιστήμια"], "Από ιδρύματα του Δημοσίου"],
                ["Πότε γράφτηκε στο άρθρο 120 το δικαίωμα της αντίστασης;", ["Το 1975, μετά τη δικτατορία", "Πριν αρχίσει η δικτατορία", "Στα χρόνια της δικτατορίας"], "Το 1975, μετά τη δικτατορία"],
            ],
            "vf": [
                ["Σύμφωνα με το άρθρο 4, οι άντρες και οι γυναίκες έχουν ίσα δικαιώματα.", "σωστό"],
                ["Η αστυνομία μπορεί να μπει σε ένα σπίτι όποτε θέλει.", "λάθος", "Η αστυνομία δεν μπαίνει σε ένα σπίτι όποτε θέλει, αλλά μόνο όπως ορίζει ο νόμος"],
                ["Ο συγγραφέας του κειμένου είναι δικηγόρος.", "δεν αναφέρεται"],
                ["Η εφορία πρέπει να απαντάει στις αιτήσεις των πολιτών.", "σωστό"],
                ["Όποιος δεν ψηφίζει σήμερα πληρώνει πρόστιμο.", "λάθος", "σήμερα κανείς δεν πληρώνει πρόστιμο αν δεν ψηφίσει"],
            ],
            "hunt": {"label": "Tocá todas las formas de los verbos οφείλω, δικαιούμαι y υποχρεούμαι",
                     "targets": ["οφείλει", "δικαιούται", "οφείλουν", "δικαιούνται", "υποχρεούνται"]},
        },
    ],
}

WEEK["can"] = [
    ("Empezar y cerrar una carta o un mail formal: Αξιότιμε κύριε, Αξιότιμη κυρία, Με εκτίμηση", [1, 13, 2, 6, 14, 15]),
    ("Contar un trámite: presentar, expedir, aprobar y firmar (κατέθεσα, εξέδωσα, ενέκρινα, υπέγραψα)", [4, 7, 8, 9, 10, 11]),
    ("Entender y escribir la pasiva de carteles y formularios: παρακαλείσθε, απαιτούνται, παρέχεται, εκδόθηκε", [16, 22, 17, 18, 23, 27, 29]),
    ("Leer una ley: artículo, párrafo, οφείλει να, δικαιούται να, νόμιμος, άκυρος", [33, 39, 34, 40, 44, 45]),
]
