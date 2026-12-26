# -*- coding: utf-8 -*-
"""Semana 45 — Τα έκανα θάλασσα.  Fraseología: las expresiones idiomáticas de
todos los días (τα κάνω θάλασσα, βάζω τα δυνατά μου, κόβω κίνηση, μου τη δίνει,
τα βγάζω πέρα), los verbos con τα / τη fijo, las expresiones que no se
conjugan, el registro de cada una y los refranes."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

SIG = "¿Qué significa?"

WEEK = {
    "week": 45,
    "title": "Τα έκανα θάλασσα",
    "level": "C1",
    "focus": "Un griego no dice «me fue mal en la entrevista»: dice *τα έκανα θάλασσα*, «las hice mar». Esta semana: las expresiones idiomáticas de todos los días, que se aprenden enteras y no se traducen palabra por palabra; cómo se conjugan (*έβαλα τα δυνατά μου, έβαλε τα δυνατά της*); el *τα* y el *τη* que no se refieren a nada (*τα βγάζω πέρα, μου τη δίνει*), como el «me las arreglo» y el «la embarré» del castellano; las que no cambian nunca (*του κουτιού, στο πι και φι, μια χαρά, άνω κάτω*); el registro de cada una y los refranes.",
    "fare": "Entender a un griego cuando habla como se habla, usar las expresiones más comunes sin traducirlas del castellano, saber cuándo una expresión es de la charla y no va en un texto formal, y leer la historia de la Ocupación y la Resistencia (1941-1944) y de dónde salen cinco expresiones, cuatro de ellas heredadas también por el castellano.",
    "tema": "Fraseología: η έκφραση, κυριολεκτικά / μεταφορικά; las expresiones con verbo que se conjuga (βάζω τα δυνατά μου, τρώω πόρτα → έφαγα πόρτα); τα y τη fijos (τα βγάζω πέρα, τα καταφέρνω, τα κάνω θάλασσα, μου τη δίνει, την πάτησα, την κάνω) y su lugar delante del verbo; expresiones que no cambian (του κουτιού, στο πι και φι, μια χαρά, άνω κάτω, δεν βαριέσαι); el registro (μου τη δίνει / με ενοχλεί); η παροιμία; léxico de la Ocupación y la Resistencia",
    "keys": [
        "Una expresión se aprende entera y no se traduce palabra por palabra: *βρέχει καρεκλοπόδαρα* es «llueve a cántaros», no «llueven patas de silla».",
        "El verbo de la expresión se conjuga como siempre y el posesivo sigue al sujeto: *έβαλα τα δυνατά μου, η Ελένη έβαλε τα δυνατά της*.",
        "*τα* y *τη* fijos no reemplazan a nada, como el «me las arreglo» y el «la embarré» del castellano: *τα βγάζω πέρα, μου τη δίνει, την πάτησα*. Van delante del verbo: *δεν τα βγάζω πέρα, θα τα καταφέρω*.",
        "En *μου τη δίνει* cambia el *μου* (a quién le molesta: *σου, του, της, μας*) y lo que molesta es el sujeto: *μου τη δίνει ο θόρυβος*.",
        "Las expresiones sin verbo no cambian: *του κουτιού, στο πι και φι, μια χαρά, άνω κάτω, δεν βαριέσαι*.",
        "Casi todas son de la charla: en un texto formal va el equivalente neutro (*με ενοχλεί, απέτυχα*). El refrán (*η παροιμία*) se cita tal cual: *Κάλλιο αργά παρά ποτέ*.",
    ],
    "lesson": {
        "intro": "Hasta ahora aprendiste a decir las cosas como son. Esta semana aprendés a decirlas como las dice un griego en la calle: *τα έκανα θάλασσα* (la embarré), *έπεσα από τα σύννεφα* (no lo podía creer), *μου τη δίνει* (me saca), *τα βγάζω πέρα* (me las arreglo). Son expresiones idiomáticas: las palabras dicen una cosa y la frase quiere decir otra. El castellano tiene las suyas, y casi nunca coinciden con las griegas palabra por palabra; por eso se aprenden enteras, con su imagen. La buena noticia es que el rioplatense te da una ventaja: ya usás sin pensar pronombres que no se refieren a nada («me las arreglo», «la pasé bien»), y el griego hace exactamente lo mismo con *τα* y *τη*. Al final, el registro (qué expresión va en la charla y cuál no en un mail formal) y los refranes, algunos con dos mil años de historia.",
        "parts": [
            {"h": "Κυριολεκτικά και μεταφορικά: las expresiones y su verbo", "blocks": [0, 1]},
            {"h": "Τα βγάζω πέρα, μου τη δίνει: el τα y el τη fijos", "blocks": [2, 3]},
            {"h": "Του κουτιού, το ύφος, οι παροιμίες", "blocks": [4, 5, 6]},
        ],
        "blocks": [
            {
                "h": "Κυριολεκτικά και μεταφορικά: lo que dice y lo que quiere decir",
                "r": "***Βρέχει καρεκλοπόδαρα***, llueven patas de silla, es «llueve a cántaros». ***Έπεσα από τα σύννεφα***, me caí de las nubes, es «no lo podía creer». Se aprenden enteras.",
                "table": {"head": ["Expresión", "Literal", "Quiere decir"], "rows": [
                    ["τα κάνω θάλασσα", "«las hago mar»", "arruinarlo todo, embarrarla"],
                    ["πέφτω από τα σύννεφα", "«me caigo de las nubes»", "no poder creerlo"],
                    ["βρέχει καρεκλοπόδαρα", "«llueven patas de silla»", "llueve a cántaros"],
                    ["τρώω πόρτα", "«como puerta»", "me cierran la puerta, reboto"],
                    ["κάνω τα στραβά μάτια", "«hago los ojos torcidos»", "hacer la vista gorda"],
                ]},
                "ex": [
                    ["Βρέχει *καρεκλοπόδαρα* από το πρωί.", "Llueve a cántaros desde la mañana."],
                    ["*Έπεσα από τα σύννεφα* όταν μου το είπε.", "No lo podía creer cuando me lo dijo."],
                    ["Πήγα να μιλήσω με τον διευθυντή, αλλά *έφαγα πόρτα*.", "Fui a hablar con el director, pero no me recibió."],
                    ["Ο καθηγητής είδε το λάθος, αλλά *έκανε τα στραβά μάτια*.", "El profesor vio el error, pero hizo la vista gorda."],
                ],
                "warn": "Las nuestras no se traducen. Y si una frase griega no tiene sentido, sospechá que es una de estas.",
                "q": [
                    q("*Βρέχει καρεκλοπόδαρα* quiere decir…", "llueve a cántaros", ["llueve a cántaros", "llueve un poco", "se rompieron las sillas"],
                      why="Palabra por palabra, «llueven patas de silla»: llueve a cántaros."),
                    q("*Έφαγα πόρτα* quiere decir…", "no me dejaron entrar", ["no me dejaron entrar", "comí en la puerta", "cerré la puerta"],
                      why="«Comer puerta» es que te la cierren en la cara."),
                ],
            },
            {
                "h": "Έβαλα τα δυνατά μου: la expresión se conjuga",
                "r": "El verbo de adentro cambia como siempre, y lo demás queda fijo: ***τα κάνω** θάλασσα*, lo arruino todo; ***τα έκανες** θάλασσα*; ***θα τα κάνουν** θάλασσα*.",
                "table": {"head": ["Persona", "Presente", "Aoristo", "Futuro"], "rows": [
                    ["εγώ", "βάζω τα δυνατά μου", "έβαλα τα δυνατά μου", "θα βάλω τα δυνατά μου"],
                    ["εσύ", "βάζεις τα δυνατά σου", "έβαλες τα δυνατά σου", "θα βάλεις τα δυνατά σου"],
                    ["αυτός / αυτή", "βάζει τα δυνατά του / της", "έβαλε τα δυνατά του / της", "θα βάλει τα δυνατά του / της"],
                    ["εμείς", "βάζουμε τα δυνατά μας", "βάλαμε τα δυνατά μας", "θα βάλουμε τα δυνατά μας"],
                    ["εσείς", "βάζετε τα δυνατά σας", "βάλατε τα δυνατά σας", "θα βάλετε τα δυνατά σας"],
                    ["αυτοί", "βάζουν τα δυνατά τους", "έβαλαν τα δυνατά τους", "θα βάλουν τα δυνατά τους"],
                ]},
                "ex": [
                    ["Στις εξετάσεις *έβαλα τα δυνατά μου*.", "En los exámenes di lo mejor de mí."],
                    ["Η ομάδα *θα βάλει τα δυνατά της* στον αγώνα.", "El equipo va a dar todo en el partido."],
                    ["Πριν μπω στο μαγαζί, *έκοψα κίνηση* από το παράθυρο.", "Antes de entrar al negocio, relojeé por la ventana."],
                    ["Χτες *τα έκανα θάλασσα* στη συνέντευξη.", "Ayer arruiné todo en la entrevista."],
                ],
                "warn": "«Mi» y «tu» también cambian: *έβαλα τα δυνατά **μου***, *έβαλε τα δυνατά **του***.",
                "more": ["*κόβω κίνηση* viene de *κόβω* (cortar) y *η κίνηση* (el movimiento, también el tránsito): mirar qué se mueve antes de actuar. Es de la charla: no lo uses en un informe."],
                "q": [
                    q("«Ella dio lo mejor de sí» es…", "Έβαλε τα δυνατά της.", ["Έβαλε τα δυνατά της.", "Έβαλε τα δυνατά μου.", "Έβαλε το δυνατό της."],
                      why="*Έβαλε* es de ella, y el posesivo la sigue: *της*. Lo que no cambia es el plural *τα δυνατά*."),
                    q("El aoristo de *τρώω πόρτα* es…", "έφαγα πόρτα", ["έφαγα πόρτα", "θα φάω πόρτα", "έτρωγα πόρτα"],
                      why="El aoristo de *τρώω* es *έφαγα*; *έτρωγα* es «comía»."),
                ],
            },
            {
                "h": "Τα βγάζω πέρα: el τα que no se refiere a nada",
                "r": "En «me **las** arreglo», ese «las» no es nada. El griego hace lo mismo con *τα*: ***τα** βγάζω πέρα*, me las arreglo; ***τα** καταφέρνω*, lo logro; ***τα** πάω καλά*, me va bien.",
                "table": {"head": ["Expresión", "Quiere decir", "Con δεν, θα, μην"], "rows": [
                    ["τα βγάζω πέρα", "me las arreglo", "δεν τα βγάζω πέρα"],
                    ["τα καταφέρνω", "lo logro, puedo", "θα τα καταφέρω"],
                    ["τα κάνω θάλασσα", "lo arruino todo", "μην τα κάνεις θάλασσα"],
                    ["τα πάω καλά", "me va bien", "δεν τα πάω καλά"],
                    ["τα φορτώνω στον κόκορα", "me desentiendo de todo", "μην τα φορτώσεις στον κόκορα"],
                ]},
                "ex": [
                    ["Με τόσα έξοδα, *δεν τα βγάζω πέρα*.", "Con tantos gastos, no me las arreglo."],
                    ["Μην ανησυχείς, *θα τα καταφέρεις*.", "No te preocupes, vas a poder."],
                    ["*Μην τα κάνεις θάλασσα* πάλι!", "¡No lo arruines otra vez!"],
                    ["Μετά τη σύνταξη *τα φόρτωσε στον κόκορα*.", "Después de jubilarse, se desentendió de todo."],
                    ["Ο γιος μου *τα πάει καλά* στο σχολείο.", "A mi hijo le va bien en la escuela."],
                ],
                "warn": "Si sacás el *τα*, la frase se rompe. Y va siempre delante del verbo: *δεν **τα** βγάζω πέρα*.",
                "q": [
                    q("«No me las arreglo» es…", "Δεν τα βγάζω πέρα.", ["Δεν τα βγάζω πέρα.", "Δεν βγάζω πέρα.", "Δεν βγάζω τα πέρα."],
                      why="El *τα* no se refiere a nada, pero no se puede sacar, y va delante del verbo."),
                    q("*Τα φόρτωσε στον κόκορα* quiere decir…", "se desentendió de todo", ["se desentendió de todo", "se fue a vivir al campo", "compró un gallo"],
                      why="«Se lo cargó al gallo»: dejó el trabajo en manos de nadie."),
                ],
            },
            {
                "h": "Μου τη δίνει, την πάτησα: el τη fijo",
                "r": ("En «**la** embarré», ese «la» no es ninguna cosa. El griego tiene frases así con *την*. "
    "***Την πάτησα*** es «caí como un gil» y ***την κάνω***, «me las tomo». ***Μου τη "
    "δίνει*** es «me saca», me pone de mal humor."),
  "p": [("Adelante va la persona que se enoja, y cambia: ***σου** τη δίνει* es «te saca» y "
     "***της** τη δίνει*, «la saca a ella». El *τη* no cambia con la persona. Recupera su "
     "*-ν* delante de una vocal y de algunos sonidos como *κ*, *π* o *τ*: *μου **την** "
     "έδωσε*, me sacó, y ***την** πάτησα*.")],
                "table": {"head": ["Expresión", "Quiere decir", "Ejemplo"], "rows": [
                    ["μου τη δίνει", "me saca", "Μου τη δίνει όταν αργείς."],
                    ["σου τη δίνει", "te saca", "Σου τη δίνει η κίνηση;"],
                    ["του / της τη δίνει", "lo / la saca", "Της τη δίνουν τα ψέματα."],
                    ["την πάτησα", "me embocaron, la embarré", "Την πάτησα με αυτό το κινητό."],
                    ["την κάνω", "me las tomo", "Την έκανα νωρίς από το πάρτι."],
                ]},
                "ex": [
                    ["*Μου τη δίνει* όταν μιλάνε στο σινεμά.", "Me saca que hablen en el cine."],
                    ["*Της τη δίνει* η κίνηση στον δρόμο.", "A ella la saca el tránsito."],
                    ["*Την πάτησα*: αγόρασα ένα κινητό που δεν δουλεύει.", "Me embocaron: compré un celular que no anda."],
                    ["Βαρέθηκα και *την έκανα* νωρίς από το πάρτι.", "Me aburrí y me las tomé temprano de la fiesta."],
                    ["Χτες *μου την έδωσε* που δεν μου τηλεφώνησε.", "Ayer me sacó que no me llamara."],
                ],
                "warn": ("Palabra por palabra, *μου **τη** δίνει* es «me la da». Si nadie venía hablando de una "
    "cosa que se dé, quiere decir «me saca». Con *το* no hay duda: *μου **το** δίνει* es «me "
    "lo da»."),
                "q": [
                    q("«Me saca» es…", "μου τη δίνει", ["μου τη δίνει", "μου το δίνει", "μου δίνει"],
                      why="La expresión lleva siempre *τη*, aunque no se refiera a nada femenino."),
                    q("*Την έκανα νωρίς* quiere decir…", "me fui temprano sin que se notara", ["me fui temprano sin que se notara", "la hice temprano", "llegué temprano"],
                      why="*την κάνω* es irse sin avisar, nuestro «me las tomé»."),
                ],
            },
            {
                "h": "Του κουτιού, στο πι και φι: las expresiones que no cambian",
                "r": ("Estas frases se dicen siempre igual, hables de quien hables. ***Του κουτιού*** es "
    "«flamante», como recién salido de la caja. ***Στο πι και φι*** es «en un santiamén». "
    "***Μια χαρά*** es «bárbaro». ***Άνω κάτω*** es «patas para arriba»."),
  "p": [("***Δεν βαριέσαι*** tiene un verbo adentro y tampoco cambia. Palabra por palabra es «no "
     "te aburrís», y quiere decir «qué importa, dejá»: *δεν βαριέσαι, θα πάμε άλλη φορά*, "
     "dejá, vamos otro día.")],
                "table": {"head": ["Expresión", "Literal", "Quiere decir", "Ejemplo"], "rows": [
                    ["του κουτιού", "de la caja", "flamante, impecable", "Ήταν ντυμένος του κουτιού."],
                    ["στο πι και φι", "en la pi y la fi", "en un santiamén", "Το έφτιαξε στο πι και φι."],
                    ["μια χαρά", "una alegría", "bárbaro, muy bien", "Τα πήγαμε μια χαρά."],
                    ["άνω κάτω", "arriba abajo", "patas para arriba; alterado", "Το σπίτι είναι άνω κάτω."],
                    ["δεν βαριέσαι", "no te aburrís", "qué importa, dejá", "Δεν βαριέσαι, θα πάμε άλλη φορά."],
                ]},
                "ex": [
                    ["Αγόρασε ένα αυτοκίνητο καινούργιο, *του κουτιού*.", "Se compró un auto nuevo, flamante."],
                    ["Ο Πέτρος έφτιαξε το ποδήλατο *στο πι και φι*.", "Petros arregló la bici en un santiamén."],
                    ["— Πώς ήταν οι διακοπές; — *Μια χαρά*!", "—¿Cómo estuvieron las vacaciones? —¡Bárbaras!"],
                    ["Μετά το πάρτι το σπίτι ήταν *άνω κάτω*.", "Después de la fiesta la casa estaba patas para arriba."],
                    ["Έχασες το λεωφορείο; *Δεν βαριέσαι*, θα πάρεις το επόμενο.", "¿Perdiste el colectivo? Qué importa, tomás el próximo."],
                ],
                "warn": ("***Άνω κάτω*** y ***πάνω κάτω*** se diferencian en una letra. La primera es «patas para "
    "arriba». La segunda es «más o menos»."),
                "q": [
                    q("«Patas para arriba» es…", "άνω κάτω", ["άνω κάτω", "πάνω κάτω", "του κουτιού"],
                      why="*Άνω κάτω* es todo dado vuelta. *Πάνω κάτω* es «más o menos»."),
                    q("*Το έφτιαξε στο πι και φι* quiere decir…", "lo arregló en un santiamén", ["lo arregló en un santiamén", "lo arregló con dos letras", "lo arregló mal"],
                      why="En lo que se tarda en decir *πι* y *φι*: enseguida."),
                ],
            },
            {
                "h": "Ποιο ύφος; el registro de cada expresión",
                "r": "Casi todas son para hablar con gente de confianza. En un mail al banco, en lugar de *μου τη δίνει* va *με ενοχλεί*, y en lugar de *τα έκανα θάλασσα*, *έκανα πολλά λάθη*.",
                "table": {"head": ["Coloquial", "Neutro o formal", "Quiere decir"], "rows": [
                    ["τα κάνω θάλασσα", "αποτυγχάνω, κάνω λάθη", "fracasar, equivocarse"],
                    ["μου τη δίνει", "με εκνευρίζει, με ενοχλεί", "me irrita, me molesta"],
                    ["τα βγάζω πέρα", "τα καταφέρνω", "arreglárselas"],
                    ["κόβω κίνηση", "παρατηρώ", "observar"],
                    ["πέφτω από τα σύννεφα", "ξαφνιάζομαι πολύ", "sorprenderse mucho"],
                    ["κάνω τα στραβά μάτια", "κάνω ότι δεν βλέπω", "hacer la vista gorda"],
                ]},
                "ex": [
                    ["Φίλε, *τα έκανα θάλασσα* στις εξετάσεις.", "Che, la embarré en los exámenes (a un amigo)."],
                    ["Δυστυχώς *απέτυχα* στις εξετάσεις.", "Lamentablemente no aprobé los exámenes (en un mail al profesor)."],
                    ["Μας *ενοχλεί* ο θόρυβος από την πλατεία τη νύχτα.", "Nos molesta el ruido de la plaza de noche (en una queja escrita)."],
                    ["Με τον μισθό μου *τα καταφέρνω*, αλλά δύσκολα.", "Con mi sueldo me las arreglo, pero con lo justo."],
                ],
                "q": [
                    q("En una queja escrita al municipio, ¿cuál va?", "Μας ενοχλεί ο θόρυβος.", ["Μας ενοχλεί ο θόρυβος.", "Μας τη δίνει ο θόρυβος.", "Ο θόρυβος είναι του κουτιού."],
                      why="A una oficina se le escribe en neutro: *ενοχλεί*; *μου τη δίνει* es de amigos."),
                    q("¿Cuál es coloquial?", "την πάτησα", ["την πάτησα", "απέτυχα", "με ενοχλεί"],
                      why="*Την πάτησα* es «caí, me embromé», entre amigos. *Απέτυχα* es la palabra seria."),
                ],
            },
            {
                "h": "Παροιμίες: los refranes",
                "r": "Un refrán se dice tal cual, sin cambiar nada: ***Ένα χελιδόνι δεν φέρνει την άνοιξη***, una golondrina no hace verano. Para presentarlo, ***όπως λέει η παροιμία***.",
                "table": {"head": ["Παροιμία", "Literal", "Quiere decir"], "rows": [
                    ["Κάλλιο αργά παρά ποτέ.", "Mejor tarde que nunca.", "Más vale tarde que nunca."],
                    ["Ένα χελιδόνι δεν φέρνει την άνοιξη.", "Una golondrina no trae la primavera.", "Una golondrina no hace verano: un solo caso no alcanza."],
                    ["Όποιος βιάζεται σκοντάφτει.", "El que se apura tropieza.", "Vísteme despacio, que estoy apurado."],
                    ["Η γλώσσα κόκαλα δεν έχει και κόκαλα τσακίζει.", "La lengua no tiene huesos y rompe huesos.", "Las palabras pueden lastimar mucho."],
                    ["Τα πολλά λόγια είναι φτώχεια.", "Las muchas palabras son pobreza.", "Hablar de más no sirve."],
                ]},
                "ex": [
                    ["Ήρθες στο τέλος, αλλά *κάλλιο αργά παρά ποτέ*!", "Llegaste al final, pero ¡más vale tarde que nunca!"],
                    ["Μια καλή μέρα δεν φτάνει: *ένα χελιδόνι δεν φέρνει την άνοιξη*.", "Un buen día no alcanza: una golondrina no hace verano."],
                    ["Πρόσεχε τι λες: *η γλώσσα κόκαλα δεν έχει και κόκαλα τσακίζει*.", "Cuidá lo que decís: las palabras lastiman."],
                    ["*Όπως λέει η παροιμία*, όποιος βιάζεται σκοντάφτει.", "Como dice el refrán, el que se apura tropieza."],
                ],
                "warn": "Se parecen a los nuestros con un detalle distinto. Acá la golondrina no «hace» el verano: no «trae» la primavera.",
                "q": [
                    q("«Más vale tarde que nunca» es…", "Κάλλιο αργά παρά ποτέ.", ["Κάλλιο αργά παρά ποτέ.", "Καλύτερα ποτέ παρά αργά.", "Αργά ή γρήγορα."],
                      why="*Κάλλιο* es «mejor», *αργά*, «tarde» y *παρά ποτέ*, «que nunca»."),
                    q("*Η γλώσσα κόκαλα δεν έχει και κόκαλα τσακίζει* quiere decir…", "las palabras pueden lastimar mucho", ["las palabras pueden lastimar mucho", "hay que comer despacio", "el que habla mucho no sabe nada"],
                      why="«La lengua no tiene huesos y rompe huesos»: habla del daño que hacen las palabras."),
                ],
            },
        ],
    },
    "vocab": [
        ["τα κάνω θάλασσα", "arruinarlo todo, hacer un desastre", "Χτες στη συνέντευξη τα έκανα θάλασσα."],
        ["βάζω τα δυνατά μου", "dar lo mejor de uno", "Θα βάλω τα δυνατά μου στις εξετάσεις."],
        ["κόβω κίνηση", "relojear, mirar qué pasa", "Πριν μπει, έκοψε κίνηση από το παράθυρο."],
        ["μου τη δίνει", "me saca, me pone de mal humor", "Μου τη δίνει όταν αργείς."],
        ["τα βγάζω πέρα", "arreglárselas", "Με τον μισθό μου δεν τα βγάζω πέρα."],
        ["κάνω τα στραβά μάτια", "hacer la vista gorda", "Ο υπάλληλος είδε το λάθος και έκανε τα στραβά μάτια."],
        ["δεν βαριέσαι", "qué importa, da igual", "Δεν βαριέσαι, θα πάμε άλλη φορά."],
        ["πέφτω από τα σύννεφα", "caerse de espaldas, no poder creerlo", "Έπεσα από τα σύννεφα όταν το άκουσα."],
        ["βρέχει καρεκλοπόδαρα", "llueve a cántaros", "Πάρε ομπρέλα, βρέχει καρεκλοπόδαρα."],
        ["τρώω πόρτα", "me cierran la puerta, rebotar", "Ήθελα να μπω στο πάρτι, αλλά έφαγα πόρτα."],
        ["του κουτιού", "flamante, impecable", "Στον γάμο ήταν ντυμένος του κουτιού."],
        ["στο πι και φι", "en un santiamén", "Ο Πέτρος έφτιαξε το ποδήλατο στο πι και φι."],
        ["μια χαρά", "bárbaro, muy bien", "Τα πήγαμε μια χαρά στις διακοπές."],
        ["άνω κάτω", "patas para arriba", "Μετά το πάρτι το σπίτι ήταν άνω κάτω."],
        ["τα φορτώνω στον κόκορα", "tirarse a chanta, dejar todo sin hacer", "Μετά τη σύνταξη τα φόρτωσε στον κόκορα."],
        ["η παροιμία", "el refrán", "«Κάλλιο αργά παρά ποτέ», λέει η παροιμία."],
        ["η έκφραση", "la expresión", "Αυτή η έκφραση δεν μεταφράζεται λέξη προς λέξη."],
        ["η μεταφορά", "la metáfora; el transporte", "Το «βρέχει καρεκλοπόδαρα» είναι μια μεταφορά."],
        ["κυριολεκτικά", "literalmente", "Δεν έπεσα κυριολεκτικά από τα σύννεφα!"],
        ["το σύννεφο", "la nube", "Σήμερα ο ουρανός είναι γεμάτος σύννεφα."],
        ["ο κόκορας", "el gallo", "Ο κόκορας μας ξυπνάει κάθε πρωί."],
        ["το κουτί", "la caja", "Τα παπούτσια είναι ακόμα στο κουτί."],
        ["στραβός", "torcido; ciego", "Ο πίνακας στον τοίχο είναι στραβός."],
        ["η κατοχή", "la ocupación", "Η κατοχή της Αθήνας κράτησε από το 1941 ως το 1944."],
        ["η αντίσταση", "la resistencia", "Πολλοί νέοι μπήκαν στην αντίσταση."],
        ["ο αντάρτης", "el guerrillero", "Οι αντάρτες ζούσαν στα βουνά."],
        ["η πείνα", "el hambre", "Τον χειμώνα του 1941 πολλοί πέθαναν από την πείνα."],
        ["ο λιμός", "la hambruna", "Ο λιμός του 1941-1942 έμεινε στη μνήμη των Αθηναίων."],
        ["το συσσίτιο", "la olla popular, el comedor", "Τα σχολεία άνοιξαν συσσίτια για τα παιδιά."],
        ["η μαύρη αγορά", "el mercado negro", "Στη μαύρη αγορά το ψωμί ήταν πολύ ακριβό."],
        ["ο δωσίλογος", "el colaboracionista", "Μετά τον πόλεμο πολλοί δωσίλογοι δικάστηκαν."],
        ["η εκτέλεση", "el fusilamiento, la ejecución", "Οι εκτελέσεις αμάχων ήταν συχνές στην Κατοχή."],
        ["εκτελώ", "ejecutar", "Οι κατακτητές εκτέλεσαν πολλούς αμάχους."],
        ["το μπλόκο", "la redada, el cerco", "Στα μπλόκα οι Γερμανοί μάζευαν τους άντρες μιας γειτονιάς."],
        ["η ανατίναξη", "la voladura", "Η ανατίναξη της γέφυρας έγινε τη νύχτα."],
        ["ανατινάζω", "volar, dinamitar", "Οι αντάρτες ανατίναξαν τη γέφυρα."],
        ["η γέφυρα", "el puente", "Η γέφυρα ενώνει τις δύο πλευρές του ποταμού."],
        ["το στρατόπεδο", "el campamento militar; el campo de prisioneros", "Πολλοί πέθαναν στα στρατόπεδα."],
        ["η απελευθέρωση", "la liberación", "Η απελευθέρωση της Αθήνας έγινε στις 12 Οκτωβρίου 1944."],
        ["απελευθερώνω", "liberar", "Ο στρατός απελευθέρωσε την πόλη."],
        ["τα αντίποινα", "las represalias", "Για κάθε σαμποτάζ οι κατακτητές έκαναν αντίποινα."],
        ["η εισβολή", "la invasión", "Η γερμανική εισβολή ξεκίνησε στις 6 Απριλίου 1941."],
        ["εισβάλλω", "invadir", "Ο στρατός εισέβαλε στη χώρα από τον βορρά."],
        ["ο άμαχος", "el civil (no combatiente)", "Στον πόλεμο σκοτώθηκαν και πολλοί άμαχοι."],
        ["κρυφά", "a escondidas", "Άκουγαν κρυφά το ραδιόφωνο του Λονδίνου."],
        ["ο Εβραίος", "el judío", "Οι Εβραίοι της Θεσσαλονίκης ήταν μια μεγάλη κοινότητα."],
        ["το Ολοκαύτωμα", "el Holocausto", "Στο Ολοκαύτωμα σκοτώθηκαν έξι εκατομμύρια Εβραίοι."],
        ["η συνθηκολόγηση", "la capitulación", "Η συνθηκολόγηση υπογράφηκε τον Απρίλιο του 1941."],
        ["το σαμποτάζ", "el sabotaje", "Οι αντάρτες έκαναν σαμποτάζ στις γραμμές του τρένου."],
    ],
    "items": [
        # parte 0 — expresiones y su verbo (1-16)
        ch(0, SIG, "Χτες στη συνέντευξη τα έκανα θάλασσα.", "Ayer en la entrevista arruiné todo.", ["Ayer en la entrevista arruiné todo.", "Ayer en la entrevista me fue bárbaro.", "Ayer en la entrevista hablé del mar."], "*τα κάνω θάλασσα* es arruinarlo todo, embarrarla. El mar no tiene nada que ver: una expresión no se lee palabra por palabra."),
        ch(0, SIG, "Δεν βγαίνω τώρα· βρέχει καρεκλοπόδαρα.", "No salgo ahora: llueve a cántaros.", ["No salgo ahora: llueve a cántaros.", "No salgo ahora: llovizna.", "No salgo ahora: se rompió una silla."], "*βρέχει καρεκλοπόδαρα* («llueven patas de silla») es nuestro «llueve a cántaros». Cada idioma elige su imagen."),
        ch(0, SIG, "Έπεσα από τα σύννεφα όταν έμαθα ότι παντρεύονται.", "No lo podía creer cuando me enteré de que se casan.", ["No lo podía creer cuando me enteré de que se casan.", "Me caí cuando me enteré de que se casan.", "Me puse triste cuando me enteré de que se casan."], "*πέφτω από τα σύννεφα* («caerse de las nubes») es la sorpresa total, como nuestro «caerse de espaldas». Nadie se cayó de verdad."),
        li(0, "καρεκλοπόδαρα", ["καρεκλοπόδαρα", "καρέκλες", "πόδια"], "*καρεκλοπόδαρα*: patas de silla (*η καρέκλα* + *το πόδι*). Es la palabra de *βρέχει καρεκλοπόδαρα*."),
        ch(0, "Elegí: «Nikos dio lo mejor de sí».", "Ο Νίκος έβαλε τα δυνατά ___.", "του", ["του", "μου", "της"], "El posesivo sigue al sujeto: Nikos es él, *τα δυνατά του*. *μου* sería «de mí» y *της*, «de ella»."),
        ch(0, "Elegí: «hizo la vista gorda».", "Ο υπάλληλος είδε το λάθος, αλλά έκανε τα ___ μάτια.", "στραβά", ["στραβά", "κλειστά", "μαύρα"], "La expresión es fija: *κάνω τα στραβά μάτια*, «hago los ojos torcidos». Con otro adjetivo deja de ser la expresión."),
        ch(0, SIG, "Ζήτησα δουλειά σε τρία ξενοδοχεία και παντού έφαγα πόρτα.", "Pedí trabajo en tres hoteles y en todos me rebotaron.", ["Pedí trabajo en tres hoteles y en todos me rebotaron.", "Pedí trabajo en tres hoteles y en todos comí.", "Pedí trabajo en tres hoteles y en todos me abrieron la puerta."], "*τρώω πόρτα* («como puerta») es que te cierren la puerta: te rebotan. *έφαγα* es el aoristo de *τρώω*."),
        cz(0, "Completá con el aoristo de τρώω.", "Ήθελα να μπω στο πάρτι, αλλά ___ πόρτα.", "έφαγα", note="*τρώω* tiene aoristo irregular: *έφαγα*. La expresión se conjuga como el verbo solo: *τρώω πόρτα → έφαγα πόρτα*."),
        cz(0, "Completá con el aoristo de πέφτω.", "Όταν μου το είπε, ___ από τα σύννεφα.", "έπεσα", note="*πέφτω → έπεσα*, una vez: el momento en que me enteré. Lo demás (*από τα σύννεφα*) queda fijo."),
        cz(0, "Completá con el posesivo.", "Η Ελένη θα βάλει τα δυνατά ___ στον αγώνα.", "της", note="El sujeto es Eleni, así que *τα δυνατά της*. En castellano también cambia: «lo mejor de sí», no «de mí»."),
        cz(0, "Completá la expresión: «llueve a cántaros».", "Πάρε ομπρέλα· βρέχει ___.", "καρεκλοπόδαρα", note="«A cántaros» en griego son patas de silla: *καρεκλοπόδαρα*. Traducir «cántaros» no da la expresión."),
        tr(0, "Ayer arruiné todo en la entrevista (usá τα κάνω θάλασσα).", "Χτες τα έκανα θάλασσα στη συνέντευξη.", ["Τα έκανα θάλασσα στη συνέντευξη χτες.", "Χτες στη συνέντευξη τα έκανα θάλασσα.", "Στη συνέντευξη χτες τα έκανα θάλασσα.", "Τα έκανα θάλασσα χτες στη συνέντευξη.", "Στη συνέντευξη τα έκανα θάλασσα χτες."], "Una vez, ayer: aoristo, *τα έκανα*. El *τα* va delante del verbo y no se cae: es parte de la expresión."),
        tr(0, "Cuando lo escuché, no lo podía creer (usá πέφτω από τα σύννεφα).", "Όταν το άκουσα, έπεσα από τα σύννεφα.", ["Έπεσα από τα σύννεφα όταν το άκουσα."], "La sorpresa es un momento: aoristo, *έπεσα*. «No lo podía creer» no se traduce palabra por palabra: va la expresión griega."),
        ty(0, "Pasala al aoristo, con «ayer» (χτες) adelante.", "Βάζω τα δυνατά μου.", "Χτες έβαλα τα δυνατά μου.", note="*βάζω* tiene aoristo *έβαλα*. El posesivo no cambia porque el sujeto sigue siendo «yo»: *τα δυνατά μου*."),
        fx(0, "Τα παιδιά έβαλαν τα δυνατά του στον αγώνα.", "του", "τους", "concordancia", "Los que dieron todo son *τα παιδιά*, plural: *τα δυνατά τους*. El posesivo sigue al sujeto, como «lo mejor de sí»."),
        di(0, "Ο καθηγητής έκανε τα στραβά μάτια.", note="*καθηγητής* con η, η; *στραβά* con β; *μάτια* con ι. «Hizo la vista gorda»."),
        # parte 1 — τα y τη fijos (17-34)
        ch(1, "Elegí el pronombre: «Con tantos hijos, se las arregla con lo justo».", "Με τόσα παιδιά, δύσκολα ___ βγάζει πέρα.", "τα", ["τα", "το", "τη"], "La expresión es *τα βγάζω πέρα*, con *τα* neutro plural, como nuestro «me las arreglo». *το* o *τη* rompen la expresión."),
        ch(1, "Elegí: «Me saca que hablen en el cine».", "Μου ___ δίνει όταν μιλάνε στο σινεμά.", "τη", ["τη", "το", "τα"], "«Me saca» es *μου τη δίνει*, con *τη* fijo. *μου το δίνει* es «me lo da», otra cosa."),
        ch(1, "Elegí el orden correcto.", "«No me las arreglo.»", "Δεν τα βγάζω πέρα.", ["Δεν τα βγάζω πέρα.", "Δεν βγάζω τα πέρα.", "Τα δεν βγάζω πέρα."], "El pronombre va delante del verbo conjugado y después de *δεν*: *δεν τα βγάζω*. Igual que *δεν το ξέρω*."),
        ch(1, SIG, "Μετά τη σύνταξη ο παππούς μου τα φόρτωσε στον κόκορα.", "Después de jubilarse, mi abuelo se desentendió de todo.", ["Después de jubilarse, mi abuelo se desentendió de todo.", "Después de jubilarse, mi abuelo se compró un gallo.", "Después de jubilarse, mi abuelo trabajó más que nunca."], "*τα φορτώνω στον κόκορα* («se las cargo al gallo») es dejar todo sin hacer y no ocuparse más de nada. El gallo es solo la imagen."),
        ch(1, SIG, "Την πάτησα: πλήρωσα διακόσια ευρώ για ένα ψεύτικο ρολόι.", "Me embocaron: pagué doscientos euros por un reloj falso.", ["Me embocaron: pagué doscientos euros por un reloj falso.", "La pisé: pagué doscientos euros por un reloj falso.", "Tuve suerte: pagué doscientos euros por un reloj falso."], "*την πάτησα* es caer en la trampa o meterse en un lío: «me embocaron». El *την* no se refiere a nada, como el «la» de «la embarré»."),
        li(1, "την πάτησα", ["την πάτησα", "την πέρασα", "την πήρα"], "*την πάτησα*: me embocaron. Fijate en la segunda palabra: *πάτησα* (pisé), con πα y τη."),
        cz(1, "Completá con el pronombre fijo.", "Πρόσεχε στη συνέντευξη: μην ___ κάνεις θάλασσα!", "τα", note="*τα κάνω θάλασσα* lleva siempre su *τα*, delante del verbo y después de *μην*: *μην τα κάνεις θάλασσα*."),
        cz(1, "Completá con el verbo: «Me las voy a arreglar» (βγάζω, aoristo έβγαλα).", "Μην ανησυχείς, θα τα ___ πέρα.", "βγάλω", note="Futuro de una vez: *θα* + el tema del aoristo, *βγάλω* (como *έβγαλα*). El *τα* ya está delante, donde va."),
        cz(1, "Completá con el aoristo de δίνω: «me sacó».", "Μου την ___ που δεν μου τηλεφώνησε.", "έδωσε", note="*μου τη δίνει* en aoristo es *μου την έδωσε*: el verbo cambia y el *τη* queda, con su ν porque sigue una vocal."),
        cz(1, "Completá con el pronombre fijo: «me las tomé temprano de la fiesta».", "Βαρέθηκα και ___ έκανα νωρίς από το πάρτι.", "την", note="*την κάνω* es irse sin que se note, como nuestro «me las tomé». Delante de *έκανα*, que empieza con vocal, va *την*, con ν."),
        cz(1, "Completá con el pronombre de la persona: «a él lo saca el ruido» (el ruido: ο θόρυβος).", "Ο θόρυβος ___ τη δίνει.", "του", note="En *μου τη δίνει* cambia el primer pronombre, el de la persona: a él, *του*. El *τη* queda fijo y *ο θόρυβος* es el sujeto."),
        tr(1, "Me las arreglo con mi sueldo.", "Τα βγάζω πέρα με τον μισθό μου.", ["Με τον μισθό μου τα βγάζω πέρα.", "Τα καταφέρνω με τον μισθό μου.", "Με τον μισθό μου τα καταφέρνω."], "«Me las arreglo» es *τα βγάζω πέρα* (o *τα καταφέρνω*): el «las» castellano es el *τα* griego, y no apunta a nada."),
        tr(1, "No lo arruines otra vez (usá τα κάνω θάλασσα).", "Μην τα κάνεις θάλασσα πάλι.", ["Μην τα κάνεις πάλι θάλασσα.", "Μην τα ξανακάνεις θάλασσα."], "Prohibición: *μην* + subjuntivo. El *τα* va entre *μην* y el verbo; «lo» castellano no se traduce con *το*."),
        ty(1, "Pasala al futuro de una vez (θα + el tema del aoristo).", "Τα καταφέρνω.", "Θα τα καταφέρω.", ["Εγώ θα τα καταφέρω."], note="*καταφέρνω → κατάφερα, να καταφέρω*. El *τα* va después de *θα* y delante del verbo: *θα τα καταφέρω*."),
        ty(1, "Reescribila para «a ella».", "Μου τη δίνει όταν αργείς.", "Της τη δίνει όταν αργείς.", note="Cambia solo el pronombre de la persona: *μου → της*. El *τη* queda fijo."),
        fx(1, "Δεν ξέρω αν θα καταφέρω τα μόνος μου.", "καταφέρω τα", "τα καταφέρω", "pronombre", "El pronombre va delante del verbo conjugado, después de *θα*: *θα τα καταφέρω*. Con *θα*, *να*, *δεν* y *μην* va delante; detrás del verbo va, por ejemplo, con el imperativo."),
        fx(1, "Μου το δίνει όταν μου λένε ψέματα.", "το", "τη", "pronombre", "«Me saca» es *μου τη δίνει*, con *τη*. *μου το δίνει* es «me lo da»."),
        di(1, "Δεν τα βγάζω πέρα με τόσα έξοδα.", note="*βγάζω* con γ y ζ; *πέρα* con ε; *έξοδα* con ξ y ο. El *τα* va entre *δεν* y el verbo."),
        # parte 2 — expresiones fijas, registro, refranes (35-50)
        ch(2, "Elegí: «patas para arriba».", "Μετά το πάρτι το δωμάτιο ήταν ___.", "άνω κάτω", ["άνω κάτω", "πάνω κάτω", "του κουτιού"], "*άνω κάτω* es el desorden. *πάνω κάτω* es «más o menos» y *του κουτιού*, impecable: lo contrario."),
        ch(2, "Elegí: «en un santiamén».", "Ο Κώστας έλυσε το πρόβλημα ___.", "στο πι και φι", ["στο πι και φι", "άνω κάτω", "μια χαρά"], "*στο πι και φι*: en lo que tardás en decir dos letras. *μια χαρά* sería «muy bien», no «rápido»."),
        ch(2, "Le escribís una queja al municipio. ¿Qué frase va?", "El ruido de la plaza nos molesta.", "Μας ενοχλεί ο θόρυβος από την πλατεία.", ["Μας ενοχλεί ο θόρυβος από την πλατεία.", "Μας τη δίνει ο θόρυβος από την πλατεία.", "Ο θόρυβος από την πλατεία είναι άνω κάτω."], "En un texto formal va el verbo neutro, *ενοχλεί*. *μας τη δίνει* es de la charla, y *άνω κάτω* es desorden, no molestia."),
        li(2, "του κουτιού", ["του κουτιού", "του κόκορα", "το κουτί"], "*του κουτιού*: flamante, impecable. Escuchá el final: *-ιού*, el genitivo de *το κουτί*."),
        ch(2, SIG, "Δεν βρήκες εισιτήρια; Δεν βαριέσαι, θα πάμε άλλη φορά.", "¿No conseguiste entradas? Qué importa, vamos otra vez.", ["¿No conseguiste entradas? Qué importa, vamos otra vez.", "¿No conseguiste entradas? No te aburras, vamos otra vez.", "¿No conseguiste entradas? ¿Te aburrís? Vamos otra vez."], "*δεν βαριέσαι* es una fórmula para sacarle peso a algo: «qué importa, dejá». No habla de aburrirse."),
        cz(2, "Completá: «¡Bárbaro!».", "— Πώς πέρασες στις διακοπές; — ___ χαρά!", "Μια", note="«Bárbaro, muy bien» es *μια χαρά*, sin verbo y sin cambios. Va con mayúscula porque empieza la respuesta."),
        cz(2, "Completá: «impecable, de punta en blanco».", "Στον γάμο ήταν ντυμένος του ___.", "κουτιού", note="*του κουτιού*, «de la caja»: como recién sacado de la caja. Va en genitivo y no cambia."),
        cz(2, "Completá: «relojeé».", "Πριν μπω στο μαγαζί, έκοψα ___ από το παράθυρο.", "κίνηση", note="*κόβω κίνηση* es mirar qué pasa antes de actuar. El verbo ya está en aoristo (*έκοψα*); *κίνηση* queda fijo."),
        cz(2, "Completá: «el refrán».", "«Κάλλιο αργά παρά ποτέ», λέει η ___.", "παροιμία", note="El refrán es *η παροιμία*, la «paremia» del castellano culto. *η έκφραση* es una expresión, que no es una frase entera."),
        tr(2, "Lo arregló en un santiamén (usá στο πι και φι).", "Το έφτιαξε στο πι και φι.", ["Στο πι και φι το έφτιαξε.", "Το επισκεύασε στο πι και φι.", "Στο πι και φι το επισκεύασε."], "«En un santiamén» es *στο πι και φι*, que no cambia. «Lo arregló», una vez: *το έφτιαξε*."),
        tr(2, "Una golondrina no hace verano (el refrán griego: golondrina, χελιδόνι; primavera, η άνοιξη).", "Ένα χελιδόνι δεν φέρνει την άνοιξη.", ["Ένας κούκος δεν φέρνει την άνοιξη."], note="El refrán griego dice «no trae la primavera»: *δεν φέρνει την άνοιξη*. Traducir «no hace verano» da un calco."),
        ty(2, "Decilo en registro neutro, con εκνευρίζω (me irrita: με εκνευρίζει).", "Μου τη δίνει η κίνηση στον δρόμο.", "Με εκνευρίζει η κίνηση στον δρόμο.", ["Η κίνηση στον δρόμο με εκνευρίζει."], note="*μου τη δίνει* es de confianza; el neutro es *με εκνευρίζει*, con *με* en acusativo: «me irrita»."),
        ty(2, "Decilo sin la expresión, con αποτυγχάνω (aoristo: απέτυχα).", "Τα έκανα θάλασσα στις εξετάσεις.", "Απέτυχα στις εξετάσεις.", ["Στις εξετάσεις απέτυχα."], note="Para un mail al profesor, *απέτυχα* (fracasé). *τα έκανα θάλασσα* es de la charla."),
        fx(2, "Δεν βγήκαμε, γιατί έβρεχε καρέκλες όλη τη μέρα.", "καρέκλες", "καρεκλοπόδαρα", "léxico", "La expresión es fija: *βρέχει καρεκλοπόδαρα*, patas de silla. Cambiar una palabra la rompe."),
        fx(2, "Αγαπητή κυρία Παπαδοπούλου, δυστυχώς τα έκανα θάλασσα στην εργασία μου.", "τα έκανα θάλασσα", "έκανα πολλά λάθη", "léxico", "En un mail formal no va una expresión de la charla: *έκανα πολλά λάθη* (o *δεν τα πήγα καλά*).", ["Αγαπητή κυρία Παπαδοπούλου, δυστυχώς δεν τα πήγα καλά στην εργασία μου.", "Αγαπητή κυρία Παπαδοπούλου, δυστυχώς απέτυχα στην εργασία μου."]),
        di(2, "Μετά το πάρτι το σπίτι ήταν άνω κάτω.", note="*πάρτι* con ι; *άνω* con ω y *κάτω* con ω. «Patas para arriba»."),
    ],
    "lecturas": [
        {
            "emoji": "🌉",
            "title": "Κατοχή και Αντίσταση (1941-1944)",
            "tema": "historia",
            "grammar": "Aoristo para los hechos e imperfecto para lo que pasaba todos los días; las palabras de la Ocupación",
            "text": """
