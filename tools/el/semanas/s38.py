# -*- coding: utf-8 -*-
"""Semana 38 — Χρόνια πολλά!  να para desear y exclamar (να 'σαι καλά, να ζήσετε, να τα εκατοστίσεις), la elisión de la lengua hablada (να 'ρθεις, μου 'πε, θα 'θελα) y las fórmulas de cada ocasión."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401


def ap(*xs):
    """Cada forma con apóstrofo, también con el apóstrofo curvo (’) del celular."""
    out = []
    for x in xs:
        for y in (x, x.replace("'", "’")):
            if y not in out:
                out.append(y)
    return out


WEEK = {
    "week": 38,
    "title": "Χρόνια πολλά!",
    "level": "B2",
    "focus": "Desear como un griego. Donde el castellano dice «¡que…!» («¡que te mejores!», «¡que la pases bien!»), el griego dice *να*: *Να γίνεις καλά! Να περάσεις καλά!* Y cada ocasión tiene su fórmula fija, que hay que saber de memoria porque no se traduce palabra por palabra.",
    "fare": "Saludar en un cumpleaños, un santo, un casamiento, un bautismo y un entierro; desear buen viaje, buen mes y buena Pascua; entender la lengua hablada, que se come vocales (*να 'ρθεις, μου 'πε*). Y leer cómo cayó Constantinopla en 1453 y cómo se vive la Pascua en un pueblo.",
    "tema": "να para desear y exclamar (να είσαι καλά, να ζήσεις, να σας ζήσει, να τα εκατοστίσεις, να ήξερες…!, πού να ξέρω;), la elisión (να 'σαι, να 'ρθεις, θα 'ρθω, μου 'πε, το 'χω, σ' αγαπώ), las fórmulas (καλή όρεξη, καλό μήνα, περαστικά, συγχαρητήρια, συλλυπητήρια, Χριστός ανέστη); las fiestas y la caída de Constantinopla",
    "keys": [
        "El «¡que…!» de los deseos es *να* + el verbo, como en la semana 11: *Να περάσεις καλά!* (una vez: tema del aoristo), *Να είσαι καλά!*, *Να προσέχεις!* (algo que dura: presente). Lo negativo, *να μη(ν)*: *Να μη χαθούμε!*",
        "Las bendiciones fijas: *Να ζήσεις!* (al que cumple años o festeja su santo), *Να ζήσετε!* (a los novios), *Να σας ζήσει!* (a los padres, por el hijo), *Να τα εκατοστίσεις!* (que llegues a los cien).",
        "*να* también exclama: *Να ήξερες…!* («¡si supieras…!»), *Πού να ξέρω;* («¿qué sé yo?»), *Τι να κάνουμε;* («¿qué le vamos a hacer?»).",
        "Hablando, el verbo pierde su primera vocal y queda un apóstrofo: *να 'σαι, να 'ρθεις, θα 'ρθω, μου 'πε, το 'χω*. Y la palabrita también puede perder la suya: *σ' αγαπώ, μ' αρέσει*. En un texto formal se escribe entero.",
        "Las fórmulas con *καλός* van en acusativo, porque por dentro dicen «te deseo…»: *Καλό μήνα!* (no *καλός μήνας*), *Καλή χρονιά!*, *Καλά Χριστούγεννα!*",
    ],
    "lesson": {
        "intro": "En Grecia no se pasa un día sin desearle algo a alguien: el lunes *καλή εβδομάδα*, el primero de mes *καλό μήνα*, al que come *καλή όρεξη*, al que estornuda *γείτσες*, al que se va *καλό ταξίδι*. Esta semana aprendés a hacerlo bien. La herramienta es una vieja conocida, *να*: el «¡que…!» del castellano. Después, la lengua hablada, que se come vocales y las reemplaza con un apóstrofo (*να 'ρθεις, μου 'πε*), como nuestro «pa' qué» o «m'hijo». Y al final, las fórmulas de cada ocasión, de la Pascua al entierro, con su respuesta: un griego no te deja sin contestar «*Αληθώς ανέστη!*».",
        "parts": [
            {"h": "Να: el «¡que…!» de los deseos", "blocks": [0, 1, 2]},
            {"h": "Να 'ρθεις, μου 'πε: la lengua que se come vocales", "blocks": [3, 4]},
            {"h": "Χρόνια πολλά: la fórmula de cada ocasión", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Να + verbo: «¡que te mejores!»",
                "r": "Nuestro «¡que…!» para desear es *να*: ***να** γίνεις καλά!*, ¡que te mejores!; ***να** περάσεις καλά!*, ¡que la pases bien!; ***να** είσαι καλά!*, ¡que estés bien!",
                "table": {"head": ["Deseo", "¿Una vez o dura?", "Castellano"], "rows": [
                    ["Να περάσεις καλά!", "una vez", "¡Que la pases bien!"],
                    ["Να γίνεις γρήγορα καλά!", "una vez", "¡Que te mejores pronto!"],
                    ["Να είσαι καλά!", "algo que dura", "¡Que estés bien! (y: ¡gracias!)"],
                    ["Να προσέχεις!", "algo que dura", "¡Cuidate!"],
                    ["Να μη χαθούμε!", "una vez, con «no»", "¡No nos perdamos!"],
                ]},
                "ex": [
                    ["Φεύγετε για τη Νάξο; *Να περάσετε* καλά!", "¿Se van a Naxos? ¡Que la pasen bien!"],
                    ["Έμαθα ότι είσαι άρρωστη. *Να γίνεις* γρήγορα καλά!", "Me enteré de que estás enferma. ¡Que te mejores pronto!"],
                    ["Ευχαριστώ για όλα, Νίκο. *Να είσαι* καλά!", "Gracias por todo, Nikos. ¡Que estés bien!"],
                    ["Καλό ταξίδι, και *να προσέχεις*!", "¡Buen viaje, y cuidate!"],
                    ["*Να πάνε* όλα καλά στην εξέταση!", "¡Que te vaya todo bien en el examen!"],
                ],
                "tip": "*Να είσαι καλά!* también es un «gracias» muy cariñoso.",
                "q": [
                    q("«¡Que la pases bien!» es…", "Να περάσεις καλά!",
                      ["Να περάσεις καλά!", "Ότι περάσεις καλά!", "Να θα περάσεις καλά!"],
                      why="El deseo se dice con *Να* y el verbo, sin *ότι* ni *θα*."),
                    q("A alguien con gripe le decís *Να γίνεις καλά* con el tema del aoristo porque…", "es un cambio que pasa una vez",
                      ["es un cambio que pasa una vez", "es algo que se repite todos los días", "es una orden"],
                      why="Curarse pasa una vez: tema del aoristo; *να είσαι καλά* dura, y va en presente."),
                    q("«¡No nos perdamos!» es…", "Να μη χαθούμε!", ["Να μη χαθούμε!", "Να δεν χαθούμε!", "Μη θα χαθούμε!"],
                      why="Con *να*, la negación es *μη(ν)*. *Δεν* va con lo que se afirma, no con lo que se desea."),
                ],
            },
            {
                "h": "Να ζήσεις, να σας ζήσει: las bendiciones de la vida",
                "r": ("Al que cumple años, ***Να ζήσεις!***, ¡que vivas!, o ***Να τα εκατοστίσεις!***, ¡que "
    "llegues a los cien! A los novios, ***Να ζήσετε!*** Y a los padres de un bebé, ***Να σας "
    "ζήσει!***, que les viva."),
                "table": {"head": ["A quién", "Qué le decís", "Qué quiere decir"], "rows": [
                    ["al que cumple años o tiene su santo", "Να ζήσεις! Να τα εκατοστίσεις!", "¡Que vivas! ¡Que llegues a los cien!"],
                    ["al que cumple, entre amigos", "Να μας ζήσεις!", "¡Que vivas (para nosotros)!"],
                    ["a los novios", "Να ζήσετε!", "¡Que vivan!"],
                    ["a los padres (nacimiento, bautismo)", "Να σας ζήσει!", "¡Que les viva (el hijo)!"],
                    ["a un soltero, en un casamiento", "Και στα δικά σου!", "¡Que pronto sea el tuyo!"],
                ]},
                "ex": [
                    ["Χρόνια πολλά, Ελένη! *Να τα εκατοστίσεις!*", "¡Feliz cumpleaños, Eleni! ¡Que llegues a los cien!"],
                    ["Συγχαρητήρια στη νύφη και στον γαμπρό! *Να ζήσετε!*", "¡Felicitaciones a la novia y al novio! ¡Que vivan!"],
                    ["Κυρία Μαρία, *να σας ζήσει* το μωρό!", "Señora María, ¡que les viva el bebé!"],
                    ["Η νύφη στην Άννα: «Ευχαριστώ! *Και στα δικά σου!*»", "La novia, a Ana: «¡Gracias! ¡Que pronto sea el tuyo!»"],
                ],
                "warn": "En la última, el que vive es el hijo. Por eso es *ζήσει*, «que viva él».",
                "q": [
                    q("En el bautismo, a los padres:", "Να σας ζήσει!", ["Να σας ζήσει!", "Να ζήσετε!", "Να ζήσεις!"],
                      why="El que vive es el hijo, *ζήσει*, y los padres son *σας*: «que les viva»."),
                    q("A los novios:", "Να ζήσετε!", ["Να ζήσετε!", "Να σας ζήσει!", "Να τα εκατοστίσεις!"],
                      why="Los que viven son ellos dos, «ustedes»: *ζήσετε*."),
                    q("*Να τα εκατοστίσεις!* se dice…", "en un cumpleaños o un santo", ["en un cumpleaños o un santo", "en un entierro", "a alguien enfermo"],
                      why="*Εκατοστίσεις* tiene *εκατό*, cien: que llegues a los cien. A un enfermo, *περαστικά*."),
                ],
            },
            {
                "h": "Να para exclamar: «¡si supieras!», «¿qué sé yo?»",
                "r": ("*Να* también sirve para exclamar. ***Να ήξερες** πόσο κουράστηκα!* es «¡si supieras "
    "cuánto me cansé!». ***Να δεις που** θα έρθει!* es «¡vas a ver que viene!»."),
  "p": [("También va en preguntas que no esperan respuesta. ***Πού να ξέρω;*** es «¿qué sé yo?». "
     "***Τι να κάνουμε;*** es «¿qué le vamos a hacer?».")],
                "table": {"head": ["Griego", "Castellano", "Qué hace"], "rows": [
                    ["Να ήξερες…!", "¡Si supieras…!", "exclama lo que el otro no sabe"],
                    ["Να έβλεπες…!", "¡Si vieras…!", "exclama lo que el otro no ve"],
                    ["Να δεις που…!", "¡Vas a ver que…!", "anuncia algo"],
                    ["Πού να ξέρω;", "¿Qué sé yo?", "no tengo idea"],
                    ["Τι να κάνουμε;", "¿Qué le vamos a hacer?", "resignación"],
                ]},
                "ex": [
                    ["*Να ήξερες* πόσο δούλεψα σήμερα!", "¡Si supieras cuánto trabajé hoy!"],
                    ["*Να έβλεπες* το χωριό το Πάσχα!", "¡Si vieras el pueblo en Pascua!"],
                    ["*Να δεις* που θα αργήσει πάλι!", "¡Vas a ver que llega tarde otra vez!"],
                    ["— Πού είναι ο Πέτρος; — *Πού να ξέρω;*", "— ¿Dónde está Petros? — ¿Qué sé yo?"],
                    ["Χάσαμε το πλοίο. *Τι να κάνουμε;*", "Perdimos el barco. ¿Qué le vamos a hacer?"],
                ],
                "warn": ("*Να **ήξερες*** es «si supieras», porque el otro no lo sabe. *Να **ξέρεις*** es «que "
    "sepas», porque se lo estás diciendo."),
                "q": [
                    q("«¡Si supieras cuánto me cansé!» es…", "Να ήξερες πόσο κουράστηκα!",
                      ["Να ήξερες πόσο κουράστηκα!", "Να ξέρεις πόσο κουράστηκα!", "Αν ξέρεις πόσο κουράστηκα!"],
                      why="No lo sabés: *Να* con imperfecto, *ήξερες*; *Να ξέρεις* es «sabé que»."),
                    q("«¿Qué sé yo?» es…", "Πού να ξέρω;", ["Πού να ξέρω;", "Να ξέρεις!", "Πού θα ξέρω;"],
                      why="*Πού να* + verbo es «¿y cómo voy a…?». *Να ξέρεις* es «para que sepas»."),
                ],
            },
            {
                "h": "Να 'σαι, να 'ρθεις: el verbo pierde su vocal",
                "r": ("Al hablar rápido, el verbo pierde el sonido del principio y en su lugar se escribe un "
    "apóstrofo: *να είσαι*, ***να 'σαι***; *να έρθεις*, ***να 'ρθεις***; *θα είναι*, ***θα "
    "'ναι***."),
                "table": {"head": ["Entero", "Hablado", "Castellano"], "rows": [
                    ["να είσαι", "να 'σαι", "que estés / que seas"],
                    ["να είναι", "να 'ναι", "que esté / que sea"],
                    ["να έχεις", "να 'χεις", "que tengas"],
                    ["να έρθεις", "να 'ρθεις", "que vengas"],
                    ["θα έρθω", "θα 'ρθω", "voy a venir"],
                    ["θα είναι", "θα 'ναι", "va a ser / va a estar"],
                ]},
                "ex": [
                    ["*Να 'σαι* καλά που με βοήθησες!", "¡Gracias por ayudarme! (¡que estés bien!)"],
                    ["Θέλω *να 'ρθεις* στη γιορτή μου.", "Quiero que vengas a mi santo."],
                    ["Αύριο *θα 'ρθω* νωρίς.", "Mañana vengo temprano."],
                    ["Πότε *θα 'ρθεις*;", "¿Cuándo venís?"],
                    ["*Να 'ναι* καλά η γιαγιά σου που μας μαγείρεψε!", "¡Bendita tu abuela, que nos cocinó!"],
                ],
                "warn": "Es para hablar y para los mensajes. En un mail formal, la palabra entera.",
                "q": [
                    q("*να 'ρθεις* es…", "να έρθεις", ["να έρθεις", "να έρθει", "να ήρθες"],
                      why="Cae la *έ-* y la persona queda: *-εις* es «vos»; *έρθει* es «él»."),
                    q("¿Cuál está bien escrita?", "Θέλω να 'ρθεις.", ["Θέλω να 'ρθεις.", "Θέλω να' ρθεις.", "Θέλω ναρθεις."],
                      why="El apóstrofo va donde falta la vocal, pegado al verbo: *'ρθεις*."),
                    q("¿Dónde queda bien la forma corta *να 'ρθεις*?", "en un mensaje a un amigo",
                      ["en un mensaje a un amigo", "en un mail formal a un hotel", "en una solicitud a la universidad"],
                      why="Es la lengua hablada escrita: va con amigos, no en una carta formal."),
                ],
            },
            {
                "h": "Μου 'πε, το 'χω, σ' αγαπώ: con los pronombres",
                "r": ("Con *μου*, *το* y *πού* pasa lo mismo. *Μου είπε*, me dijo, queda ***μου 'πε***. *Το "
    "έχω*, lo tengo, queda ***το 'χω***. *Πού είναι*, dónde está, queda ***πού 'ναι***."),
  "p": [("A veces la que se corta es la palabrita de adelante: ***σ' αγαπώ*** es *σε αγαπώ*, te "
     "quiero, y ***μ' αρέσει*** es *μου αρέσει*, me gusta. El apóstrofo está siempre donde "
     "falta la letra."),
    "Si la letra que se fue tenía la fuerza, la fuerza pasa a la palabra de adelante. *Μου 'πε* se dice «múpe»."],
                "table": {"head": ["Entero", "Hablado", "Qué se cae"], "rows": [
                    ["μου είπε", "μου 'πε", "la ει del verbo"],
                    ["το έχω", "το 'χω", "la ε del verbo"],
                    ["πού είναι;", "πού 'ναι;", "la ει del verbo"],
                    ["σε αγαπώ", "σ' αγαπώ", "la ε del pronombre"],
                    ["μου αρέσει", "μ' αρέσει", "la ου del pronombre"],
                    ["από το σπίτι", "απ' το σπίτι", "la ο de la preposición"],
                ]},
                "ex": [
                    ["Ο Νίκος *μου 'πε* ότι θα αργήσει.", "Nikos me dijo que va a llegar tarde."],
                    ["— Έχεις τα κλειδιά; — Ναι, *τα 'χω*.", "— ¿Tenés las llaves? — Sí, las tengo."],
                    ["*Πού 'ναι* η λαμπάδα μου;", "¿Dónde está mi vela de Pascua?"],
                    ["*Σ' αγαπώ* πολύ.", "Te quiero mucho."],
                    ["*Μ' αρέσει* αυτό το τραγούδι.", "Me gusta esta canción."],
                ],
                "tip": ("Las canciones griegas están llenas de esto. Si algo no te suena, buscá el apóstrofo y "
    "devolvele la letra que falta."),
                "q": [
                    q("*μου 'πε* es…", "μου είπε", ["μου είπε", "μου έπεσε", "μου λέει"],
                      why="Falta la *εί-* de *είπε*, «dijo»; *λέει* es «dice»."),
                    q("*Σ' αγαπώ* es…", "Σε αγαπώ.", ["Σε αγαπώ.", "Σου αγαπώ.", "Σας αγαπώ."],
                      why="El apóstrofo tapa una ε: *σε*. *Σου* no va con *αγαπώ*, y *σας* no se corta."),
                    q("*μου 'πε* suena…", "«múpe»: el acento pasa a μου",
                      ["«múpe»: el acento pasa a μου", "«mupé»: el acento queda en el verbo", "«mu ípe»: se dicen las dos vocales"],
                      why="*Είπε* pierde la primera vocal, y el acento, que no puede perderse, salta a *μου*."),
                ],
            },
            {
                "h": "Καλή όρεξη, καλό μήνα: καλός + lo que deseás",
                "r": "Muchos deseos son «buen» y la cosa: ***καλή όρεξη***, buen provecho; ***καλό ταξίδι***, buen viaje. El primer día de cada mes se dice ***καλό μήνα!***",
                "table": {"head": ["Deseo", "Cuándo", "Castellano"], "rows": [
                    ["Καλή όρεξη!", "al empezar a comer", "¡Buen provecho!"],
                    ["Καλό ταξίδι!", "al que se va", "¡Buen viaje!"],
                    ["Καλή επιτυχία!", "antes de un examen, un trabajo nuevo", "¡Suerte! ¡Éxitos!"],
                    ["Καλή αρχή!", "al que empieza algo", "¡Buen comienzo!"],
                    ["Καλό μήνα!", "el primer día del mes", "¡Buen mes!"],
                    ["Καλή εβδομάδα!", "el lunes", "¡Buena semana!"],
                    ["Καλές γιορτές!", "en diciembre", "¡Felices fiestas!"],
                ]},
                "ex": [
                    ["Το φαγητό είναι έτοιμο. *Καλή όρεξη!*", "La comida está lista. ¡Buen provecho!"],
                    ["Σήμερα είναι πρώτη του μήνα: *καλό μήνα!*", "Hoy es primero de mes: ¡buen mes!"],
                    ["Αύριο έχεις εξέταση; *Καλή επιτυχία!*", "¿Mañana tenés examen? ¡Suerte!"],
                    ["Ξεκινάς σε καινούρια δουλειά; *Καλή αρχή!*", "¿Arrancás en un trabajo nuevo? ¡Buen comienzo!"],
                ],
                "warn": "Es *καλ**ό** μήνα*, y no *καλός μήνας*. Por dentro dice «te deseo un buen mes».",
                "q": [
                    q("El primero de mes:", "Καλό μήνα!", ["Καλό μήνα!", "Καλός μήνας!", "Καλή μήνα!"],
                      why="Es lo que deseás: acusativo, *καλό μήνα*. *Μήνας* es masculino, no *καλή*."),
                    q("Al que empieza a comer:", "Καλή όρεξη!", ["Καλή όρεξη!", "Καλή αρχή!", "Περαστικά!"],
                      why="*όρεξη* es el apetito; *Περαστικά* es para un enfermo."),
                ],
            },
            {
                "h": "Χρόνια πολλά, Χριστός ανέστη: las fiestas del año",
                "r": "***Χρόνια πολλά!*** sirve para casi todas las fiestas. Además, ***Καλά Χριστούγεννα!*** en Navidad, ***Καλή χρονιά!*** en Año Nuevo y ***Καλό Πάσχα!*** antes de Pascua.",
                "p": ["En la noche de Pascua, la fiesta más grande, se dice ***Χριστός ανέστη!***, Cristo resucitó, y se contesta ***Αληθώς ανέστη!***, de verdad resucitó."],
                "table": {"head": ["Fiesta", "Deseo", "Respuesta"], "rows": [
                    ["cumpleaños, santo", "Χρόνια πολλά!", "Ευχαριστώ!"],
                    ["Navidad", "Καλά Χριστούγεννα!", "Επίσης!"],
                    ["Año Nuevo", "Καλή χρονιά!", "Επίσης!"],
                    ["Semana Santa", "Καλή Ανάσταση!", "Επίσης!"],
                    ["medianoche de Pascua", "Χριστός ανέστη!", "Αληθώς ανέστη!"],
                ]},
                "ex": [
                    ["Τα Χριστούγεννα στολίζουμε το σπίτι.", "En Navidad adornamos la casa."],
                    ["Η γιαγιά μου νηστεύει όλη τη Σαρακοστή.", "Mi abuela ayuna toda la Cuaresma."],
                    ["— *Χριστός ανέστη!* — *Αληθώς ανέστη!*", "— ¡Cristo resucitó! — ¡En verdad resucitó!"],
                    ["Την Κυριακή του Πάσχα *τσουγκρίζουμε* τα κόκκινα αυγά.", "El domingo de Pascua chocamos los huevos rojos."],
                ],
                "warn": "La Navidad va en plural, *τα Χριστούγεννα*.",
                "q": [
                    q("— Χριστός ανέστη! — …", "Αληθώς ανέστη!", ["Αληθώς ανέστη!", "Χρόνια πολλά!", "Καλή όρεξη!"],
                      why="Es un saludo de Pascua con respuesta fija: «en verdad resucitó»."),
                    q("«¡Feliz Navidad!» es…", "Καλά Χριστούγεννα!", ["Καλά Χριστούγεννα!", "Καλή Χριστούγεννα!", "Καλός Χριστούγεννα!"],
                      why="*Χριστούγεννα* es neutro plural: *καλά*. En castellano la Navidad es una sola."),
                ],
            },
            {
                "h": "Συγχαρητήρια, περαστικά, συλλυπητήρια: la vida y la muerte",
                "r": ("***Συγχαρητήρια!*** es «¡felicitaciones!», por un título o un casamiento. "
    "***Περαστικά!*** es «¡que te mejores!», y se le dice a un enfermo. ***Συλλυπητήρια*** "
    "es «mi pésame», y se dice en un entierro."),
                "table": {"head": ["Momento", "Qué decís", "Castellano"], "rows": [
                    ["un título, un casamiento", "Συγχαρητήρια!", "¡Felicitaciones!"],
                    ["alguien enfermo", "Περαστικά!", "¡Que te mejores!"],
                    ["un entierro", "Συλλυπητήρια.", "Mis condolencias."],
                    ["algo que se espera", "Με το καλό!", "¡Que llegue bien!"],
                ]},
                "ex": [
                    ["Πήρες το πτυχίο; *Συγχαρητήρια!*", "¿Te recibiste? ¡Felicitaciones!"],
                    ["Έσπασες το πόδι σου; *Περαστικά!*", "¿Te rompiste la pierna? ¡Que te mejores!"],
                    ["*Συλλυπητήρια* για τον πατέρα σας.", "Mis condolencias por su padre."],
                    ["Στην κηδεία ήρθε όλο το χωριό.", "Al entierro vino todo el pueblo."],
                ],
                "warn": ("La primera y la última se parecen mucho, y no conviene confundirlas. Mirá el medio de "
    "la palabra. *Συγ**χαρ**ητήρια* tiene *χαρ-*, de alegría. *Συλ**λυπ**ητήρια* tiene "
    "*λυπ-*, de pena."),
                "q": [
                    q("En un entierro:", "Συλλυπητήρια.", ["Συλλυπητήρια.", "Συγχαρητήρια!", "Περαστικά!"],
                      why="*Συλλυπητήρια* son las condolencias; *Συγχαρητήρια* son las felicitaciones."),
                    q("A alguien con fiebre:", "Περαστικά!", ["Περαστικά!", "Συλλυπητήρια.", "Καλή αρχή!"],
                      why="*Περαστικά*, «que se te pase». *Συλλυπητήρια* es el pésame: no lo confundas."),
                ],
            },
        ],
    },
    "vocab": [
        ["το Πάσχα", "la Pascua", "Το Πάσχα πάμε πάντα στο χωριό."],
        ["τα Χριστούγεννα", "la Navidad", "Τα Χριστούγεννα στολίζουμε το σπίτι."],
        ["η Πρωτοχρονιά", "el Año Nuevo", "Την Πρωτοχρονιά λέμε «Καλή χρονιά!»."],
        ["η Αποκριά", "el carnaval", "Την Αποκριά τα παιδιά χορεύουν στους δρόμους."],
        ["η Σαρακοστή", "la Cuaresma", "Η Σαρακοστή κρατάει σαράντα μέρες."],
        ["η Ανάσταση", "la Resurrección", "Τη νύχτα της Ανάστασης όλοι κρατούν λαμπάδες."],
        ["η νηστεία", "el ayuno", "Η γιαγιά μου κάνει νηστεία πριν από το Πάσχα."],
        ["νηστεύω", "ayunar", "Όταν νηστεύουμε, δεν τρώμε κρέας."],
        ["το έθιμο", "la costumbre, la tradición", "Είναι παλιό έθιμο του χωριού."],
        ["το πανηγύρι", "la fiesta patronal", "Στο πανηγύρι χορέψαμε μέχρι το πρωί."],
        ["ο χορός", "el baile", "Ο χορός άρχισε μετά το φαγητό."],
        ["το τραγούδι", "la canción", "Αυτό το τραγούδι μ' αρέσει πολύ."],
        ["η λαμπάδα", "el cirio de Pascua", "Ο νονός χαρίζει στο παιδί τη λαμπάδα του Πάσχα."],
        ["το αρνί", "el cordero", "Την Κυριακή του Πάσχα ψήνουμε αρνί."],
        ["η σούβλα", "el asador, el espetón", "Το αρνί ψήνεται στη σούβλα όλο το πρωί."],
        ["τσουγκρίζω", "chocar los huevos o las copas", "Τσουγκρίσαμε τα κόκκινα αυγά."],
        ["η ευχή", "el deseo, el buen augurio", "Σου στέλνω τις καλύτερες ευχές μου."],
        ["η βάφτιση", "el bautismo", "Η βάφτιση θα γίνει στην εκκλησία του χωριού."],
        ["ο νονός", "el padrino de bautismo", "Στη βάφτιση ο νονός δίνει το όνομα στο παιδί."],
        ["ο κουμπάρος", "el padrino de boda; el compadre", "Ο Νίκος ήταν κουμπάρος στον γάμο μας."],
        ["η νύφη", "la novia; la nuera", "Η νύφη ήταν πολύ όμορφη."],
        ["ο γαμπρός", "el novio; el yerno", "Ο γαμπρός περίμενε τη νύφη έξω από την εκκλησία."],
        ["τα συγχαρητήρια", "las felicitaciones", "Συγχαρητήρια για το πτυχίο σου!"],
        ["τα συλλυπητήρια", "el pésame", "Συλλυπητήρια για τον πατέρα σας."],
        ["η κηδεία", "el entierro", "Στην κηδεία ήρθε όλο το χωριό."],
        ["περαστικά", "¡que te mejores!", "Έμαθα ότι είσαι άρρωστος. Περαστικά!"],
        ["η όρεξη", "el apetito; las ganas", "Σήμερα δεν έχω όρεξη για φαγητό."],
        ["γιορτάζω", "festejar", "Σήμερα γιορτάζει η Ελένη."],
        ["στολίζω", "adornar", "Στολίσαμε το δέντρο όλοι μαζί."],
        ["η άλωση", "la toma, la caída de una ciudad", "Η άλωση της Πόλης έγινε το 1453."],
        ["ο σουλτάνος", "el sultán", "Ο σουλτάνος ήταν μόλις είκοσι ενός χρονών."],
        ["το κανόνι", "el cañón", "Τα κανόνια χτυπούσαν τα τείχη μέρα και νύχτα."],
        ["η πύλη", "la puerta de una ciudad, el portón", "Οι στρατιώτες έκλεισαν την πύλη."],
        ["αμύνομαι", "defenderse", "Η πόλη αμύνθηκε με λίγους στρατιώτες."],
        ["επιτίθεμαι", "atacar", "Ο στρατός επιτέθηκε πριν από το πρωί."],
        ["η επίθεση", "el ataque", "Η τελευταία επίθεση άρχισε τη νύχτα."],
        ["η άμυνα", "la defensa", "Ένας Γενουάτης οργάνωσε την άμυνα της πόλης."],
        ["κυριεύω", "tomar, apoderarse de", "Οι Οθωμανοί κυρίεψαν την Πόλη στις 29 Μαΐου 1453."],
        ["ο θρύλος", "la leyenda", "Ένας θρύλος λέει ότι ο βασιλιάς θα ξυπνήσει."],
        ["η Κωνσταντινούπολη", "Constantinopla", "Για τους Έλληνες η Κωνσταντινούπολη είναι «η Πόλη»."],
    ],
    "can": [
        ("Desear algo con να: «¡que la pases bien!», «¡que te mejores!», «¡cuidate!»", [8, 9, 12, 13]),
        ("Decir la bendición justa en un cumpleaños, un casamiento y un bautismo", [5, 10, 15, 17]),
        ("Leer y escribir la lengua hablada con apóstrofo: να 'ρθεις, μου 'πε, σ' αγαπώ", [23, 26, 29, 31]),
        ("Elegir la fórmula de cada ocasión: καλό μήνα, Χριστός ανέστη, συγχαρητήρια, συλλυπητήρια", [37, 43, 47, 49]),
    ],
    "items": [
        # parte 0 — να para desear y exclamar (1-18)
        ch(0, "¿Qué significa?", "Να περάσεις καλά!", "¡Que la pases bien!",
           ["¡Que la pases bien!", "Tenés que pasarla bien.", "La pasaste bien."],
           "*Να* + el verbo, solo, es el «¡que…!» de un deseo. «Tenés que» sería *πρέπει να* y «la pasaste», el aoristo *πέρασες*."),
        ch(0, "A alguien enfermo: que se cure (una vez). Elegí.", "Να ___ γρήγορα καλά!", "γίνεις",
           ["γίνεις", "γίνεσαι", "έγινες"],
           "Curarse es un cambio que pasa una vez: tema del aoristo, *να γίνεις*. *γίνεσαι* sería algo que se repite y *έγινες* es pasado."),
        ch(0, "Un amigo te ayudó a mudarte. Le agradecés con un deseo.", "Ευχαριστώ πολύ, Κώστα! ___", "Να είσαι καλά!",
           ["Να είσαι καλά!", "Να γίνεις καλά!", "Καλή όρεξη!"],
           "*Να είσαι καλά!* («¡que estés bien!») es también un «gracias». *Να γίνεις καλά* es para un enfermo, y *Καλή όρεξη*, para el que come."),
        li(0, "Να ζήσεις!", ["Να ζήσεις!", "Να ζήσετε!", "Να σας ζήσει!"],
           "*Να ζήσεις!*: a una persona, en su cumpleaños o su santo. *Να ζήσετε* es para los novios y *Να σας ζήσει*, para los padres."),
        ch(0, "En el bautismo, a los padres del bebé. Elegí.", "Να σας ___ το μωρό!", "ζήσει",
           ["ζήσει", "ζήσεις", "ζήσετε"],
           "El que vive es el bebé: tercera persona, *ζήσει*. *σας* son los padres, «para ustedes». *ζήσετε* sería «que vivan ustedes»."),
        ch(0, "¿Qué significa?", "Να ήξερες πόσο σε σκέφτομαι!", "¡Si supieras cuánto pienso en vos!",
           ["¡Si supieras cuánto pienso en vos!", "Tenés que saber que pienso en vos.", "¿Sabías que pienso en vos?"],
           "*Να* + imperfecto (*ήξερες*) exclama lo que el otro no sabe: «¡si supieras!». «Tenés que saber» sería *πρέπει να ξέρεις*."),
        ch(0, "No tenés idea. Elegí el «¿qué sé yo?».", "— Πού είναι ο Πέτρος; — ___", "Πού να ξέρω;",
           ["Πού να ξέρω;", "Πού θα ξέρω;", "Να ξέρεις!"],
           "«¿Qué sé yo?» es *Πού να ξέρω;*, con *να*. Con *θα* no se dice, y *Να ξέρεις!* es «¡que sepas!»."),
        cz(0, "Completá el deseo: *να* + *περνάω* (esta vez).", "Καλό ταξίδι! ___ καλά!", "Να περάσεις",
           ["Να περάσετε"],
           "Un viaje es una vez: tema del aoristo, *να περάσεις* (o *να περάσετε*, si son varios). El «que» del deseo es *να*, no *ότι*."),
        cz(0, "Completá: «¡que te mejores pronto!».", "Έμαθα ότι είσαι άρρωστη. Να ___ γρήγορα καλά!", "γίνεις",
           note="*γίνομαι καλά* es «curarse»; una vez: *να γίνεις*, del aoristo *έγινα* (semana 19)."),
        cz(0, "Completá el deseo para los novios (ellos dos).", "Συγχαρητήρια! Να ___!", "ζήσετε",
           note="A los novios, en plural: *Να ζήσετε!*. A una persona sería *Να ζήσεις*."),
        cz(0, "Completá con «que no»: el deseo negativo.", "Τα λέμε σύντομα! ___ χαθούμε!", "Να μη",
           ["Να μην"],
           "Lo que no querés que pase va con *να μη(ν)*, como cualquier *να*. Nunca *να δεν*."),
        tr(0, "¡Que la pasen bien! (ustedes)", "Να περάσετε καλά!",
           ["Να περάσετε καλά."],
           note="El «¡que…!» es *να*, y una salida es una vez: *περάσετε*, tema del aoristo de *περνάω*, en la persona de *εσείς*."),
        tr(0, "¡Cuidate! (vos; con να)", "Να προσέχεις!",
           ["Να προσέχεις τον εαυτό σου!"],
           "Cuidarse es algo que dura: el presente, *να προσέχεις*. Con *να* el consejo suena a deseo, más suave que el imperativo *Πρόσεχε!*."),
        tr(0, "¡Si supieras cuánto trabajé!", "Να ήξερες πόσο δούλεψα!",
           ["Να 'ξερες πόσο δούλεψα!", "Να 'ξερες πόσο πολύ δούλεψα!", "Να ήξερες πόσο πολύ δούλεψα!", "Να ήξερες πόσο δούλευα!"],
           "«¡Si supieras!» es *Να ήξερες!*, con el imperfecto de *ξέρω*. Después, lo que pasó: *πόσο δούλεψα*."),
        ty(0, "Escribí lo que le decís al que cumple años: «¡que llegues a los cien!».", "Χρόνια πολλά! …", "Να τα εκατοστίσεις!",
           ["Να τα εκατοστήσεις!"],
           note="Una fórmula fija: *Να τα εκατοστίσεις!* (de *εκατοστίζω*; también lo vas a ver escrito con *η*). *τα* son los años (*τα χρόνια*); *εκατό* es «cien»."),
        fx(0, "Να γίνεσαι γρήγορα καλά!", "γίνεσαι", "γίνεις", "aspecto",
           "Curarse es un cambio que pasa una vez: tema del aoristo, *να γίνεις*. El presente *γίνεσαι* sería algo que se repite."),
        fx(0, "Χρόνια πολλά, Ελένη! Να ζήσει!", "ζήσει", "ζήσεις", "persona",
           "Le hablás a ella: segunda persona, *Να ζήσεις!*. *Να ζήσει* (tercera) se dice de otro, como en *να σας ζήσει* el bebé."),
        di(0, "Να είσαι καλά που με βοήθησες!",
           ap("Να 'σαι καλά που με βοήθησες!"),
           "*είσαι* con ει y *βοήθησες* con η y ς final. Hablando vas a oír también *να 'σαι*: vale."),
        # parte 1 — la elisión (19-34)
        ch(1, "¿Qué quiere decir *μου 'πε*?", "Ο Νίκος μου 'πε ότι θα αργήσει.", "μου είπε",
           ["μου είπε", "μου έπεσε", "μου λέει"],
           "*'πε* es *είπε* sin su ει: «me dijo». *μου λέει* es presente, y *έπεσε* es «se cayó»."),
        li(1, "θα 'ρθω", ["θα 'ρθω", "θα 'ρθεις", "θα 'ναι"],
           "*θα 'ρθω* es *θα έρθω*, «voy a venir». *θα 'ρθεις* es «vas a venir» y *θα 'ναι*, «va a ser»."),
        ch(1, "¿Cuál está bien escrita?", "«Quiero que vengas», como se habla:", "Θέλω να 'ρθεις.",
           ["Θέλω να 'ρθεις.", "Θέλω να' ρθεις.", "Θέλω ναρθεις."],
           "El apóstrofo ocupa el lugar de la vocal que se cayó, la ε de *έρθεις*: va pegado al verbo, *να 'ρθεις*."),
        ch(1, "*Σ' αγαπώ* es…", "Σ' αγαπώ.", "Σε αγαπώ.",
           ["Σε αγαπώ.", "Σου αγαπώ.", "Σας αγαπώ."],
           "Acá *σ'* es *σε*, que perdió la ε delante de la α. *σας* no se acorta, y *σου* es el «te» de «te doy», no el de «te quiero»."),
        cz(1, "Escribí la forma corta (con apóstrofo) de *Να είσαι*.", "___ καλά!", "Να 'σαι",
           ap("Να 'σαι", "να 'σαι"),
           "*είσαι* pierde su ει: *να 'σαι*. Una sílaba: sin tilde."),
        cz(1, "Escribí la forma corta de *θα έρθω*.", "Αύριο ___ στο πανηγύρι.", "θα 'ρθω",
           ap("θα 'ρθω"),
           "*έρθω* pierde la ε: *θα 'ρθω*, con el apóstrofo pegado al verbo."),
        cz(1, "Escribí la forma corta de *τα έχω*.", "— Έχεις τα κλειδιά; — Ναι, ___ στην τσέπη μου.", "τα 'χω",
           ap("τα 'χω"),
           "Después del pronombre, el verbo pierde su vocal: *τα έχω → τα 'χω*."),
        cz(1, "Escribí la forma corta de *μου είπε*.", "Η Μαρία ___ ότι θα έρθει.", "μου 'πε",
           ap("μου 'πε"),
           "*είπε* pierde la ει acentuada, y el acento pasa a *μου*: «múpe». *'πε*, una sílaba, sin tilde."),
        cz(1, "Escribí la forma corta de *Πού είναι*.", "___ η λαμπάδα μου;", "Πού 'ναι",
           ap("Πού 'ναι"),
           "*είναι* pierde su ει: *πού 'ναι*. El *πού* de la pregunta conserva su tilde."),
        tr(1, "¿Cuándo venís? (vos)", "Πότε θα 'ρθεις;",
           ap("Πότε θα έρθεις;", "Πότε έρχεσαι;"),
           "*θα έρθεις* o, hablado, *θα 'ρθεις*: valen las dos. También el presente, *πότε έρχεσαι;*, como el «venís» del castellano."),
        tr(1, "Me gusta esta canción. (hablado: con μ')", "Μ' αρέσει αυτό το τραγούδι.",
           ap("Μου αρέσει αυτό το τραγούδι.", "Αυτό το τραγούδι μ' αρέσει.", "Αυτό το τραγούδι μου αρέσει.",
              "Μ' αρέσει το τραγούδι αυτό.", "Μου αρέσει το τραγούδι αυτό."),
           "*μου αρέσει* hablado es *μ' αρέσει*: la palabrita pierde su ου y el apóstrofo queda pegado a ella."),
        ty(1, "Pasalo a la forma entera, como en un mail formal.", "Μου 'πε ότι θα 'ρθει.", "Μου είπε ότι θα έρθει.",
           ["Μου είπε πως θα έρθει."],
           "*'πε* es *είπε* y *'ρθει*, *έρθει*. En lo formal, todo entero."),
        ty(1, "Pasalo a la forma hablada: dos apóstrofos.", "Θέλω να έρθεις, να είσαι εδώ.", "Θέλω να 'ρθεις, να 'σαι εδώ.",
           ap("Θέλω να 'ρθεις να 'σαι εδώ."),
           "*να έρθεις → να 'ρθεις*, *να είσαι → να 'σαι*: el verbo pierde su primera vocal y el apóstrofo ocupa su lugar."),
        fx(1, "Θέλω να' ρθεις στη γιορτή μου.", "να' ρθεις", "να 'ρθεις", "elisión",
           "La vocal que se cae es la ε de *έρθεις*: el apóstrofo va pegado al verbo, *να 'ρθεις*.",
           ap("Θέλω να 'ρθεις στη γιορτή μου.", "Θέλω να έρθεις στη γιορτή μου.")),
        fx(1, "Σου αγαπώ πολύ.", "Σου", "Σ'", "pronombre",
           "El «te» de «te quiero» es *σε*, que hablado se acorta en *σ'*. *σου* es «a vos» de *σου δίνω*, no de *σε αγαπώ*.",
           ap("Σ' αγαπώ πολύ.", "Σε αγαπώ πολύ.")),
        di(1, "Να 'σαι καλά, Νίκο, που μου το 'πες!",
           ap("Να 'σαι καλά Νίκο που μου το 'πες!", "Να είσαι καλά, Νίκο, που μου το είπες!", "Να είσαι καλά Νίκο που μου το είπες!"),
           "Dos formas cortas: *να 'σαι* (de *είσαι*) y *μου το 'πες* (de *είπες*). Escritas enteras también valen."),
        # parte 2 — las fórmulas (35-50)
        ch(2, "Hoy es primero de mes. Elegí.", "___ μήνα!", "Καλό",
           ["Καλό", "Καλός", "Καλή"],
           "El deseo va en acusativo, como lo que se desea: *(σου εύχομαι) καλό μήνα*. *ο μήνας* es masculino: no *καλή*."),
        ch(2, "Ana tiene fiebre. ¿Qué le decís?", "Η Άννα είναι άρρωστη.", "Περαστικά!",
           ["Περαστικά!", "Συγχαρητήρια!", "Να ζήσεις!"],
           "*Περαστικά!*, «¡que pase!»: para alguien enfermo. *Συγχαρητήρια* son felicitaciones y *Να ζήσεις*, un deseo de cumpleaños."),
        ch(2, "Medianoche del sábado de Pascua. Contestá.", "— Χριστός ανέστη! — ___", "Αληθώς ανέστη!",
           ["Αληθώς ανέστη!", "Καλή όρεξη!", "Καλή χρονιά!"],
           "La respuesta es fija: *Αληθώς ανέστη!*, «¡en verdad resucitó!». Son formas antiguas que no se cambian."),
        ch(2, "Murió el abuelo de Kostas. ¿Qué le decís?", "Ο παππούς του Κώστα πέθανε.", "Συλλυπητήρια.",
           ["Συλλυπητήρια.", "Συγχαρητήρια!", "Περαστικά!"],
           "El pésame es *συλλυπητήρια*: con *λύπη*, «pena». *συγχαρητήρια* lleva *χαρά*, «alegría», y *περαστικά* es para un enfermo."),
        li(2, "συλλυπητήρια", ["συλλυπητήρια", "συγχαρητήρια", "περαστικά"],
           "*συλλυπητήρια*: «συλ-λυπ», con la pena (*λύπη*) adentro. *συγχαρητήρια* tiene *χαρ*, la alegría."),
        ch(2, "En un casamiento te dicen *Και στα δικά σου!*. ¿Qué te desean?", "Και στα δικά σου!", "Que pronto sea tu casamiento.",
           ["Que pronto sea tu casamiento.", "Que vivan muchos años tus hijos.", "Que te mejores pronto."],
           "*Και στα δικά σου!*, «¡y a lo tuyo!»: se les dice a los solteros en un casamiento."),
        cz(2, "Completá: «¡Feliz Navidad!».", "Καλά ___!", "Χριστούγεννα",
           note="*τα Χριστούγεννα*, plural neutro: *Καλά Χριστούγεννα!*. Cristo + *γέννα*, «nacimiento»."),
        cz(2, "Completá el adjetivo: «¡Feliz Año Nuevo!» (buen año).", "___ χρονιά!", "Καλή",
           note="*η χρονιά* es femenino: *Καλή χρονιά!*. En acusativo femenino no cambia nada."),
        cz(2, "Completá: tu amiga se recibió.", "Πήρες το πτυχίο; ___!", "Συγχαρητήρια",
           note="Las felicitaciones: *συγχαρητήρια*, con *χαρά* adentro, como «con-gratulaciones»."),
        tr(2, "¡Felices Pascuas!", "Καλό Πάσχα!",
           note="*το Πάσχα* es neutro: *Καλό Πάσχα!*. La palabra es la misma que «Pascua»."),
        tr(2, "Mi abuela ayuna en Cuaresma.", "Η γιαγιά μου νηστεύει τη Σαρακοστή.",
           ["Η γιαγιά μου νηστεύει στη Σαρακοστή.", "Τη Σαρακοστή η γιαγιά μου νηστεύει.",
            "Η γιαγιά μου κάνει νηστεία τη Σαρακοστή.", "Τη Σαρακοστή η γιαγιά μου κάνει νηστεία."],
           "*νηστεύω* (ayunar) o *κάνω νηστεία*. El tiempo va en acusativo sin preposición, como *την Κυριακή*: *τη Σαρακοστή*."),
        tr(2, "Chocamos los huevos rojos.", "Τσουγκρίσαμε τα κόκκινα αυγά.",
           ["Τσουγκρίσαμε τα αυγά τα κόκκινα.", "Τσουγκρίζουμε τα κόκκινα αυγά.", "Τσουγκρίζουμε τα αυγά τα κόκκινα."],
           "*τσουγκρίζω*, aoristo *τσούγκρισα*: el acento sube en singular y vuelve en *τσουγκρίσαμε*. Si es una costumbre, el presente."),
        ty(2, "Escribí lo que se desea el primer día del mes.", "1 Μαρτίου", "Καλό μήνα!",
           note="*Καλό μήνα!*, en acusativo: *ο μήνας → τον μήνα*, y *καλός → καλό*."),
        fx(2, "Καλός μήνας σε όλους!", "Καλός μήνας", "Καλό μήνα", "caso",
           "El deseo es el objeto de un «te deseo» que no se dice: acusativo, *Καλό μήνα!*."),
        fx(2, "Συλλυπητήρια για τον γάμο σας!", "Συλλυπητήρια", "Συγχαρητήρια", "léxico",
           "Un casamiento es alegría: *συγχαρητήρια* (con *χαρά*). *συλλυπητήρια* (con *λύπη*) es el pésame de un entierro."),
        di(2, "Χρόνια πολλά και καλή χρονιά!",
           note="*Χρόνια* con χ e ι; *πολλά* con dos λ; *χρονιά* con el acento en la última."),
    ],
    "lecturas": [
        {
            "emoji": "🏰",
            "title": "Η Άλωση της Πόλης (1453)",
            "tema": "historia",
            "grammar": "el pasado que cuenta: imperfecto, aoristo pasivo y pluscuamperfecto; la elisión θα 'ρθει",
            "text": (
                "Για τους Έλληνες, «η Πόλη» είναι μία: η Κωνσταντινούπολη, η πρωτεύουσα του Βυζαντίου για πάνω από χίλια χρόνια. "
                "Την άνοιξη του 1453 έφτασε μπροστά στα τείχη της ο σουλτάνος Μωάμεθ, που η ιστορία τον λέει «Πορθητή». "
                "Ήταν μόλις είκοσι ενός χρονών. Οι αριθμοί δεν είναι ακριβείς, αλλά οι Οθωμανοί ήταν ίσως 80.000, "
                "ενώ η Πόλη είχε λιγότερους από 8.000 άντρες για να αμυνθεί."
                "\n\n"
                "Ο σουλτάνος είχε κανόνια πιο μεγάλα από όσα είχε δει ποτέ η Πόλη. Το μεγαλύτερο το είχε φτιάξει "
                "ένας Ούγγρος τεχνίτης, ο Ουρβανός, που πρώτα είχε προτείνει τη δουλειά του στον αυτοκράτορα. "
                "Ο αυτοκράτορας όμως δεν είχε χρήματα να τον πληρώσει. Σχεδόν δύο μήνες τα κανόνια χτυπούσαν τα τείχη, "
                "και κάθε νύχτα οι πολιορκημένοι έκλειναν τις τρύπες με πέτρες και χώμα. Μια μεγάλη αλυσίδα έκλεινε το λιμάνι, "
                "τον Κεράτιο Κόλπο. Τότε ο Μωάμεθ έκανε κάτι που κανείς δεν περίμενε: μετέφερε περίπου εβδομήντα πλοία "
                "από τη στεριά, πάνω σε ξύλα, και τα έβαλε στο λιμάνι πίσω από την αλυσίδα."
                "\n\n"
                "Η τελευταία επίθεση άρχισε πριν ξημερώσει, την Τρίτη 29 Μαΐου. Ο Ιωάννης Ιουστινιάνης, ένας Γενουάτης "
                "που οργάνωνε την άμυνα, τραυματίστηκε και τον πήραν από τα τείχη. Λίγο αργότερα οι Οθωμανοί μπήκαν "
                "και κυρίεψαν την Πόλη. Ο τελευταίος αυτοκράτορας, ο Κωνσταντίνος Παλαιολόγος, σκοτώθηκε πολεμώντας, "
                "και το σώμα του δεν βρέθηκε ποτέ με σιγουριά. Την ίδια μέρα ο σουλτάνος μπήκε στην Αγία Σοφία, που έγινε τζαμί."
                "\n\n"
                "Γύρω από την Άλωση γεννήθηκαν θρύλοι. Ο πιο γνωστός λέει ότι ο αυτοκράτορας δεν πέθανε: ένας άγγελος "
                "τον έκανε μάρμαρο και τον έκρυψε σε μια σπηλιά κάτω από τα τείχη. Είναι ο «Μαρμαρωμένος Βασιλιάς», "
                "που μια μέρα, λέει ο θρύλος, θα ξυπνήσει και θα 'ρθει να πάρει πίσω την Πόλη του. Και πολλοί Έλληνες "
                "λένε ακόμα ότι η Τρίτη είναι κακή μέρα για να ξεκινήσεις κάτι, γιατί Τρίτη έπεσε η Πόλη. Είναι πίστη του λαού, "
                "όχι ιστορία. Ένας Αργεντινός όμως θα καταλάβει: και στα ισπανικά η Τρίτη και δεκατρία φέρνει κακή τύχη."
            ),
            "gloss": {
                "βυζαντίου": "Bizancio",
                "μωάμεθ": "Mehmed",
                "πορθητή": "el Conquistador",
                "οθωμανοί": "los otomanos",
                "ακριβείς": "exactos",
                "ούγγρος": "húngaro",
                "τεχνίτης": "artesano, técnico",
                "ουρβανός": "Orbán, el fundidor de cañones",
                "πολιορκημένοι": "los sitiados",
                "τρύπες": "agujeros",
                "πέτρες": "piedras",
                "χώμα": "tierra",
                "κεράτιο": "Cuerno (el Cuerno de Oro)",
                "περίπου": "más o menos, alrededor de",
                "ξύλα": "maderas, troncos",
                "ξημερώσει": "amanezca (πριν ξημερώσει: antes del amanecer)",
                "γενουάτης": "genovés",
                "σιγουριά": "certeza",
                "γνωστός": "conocido",
                "τελευταία": "última",
                "τελευταίος": "último",
                "γύρω": "alrededor (γύρω από: en torno a)",
                "έκρυψε": "escondió (κρύβω)",
                "άγγελος": "ángel",
                "μαρμαρωμένος": "hecho de mármol, petrificado",
                "λαού": "del pueblo (ο λαός)",
                "δεκατρία": "trece",
            },
            "questions": [
                ["Τι έκλεινε το λιμάνι της Πόλης;", ["Μια μεγάλη αλυσίδα", "Ένα τείχος από ξύλο", "Εβδομήντα πλοία"], "Μια μεγάλη αλυσίδα"],
                ["Πώς μπήκαν τα πλοία του Μωάμεθ στο λιμάνι;", ["Πέρασαν από τη στεριά, πάνω σε ξύλα", "Έσπασαν την αλυσίδα με τα κανόνια", "Πέρασαν τη νύχτα κάτω από την αλυσίδα"], "Πέρασαν από τη στεριά, πάνω σε ξύλα"],
                ["Γιατί πολλοί Έλληνες λένε ότι η Τρίτη είναι κακή μέρα;",
                 ["Γιατί Τρίτη έπεσε η Πόλη", "Γιατί Τρίτη πέθανε ο σουλτάνος", "Γιατί Τρίτη άρχισε η πολιορκία"],
                 "Γιατί Τρίτη έπεσε η Πόλη"],
            ],
            "vf": [
                ["Ο σουλτάνος ήταν μόλις είκοσι ενός χρονών.", "σωστό"],
                ["Το σώμα του αυτοκράτορα βρέθηκε την ίδια μέρα.", "λάθος", "το σώμα του δεν βρέθηκε ποτέ με σιγουριά"],
                ["Οι πολιορκημένοι είχαν κι αυτοί μικρά κανόνια.", "δεν αναφέρεται"],
                ["Ο αυτοκράτορας πλήρωσε τον Ουρβανό για τα κανόνια.", "λάθος", "Ο αυτοκράτορας όμως δεν είχε χρήματα να τον πληρώσει"],
                ["Ο Ιουστινιάνης πέθανε λίγες μέρες μετά τη μάχη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo pasivo (-θηκ-, -στηκ-) y el tema pasivo con να (-θεί)",
                     "targets": ["αμυνθεί", "τραυματίστηκε", "σκοτώθηκε", "βρέθηκε", "γεννήθηκαν"]},
        },
        {
            "emoji": "🕯️",
            "title": "Πάσχα στο χωριό",
            "tema": "vida",
            "grammar": "να para desear (να 'ρθεις, να 'σαι καλά) y las fórmulas de la Pascua",
            "text": (
                "Αγαπητέ Μαρτίν,"
                "\n\n"
                "Σου γράφω από το χωριό της γιαγιάς μου, στην Πελοπόννησο. Ήρθαμε για το Πάσχα, τη μεγαλύτερη γιορτή "
                "του χρόνου για τους Έλληνες, πιο μεγάλη κι από τα Χριστούγεννα. Η γιαγιά νήστευε όλη τη Σαρακοστή, "
                "σαράντα μέρες χωρίς κρέας, χωρίς τυρί και χωρίς αυγά. Τη Μεγάλη Πέμπτη βάψαμε μαζί τα αυγά κόκκινα, "
                "και τη Μεγάλη Παρασκευή το βράδυ όλο το χωριό περπάτησε πίσω από τον Επιτάφιο, με κεριά και χωρίς να μιλάει κανείς."
                "\n\n"
                "Το Μεγάλο Σάββατο, λίγο πριν από τα μεσάνυχτα, πήγαμε στην εκκλησία με τις λαμπάδες μας. Τη δική μου "
                "τη χάρισε η νονά μου, όπως κάθε χρόνο. Στις δώδεκα ο παπάς είπε «Χριστός ανέστη!», όλοι άναψαν "
                "τις λαμπάδες τους και απάντησαν «Αληθώς ανέστη!», και τα παιδιά έριξαν βεγγαλικά. Γυρίσαμε στο σπίτι "
                "με το φως αναμμένο, και ο παππούς έκανε με τον καπνό της λαμπάδας έναν σταυρό πάνω από την πόρτα, "
                "για να έχουμε καλή χρονιά. Μετά φάγαμε μαγειρίτσα, μια σούπα για όσους νήστεψαν."
                "\n\n"
                "Σήμερα, Κυριακή, ο θείος μου ψήνει από το πρωί το αρνί στη σούβλα, και εμείς τσουγκρίζουμε τα αυγά. "
                "Όποιος κρατήσει το αυγό του γερό μέχρι το τέλος, θα έχει τύχη όλη τη χρονιά. Φέτος κέρδισε η γιαγιά! "
                "Το απόγευμα θα έχει χορό και τραγούδια στην πλατεία μέχρι αργά."
                "\n\n"
                "Του χρόνου να 'ρθεις κι εσύ! Η γιαγιά λέει ότι θα σου μάθει να χορεύεις. Να 'σαι καλά, και Χρόνια πολλά!"
                "\n\n"
                "Ελένη"
            ),
            "gloss": {
                "αγαπητέ": "querido (al empezar una carta)",
                "πελοπόννησο": "el Peloponeso",
                "νήστευε": "ayunaba",
                "μεγάλη": "grande; en Pascua, Santa (Μεγάλη Πέμπτη: Jueves Santo)",
                "βάψαμε": "pintamos, teñimos",
                "επιτάφιο": "el Epitafio, el santo sepulcro que se lleva en procesión",
                "μεσάνυχτα": "la medianoche",
                "νονά": "la madrina",
                "παπάς": "el cura",
                "ανέστη": "resucitó",
                "αληθώς": "en verdad",
                "έριξαν": "tiraron",
                "βεγγαλικά": "fuegos artificiales",
                "αναμμένο": "encendido",
                "καπνό": "el humo",
                "σταυρό": "una cruz",
                "μαγειρίτσα": "sopa de menudos de cordero",
                "θείος": "el tío",
                "γερό": "sano, entero",
                "φέτος": "este año",
            },
            "questions": [
                ["Πότε έβαψαν τα αυγά κόκκινα;",
                 ["Τη Μεγάλη Πέμπτη", "Το Μεγάλο Σάββατο", "Την Κυριακή του Πάσχα"],
                 "Τη Μεγάλη Πέμπτη"],
                ["Τι έκανε ο παππούς με τον καπνό της λαμπάδας;", ["Έκανε έναν σταυρό πάνω από την πόρτα", "Άναψε τη φωτιά για να ψήσει το αρνί", "Έδωσε φως σε όλους τους γείτονες"], "Έκανε έναν σταυρό πάνω από την πόρτα"],
                ["Ποιος κράτησε φέτος το αυγό του γερό μέχρι το τέλος;",
                 ["Η γιαγιά", "Η Ελένη", "Ο θείος"],
                 "Η γιαγιά"],
            ],
            "vf": [
                ["Η γιαγιά δεν έτρωγε κρέας τη Σαρακοστή.", "σωστό"],
                ["Η Ελένη αγόρασε μόνη της τη λαμπάδα της.", "λάθος", "Τη δική μου τη χάρισε η νονά μου"],
                ["Η μαγειρίτσα είναι το αγαπημένο φαγητό της Ελένης.", "δεν αναφέρεται"],
                ["Πήγαν στην εκκλησία την Κυριακή το πρωί.", "λάθος", "Το Μεγάλο Σάββατο, λίγο πριν από τα μεσάνυχτα, πήγαμε στην εκκλησία"],
                ["Ο παππούς ψήνει το αρνί στη σούβλα.", "λάθος", "ο θείος μου ψήνει από το πρωί το αρνί στη σούβλα"],
            ],
            "hunt": {"label": "Tocá las palabras de la Pascua y de la fiesta que aprendiste esta semana",
                     "targets": ["πάσχα", "σαρακοστή", "λαμπάδες", "αρνί", "σούβλα", "τσουγκρίζουμε", "χορό", "τραγούδια"]},
        },
    ],
}
