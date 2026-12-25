# -*- coding: utf-8 -*-
"""Semana 41 — Αφενός… αφετέρου.  Argumentar: επιπλέον, ωστόσο, εντούτοις, συνεπώς,
επομένως, αφενός … αφετέρου, όχι μόνο … αλλά και, εξάλλου, άλλωστε; la modalidad
(ενδέχεται, είναι πιθανό να, φαίνεται ότι, προφανώς)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

SUMA = "Completá con un conector que suma («además»)."
OPONE = "Completá con «sin embargo»."
CONC = "Completá con «por lo tanto»."

WEEK = {
    "week": 41,
    "title": "Αφενός… αφετέρου",
    "level": "B2",
    "focus": "Argumentar en griego: sumar (επιπλέον, εξάλλου, άλλωστε, όχι μόνο… αλλά και), oponer (ωστόσο, εντούτοις, παρ' όλα αυτά, αντίθετα), ordenar (αφενός… αφετέρου), concluir (επομένως, συνεπώς) y decir qué tan seguro estás (προφανώς, είναι πιθανό να, ενδέχεται να, αμφιβάλλω αν).",
    "fare": "Escribir y discutir una opinión con orden, dar argumentos a favor y en contra, sacar una conclusión, matizar lo que decís, y leer sobre Venizelos y el Cisma Nacional, y un artículo de opinión sobre el voto obligatorio.",
    "tema": "Los conectores del argumento (επιπλέον, εξάλλου, άλλωστε, όχι μόνο… αλλά και, ωστόσο, εντούτοις, παρ' όλα αυτά, αντίθετα, αφενός… αφετέρου, επομένως, συνεπώς), las palabras del debate (το επιχείρημα, η άποψη, η αντίρρηση, το συμπέρασμα, τονίζω, επισημαίνω, αποδεικνύω, καταλήγω) y la modalidad (προφανώς, είναι πιθανό να, ενδέχεται να, φαίνεται ότι, αμφιβάλλω αν); Venizelos y el voto obligatorio",
    "keys": [
        "Para sumar: *επιπλέον* (además), *εξάλλου* y *άλλωστε* (además, al fin y al cabo); dentro de la frase, *όχι μόνο… αλλά και* (no solo… sino también).",
        "Para oponer: *ωστόσο* y *εντούτοις* (sin embargo), *παρ' όλα αυτά* (aun así), *αντίθετα* (por el contrario). *παρ' όλα αυτά* va solo; *παρόλο που* abre una oración: *Παρόλο που βρέχει, θα βγω.*",
        "*αφενός… αφετέρου* ordena dos aspectos, a menudo dos razones que se suman: *Αφενός είναι φτηνό, αφετέρου είναι κοντά.*",
        "Para concluir: *επομένως* y *συνεπώς* (por lo tanto), más formales que *άρα* y *γι' αυτό*. La causa va con *γιατί, επειδή*; la consecuencia, con *επομένως*.",
        "«Es probable que», «puede que»: *είναι πιθανό να*, *ενδέχεται να* (formal), *μπορεί να*. El «que» + subjuntivo del castellano es *να*.",
        "«Dudo que venga» es *Αμφιβάλλω αν θα έρθει*; «no dudo que» es *Δεν αμφιβάλλω ότι*.",
    ],
    "lesson": {
        "intro": "Hasta ahora sabés unir oraciones con *και, αλλά, όμως, γιατί, άρα, αν και, παρόλο που*. Con eso se conversa; para escribir una opinión, discutir en una reunión o leer un diario hace falta más: las palabras que ordenan un argumento. El castellano te regala la idea, porque tiene «además», «sin embargo», «por un lado… por el otro», «por lo tanto», «es probable que». Lo que hay que aprender es cuál va en cada lugar, cuál es formal y cuál es de todos los días, y dónde el castellano te hace tropezar: «sino» y «pero» son los dos *αλλά*, «aun así» no es «aunque», y «dudo que» no lleva *να*.",
        "parts": [
            {"h": "Sumar y oponer: επιπλέον, όχι μόνο… αλλά και, ωστόσο", "blocks": [0, 1, 2]},
            {"h": "Ordenar y concluir: αφενός… αφετέρου, επομένως", "blocks": [3, 4, 5]},
            {"h": "Qué tan seguro estás: προφανώς, ενδέχεται, αμφιβάλλω", "blocks": [6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Επιπλέον, εξάλλου, άλλωστε: sumar un argumento",
                "r": "Mirá: *Το σπίτι είναι μεγάλο. Επιπλέον, είναι κοντά στη θάλασσα.* El castellano diría «además». El griego tiene tres palabras para eso. **επιπλέον** suma un argumento nuevo, del mismo peso que el anterior; es la más común en lo escrito y va al principio de la oración, con coma. **εξάλλου** suma un argumento que remata, «por otra parte», «además». **άλλωστε** agrega una razón que cierra la discusión, como el rioplatense «total» o «al fin y al cabo»: *Μη στενοχωριέσαι, άλλωστε δεν ήταν δικό σου λάθος.* Entre *εξάλλου* y *άλλωστε* la diferencia es mínima y muchas veces sirven las dos. Para precisar, dos más: **ειδικά** (especialmente) y **κυρίως** (principalmente, sobre todo).",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["επιπλέον", "además (otro argumento)", "Επιπλέον, το σχέδιο είναι φτηνό."],
                    ["εξάλλου", "por otra parte, además", "Δεν θέλω να βγω. Εξάλλου, είναι αργά."],
                    ["άλλωστε", "al fin y al cabo, total", "Μην ανησυχείς, άλλωστε έχουμε χρόνο."],
                    ["ειδικά", "especialmente", "Μου αρέσουν τα νησιά, ειδικά τον Σεπτέμβριο."],
                    ["κυρίως", "principalmente, sobre todo", "Στο χωριό μένουν κυρίως παππούδες και γιαγιάδες."],
                ]},
                "ex": [
                    ["Το σπίτι είναι μεγάλο. *Επιπλέον*, είναι κοντά στη θάλασσα.", "La casa es grande. Además, está cerca del mar."],
                    ["Δεν θέλω να βγω απόψε. *Εξάλλου*, βρέχει.", "No quiero salir esta noche. Además, llueve."],
                    ["Μην στενοχωριέσαι, *άλλωστε* δεν ήταν δικό σου λάθος.", "No te amargues, total no fue culpa tuya."],
                    ["Μου αρέσει η Ελλάδα, *ειδικά* τα νησιά.", "Me gusta Grecia, especialmente las islas."],
                    ["Στο νησί ζουν *κυρίως* ψαράδες.", "En la isla viven sobre todo pescadores."],
                ],
                "warn": "El castellano tiene un solo «además» para todo y empuja a usar siempre *και*: en un texto de opinión, una cadena de *και… και… και* suena a chico contando un cuento. Para sumar un argumento, empezá la oración con *Επιπλέον,* o *Εξάλλου,*. Y no confundas *επιπλέον* con *επίσης* (también): *επίσης* suma un dato; *επιπλέον* suma un argumento.",
                "tip": "*επιπλέον* tiene adentro *πλέον*, «más», el mismo de *πλεονέκτημα* (ventaja: «tener más») y de «pleonasmo», decir de más («subir para arriba»).",
                "more": ["*επιπλέον* también funciona como adjetivo que no cambia, «extra, adicional»: *επιπλέον χρήματα, μια επιπλέον μέρα*."],
                "q": [
                    q("«Además, es barato» (otro argumento):", "Επιπλέον, είναι φτηνό.", ["Επιπλέον, είναι φτηνό.", "Ωστόσο, είναι φτηνό.", "Επομένως, είναι φτηνό."],
                      why="Suma otro argumento: *Επιπλέον*; *Ωστόσο* opone y *Επομένως* concluye."),
                    q("«Total, no fue culpa tuya» es…", "Άλλωστε, δεν ήταν δικό σου λάθος.", ["Άλλωστε, δεν ήταν δικό σου λάθος.", "Αντίθετα, δεν ήταν δικό σου λάθος.", "Συνεπώς, δεν ήταν δικό σου λάθος."],
                      why="*Άλλωστε* agrega una razón que ya se sabe, nuestro «total»."),
                ],
            },
            {
                "h": "Όχι μόνο… αλλά και: «no solo… sino también»",
                "r": "Fijate en estas dos: *Δεν μιλάει μόνο αγγλικά αλλά και ισπανικά* y *Όχι μόνο οι νέοι αλλά και οι μεγάλοι*. Es el «no solo… sino también» del castellano, armado igual: **όχι μόνο** (o **δεν** + verbo + **μόνο**) en la primera mitad, **αλλά και** en la segunda. La sorpresa: el castellano tiene «pero» y «sino», y el griego tiene una sola palabra para las dos, **αλλά**. «No es tonto sino vago» es *Δεν είναι χαζός αλλά τεμπέλης*; «es caro pero lindo» es *Είναι ακριβό αλλά ωραίο*. Lo que le da el sentido de «también» es el **και**.",
                "table": {"head": ["Castellano", "Griego", "Ejemplo"], "rows": [
                    ["no solo X sino también Y", "όχι μόνο X αλλά και Y", "Όχι μόνο οι νέοι αλλά και οι μεγάλοι."],
                    ["no + verbo + solo… sino también", "δεν + verbo + μόνο… αλλά και", "Δεν μιλάει μόνο αγγλικά αλλά και ισπανικά."],
                    ["no X sino Y", "όχι X αλλά Y", "Δεν είναι χαζός αλλά τεμπέλης."],
                    ["X pero Y", "X αλλά Y", "Είναι ακριβό αλλά ωραίο."],
                ]},
                "ex": [
                    ["*Δεν* μιλάει *μόνο* αγγλικά *αλλά και* ισπανικά.", "No solo habla inglés sino también castellano."],
                    ["*Όχι μόνο* οι νέοι *αλλά και* οι μεγάλοι ψηφίζουν αυτό το κόμμα.", "No solo los jóvenes sino también los grandes votan a ese partido."],
                    ["Ο Βενιζέλος *δεν* ήταν *μόνο* πολιτικός *αλλά και* δικηγόρος.", "Venizelos no solo era político sino también abogado."],
                    ["Το σχέδιο *όχι μόνο* είναι ακριβό *αλλά και* δεν θα λύσει το πρόβλημα.", "El plan no solo es caro sino que además no va a resolver el problema."],
                ],
                "warn": "Dos tropiezos. Uno: olvidarte el *και*: *όχι μόνο οι νέοι αλλά οι μεγάλοι* quiere decir otra cosa («no solo los jóvenes: los grandes»). Dos: traducir «sino también» palabra por palabra con *επίσης*; lo natural es *αλλά και*.",
                "tip": "*μόνο* es «solo»: de la misma familia salen «monólogo» (habla uno solo), «monopolio» (vende uno solo) y «monarquía», *η μοναρχία*, el poder (*αρχή*) de uno solo.",
                "q": [
                    q("«No solo él sino también ella» es…", "Όχι μόνο αυτός αλλά και αυτή.", ["Όχι μόνο αυτός αλλά και αυτή.", "Όχι μόνο αυτός αλλά αυτή.", "Όχι μόνο αυτός και αυτή."],
                      why="La segunda mitad lleva las dos palabras, *αλλά και*: «sino también»."),
                    q("«No es tonto sino vago»: *Δεν είναι χαζός ___ τεμπέλης.*", "αλλά", ["αλλά", "ωστόσο", "επομένως"],
                      why="«Pero» y «sino» son la misma palabra en griego: *αλλά*."),
                ],
            },
            {
                "h": "Ωστόσο, εντούτοις, παρ' όλα αυτά, αντίθετα: oponer",
                "r": "*αλλά* y *όμως* ya los conocés. Para escribir con más peso, al principio de la oración: **ωστόσο** (sin embargo), la más común; **εντούτοις** (no obstante), más formal; **παρ' όλα αυτά** (a pesar de todo, aun así), cuando algo pasa *pese a* lo anterior. Y **αντίθετα** (por el contrario) para poner dos cosas una frente a la otra: *Ο Νίκος μιλάει πολύ· αντίθετα, ο αδερφός του δεν λέει τίποτα.* Ojo con la diferencia entre *παρ' όλα αυτά* y *παρόλο που* (semana 35): *παρόλο που* es «aunque» y abre una oración (*Παρόλο που έβρεχε, βγήκαμε*); *παρ' όλα αυτά* es «aun así» y va solo, después de un punto o de una coma (*Έβρεχε. Παρ' όλα αυτά, βγήκαμε*).",
                "table": {"head": ["Griego", "Castellano", "Cómo va"], "rows": [
                    ["ωστόσο", "sin embargo", "Έβρεχε. Ωστόσο, βγήκαμε."],
                    ["εντούτοις", "no obstante (formal)", "Η κυβέρνηση υποσχέθηκε αλλαγές. Εντούτοις, τίποτα δεν άλλαξε."],
                    ["παρ' όλα αυτά", "aun así, a pesar de todo", "Ήταν άρρωστος. Παρ' όλα αυτά, πήγε στη δουλειά."],
                    ["παρόλο που + oración", "aunque", "Παρόλο που ήταν άρρωστος, πήγε στη δουλειά."],
                    ["αντίθετα", "por el contrario", "Η Αθήνα είναι ακριβή· αντίθετα, το χωριό είναι φτηνό."],
                ]},
                "ex": [
                    ["Το σχέδιο είναι καλό. *Ωστόσο*, είναι πολύ ακριβό.", "El plan es bueno. Sin embargo, es muy caro."],
                    ["Η κυβέρνηση υποσχέθηκε αλλαγές. *Εντούτοις*, τίποτα δεν άλλαξε.", "El gobierno prometió cambios. No obstante, nada cambió."],
                    ["Ήταν άρρωστος. *Παρ' όλα αυτά*, πήγε στη δουλειά.", "Estaba enfermo. Aun así, fue al trabajo."],
                    ["Ο Νίκος είναι συντηρητικός· *αντίθετα*, η αδερφή του είναι φιλελεύθερη.", "Nikos es conservador; por el contrario, su hermana es liberal."],
                ],
                "warn": "El error típico es cruzar «aunque» y «aun así»: *Παρ' όλα αυτά βρέχει, θα βγω* está mal; es *Παρόλο που βρέχει, θα βγω* o *Βρέχει. Παρ' όλα αυτά, θα βγω*. Y *αντίθετα* no es «sin embargo»: no sirve para «estaba cansado; sin embargo, fue», porque ahí no hay dos cosas opuestas sino una que pasa pese a la otra: va *ωστόσο*.",
                "tip": "*παρ' όλα αυτά* es *παρά* + *όλα αυτά*, «contra todo eso». Es el mismo *παρά* de «paradoja»: lo que va contra la opinión (*δόξα*) de todos. Se escribe también *παρόλα αυτά*, todo junto.",
                "q": [
                    q("«Estaba cansada. Aun así, salió.» *Ήταν κουρασμένη. ___, βγήκε.*", "Παρ' όλα αυτά", ["Παρ' όλα αυτά", "Παρόλο που", "Επιπλέον"],
                      why="*Παρ' όλα αυτά* va solo, después del punto. *Παρόλο που* necesita su verbo: «aunque»."),
                    q("«Aunque llovía, salimos»:", "Παρόλο που έβρεχε, βγήκαμε.", ["Παρόλο που έβρεχε, βγήκαμε.", "Παρ' όλα αυτά έβρεχε, βγήκαμε.", "Αντίθετα έβρεχε, βγήκαμε."],
                      why="*Παρόλο που* trae un verbo: aunque llovía. *Παρ' όλα αυτά* va solo, entre comas."),
                    q("¿Cuál es la más formal?", "εντούτοις", ["εντούτοις", "αλλά", "όμως"],
                      why="*εντούτοις* es de lo escrito, «no obstante»; *αλλά* y *όμως* se dicen todo el día."),
                ],
            },
            {
                "h": "Αφενός… αφετέρου: «por un lado… por el otro»",
                "r": "*Αφενός είναι φτηνό, αφετέρου είναι κοντά στο κέντρο.* Es el «por un lado… por el otro» del castellano, pero con una diferencia: en castellano casi siempre opone dos cosas; en griego **αφενός… αφετέρου** muchas veces suma dos aspectos o dos razones que empujan para el mismo lado. Si querés oponer, agregá *όμως* en la segunda mitad: *Αφενός είναι φτηνό, αφετέρου όμως είναι μακριά.* Las dos piezas van juntas: si abrís con *αφενός*, cerrá con *αφετέρου*. En la conversación se dice más *από τη μία… από την άλλη*; *αφενός… αφετέρου* es de lo escrito y de los discursos.",
                "table": {"head": ["Para qué", "Griego", "Ejemplo"], "rows": [
                    ["dos razones que se suman", "αφενός… αφετέρου", "Το μέτρο αφενός είναι φτηνό, αφετέρου είναι γρήγορο."],
                    ["dos lados opuestos", "αφενός… αφετέρου όμως", "Αφενός θέλω να μείνω, αφετέρου όμως μου λείπει η οικογένειά μου."],
                    ["lo mismo, en la charla", "από τη μία… από την άλλη", "Από τη μία είναι ωραίο, από την άλλη είναι ακριβό."],
                ]},
                "ex": [
                    ["*Αφενός* το σχέδιο είναι φτηνό, *αφετέρου* είναι γρήγορο.", "Por un lado el plan es barato, por el otro es rápido."],
                    ["Η ζωή στο νησί *αφενός* είναι ήσυχη, *αφετέρου όμως* είναι δύσκολη τον χειμώνα.", "La vida en la isla por un lado es tranquila; por el otro, es difícil en invierno."],
                    ["*Αφενός* συμφωνώ μαζί σου, *αφετέρου* έχω μια αντίρρηση.", "Por un lado estoy de acuerdo con vos, por el otro tengo una objeción."],
                    ["*Από τη μία* θέλω να πάω, *από την άλλη* δεν έχω χρόνο.", "Por un lado quiero ir, por el otro no tengo tiempo."],
                ],
                "warn": "No dejes *αφενός* solo, ni lo cierres con otro conector: *Αφενός είναι όμορφη, επιπλέον είναι ακριβή* está mal; la segunda mitad es *αφετέρου*. Y no lo armes palabra por palabra desde el castellano («por un lado» no es *από μια πλευρά*): en lo escrito, *αφενός*; en la charla, *από τη μία*.",
                "tip": "*αφετέρου* viene de un griego antiguo que quería decir «desde el otro»: *έτερος* es «el otro», el de «heterogéneo» (de otro género), «heterodoxo» (de otra opinión) y «heterosexual».",
                "q": [
                    q("*Αφενός είναι φτηνό, ___ είναι κοντά.*", "αφετέρου", ["αφετέρου", "επιπλέον", "επομένως"],
                      why="*Αφενός* anuncia dos mitades, y la segunda se abre siempre con *αφετέρου*."),
                    q("En la charla, «por un lado… por el otro» se dice más…", "από τη μία… από την άλλη", ["από τη μία… από την άλλη", "όχι μόνο… αλλά και", "ωστόσο… εντούτοις"],
                      why="*Από τη μία… από την άλλη* es lo mismo que *αφενός… αφετέρου*, sin la corbata."),
                ],
            },
            {
                "h": "Επομένως, συνεπώς: sacar la conclusión",
                "r": "Para «por lo tanto» ya conocés *άρα* y *γι' αυτό*. En lo escrito y en un debate se usan además **επομένως** y **συνεπώς** (por consiguiente), al principio de la oración y con coma: *Δεν υπάρχει πλειοψηφία. Επομένως, θα γίνουν νέες εκλογές.* Lo importante es no cruzar la **causa** y la **consecuencia**: *γιατί* y *επειδή* traen la causa (el porqué); *επομένως, συνεπώς, άρα* traen la consecuencia (lo que sale de ahí). Y para cerrar un razonamiento: **καταλήγω σε** (llegar a, terminar en) y **το συμπέρασμα** (la conclusión): *Καταλήξαμε στο συμπέρασμα ότι…*",
                "table": {"head": ["Griego", "Registro", "Ejemplo"], "rows": [
                    ["γι' αυτό", "de todos los días", "Ήμουν άρρωστος, γι' αυτό δεν ήρθα."],
                    ["άρα", "común, oral y escrito", "Δεν έχει λεφτά, άρα δεν θα έρθει."],
                    ["επομένως", "más formal", "Ο δρόμος είναι κλειστός. Επομένως, θα πάμε από την παραλία."],
                    ["συνεπώς", "formal, escrito", "Δεν υπάρχει πλειοψηφία. Συνεπώς, θα γίνουν νέες εκλογές."],
                    ["καταλήγω στο συμπέρασμα ότι", "llegar a la conclusión de que", "Καταλήξαμε στο συμπέρασμα ότι έχει δίκιο."],
                ]},
                "ex": [
                    ["Δεν υπάρχει πλειοψηφία. *Συνεπώς*, θα γίνουν νέες εκλογές.", "No hay mayoría. Por consiguiente, va a haber nuevas elecciones."],
                    ["Το μουσείο κλείνει στις τρεις. *Επομένως*, πρέπει να φύγουμε νωρίς.", "El museo cierra a las tres. Por lo tanto, tenemos que salir temprano."],
                    ["Ο πρωθυπουργός παραιτήθηκε, *επομένως* θα γίνουν εκλογές.", "El primer ministro renunció; por lo tanto, va a haber elecciones."],
                    ["Μετά από πολλές ώρες *καταλήξαμε* σε μια συμφωνία.", "Después de muchas horas llegamos a un acuerdo."],
                    ["*Κατέληξα* στο *συμπέρασμα* ότι δεν αξίζει.", "Llegué a la conclusión de que no vale la pena."],
                ],
                "warn": "«Por lo tanto» no se traduce palabra por palabra: va *επομένως* o *συνεπώς*. Y no pongas *γιατί* donde va la consecuencia: *Βρέχει, γιατί θα μείνουμε σπίτι* dice que llueve *porque* nos quedamos en casa; lo que querés es *Βρέχει, επομένως θα μείνουμε σπίτι*. En el aoristo de *καταλήγω* el aumento va adentro: *κατέληξα*, como *ανέβαλα* y *μετέφρασα* (semana 39).",
                "tip": "*επομένως* sale de un verbo antiguo, *έπομαι*, «seguir»: es «lo que sigue». Y *συνεπώς* es de la misma familia (*η συνέπεια*, la consecuencia). La raíz griega de *έπομαι* y la latina de *sequor* («seguir», «consecuencia», «secuela») son primas: vienen de la misma palabra indoeuropea.",
                "q": [
                    q("La causa va con…", "γιατί", ["γιατί", "επομένως", "συνεπώς"],
                      why="*γιατί* trae la causa; *επομένως* y *συνεπώς* traen la consecuencia."),
                    q("«Llegamos a un acuerdo» es…", "Καταλήξαμε σε μια συμφωνία.", ["Καταλήξαμε σε μια συμφωνία.", "Καταλήξαμε μια συμφωνία.", "Καταλήγαμε μια συμφωνία."],
                      why="*καταλήγω* va con *σε*, y el acento cae en la antepenúltima: *κατα-λή-ξα-με*."),
                ],
            },
            {
                "h": "Το επιχείρημα, η άποψη: las palabras del debate",
                "r": "Un debate tiene sus palabras, y muchas son primas del castellano. **η άποψη** es el punto de vista (*κατά την άποψή μου*, «en mi opinión»); **το επιχείρημα**, el argumento; **η αντίρρηση**, la objeción (*Δεν έχω καμία αντίρρηση*, «no tengo ningún problema»); **το πλεονέκτημα** y **το μειονέκτημα**, la ventaja y la desventaja; **η αιτία**, la causa; **το παράδειγμα**, el ejemplo (*για παράδειγμα*). Y los verbos para contar lo que dice cada uno, casi todos con *ότι*: **τονίζω ότι** (recalcar), **επισημαίνω ότι** (señalar), **αποδεικνύω ότι** (demostrar); **απορρίπτω** + acusativo (rechazar). Varios llevan el aumento adentro, como los de la semana 39: *απέδειξα, απέρριψα, κατέληξα*; pero solo cuando el acento cae ahí: *αποδείξαμε, απορρίψαμε, καταλήξαμε*.",
                "table": {"head": ["Verbo", "Aoristo", "Ejemplo"], "rows": [
                    ["τονίζω (recalcar)", "τόνισα", "Ο υπουργός τόνισε ότι η κατάσταση είναι δύσκολη."],
                    ["επισημαίνω (señalar)", "επισήμανα", "Η δασκάλα επισήμανε τα λάθη μας."],
                    ["αποδεικνύω (demostrar)", "απέδειξα, αποδείξαμε", "Απέδειξε ότι είχε δίκιο."],
                    ["απορρίπτω (rechazar)", "απέρριψα, απορρίψαμε", "Η Βουλή απέρριψε την πρόταση."],
                    ["καταλήγω (llegar a)", "κατέληξα, καταλήξαμε", "Καταλήξαμε σε μια λύση."],
                    ["αμφιβάλλω (dudar)", "αμφέβαλα", "Για μια στιγμή αμφέβαλα."],
                ]},
                "ex": [
                    ["Αυτό είναι ένα πολύ καλό *επιχείρημα*.", "Ese es un muy buen argumento."],
                    ["*Κατά την άποψή μου*, το σχέδιο έχει περισσότερα *πλεονεκτήματα* παρά *μειονεκτήματα*.", "En mi opinión, el plan tiene más ventajas que desventajas."],
                    ["Ο πρωθυπουργός *τόνισε* ότι δεν θα παραιτηθεί.", "El primer ministro recalcó que no va a renunciar."],
                    ["Η Βουλή *απέρριψε* την πρόταση της αντιπολίτευσης.", "El parlamento rechazó la propuesta de la oposición."],
                    ["Αν δεν έχετε *αντίρρηση*, ξεκινάμε.", "Si no tienen objeción, empezamos."],
                ],
                "warn": "Cuidado con un falso par: *το επιχείρημα* es «el argumento», pero *η επιχείρηση* es «la empresa». Y *η άποψη* no es *η όψη* (el aspecto, la cara). Los neutros en -μα hacen el plural como *το μάθημα*: *τα επιχειρήματα, τα πλεονεκτήματα, των μειονεκτημάτων*.",
                "tip": "*τονίζω* sale de *ο τόνος*, el acento que escribís en cada palabra: recalcar es «ponerle el acento» a una idea. Y *μειονέκτημα* tiene adentro *μείον*, «menos», el signo de la resta en griego: *πέντε μείον δύο*.",
                "q": [
                    q("«el argumento» es…", "το επιχείρημα", ["το επιχείρημα", "η επιχείρηση", "η αντίρρηση"],
                      why="*Το επιχείρημα* es la razón que das. *Η επιχείρηση* es la empresa, y *η αντίρρηση*, la objeción."),
                    q("«Rechazó la propuesta»:", "Απέρριψε την πρόταση.", ["Απέρριψε την πρόταση.", "Απορρίπτει την πρόταση.", "Απέρριψε στην πρόταση."],
                      why="El aumento va adentro, *απ-έ-ρριψε*, y lo rechazado va en acusativo, sin *σε*."),
                ],
            },
            {
                "h": "Ενδέχεται να, είναι πιθανό να: lo posible y lo probable",
                "r": "«Es probable que llueva», «puede que llegue tarde»: el castellano pone «que» + subjuntivo. El griego pone **να**: *Είναι πιθανό να βρέξει. Μπορεί να αργήσω.* La forma formal de «puede que» es **ενδέχεται να**: se ve en los diarios, en los avisos y en los discursos (*Ενδέχεται να γίνουν πρόωρες εκλογές*). Es impersonal: no cambia con la persona, igual que *πρέπει*: *ενδέχεται να αργήσω, ενδέχεται να αργήσουμε*. Para lo que parece, **φαίνεται ότι** (semana 28). Y entre todas, una escala, de lo seguro a lo dudoso.",
                "table": {"head": ["Qué tan seguro", "Griego", "Ejemplo"], "rows": [
                    ["seguro", "σίγουρα, προφανώς", "Προφανώς θα έρθει."],
                    ["muy probable", "πιθανότατα, μάλλον", "Μάλλον θα έρθει."],
                    ["probable", "είναι πιθανό να", "Είναι πιθανό να έρθει."],
                    ["parece", "φαίνεται ότι", "Φαίνεται ότι θα έρθει."],
                    ["posible", "μπορεί να, ενδέχεται να, ίσως", "Ενδέχεται να έρθει."],
                    ["dudoso", "αμφιβάλλω αν", "Αμφιβάλλω αν θα έρθει."],
                ]},
                "ex": [
                    ["*Είναι πιθανό να* βρέξει αύριο.", "Es probable que llueva mañana."],
                    ["*Ενδέχεται να* αργήσει το πλοίο λόγω του καιρού.", "Puede que el barco se demore por el tiempo."],
                    ["*Ενδέχεται να* γίνουν πρόωρες εκλογές.", "Es posible que haya elecciones anticipadas."],
                    ["*Φαίνεται ότι* η αντιπολίτευση δεν έχει σχέδιο.", "Parece que la oposición no tiene plan."],
                    ["*Μάλλον* θα μείνω σπίτι απόψε.", "Probablemente me quede en casa esta noche."],
                ],
                "warn": "El «que» del castellano empuja a *ότι*: *ενδέχεται ότι* está mal, y *είναι πιθανό ότι θα βρέξει*, aunque se oye, es mucho menos común; lo natural es *να*: *ενδέχεται να βρέξει, είναι πιθανό να βρέξει*. Y *ενδέχεται* no se conjuga: «puede que yo venga» es *ενδέχεται να έρθω*, no *ενδέχομαι*.",
                "tip": "*πιθανός* viene de *πείθω*, «convencer»: lo probable es lo que convence. Del mismo verbo sale *η πίστη*, la fe.",
                "q": [
                    q("«Es probable que llueva» es…", "Είναι πιθανό να βρέξει.", ["Είναι πιθανό να βρέξει.", "Είναι πιθανό ότι βρέξει.", "Είναι πιθανό αν βρέξει."],
                      why="Lo posible va con *να*; *ότι* es para lo que se afirma."),
                    q("«Puede que lleguemos tarde» (formal):", "Ενδέχεται να αργήσουμε.", ["Ενδέχεται να αργήσουμε.", "Ενδέχεται θα αργήσουμε.", "Ενδέχεται ότι αργήσουμε."],
                      why="*ενδέχεται* no cambia con la persona y va con *να*; «nosotros» lo dice *αργήσουμε*."),
                ],
            },
            {
                "h": "Προφανώς, αμφιβάλλω αν: lo evidente y lo dudoso",
                "r": "En las dos puntas de la escala: **προφανώς** (evidentemente), y también *σίγουρα* (seguro), *χωρίς αμφιβολία* (sin duda); y **αμφιβάλλω** (dudar), con su sustantivo **η αμφιβολία** (la duda). Acá el castellano hace tropezar: «dudo que venga» lleva subjuntivo, pero en griego *αμφιβάλλω* va con **αν**, como una pregunta indirecta: *Αμφιβάλλω αν θα έρθει* («dudo si va a venir»). Al revés, «no dudo que» es una certeza y va con **ότι**: *Δεν αμφιβάλλω ότι θα τα καταφέρεις.* Igual *δεν υπάρχει αμφιβολία ότι…* Y *προφανώς*, como «evidentemente», puede ser irónico: *Προφανώς δεν διάβασες το μήνυμά μου.*",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["προφανώς", "evidentemente", "Προφανώς έχεις δίκιο."],
                    ["χωρίς αμφιβολία", "sin duda", "Χωρίς αμφιβολία, είναι το καλύτερο επιχείρημα."],
                    ["αμφιβάλλω αν", "dudo que", "Αμφιβάλλω αν λέει την αλήθεια."],
                    ["δεν αμφιβάλλω ότι", "no dudo que", "Δεν αμφιβάλλω ότι θα έρθει."],
                    ["δεν υπάρχει αμφιβολία ότι", "no hay duda de que", "Δεν υπάρχει αμφιβολία ότι είχε δίκιο."],
                ]},
                "ex": [
                    ["*Αμφιβάλλω αν* ο υπουργός λέει την αλήθεια.", "Dudo que el ministro diga la verdad."],
                    ["*Δεν αμφιβάλλω ότι* θα τα καταφέρεις.", "No dudo que lo vas a lograr."],
                    ["*Χωρίς αμφιβολία*, αυτό είναι το καλύτερο επιχείρημα.", "Sin duda, ese es el mejor argumento."],
                    ["*Προφανώς* δεν διάβασες το μήνυμά μου.", "Evidentemente no leíste mi mensaje."],
                ],
                "warn": "«Dudo que venga» no es *Αμφιβάλλω να έρθει*: el castellano pone subjuntivo, el griego pone *αν*: *Αμφιβάλλω αν θα έρθει*. Y fijate en el aoristo, con el aumento adentro: *αμφέβαλα*, no *αμφίβαλα*.",
                "tip": "*αμφιβάλλω* es *αμφί* («a los dos lados», el de «anfiteatro» y «anfibio», que vive en el agua y en la tierra) + *βάλλω* («tirar»): dudar es que la cabeza tire para los dos lados. Y *προφανώς* es de la familia de *φαίνομαι* («aparecer»), como «fenómeno», lo que se muestra: lo evidente es lo que está a la vista.",
                "q": [
                    q("«Dudo que venga» es…", "Αμφιβάλλω αν θα έρθει.", ["Αμφιβάλλω αν θα έρθει.", "Αμφιβάλλω να έρθει.", "Αμφιβάλλω γιατί θα έρθει."],
                      why="*Αμφιβάλλω αν* + *θα*: la duda es una pregunta de sí o no. En castellano va un subjuntivo."),
                    q("«No dudo que tiene razón»:", "Δεν αμφιβάλλω ότι έχει δίκιο.", ["Δεν αμφιβάλλω ότι έχει δίκιο.", "Δεν αμφιβάλλω να έχει δίκιο.", "Δεν αμφιβάλλω γιατί έχει δίκιο."],
                      why="Si no dudás, lo das por cierto: *ότι*."),
                ],
            },
            {
             "h": "Το να ζεις, το ότι ήρθες: una oración hecha sustantivo",
             "r": "Con **το** adelante, una oración entera pasa a ser el tema, como nuestro «**el** vivir solo» o «**el hecho de que** viniste». **Το να** + verbo es una **idea**, algo que se podría hacer: *Το να ζεις μόνος δεν είναι εύκολο.* **Το ότι** (o *το γεγονός ότι*) es un **hecho**, algo que pasó: *Το ότι ήρθες σημαίνει πολλά.*",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Qué es"
              ],
              "rows": [
               [
                "Το να βρεις δουλειά…",
                "Encontrar trabajo…",
                "una idea"
               ],
               [
                "Το να ζεις μόνος…",
                "Vivir solo…",
                "una idea"
               ],
               [
                "Το ότι βρήκες δουλειά…",
                "Que hayas encontrado trabajo…",
                "un hecho"
               ],
               [
                "Το γεγονός ότι έφυγε…",
                "El hecho de que se fue…",
                "un hecho"
               ]
              ]
             },
             "ex": [
              [
               "*Το να μάθεις* μια ξένη γλώσσα θέλει χρόνο.",
               "Aprender un idioma extranjero lleva tiempo."
              ],
              [
               "Δεν αρκεί *το να ζητήσεις* συγγνώμη.",
               "No alcanza con pedir perdón."
              ],
              [
               "*Το ότι ήρθες* σημαίνει πολλά για μένα.",
               "Que hayas venido significa mucho para mí."
              ],
              [
               "*Το γεγονός ότι δεν απάντησε* λέει πολλά.",
               "El hecho de que no contestó dice mucho."
              ]
             ],
             "warn": "El griego no tiene infinitivo: «encontrar trabajo», como tema, es *το να βρ**εις** δουλειά*, con el verbo en «vos», que ahí vale por «uno».",
             "q": [
              {
               "prompt": "«Encontrar casa es difícil» es…",
               "answer": "Το να βρεις σπίτι είναι δύσκολο.",
               "options": [
                "Το να βρεις σπίτι είναι δύσκολο.",
                "Το ότι βρεις σπίτι είναι δύσκολο.",
                "Το βρεις σπίτι είναι δύσκολο."
               ],
               "why": "Es una idea, no pasó todavía: *το να*."
              },
              {
               "prompt": "«Que hayas venido significa mucho» es…",
               "answer": "Το ότι ήρθες σημαίνει πολλά.",
               "options": [
                "Το ότι ήρθες σημαίνει πολλά.",
                "Το να ήρθες σημαίνει πολλά.",
                "Το αν ήρθες σημαίνει πολλά."
               ],
               "why": "Pasó de verdad: *το ότι*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["επιπλέον", "además (suma otro argumento)", "Το σπίτι είναι φτηνό. Επιπλέον, είναι κοντά στη θάλασσα."],
        ["ωστόσο", "sin embargo", "Ήταν κουρασμένος. Ωστόσο, πήγε στη δουλειά."],
        ["εντούτοις", "no obstante (más formal)", "Η κυβέρνηση υποσχέθηκε αλλαγές. Εντούτοις, τίποτα δεν άλλαξε."],
        ["συνεπώς", "por consiguiente", "Δεν υπάρχει πλειοψηφία. Συνεπώς, θα γίνουν νέες εκλογές."],
        ["επομένως", "por lo tanto", "Το μουσείο κλείνει στις τρεις. Επομένως, πρέπει να φύγουμε νωρίς."],
        ["αφενός", "por un lado", "Αφενός θέλω να μείνω, αφετέρου μου λείπει η οικογένειά μου."],
        ["αφετέρου", "por el otro", "Η πόλη αφενός είναι όμορφη, αφετέρου είναι πολύ ακριβή."],
        ["αντίθετα", "por el contrario", "Ο Νίκος μιλάει πολύ· αντίθετα, ο αδερφός του δεν λέει σχεδόν τίποτα."],
        ["παρ' όλα αυτά", "a pesar de todo, aun así", "Έβρεχε. Παρ' όλα αυτά, βγήκαμε βόλτα."],
        ["εξάλλου", "por otra parte, además", "Δεν θέλω να βγω. Εξάλλου, είναι αργά."],
        ["άλλωστε", "al fin y al cabo, total", "Μην στενοχωριέσαι, άλλωστε δεν ήταν δικό σου λάθος."],
        ["ειδικά", "especialmente", "Μου αρέσουν τα νησιά, ειδικά τον Σεπτέμβριο."],
        ["κυρίως", "principalmente, sobre todo", "Στο νησί ζουν κυρίως ψαράδες."],
        ["ενδέχεται", "puede que, es posible que (formal)", "Ενδέχεται να αργήσει το πλοίο."],
        ["προφανώς", "evidentemente", "Προφανώς δεν διάβασες το μήνυμά μου."],
        ["το επιχείρημα", "el argumento", "Αυτό είναι ένα πολύ καλό επιχείρημα."],
        ["η άποψη", "el punto de vista, la opinión", "Κατά την άποψή μου, έχεις δίκιο."],
        ["η αντίρρηση", "la objeción", "Αν δεν έχετε αντίρρηση, ξεκινάμε."],
        ["το συμπέρασμα", "la conclusión", "Ποιο είναι το συμπέρασμα της έρευνας;"],
        ["η αιτία", "la causa", "Ποια ήταν η αιτία του πολέμου;"],
        ["ο παράγοντας", "el factor", "Ο καιρός είναι σημαντικός παράγοντας για τον τουρισμό."],
        ["το παράδειγμα", "el ejemplo", "Δώσε μου ένα παράδειγμα, σε παρακαλώ."],
        ["αποδεικνύω", "demostrar", "Μπορείς να αποδείξεις ότι έχεις δίκιο;"],
        ["αμφιβάλλω", "dudar", "Αμφιβάλλω αν θα έρθει."],
        ["η αμφιβολία", "la duda", "Χωρίς αμφιβολία, είναι ο καλύτερος παίκτης της ομάδας."],
        ["τονίζω", "subrayar, recalcar", "Ο υπουργός τόνισε ότι η κατάσταση είναι δύσκολη."],
        ["επισημαίνω", "señalar", "Η δασκάλα επισήμανε τα λάθη μας."],
        ["καταλήγω", "llegar a, concluir", "Στο τέλος καταλήξαμε σε μια λύση."],
        ["απορρίπτω", "rechazar", "Η Βουλή απέρριψε την πρόταση."],
        ["το πλεονέκτημα", "la ventaja", "Το μεγάλο πλεονέκτημα του σπιτιού είναι η θέα."],
        ["το μειονέκτημα", "la desventaja", "Το μειονέκτημα είναι ότι είναι μακριά από το κέντρο."],
        ["ο πρωθυπουργός", "el primer ministro", "Ο πρωθυπουργός μίλησε στη Βουλή."],
        ["το κόμμα", "el partido político; la coma", "Ποιο κόμμα ψήφισες στις εκλογές;"],
        ["οι εκλογές", "las elecciones", "Οι εκλογές θα γίνουν τον Ιούνιο."],
        ["ο διχασμός", "la división, el cisma", "Ο διχασμός χώρισε οικογένειες και χωριά."],
        ["η μοναρχία", "la monarquía", "Στην Ελλάδα η μοναρχία τελείωσε το 1974."],
        ["φιλελεύθερος", "liberal", "Η αδερφή μου έχει πολύ φιλελεύθερες ιδέες."],
        ["συντηρητικός", "conservador", "Ο παππούς μου έχει πολύ συντηρητικές απόψεις."],
        ["ο εκσυγχρονισμός", "la modernización", "Ο εκσυγχρονισμός του κράτους δεν είναι εύκολος."],
        ["το κίνημα", "el movimiento; el pronunciamiento militar", "Το κίνημα στο Γουδί έγινε το 1909."],
        ["η παραίτηση", "la renuncia", "Όλοι μιλάνε για την παραίτηση του υπουργού."],
        ["παραιτούμαι", "renunciar", "Ο πρωθυπουργός παραιτήθηκε μετά τις εκλογές."],
        ["η επέκταση", "la expansión, la ampliación", "Η επέκταση του μετρό θα τελειώσει σε δύο χρόνια."],
        ["το όραμα", "la visión, el ideal", "Ο Βενιζέλος είχε ένα όραμα για την Ελλάδα."],
        ["η αντιπολίτευση", "la oposición", "Η αντιπολίτευση δεν ψήφισε τον νέο νόμο."],
        ["ο οπαδός", "el partidario; el hincha", "Οι οπαδοί της ομάδας τραγουδούσαν όλο το βράδυ."],
        ["η διαφωνία", "el desacuerdo", "Είχαμε μια μικρή διαφωνία, αλλά τώρα όλα είναι καλά."],
        ["η συμφωνία", "el acuerdo", "Μετά από πολλές ώρες, τα δύο κόμματα έφτασαν σε συμφωνία."],
        ["ο συμβιβασμός", "el compromiso, la transacción", "Χωρίς συμβιβασμό δεν θα βρούμε λύση."],
        ["αμφιλεγόμενος", "controvertido", "Ο νέος νόμος είναι πολύ αμφιλεγόμενος."],
    ],
    "items": [
        # parte 0 — sumar y oponer (1-17)
        ch(0, "Elegí el conector que suma un argumento.", "Το σπίτι είναι μεγάλο. ___, είναι κοντά στη θάλασσα.", "Επιπλέον", ["Επιπλέον", "Ωστόσο", "Επομένως"], "Las dos cosas son ventajas: se suman, como con «además». *Ωστόσο* opone («sin embargo») y *επομένως* saca una conclusión («por lo tanto»)."),
        ch(0, "Elegí.", "Δεν θέλω να βγω απόψε. ___, βρέχει.", "Άλλωστε", ["Άλλωστε", "Αντίθετα", "Συνεπώς"], "La lluvia es una razón más para no salir: *άλλωστε*, «total, además». *Συνεπώς* diría que llueve *por* no querer salir, y *αντίθετα* opone dos cosas."),
        ch(0, "Elegí la traducción.", "No solo habla inglés, sino también castellano.", "Δεν μιλάει μόνο αγγλικά αλλά και ισπανικά.", ["Δεν μιλάει μόνο αγγλικά αλλά και ισπανικά.", "Δεν μιλάει αγγλικά αλλά μόνο ισπανικά.", "Μιλάει μόνο αγγλικά και ισπανικά."], "«No solo… sino también» es *δεν… μόνο… αλλά και*. Con el *μόνο* del otro lado y sin *και* queda «no habla inglés sino solo castellano»; y *μιλάει μόνο* es «habla solamente»."),
        ch(0, "Elegí el conector que opone.", "Το σχέδιο είναι καλό. ___, είναι πολύ ακριβό.", "Ωστόσο", ["Ωστόσο", "Επιπλέον", "Επομένως"], "Una cosa buena y una mala: se oponen, como con «sin embargo». *Επιπλέον* sumaría (y caro no es una ventaja); *επομένως* diría que es caro *por* ser bueno."),
        ch(0, "Elegí: «Llovía. Aun así, salimos».", "Έβρεχε. ___, βγήκαμε.", "Παρ' όλα αυτά", ["Παρ' όλα αυτά", "Παρόλο που", "Αντίθετα"], "«Aun así», solo después del punto: *παρ' όλα αυτά*. *Παρόλο που* es «aunque» y necesita su oración atrás (*Παρόλο που έβρεχε, βγήκαμε*); *αντίθετα* pone dos cosas una frente a la otra."),
        ch(0, "Elegí.", "Ο Νίκος είναι συντηρητικός· ___, η αδερφή του είναι φιλελεύθερη.", "αντίθετα", ["αντίθετα", "επιπλέον", "επομένως"], "Dos personas opuestas: *αντίθετα*, «por el contrario». *Επιπλέον* sumaría un dato del mismo lado, y *επομένως* haría de ella una consecuencia de él."),
        li(0, "ωστόσο", ["ωστόσο", "επομένως", "εξάλλου"], "*ωστόσο*: «sin embargo», con el acento en la penúltima, «ostóso». *επομένως* es «por lo tanto» y *εξάλλου*, «además»."),
        cz(0, SUMA, "Η πόλη είναι όμορφη. ___, το φαγητό είναι πολύ καλό.", "Επιπλέον", ["Εξάλλου", "Άλλωστε", "επιπλέον", "εξάλλου", "άλλωστε"], note="Dos cosas buenas de la ciudad: se suman. *Επιπλέον* es la más común en lo escrito; *εξάλλου* y *άλλωστε* también suman."),
        cz(0, "Completá: «no solo… sino también».", "Ο Βενιζέλος δεν ήταν μόνο πολιτικός ___ και δικηγόρος.", "αλλά", ["μα"], note="El griego no tiene una palabra para «sino»: es *αλλά*, la misma de «pero». El «también» lo pone el *και* que sigue."),
        cz(0, "Completá: «no solo… sino también».", "Όχι ___ οι νέοι αλλά και οι μεγάλοι ψηφίζουν αυτό το κόμμα.", "μόνο", note="*όχι μόνο… αλλά και*: «no solo… sino también». *μόνο* es «solo», el de «monólogo»."),
        cz(0, OPONE, "Η κυβέρνηση υποσχέθηκε αλλαγές. ___, τίποτα δεν άλλαξε.", "Ωστόσο", ["Εντούτοις", "Παρ' όλα αυτά", "Παρόλα αυτά", "ωστόσο", "εντούτοις", "παρ' όλα αυτά", "παρόλα αυτά"], note="Se prometió algo y pasó lo contrario: *ωστόσο* o, más formal, *εντούτοις*; *παρ' όλα αυτά* («aun así») también va."),
        tr(0, "Además, el plan es barato.", "Επιπλέον, το σχέδιο είναι φτηνό.", ["Εξάλλου, το σχέδιο είναι φτηνό.", "Άλλωστε, το σχέδιο είναι φτηνό.", "Επιπλέον, είναι φτηνό το σχέδιο."], "«Además» que suma un argumento: *Επιπλέον,* al principio y con coma. *το σχέδιο* es neutro, así que *φτηνό*."),
        tr(0, "Llovía. Sin embargo, salimos.", "Έβρεχε. Ωστόσο, βγήκαμε.", ["Έβρεχε. Εντούτοις, βγήκαμε.", "Έβρεχε. Παρ' όλα αυτά, βγήκαμε.", "Έβρεχε. Παρόλα αυτά, βγήκαμε.", "Έβρεχε, ωστόσο βγήκαμε.", "Έβρεχε. Όμως, βγήκαμε.", "Έβρεχε, όμως βγήκαμε.", "Έβρεχε, αλλά βγήκαμε.", "Έβρεχε, εντούτοις βγήκαμε.", "Έβρεχε, παρ' όλα αυτά βγήκαμε.", "Έβρεχε, παρόλα αυτά βγήκαμε."], "«Llovía», lo que duraba: imperfecto, *έβρεχε*. «Salimos», una vez: aoristo, *βγήκαμε*. «Sin embargo»: *ωστόσο* (o *εντούτοις*, más formal)."),
        tr(0, "Me gusta Grecia, especialmente las islas.", "Μου αρέσει η Ελλάδα, ειδικά τα νησιά.", ["Μου αρέσει η Ελλάδα, ιδίως τα νησιά.", "Μου αρέσει η Ελλάδα, κυρίως τα νησιά.", "Μου αρέσει η Ελλάδα, ιδιαίτερα τα νησιά."], "«Me gusta Grecia»: Grecia es el sujeto, *μου αρέσει η Ελλάδα*. «Especialmente» es *ειδικά*."),
        ty(0, "Uní las dos oraciones con «παρ' όλα αυτά».", "Ήταν άρρωστος. Πήγε στη δουλειά.", "Ήταν άρρωστος. Παρ' όλα αυτά, πήγε στη δουλειά.", ["Ήταν άρρωστος, παρ' όλα αυτά πήγε στη δουλειά.", "Ήταν άρρωστος. Παρόλα αυτά, πήγε στη δουλειά.", "Ήταν άρρωστος, παρόλα αυτά πήγε στη δουλειά."], "*παρ' όλα αυτά* («aun así») va entre las dos oraciones, sin tocarlas: estaba enfermo y, pese a eso, fue."),
        fx(0, "Παρ' όλα αυτά βρέχει, θα πάμε στην παραλία.", "Παρ' όλα αυτά", "Παρόλο που", "conector", "«Aunque llueve, vamos a ir»: *παρόλο που* abre la oración de la lluvia. *Παρ' όλα αυτά* es «aun así» y va solo, después de la primera oración: *Βρέχει. Παρ' όλα αυτά, θα πάμε.*", ["Αν και βρέχει, θα πάμε στην παραλία."]),
        di(0, "Δεν ήρθε μόνο ο Νίκος αλλά και η αδερφή του.", note="*αλλά και*: «sino también». *αδερφή* con ε y η al final; *ήρθε* con η."),
        # parte 1 — ordenar y concluir; las palabras del debate (18-35)
        ch(1, "Elegí.", "___ το σχέδιο είναι φτηνό, αφετέρου είναι γρήγορο.", "Αφενός", ["Αφενός", "Επομένως", "Ωστόσο"], "*αφετέρου* («por el otro») pide su pareja adelante: *αφενός* («por un lado»). Las dos piezas van juntas."),
        ch(1, "Elegí el conector de la consecuencia.", "Ο δρόμος είναι κλειστός. ___, θα πάμε από την παραλία.", "Επομένως", ["Επομένως", "Επειδή", "Αντίθετα"], "Ir por la playa es la consecuencia de que la calle esté cerrada: *επομένως*, «por lo tanto». *Επειδή* trae una causa y necesita su oración; *αντίθετα* opone."),
        ch(1, "Elegí.", "Δεν ψήφισε κανένα κόμμα, ___ δεν του άρεσε κανένα.", "γιατί", ["γιατί", "επομένως", "συνεπώς"], "Que no le gustara ninguno es la *causa*: *γιατί*, «porque». *επομένως* y *συνεπώς* traen la consecuencia, y acá dirían que no le gustó ninguno *por* no votar."),
        ch(1, "¿Qué significa?", "Καταλήξαμε στο συμπέρασμα ότι το σχέδιο δεν είναι καλό.", "Llegamos a la conclusión de que el plan no es bueno.", ["Llegamos a la conclusión de que el plan no es bueno.", "Empezamos a pensar que el plan no es bueno.", "Rechazamos el plan porque la conclusión no era buena."], "*καταλήγω στο συμπέρασμα ότι*: «llegar a la conclusión de que». «Rechazar» sería *απορρίπτω*."),
        ch(1, "Elegí la palabra.", "Δεν έχω καμία ___: αν θέλεις, πάμε αύριο.", "αντίρρηση", ["αντίρρηση", "επιχείρημα", "αιτία"], "«No tengo ninguna objeción»: *δεν έχω καμία αντίρρηση*. *επιχείρημα* es neutro (sería *κανένα*) y quiere decir «argumento»; *αιτία* es «causa»."),
        ch(1, "Elegí: «el argumento».", "Αυτό είναι ένα πολύ καλό ___.", "επιχείρημα", ["επιχείρημα", "επιχείρηση", "αντίρρηση"], "*το επιχείρημα* es el argumento, neutro como *ένα… καλό*. *η επιχείρηση* es la empresa, y es femenina: no va con *ένα*."),
        li(1, "αφετέρου", ["αφετέρου", "αφενός", "επομένως"], "*αφετέρου*: «por el otro», la segunda mitad. *αφενός* es la primera («por un lado»)."),
        cz(1, "Completá: «por un lado… por el otro».", "Η ζωή στο νησί αφενός είναι ήσυχη, ___ είναι δύσκολη τον χειμώνα.", "αφετέρου", ["αφετέρου όμως"], note="Si abrís con *αφενός*, cerrás con *αφετέρου*. Como acá las dos mitades se oponen, también va *αφετέρου όμως*."),
        cz(1, CONC, "Δεν έχουμε χρήματα. ___, δεν θα πάμε διακοπές φέτος.", "Επομένως", ["Συνεπώς", "Άρα", "επομένως", "συνεπώς", "άρα"], note="No ir de vacaciones es la consecuencia de no tener plata: *επομένως*, *συνεπώς* o *άρα*. *γιατί* daría la causa."),
        cz(1, "Completá con el aoristo de καταλήγω (nosotros).", "Μετά από πολλές ώρες, ___ σε μια συμφωνία.", "καταλήξαμε", note="El aumento de *κατέληξα* va adentro, pero solo cuando lleva el acento: en *καταλήξαμε* el acento cae más adelante y el aumento desaparece."),
        cz(1, "Completá con el aoristo de αποδεικνύω.", "Ο Νίκος ___ ότι είχε δίκιο.", "απέδειξε", note="*αποδεικνύω → απέδειξα, απέδειξε*: el aumento va adentro, entre *απ-* y *-δειξε*, como en *απέρριψε*."),
        cz(1, "Completá con el aoristo de απορρίπτω.", "Η Βουλή ___ την πρόταση της αντιπολίτευσης.", "απέρριψε", note="*απορρίπτω → απέρριψα, απέρριψε*: el aumento adentro y la ο que se vuelve ε. Va con acusativo, sin preposición, como «rechazar algo»."),
        tr(1, "Por un lado es barato, por el otro es lejos.", "Αφενός είναι φτηνό, αφετέρου είναι μακριά.", ["Αφενός είναι φτηνό, αφετέρου όμως είναι μακριά.", "Από τη μία είναι φτηνό, από την άλλη είναι μακριά.", "Από τη μία είναι φτηνό, από την άλλη όμως είναι μακριά."], "*αφενός… αφετέρου*; como se oponen, se puede agregar *όμως*. En la charla, *από τη μία… από την άλλη*. «Es lejos» es *είναι μακριά*, con el adverbio."),
        tr(1, "No tengo ninguna objeción.", "Δεν έχω καμία αντίρρηση.", ["Δεν έχω καμιά αντίρρηση."], "*η αντίρρηση* es femenina: *καμία*. Y con *καμία* va igual el *δεν*: la doble negación, como en castellano."),
        tr(1, "El primer ministro recalcó que la situación es difícil.", "Ο πρωθυπουργός τόνισε ότι η κατάσταση είναι δύσκολη.", ["Ο πρωθυπουργός υπογράμμισε ότι η κατάσταση είναι δύσκολη.", "Ο πρωθυπουργός τόνισε πως η κατάσταση είναι δύσκολη.", "Ο πρωθυπουργός επισήμανε ότι η κατάσταση είναι δύσκολη."], "«Recalcar que»: *τονίζω ότι*, en aoristo *τόνισε* (una vez). *η κατάσταση* es femenina, *δύσκολη*."),
        ty(1, "Uní las dos oraciones con «επομένως».", "Ο πρωθυπουργός παραιτήθηκε. Θα γίνουν εκλογές.", "Ο πρωθυπουργός παραιτήθηκε. Επομένως, θα γίνουν εκλογές.", ["Ο πρωθυπουργός παραιτήθηκε, επομένως θα γίνουν εκλογές.", "Ο πρωθυπουργός παραιτήθηκε και επομένως θα γίνουν εκλογές."], "Las elecciones son la consecuencia de la renuncia: *επομένως* va delante de la segunda oración."),
        fx(1, "Αφενός η πόλη είναι όμορφη, επιπλέον είναι πολύ ακριβή.", "επιπλέον", "αφετέρου", "conector", "*αφενός* pide su pareja: *αφετέρου*. *επιπλέον* suma por su cuenta y no cierra un «por un lado».", ["Αφενός η πόλη είναι όμορφη, αφετέρου όμως είναι πολύ ακριβή."]),
        di(1, "Αφενός συμφωνώ μαζί σου, αφετέρου έχω μια αντίρρηση.", note="*αφενός* y *αφετέρου* juntos, en una palabra; *συμφωνώ* con ω; *αντίρρηση* con doble ρ y η final."),
        # parte 2 — la modalidad (36-50)
        ch(2, "Elegí.", "Ενδέχεται ___ βρέξει αύριο.", "να", ["να", "ότι", "θα"], "«Puede que llueva»: el «que» + subjuntivo del castellano es *να*. *ότι* no va con *ενδέχεται*, y *θα* no se pega a él."),
        ch(2, "Elegí: «Dudo que venga».", "Αμφιβάλλω ___ θα έρθει.", "αν", ["αν", "να", "γιατί"], "*αμφιβάλλω* va con *αν*, como una pregunta indirecta: «dudo si va a venir». El subjuntivo del castellano tienta con *να*, pero no va."),
        ch(2, "¿Qué frase está más segura?", "Ο Νίκος θα έρθει…", "Προφανώς θα έρθει.", ["Προφανώς θα έρθει.", "Ενδέχεται να έρθει.", "Αμφιβάλλω αν θα έρθει."], "*προφανώς*, «evidentemente», está en la punta segura de la escala. *ενδέχεται να* es «puede que» y *αμφιβάλλω αν*, «dudo»."),
        ch(2, "Elegí: «Es probable que el gobierno renuncie».", "Είναι πιθανό ___ παραιτηθεί η κυβέρνηση.", "να", ["να", "ότι", "αν"], "«Es probable que» + subjuntivo = *είναι πιθανό να*. Con *ότι* o *αν*, *παραιτηθεί* queda sin su *να*."),
        di(2, "Χωρίς αμφιβολία, αυτό είναι το καλύτερο επιχείρημα.", note="*αμφιβολία* con μφ y ι al final; *επιχείρημα* con ει y η."),
        li(2, "ενδέχεται", ["ενδέχεται", "επομένως", "εντούτοις"], "*ενδέχεται*: «puede que», con el acento en la segunda, «endéjete». *εντούτοις* es «no obstante»."),
        cz(2, "Completá con «puede que» (formal).", "___ να αργήσει το πλοίο λόγω του καιρού.", "Ενδέχεται", ["ενδέχεται"], note="«Puede que» formal es *ενδέχεται να*; *μπορεί να* es el de todos los días. Ninguno cambia con la persona."),
        cz(2, "Completá: «Dudo que el ministro diga la verdad».", "___ αν ο υπουργός λέει την αλήθεια.", "Αμφιβάλλω", ["αμφιβάλλω"], note="«Dudo» es *αμφιβάλλω*, con doble λ, y después *αν*, no *να*."),
        cz(2, "Completá con el aoristo de αμφιβάλλω.", "Για μια στιγμή ___ για την απόφασή μου.", "αμφέβαλα", note="«Dudé»: *αμφέβαλα*. El aumento va adentro (*αμφ-έ-βαλα*) y la λ queda simple, como en *έβαλα*."),
        cz(2, "Completá con «parece».", "___ ότι η αντιπολίτευση δεν έχει σχέδιο.", "Φαίνεται", ["φαίνεται"], note="«Parece que»: *φαίνεται ότι*, impersonal, en tercera persona. Es la familia de *προφανώς* y de «fenómeno»."),
        tr(2, "Es probable que haya elecciones en otoño.", "Είναι πιθανό να γίνουν εκλογές το φθινόπωρο.", ["Είναι πιθανό να έχουμε εκλογές το φθινόπωρο.", "Είναι πιθανό να υπάρξουν εκλογές το φθινόπωρο.", "Μάλλον θα γίνουν εκλογές το φθινόπωρο.", "Είναι πιθανό το φθινόπωρο να γίνουν εκλογές.", "Ενδέχεται να γίνουν εκλογές το φθινόπωρο.", "Είναι πιθανόν να γίνουν εκλογές το φθινόπωρο."], "«Es probable que» = *είναι πιθανό να*. «Haya elecciones» se dice *γίνουν εκλογές* (se hacen): el verbo en plural, porque *εκλογές* es el sujeto."),
        tr(2, "Dudo que tenga razón.", "Αμφιβάλλω αν έχει δίκιο.", ["Αμφιβάλλω ότι έχει δίκιο.", "Αμφιβάλλω αν έχετε δίκιο.", "Αμφιβάλλω αν αυτός έχει δίκιο.", "Αμφιβάλλω αν αυτή έχει δίκιο."], "«Dudo que» = *αμφιβάλλω αν*, con indicativo: *έχει δίκιο*. Si «tenga» es usted, *έχετε*."),
        tr(2, "Evidentemente no leíste el libro.", "Προφανώς δεν διάβασες το βιβλίο.", ["Προφανώς δεν έχεις διαβάσει το βιβλίο.", "Προφανώς, δεν διάβασες το βιβλίο.", "Είναι προφανές ότι δεν διάβασες το βιβλίο."], "«Evidentemente» es *προφανώς*. «No leíste», una vez y terminado: aoristo, *δεν διάβασες*."),
        ty(2, "Decilo más formal, con ενδέχεται.", "Μπορεί να αργήσω λίγο.", "Ενδέχεται να αργήσω λίγο.", note="*ενδέχεται να* ocupa el lugar de *μπορεί να* y no cambia nada más: es impersonal, como *πρέπει*."),
        fx(2, "Αμφιβάλλω να έρθει ο Νίκος.", "να", "αν θα", "conector", "«Dudo que venga» lleva subjuntivo en castellano, pero *αμφιβάλλω* va con *αν*: *Αμφιβάλλω αν θα έρθει ο Νίκος*.", ["Αμφιβάλλω αν ο Νίκος θα έρθει."]),
        # lo que piden los programas oficiales y no estaba
        bl(8, ch(2, "Elegí la forma correcta.", "Το ___ βρεις καλή δουλειά σήμερα δεν είναι εύκολο.", "να", ["να", "ότι", "που"], "Es una idea, todavía no pasó → *το **να***.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Το ___ ήρθες στο νοσοκομείο σημαίνει πολλά για μένα.", "ότι", ["ότι", "να", "αν"], "Pasó de verdad → *το **ότι***.")),
        bl(8, cz(2, "Completá.", "Το ___ ζήσεις στο εξωτερικό είναι μεγάλη εμπειρία. (una idea)", "να", note="*Το να* + verbo: nuestro «**el** vivir afuera».")),
        bl(8, cz(2, "Completá.", "Το ___ ότι δεν απάντησε λέει πολλά. (el hecho)", "γεγονός", note="*Το γεγονός ότι* es «el hecho de que».")),
        bl(8, cz(2, "Completá.", "Το ___ έφυγε χωρίς να πει τίποτα λέει πολλά. (pasó)", "ότι", note="Es un hecho → *το ότι*.")),
        bl(8, fx(2, "Το ότι βρεις σπίτι στην Αθήνα είναι δύσκολο.", "ότι", "να", "conector", "Es una idea, no pasó: *το να βρεις*.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Ο Βενιζέλος και ο Εθνικός Διχασμός",
            "tema": "historia",
            "grammar": "Los conectores del argumento: αφενός… αφετέρου, επιπλέον, εξάλλου, ωστόσο, ενδέχεται να",
            "text": """