Στις 6 Απριλίου 1941 ο γερμανικός στρατός εισέβαλε στην Ελλάδα από τη Βουλγαρία. Τον χειμώνα οι Έλληνες είχαν νικήσει τους Ιταλούς στα βουνά της Αλβανίας, αλλά τη νέα εισβολή δεν μπόρεσαν να τη σταματήσουν. Στις 20 Απριλίου ο στρατηγός Γεώργιος Τσολάκογλου υπέγραψε τη συνθηκολόγηση του στρατού της Ηπείρου, και στις 27 Απριλίου οι Γερμανοί μπήκαν στην Αθήνα. Η χώρα χωρίστηκε σε τρεις ζώνες κατοχής, γερμανική, ιταλική και βουλγαρική, και ο Τσολάκογλου έγινε πρωθυπουργός της πρώτης κυβέρνησης των δωσίλογων.

Λίγες εβδομάδες αργότερα, τη νύχτα της 30ής Μαΐου, δύο νέοι, ο Μανώλης Γλέζος και ο Απόστολος Σάντας, ανέβηκαν κρυφά στην Ακρόπολη και κατέβασαν τη γερμανική σημαία. Η πράξη τους έγινε το πρώτο σύμβολο της αντίστασης.

Τον χειμώνα του 1941-1942 ήρθε η πείνα. Οι κατακτητές έπαιρναν τα τρόφιμα για τους στρατούς τους, ο βρετανικός αποκλεισμός δεν άφηνε τα πλοία με σιτάρι να φτάσουν, και στη μαύρη αγορά ένα κομμάτι ψωμί κόστιζε μια περιουσία. Στους δρόμους της Αθήνας άνθρωποι πέθαιναν κάθε μέρα από την πείνα και το κρύο, και οι δήμοι μάζευαν τους νεκρούς με κάρα. Οι εκτιμήσεις διαφέρουν, αλλά πολλοί ιστορικοί υπολογίζουν ότι σε όλη την Κατοχή ο λιμός σκότωσε τουλάχιστον εκατό χιλιάδες ανθρώπους. Η Εκκλησία και διάφορες οργανώσεις άνοιξαν συσσίτια, και από το καλοκαίρι του 1942 πλοία του Ερυθρού Σταυρού άρχισαν να φέρνουν σιτάρι.

Η αντίσταση μεγάλωνε στα βουνά. Τη νύχτα της 25ης Νοεμβρίου 1942 αντάρτες του ΕΛΑΣ και του ΕΔΕΣ, μαζί με μια μικρή ομάδα Βρετανών αξιωματικών, ανατίναξαν τη γέφυρα του Γοργοποτάμου, στη σιδηροδρομική γραμμή από τη Θεσσαλονίκη προς την Αθήνα. Το σαμποτάζ αυτό θεωρείται από τα μεγαλύτερα της κατεχόμενης Ευρώπης, και ήταν μία από τις λίγες φορές που οι δύο μεγάλες οργανώσεις πολέμησαν μαζί. Οι κατακτητές απαντούσαν με αντίποινα: για κάθε επίθεση εκτελούσαν αμάχους και έκαιγαν χωριά. Στο Δίστομο, στις 10 Ιουνίου 1944, οι Γερμανοί σκότωσαν 218 ανθρώπους, ανάμεσά τους γυναίκες και μικρά παιδιά.

Στη Θεσσαλονίκη ζούσε τότε μία από τις μεγαλύτερες εβραϊκές κοινότητες της Ευρώπης, περίπου πενήντα χιλιάδες άνθρωποι. Οι περισσότεροι κατάγονταν από τους Εβραίους που έδιωξε η Ισπανία το 1492, και πολλοί μιλούσαν ακόμα ισπανοεβραϊκά. Από τον Μάρτιο ως τον Αύγουστο του 1943 τα τρένα πήγαν πάνω από σαράντα πέντε χιλιάδες από αυτούς στο στρατόπεδο του Άουσβιτς. Οι περισσότεροι δολοφονήθηκαν μόλις έφτασαν· ελάχιστοι γύρισαν.