Ο Ελευθέριος Βενιζέλος γεννήθηκε το 1864 στην Κρήτη, που τότε ανήκε ακόμα στην Οθωμανική Αυτοκρατορία. Σπούδασε νομικά στην Αθήνα και έγινε γνωστός πολιτικός στο νησί του. Το 1909 ένα κίνημα αξιωματικών στο Γουδί ζήτησε αλλαγές στο κράτος και στον στρατό. Οι αξιωματικοί κάλεσαν τον Κρητικό πολιτικό στην Αθήνα, και το 1910 ο Βενιζέλος έγινε πρωθυπουργός. Την ίδια χρονιά ίδρυσε το Κόμμα των Φιλελευθέρων.

Το όραμά του ήταν ο εκσυγχρονισμός της χώρας. Αφενός άλλαξε το κράτος: το 1911 έγιναν αλλαγές στο Σύνταγμα, και ακολούθησαν μεταρρυθμίσεις στη διοίκηση, στον στρατό και στην εκπαίδευση. Αφετέρου ετοίμασε τη χώρα για πόλεμο. Στους Βαλκανικούς Πολέμους (1912-1913) η Ελλάδα πολέμησε πρώτα εναντίον των Οθωμανών και μετά εναντίον της Βουλγαρίας. Κέρδισε τη Θεσσαλονίκη, την Ήπειρο, μεγάλο μέρος της Μακεδονίας και πολλά νησιά του Αιγαίου, και το 1913 η Κρήτη ενώθηκε επίσημα με την Ελλάδα. Η επέκταση ήταν τεράστια: η χώρα απέκτησε πολύ περισσότερα εδάφη και πολύ περισσότερους κατοίκους.