Στις 12 Οκτωβρίου 1944 οι τελευταίοι Γερμανοί έφυγαν από την Αθήνα, και η ελληνική σημαία ανέβηκε ξανά στην Ακρόπολη. Ο κόσμος γέμισε τους δρόμους. Η απελευθέρωση όμως δεν έφερε ειρήνη: η χώρα βγήκε από την Κατοχή κατεστραμμένη και διχασμένη, και λίγα χρόνια αργότερα ήρθε ο Εμφύλιος.
""",
            "gloss": {
                "στρατηγός": "el general",
                "υπέγραψε": "firmó (de υπογράφω)",
                "ζώνες": "zonas (de η ζώνη)",
                "κατέβασαν": "bajaron, arriaron (de κατεβάζω)",
                "σημαία": "la bandera",
                "πράξη": "el acto, la acción",
                "βρετανικός": "británico",
                "νεκρούς": "los muertos (de ο νεκρός)",
                "σύμβολο": "el símbolo",
                "κατακτητές": "los conquistadores, los ocupantes (de ο κατακτητής)",
                "τρόφιμα": "los alimentos",
                "αποκλεισμός": "el bloqueo",
                "σιτάρι": "el trigo",
                "περιουσία": "una fortuna, los bienes",
                "κάρα": "carros, carretas (de το κάρο)",
                "ερυθρού": "Rojo (Ερυθρός Σταυρός: la Cruz Roja)",
                "αξιωματικών": "de oficiales (de ο αξιωματικός)",
                "σιδηροδρομική": "ferroviaria",
                "κατεχόμενης": "ocupada",
                "έκαιγαν": "quemaban (de καίω)",
                "κοινότητες": "comunidades (de η κοινότητα)",
                "κατάγονταν": "descendían (de κατάγομαι)",
                "ισπανοεβραϊκά": "el judeoespañol, el ladino",
                "δολοφονήθηκαν": "fueron asesinados (de δολοφονώ)",
                "ελάχιστοι": "poquísimos",
                "κατεστραμμένη": "destruida",
                "διχασμένη": "dividida",
                "εμφύλιος": "la guerra civil",
            },
            "questions": [
                ["Τι έκαναν ο Γλέζος και ο Σάντας τον Μάιο του 1941;", ["Κατέβασαν τη γερμανική σημαία", "Ανέβασαν ξανά την ελληνική σημαία", "Ανατίναξαν τη γέφυρα του Γοργοποτάμου"], "Κατέβασαν τη γερμανική σημαία"],
                ["Ποιοι λόγοι έφεραν την πείνα τον χειμώνα του 1941-1942, σύμφωνα με το κείμενο;", ["Οι κατακτητές και ο βρετανικός αποκλεισμός", "Οι αντάρτες και τα αντίποινα των Γερμανών", "Ο κρύος χειμώνας και η μαύρη αγορά"], "Οι κατακτητές και ο βρετανικός αποκλεισμός"],
                ["Γιατί ήταν ξεχωριστή η ανατίναξη του Γοργοποτάμου;", ["Οι δύο μεγάλες οργανώσεις πολέμησαν μαζί", "Έγινε χωρίς βοήθεια από τους Βρετανούς", "Σκοτώθηκαν εκεί 218 Γερμανοί στρατιώτες"], "Οι δύο μεγάλες οργανώσεις πολέμησαν μαζί"],
            ],
            "vf": [
                ["Οι Γερμανοί μπήκαν στην Αθήνα στις 27 Απριλίου 1941.", "σωστό"],
                ["Οι Εβραίοι της Θεσσαλονίκης μιλούσαν μόνο ελληνικά.", "λάθος", "πολλοί μιλούσαν ακόμα ισπανοεβραϊκά"],
                ["Η γέφυρα του Γοργοποτάμου ξαναχτίστηκε μετά τον πόλεμο.", "δεν αναφέρεται"],
                ["Οι περισσότεροι Εβραίοι γύρισαν στη Θεσσαλονίκη μετά τον πόλεμο.", "λάθος", "ελάχιστοι γύρισαν"],
                ["Οι Έλληνες σταμάτησαν τον γερμανικό στρατό στα βουνά.", "λάθος", "τη νέα εισβολή δεν μπόρεσαν να τη σταματήσουν"],
            ],
            "hunt": {"label": "Tocá los 5 verbos en imperfecto del tercer párrafo (el del hambre): lo que pasaba todos los días",
                     "targets": ["έπαιρναν", "άφηνε", "κόστιζε", "πέθαιναν", "μάζευαν"]},
        },
        {
            "emoji": "🦉",
            "title": "Από πού βγαίνει η φράση;",
            "tema": "historia",
            "grammar": "El discurso indirecto (γράφει ότι, διηγείται ότι) y las expresiones que pasaron al castellano",
            "text": """
Κάθε γλώσσα κρύβει μέσα στις εκφράσεις της κομμάτια από την ιστορία της. Στα ελληνικά μερικές φράσεις της καθημερινής ζωής έχουν πίσω τους δύο ή και τρεις χιλιάδες χρόνια, και πολλές πέρασαν και στα ισπανικά. Να πέντε φράσεις· οι τέσσερις πρώτες υπάρχουν και στα ισπανικά.

Ένα χελιδόνι δεν φέρνει την άνοιξη. Η εικόνα υπάρχει ήδη στον Αριστοτέλη. Στα «Ηθικά Νικομάχεια» γράφει ότι ένα χελιδόνι δεν κάνει άνοιξη, ούτε μία μέρα· έτσι και μία μέρα ή λίγος χρόνος δεν κάνει κανέναν ευτυχισμένο. Για τον φιλόσοφο, την ευτυχία δεν τη μετράμε σε μια καλή στιγμή αλλά σε ολόκληρη τη ζωή. Στα ισπανικά το χελιδόνι έμεινε, αλλά η άνοιξη έγινε καλοκαίρι.

Λακωνικός. Οι Σπαρτιάτες, οι κάτοικοι της Λακωνίας, ήταν γνωστοί για τα λίγα τους λόγια. Ο Πλούταρχος διηγείται ότι ο Φίλιππος, ο πατέρας του Μεγάλου Αλεξάνδρου, τους έστειλε ένα απειλητικό μήνυμα: αν μπει στη Λακωνία, θα τους διώξει. Οι Σπαρτιάτες απάντησαν με μία λέξη: «Αν». Η ιστορία μπορεί να μην είναι αληθινή, αλλά από εκεί βγαίνει η «λακωνική» απάντηση, στα ελληνικά και στα ισπανικά.