Το 1914 άρχισε ο Πρώτος Παγκόσμιος Πόλεμος, και μαζί του η μεγάλη διαφωνία. Ο νέος βασιλιάς, ο Κωνσταντίνος, ήθελε να μείνει η Ελλάδα ουδέτερη. Τα επιχειρήματά του δεν ήταν παράλογα: αφενός ο στρατός ήταν κουρασμένος από δύο πολέμους, αφετέρου ο βασιλιάς πίστευε ότι η Γερμανία ήταν πιο δυνατή. Επιπλέον, η γυναίκα του, η Σοφία, ήταν αδερφή του Γερμανού αυτοκράτορα. Ο Βενιζέλος είχε την αντίθετη άποψη. Μια χώρα με τόσα νησιά και τόσες ακτές, έλεγε, δεν μπορεί να είναι εχθρός της Βρετανίας, που έχει τον πιο δυνατό στόλο του κόσμου. Εξάλλου, οι Βρετανοί υπόσχονταν στην Ελλάδα εδάφη στη Μικρά Ασία.

Η διαφωνία έγινε σύγκρουση. Το 1915 ο Βενιζέλος παραιτήθηκε δύο φορές, αν και στο μεταξύ κέρδισε τις εκλογές. Τον Αύγουστο του 1916 αξιωματικοί έκαναν κίνημα στη Θεσσαλονίκη, και λίγο αργότερα ο Βενιζέλος πήγε εκεί και έφτιαξε δική του κυβέρνηση. Η χώρα είχε πια δύο κυβερνήσεις: του βασιλιά στην Αθήνα και του Βενιζέλου στη Θεσσαλονίκη. Αυτός είναι ο Εθνικός Διχασμός. Οικογένειες, χωριά και φίλοι χωρίστηκαν σε βενιζελικούς και βασιλικούς, και το μίσος κράτησε δεκαετίες.