Πύρρειος νίκη. Το 280 και το 279 π.Χ. ο Πύρρος, ο βασιλιάς της Ηπείρου, νίκησε δύο φορές τους Ρωμαίους στην Ιταλία, αλλά έχασε πολλούς από τους καλύτερους στρατιώτες του. Σύμφωνα με τον Πλούταρχο, που έγραψε σχεδόν τέσσερις αιώνες αργότερα, ο Πύρρος είπε ότι, αν νικήσει ακόμα μία φορά τους Ρωμαίους, θα χαθεί. Από τότε πύρρειος λέγεται η νίκη που κοστίζει τόσο, ώστε μοιάζει με ήττα.

Μαραθώνιος. Το 490 π.Χ. οι Αθηναίοι νίκησαν τους Πέρσες στον Μαραθώνα. Ο Ηρόδοτος γράφει ότι πριν από τη μάχη ένας δρομέας, ο Φειδιππίδης, έτρεξε από την Αθήνα στη Σπάρτη, περίπου διακόσια σαράντα χιλιόμετρα, για να ζητήσει βοήθεια, και έφτασε την επόμενη μέρα. Η γνωστή ιστορία, με τον δρομέα που φτάνει από τον Μαραθώνα στην Αθήνα, φωνάζει «Νενικήκαμεν» και πέφτει νεκρός, εμφανίζεται σε συγγραφείς πολλών αιώνων αργότερα. Αυτόν τον θρύλο θυμήθηκαν οι οργανωτές των πρώτων σύγχρονων Ολυμπιακών Αγώνων, στην Αθήνα το 1896. Τον αγώνα από τον Μαραθώνα ως το Στάδιο τον κέρδισε ένας Έλληνας, ο Σπύρος Λούης.