Το 1917 οι Βρετανοί και οι Γάλλοι ανάγκασαν τον Κωνσταντίνο να φύγει από τη χώρα. Ο Βενιζέλος γύρισε στην Αθήνα ως πρωθυπουργός, και η Ελλάδα μπήκε στον πόλεμο. Ωστόσο, ο διχασμός δεν τελείωσε. Στις εκλογές του 1920 ο Βενιζέλος έχασε ακόμα και τη δική του θέση στη Βουλή, και ο Κωνσταντίνος γύρισε στον θρόνο. Ο Βενιζέλος ξαναέγινε πρωθυπουργός από το 1928 ως το 1932 και πέθανε στο Παρίσι το 1936.

Μέχρι σήμερα είναι ένας αμφιλεγόμενος πολιτικός. Για άλλους είναι ο άνθρωπος που μεγάλωσε την Ελλάδα· για άλλους, αυτός που τη χώρισε στα δύο. Ενδέχεται και οι δύο απόψεις να έχουν ένα μέρος της αλήθειας. Άλλωστε, σε έναν διχασμό σπάνια φταίει μόνο η μία πλευρά.
""",
            "gloss": {
                "ανήκε": "pertenecía (de ανήκω)",
                "ακολούθησαν": "siguieron, vinieron después (de ακολουθώ)",
                "νομικά": "derecho (la carrera)",
                "αξιωματικών": "de oficiales del ejército (de ο αξιωματικός)",
                "αξιωματικοί": "los oficiales del ejército",
                "ίδρυσε": "fundó (de ιδρύω)",
                "μεταρρυθμίσεις": "reformas (de η μεταρρύθμιση)",
                "εκπαίδευση": "la educación",
                "πολέμησε": "luchó, hizo la guerra (de πολεμάω)",
                "ενώθηκε": "se unió (de ενώνω)",
                "τεράστια": "enorme",
                "απέκτησε": "adquirió, ganó (de αποκτώ)",
                "εδάφη": "territorios (de το έδαφος)",
                "κατοίκους": "habitantes (de ο κάτοικος)",
                "παγκόσμιος": "mundial",
                "παράλογα": "absurdos, sin sentido",
                "ακτές": "costas (de η ακτή)",
                "στόλο": "la flota (de ο στόλος)",
                "υπόσχονταν": "prometían (de υπόσχομαι)",
                "σύγκρουση": "el choque, el enfrentamiento",
                "βενιζελικούς": "partidarios de Venizelos",
                "βασιλικούς": "partidarios del rey, monárquicos",
                "μίσος": "el odio",
                "δεκαετίες": "décadas",
                "ανάγκασαν": "obligaron (de αναγκάζω)",
                "φταίει": "tiene la culpa (de φταίω)",
                "πλευρά": "el lado, la parte",
            },
            "questions": [
                ["Πότε έγινε ο Βενιζέλος πρωθυπουργός για πρώτη φορά;", ["Το 1910", "Το 1909", "Το 1917"], "Το 1910"],
                ["Ποιο ήταν ένα επιχείρημα του βασιλιά για να μείνει η Ελλάδα ουδέτερη;", ["Ο στρατός ήταν κουρασμένος από δύο πολέμους", "Η Βρετανία είχε τον πιο δυνατό στόλο", "Οι Βρετανοί υπόσχονταν εδάφη στη Μικρά Ασία"], "Ο στρατός ήταν κουρασμένος από δύο πολέμους"],
                ["Ποιοι κάλεσαν τον Βενιζέλο στην Αθήνα το 1909;", ["Οι αξιωματικοί του κινήματος στο Γουδί", "Οι σύμβουλοι του βασιλιά Κωνσταντίνου", "Οι Βρετανοί, για να μπει στον πόλεμο"], "Οι αξιωματικοί του κινήματος στο Γουδί"],
            ],
            "vf": [
                ["Στις εκλογές του 1920 ο Βενιζέλος έχασε.", "σωστό"],
                ["Το 1917 οι Βρετανοί ανάγκασαν τον Βενιζέλο να φύγει.", "λάθος", "ανάγκασαν τον Κωνσταντίνο να φύγει από τη χώρα"],
                ["Ο Βενιζέλος μιλούσε πολύ καλά γαλλικά.", "δεν αναφέρεται"],
                ["Το 1916 η Ελλάδα είχε δύο κυβερνήσεις.", "σωστό"],
                ["Ο συγγραφέας δεν κατηγορεί μόνο τη μία πλευρά.", "σωστό"],
            ],
            "hunt": {"label": "Tocá las palabras de la política de esta semana",
                     "targets": ["κίνημα", "πρωθυπουργός", "εκσυγχρονισμός", "επέκταση", "διαφωνία", "παραιτήθηκε", "εκλογές", "διχασμός", "διχασμό", "κόμμα", "όραμά", "αμφιλεγόμενος"]},
        },
        {
            "emoji": "🗳️",
            "title": "Υπέρ και κατά",
            "tema": "política",
            "grammar": "Un artículo de opinión: αφενός… αφετέρου, επιπλέον, συνεπώς, εντούτοις, ενδέχεται να, αμφιβάλλω αν",
            "text": """
Στην Ελλάδα το Σύνταγμα λέει ότι η ψήφος είναι υποχρεωτική. Ωστόσο, εδώ και πολλά χρόνια κανείς δεν τιμωρείται αν δεν ψηφίσει, και πολλοί πολίτες μένουν σπίτι. Στις εκλογές του Ιουνίου του 2023 ψήφισε μόνο ένας στους δύο, περίπου. Αντίθετα, σε χώρες όπου η ψήφος είναι πραγματικά υποχρεωτική, όπως η Αυστραλία, ψηφίζουν σχεδόν εννιά στους δέκα. Το Βέλγιο έχει υποχρεωτική ψήφο από το 1893 και η Αργεντινή από το 1912. Επομένως, το ερώτημα είναι απλό: πρέπει να πληρώνει πρόστιμο όποιος δεν ψηφίζει;

Οι οπαδοί της υποχρεωτικής ψήφου έχουν σοβαρά επιχειρήματα. Αφενός, όταν ψηφίζουν όλοι, η κυβέρνηση εκφράζει πραγματικά την πλειοψηφία και όχι μόνο όσους ενδιαφέρονται για την πολιτική. Αφετέρου, η ψήφος δεν είναι μόνο δικαίωμα αλλά και υποχρέωση του πολίτη, όπως ο φόρος. Επιπλέον, τονίζουν ότι χωρίς υποχρέωση ψηφίζουν κυρίως οι μεγαλύτεροι και όσοι έχουν περισσότερα χρήματα. Συνεπώς, τα κόμματα ακούνε κυρίως αυτούς, και οι νέοι μένουν χωρίς φωνή.