Στο πι και φι. Εδώ η ιστορία είναι πιο μικρή, και η πιο απλή εξήγηση είναι και η πιο πιθανή: κάτι γίνεται «στο πι και φι» όταν γίνεται στον χρόνο που χρειάζεσαι για να πεις δύο γράμματα, το π και το φ. Δύο συλλαβές, και τελείωσε.
""",
            "gloss": {
                "κρύβει": "esconde (de κρύβω)",
                "χελιδόνι": "la golondrina",
                "άνοιξη": "la primavera",
                "εικόνα": "la imagen",
                "ηθικά": "Ética (Ηθικά Νικομάχεια: la Ética a Nicómaco)",
                "νικομάχεια": "a Nicómaco",
                "ευτυχισμένο": "feliz",
                "ευτυχία": "la felicidad",
                "λακωνικός": "lacónico",
                "λακωνική": "lacónica",
                "απειλητικό": "amenazante",
                "διώξει": "echar (de διώχνω)",
                "πύρρειος": "pírrica",
                "χαθεί": "perderse, estar perdido (de χάνομαι)",
                "μαραθώνιος": "el maratón",
                "δρομέας": "el corredor",
                "δρομέα": "el corredor (de ο δρομέας)",
                "νενικήκαμεν": "«hemos vencido» (griego antiguo)",
                "νεκρός": "muerto",
                "απλή": "simple",
                "εμφανίζεται": "aparece (de εμφανίζομαι)",
                "θρύλο": "la leyenda (de ο θρύλος)",
                "οργανωτές": "los organizadores",
                "συλλαβές": "sílabas (de η συλλαβή)",
            },
            "questions": [
                ["Πώς κρίνουμε την ευτυχία, σύμφωνα με τον Αριστοτέλη;", ["Σε ολόκληρη τη ζωή", "Σε μια καλή στιγμή", "Σε μία μόνο μέρα"], "Σε ολόκληρη τη ζωή"],
                ["Τι είναι «πύρρειος νίκη»;", ["Μια νίκη που κοστίζει πολύ ακριβά", "Μια ήττα που μοιάζει με νίκη", "Κάθε νίκη πάνω στους Ρωμαίους"], "Μια νίκη που κοστίζει πολύ ακριβά"],
                ["Τι γράφει ο Ηρόδοτος για τον Φειδιππίδη;", ["Ότι έτρεξε από την Αθήνα στη Σπάρτη", "Ότι έτρεξε από τον Μαραθώνα στην Αθήνα", "Ότι κέρδισε τον πρώτο μαραθώνιο"], "Ότι έτρεξε από την Αθήνα στη Σπάρτη"],
            ],
            "vf": [
                ["Ο Πύρρος νίκησε δύο φορές τους Ρωμαίους.", "σωστό"],
                ["Στα ισπανικά η φράση του Αριστοτέλη μιλάει για την άνοιξη.", "λάθος", "Στα ισπανικά το χελιδόνι έμεινε, αλλά η άνοιξη έγινε καλοκαίρι."],
                ["Οι Ρωμαίοι είχαν περισσότερους στρατιώτες από τον Πύρρο.", "δεν αναφέρεται"],
                ["Η ιστορία για την απάντηση των Σπαρτιατών ίσως δεν είναι αληθινή.", "σωστό"],
                ["Ο Φίλιππος μπήκε τελικά στη Λακωνία.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los 5 gentilicios (nombres de pueblos, como «los espartanos»), cada forma una vez",
                     "targets": ["σπαρτιάτες", "ρωμαίους", "αθηναίοι", "πέρσες", "έλληνας"]},
        },
    ],
}

WEEK["can"] = [
    ("Entender una expresión idiomática y no traducirla palabra por palabra: βρέχει καρεκλοπόδαρα, έφαγα πόρτα", [1, 2, 3, 4, 6, 7, 11, 12, 13, 16]),
    ("Conjugar una expresión con el posesivo de su sujeto: έβαλα τα δυνατά μου, έβαλε τα δυνατά της", [5, 8, 9, 10, 14, 15]),
    ("Usar el τα y el τη fijos en su lugar: δεν τα βγάζω πέρα, θα τα καταφέρω, μου τη δίνει", [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]),
    ("Usar las expresiones que no cambian, elegir el registro y citar un refrán", [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]),
]