Οι αντιρρήσεις όμως είναι εξίσου σοβαρές. Πρώτα απ' όλα, σε μια δημοκρατία η ελευθερία περιλαμβάνει και το δικαίωμα να μη συμμετέχεις. Εξάλλου, ένας πολίτης που πηγαίνει στην κάλπη μόνο από φόβο για το πρόστιμο ενδέχεται να ψηφίσει στην τύχη. Άλλοι επισημαίνουν ότι η αποχή είναι κι αυτή ένα μήνυμα: δείχνει ότι οι πολίτες δεν εμπιστεύονται τα κόμματα. Αν τους αναγκάσουμε να ψηφίσουν, το πρόβλημα δεν θα λυθεί· απλώς δεν θα το βλέπουμε.

Η Αργεντινή δείχνει και τις δύο πλευρές. Εκεί η συμμετοχή στις εκλογές είναι μεγάλη· εντούτοις, δεν είναι προφανές ότι οι Αργεντινοί εμπιστεύονται τους πολιτικούς τους περισσότερο από τους Έλληνες.

Ποιο είναι λοιπόν το συμπέρασμα; Κατά την άποψή μου, το πρόστιμο δεν είναι η λύση. Η αιτία της αποχής δεν είναι η τεμπελιά αλλά η αμφιβολία: πολλοί αμφιβάλλουν αν η ψήφος τους αλλάζει κάτι. Επομένως, αν θέλουμε να ψηφίζουν περισσότεροι, πρέπει πρώτα να τους αποδείξουμε ότι αξίζει. Δεν αμφιβάλλω ότι πολλοί αναγνώστες θα διαφωνήσουν μαζί μου. Εσείς τι λέτε;
""",
            "gloss": {
                "τιμωρείται": "es castigado (de τιμωρώ)",
                "πραγματικά": "realmente, de verdad",
                "ερώτημα": "la pregunta, el interrogante",
                "απλό": "simple",
                "πρόστιμο": "una multa",
                "όποιος": "quien, el que",
                "εκφράζει": "expresa (de εκφράζω)",
                "ενδιαφέρονται": "se interesan (de ενδιαφέρομαι)",
                "φωνή": "voz",
                "εξίσου": "igualmente",
                "περιλαμβάνει": "incluye (de περιλαμβάνω)",
                "συμμετέχεις": "participás (de συμμετέχω)",
                "κάλπη": "la urna",
                "αποχή": "la abstención",
                "αποχής": "de la abstención (de η αποχή)",
                "λυθεί": "resolverse (de λύνω)",
                "απλώς": "simplemente",
                "συμμετοχή": "la participación",
                "τεμπελιά": "la vagancia, la pereza",
                "αναγνώστες": "lectores (de ο αναγνώστης)",
                "κατά": "según (κατά την άποψή μου: en mi opinión)",
            },
            "questions": [
                ["Τι λέει το ελληνικό Σύνταγμα για την ψήφο;", ["Ότι είναι υποχρεωτική", "Ότι δεν είναι υποχρεωτική", "Ότι είναι ελεύθερη"], "Ότι είναι υποχρεωτική"],
                ["Τι δείχνει το παράδειγμα της Αργεντινής;", ["Ότι άλλο είναι να ψηφίζεις και άλλο να εμπιστεύεσαι τους πολιτικούς", "Ότι το πρόστιμο κάνει τους πολίτες να εμπιστεύονται τους πολιτικούς", "Ότι η υποχρεωτική ψήφος δεν φέρνει περισσότερους στην κάλπη"], "Ότι άλλο είναι να ψηφίζεις και άλλο να εμπιστεύεσαι τους πολιτικούς"],
                ["Ποιο είναι ένα επιχείρημα κατά της υποχρεωτικής ψήφου;", ["Κάποιοι θα ψηφίσουν στην τύχη από φόβο", "Χωρίς υποχρέωση ψηφίζουν κυρίως οι μεγαλύτεροι", "Η ψήφος είναι υποχρέωση, όπως ο φόρος"], "Κάποιοι θα ψηφίσουν στην τύχη από φόβο"],
            ],
            "vf": [
                ["Στην Αυστραλία ψηφίζουν πολύ περισσότεροι πολίτες απ' ό,τι στην Ελλάδα.", "σωστό"],
                ["Ο συγγραφέας πιστεύει ότι το πρόστιμο είναι η λύση.", "λάθος", "Κατά την άποψή μου, το πρόστιμο δεν είναι η λύση."],
                ["Στην Αυστραλία το πρόστιμο είναι πολύ μεγάλο.", "δεν αναφέρεται"],
                ["Η υποχρεωτική ψήφος είναι πιο παλιά στην Αργεντινή παρά στο Βέλγιο.", "λάθος", "Το Βέλγιο έχει υποχρεωτική ψήφο από το 1893 και η Αργεντινή από το 1912."],
                ["Ο συγγραφέας ψήφισε στις εκλογές του 2023.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los conectores de una palabra que aprendiste esta semana (como ωστόσο o επομένως)",
                     "targets": ["ωστόσο", "αντίθετα", "επομένως", "αφενός", "αφετέρου", "επιπλέον", "συνεπώς", "εξάλλου", "εντούτοις"]},
        },
    ],
}

WEEK["can"] = [
    ("Sumar y oponer argumentos: επιπλέον, εξάλλου, όχι μόνο… αλλά και, ωστόσο, παρ' όλα αυτά, αντίθετα", [1, 3, 5, 8, 9, 11, 12, 13, 15, 16]),
    ("Ordenar un argumento con αφενός… αφετέρου y sacar la conclusión con επομένως y συνεπώς", [18, 19, 25, 26, 30, 33, 34]),
    ("Usar las palabras del debate: el argumento, la objeción, la conclusión, recalcar, rechazar, demostrar", [21, 22, 23, 27, 28, 29, 31, 32]),
    ("Decir qué tan seguro estás: προφανώς, είναι πιθανό να, ενδέχεται να, αμφιβάλλω αν", [36, 37, 39, 42, 43, 46, 47, 49, 50]),
]
