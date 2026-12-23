# -*- coding: utf-8 -*-
"""Semana 46 — Μα, δα, άραγε.  Las partículas del discurso y los modales: μα,
μάλιστα, καν, τάχα, άραγε, μήπως, δα; el «che» griego (ρε, βρε, μωρέ); άντε, αμάν,
μπα, σιγά μην; που λες, ας πούμε, τέλος πάντων, έτσι κι αλλιώς, τι να σου πω, δε μου
λες, έλα ντε; la melodía de la pregunta y de la ironía."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PART = "Completá con la partícula que va."

WEEK = {
    "week": 46,
    "title": "Μα, δα, άραγε",
    "level": "C1",
    "focus": "Entendés los diarios y las leyes, pero en el café te perdés: los griegos hablan con palabritas que no están en ningún título. *Μα τι λες; Σιγά μην έρθει! Άντε, ρε Νίκο!* Esta semana: las partículas que le ponen actitud a la frase (protesta, duda, sospecha, ironía), el «che» griego con su registro, y las muletillas para contar, cambiar de tema y decir que no sin decirlo.",
    "fare": "Seguir una charla espontánea entre amigos, entender cuándo te están cargando o te hablan con ironía, y sonar natural sin pasarte de confianza; y leer la historia de la guerra civil (1946-1949) y una charla de café transcripta con todas sus partículas.",
    "tema": "Partículas del discurso: μα, μάλιστα, καν, τάχα, άραγε, μήπως, δα (όχι δα, τόσο δα, τώρα δα); ρε, βρε, μωρέ y su registro; άντε, αμάν, μπα, σιγά μην; που λες, ας πούμε, τέλος πάντων, έτσι κι αλλιώς, τι να σου πω, δε μου λες, έλα ντε; la entonación de la pregunta y de la ironía; la guerra civil y el destierro",
    "keys": [
        "*μα* es el «¡pero…!» que protesta al principio de la frase: *Μα τι λες;* Para oponer en un texto escrito, mejor *αλλά*.",
        "*μάλιστα* es un «sí» respetuoso (*— Ο κύριος Νίκος; — Μάλιστα.*) y, en medio de la frase, «incluso, y encima»: *Ήρθε, και μάλιστα νωρίς.*",
        "*καν* es «siquiera» y va con *δεν* u *ούτε*: *Δεν με κοίταξε καν. Ούτε καν τηλεφώνησε.* *τάχα* es «supuestamente, como que»: *Έκανε τάχα πως δεν με είδε.*",
        "*άραγε*: me pregunto si… (*Θα έρθει άραγε;*); *μήπως*: ¿no será que…?, ¿por casualidad…? (*Μήπως έχετε ψιλά;*); *δα* refuerza: *όχι δα, τόσο δα, τώρα δα*.",
        "*ρε, βρε, μωρέ* son el «che» griego, pero solo con confianza: a un desconocido, nunca *ρε*.",
        "*σιγά μην* + verbo, sin *να*, es un «ni ahí» irónico: *Σιγά μην έρθει!* *μπα* es «qué va»; *άντε*, «dale»; *αμάν*, «¡ay, por favor!».",
        "Para contar y ordenar: *που λες* (te cuento), *ας πούμε* (digamos), *τέλος πάντων* (en fin), *έτσι κι αλλιώς* (de todos modos), *τι να σου πω*, *δε μου λες*, *έλα ντε*. Y la ironía la hace el tono: *Ναι, καλά!*",
    ],
    "lesson": {
        "intro": "Ya leés un artículo de opinión, una ley y un informe económico. Pero sentate en un café griego y escuchá: *Άντε, ρε! Μα τι λες; Σιγά μην έρθει! Τέλος πάντων…* La mitad de lo que se dice son palabritas que no se traducen palabra por palabra: no agregan información, agregan actitud. El castellano rioplatense tiene las suyas (che, dale, ni ahí, qué sé yo, en fin) y te van a servir de puente: muchas partículas griegas tienen un pariente directo en tu boca. Esta semana aprendés a reconocerlas y a usarlas en tres grupos: las que cambian el sentido de la frase (protesta, duda, sospecha), las que llaman o apuran al otro, y las que ordenan una charla. Y al final, lo que ninguna palabra marca: la melodía de la pregunta y la ironía.",
        "parts": [
            {"h": "Μα, μάλιστα, καν, άραγε: las partículas que cambian la frase", "blocks": [0, 1, 2]},
            {"h": "Ρε, μωρέ, άντε, σιγά μην: el «che» griego", "blocks": [3, 4]},
            {"h": "Που λες, τέλος πάντων: contar, ordenar y la ironía", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Μα y μάλιστα: el «pero» que protesta y el «sí, señor»",
                "r": "En castellano «pero» sirve para dos cosas: para oponer («es caro, pero es bueno») y para protestar o sorprenderse al principio de la frase («¡Pero qué decís!»). El griego tiene *αλλά* para oponer, y **μα**, más hablada, que hace las dos cosas; para protestar al comienzo de la frase, la que va es *μα*: *Μα τι λες; Μα γιατί; Μα φυσικά!* (¡pero claro!). **μάλιστα** tiene dos caras. Sola, como respuesta, es un **sí respetuoso**, el «sí, señor» del empleado o del mozo: *— Ο κύριος Παπαδόπουλος; — Μάλιστα.* En medio de la frase, después de *και* o entre comas, es **«incluso, es más, y encima»**: *Ήρθε, και μάλιστα νωρίς.* Y dicha sola con tono de asombro, *Μάλιστα…*, es un «ajá… mirá vos».",
                "table": {"head": ["Partícula", "Uso", "Ejemplo"], "rows": [
                    ["μα", "protesta, sorpresa (al principio)", "Μα τι λες;"],
                    ["μα", "oposición, como αλλά (hablado)", "Είναι ακριβό, μα είναι καλό."],
                    ["μάλιστα", "sí (respetuoso)", "— Είστε η κυρία Ελένη; — Μάλιστα."],
                    ["και μάλιστα", "incluso, y encima", "Μου έγραψε, και μάλιστα στα ελληνικά."],
                    ["μάλιστα…", "ajá, mirá vos (asombro)", "— Παντρεύτηκε ο Νίκος. — Μάλιστα…"],
                ]},
                "ex": [
                    ["*Μα* τι λες; Δεν είναι αλήθεια!", "¡Pero qué decís! No es verdad."],
                    ["*Μα* φυσικά! Έλα όταν θέλεις.", "¡Pero claro! Vení cuando quieras."],
                    ["— Είστε ο κύριος Νίκος; — *Μάλιστα*.", "— ¿Usted es el señor Nikos? — Sí, señor."],
                    ["Μου έγραψε, και *μάλιστα* στα ελληνικά.", "Me escribió, y encima en griego."],
                    ["Είναι καλή μαθήτρια· *μάλιστα*, είναι η καλύτερη της τάξης.", "Es buena alumna; es más, es la mejor de la clase."],
                ],
                "warn": "*μάλιστα* no es «más»: «quiero más» es *θέλω κι άλλο* o *περισσότερο*, nunca *θέλω μάλιστα*. Y como «sí», *μάλιστα* es formal: con un amigo decís *ναι*; con la señora del banco, *μάλιστα*. Al revés, en un texto escrito y serio el «pero» de oposición es *αλλά* (o *ωστόσο*, semana 41): *μα* suena a charla.",
                "tip": "*μάλιστα* es un superlativo del griego antiguo: *μάλα* era «mucho», *μάλλον* «más» (de ahí el *μάλλον* de hoy, «más bien, probablemente») y *μάλιστα* «muchísimo, del todo». Un «sí del todo» terminó siendo un «sí, señor».",
                "q": [
                    q("«¡Pero qué decís!» es…", "Μα τι λες;", ["Μα τι λες;", "Μάλιστα τι λες;", "Καν τι λες;"]),
                    q("«Llegó, y encima temprano» es…", "Ήρθε, και μάλιστα νωρίς.", ["Ήρθε, και μάλιστα νωρίς.", "Ήρθε, και μα νωρίς.", "Ήρθε, και καν νωρίς."]),
                    q("Como respuesta sola, *Μάλιστα* es…", "un «sí» respetuoso", ["un «sí» respetuoso", "un «no» cortés", "«más»"]),
                ],
            },
            {
                "h": "Καν y τάχα: «ni siquiera» y «como que»",
                "r": "**καν** es «siquiera», y casi siempre va en una frase negativa: con *δεν* delante del verbo y *καν* después (*Δεν με κοίταξε καν*, ni siquiera me miró), o con **ούτε καν** adelante (*Ούτε καν τηλεφώνησε*). Fijate en el orden: el castellano junta todo antes del verbo («ni siquiera me miró»); el griego deja el *δεν* donde va siempre y manda el *καν* atrás. **τάχα** (también *τάχατε*, *τάχα μου*) marca que no te creés lo que decís: «supuestamente», «como que». *Είναι τάχα άρρωστος* es «está enfermo… sí, claro». Con **κάνω πως** («hago como que») arma la simulación: *Έκανε τάχα πως δεν με είδε* (hizo como que no me vio).",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Δεν ήρθε καν.", "Ni siquiera vino."],
                    ["Ούτε καν τηλεφώνησε.", "Ni siquiera llamó."],
                    ["Δεν ξέρει καν πού μένω.", "Ni siquiera sabe dónde vivo."],
                    ["Είναι τάχα άρρωστος.", "Supuestamente está enfermo (y no le creo)."],
                    ["Έκανε τάχα πως διάβαζε.", "Hacía como que leía."],
                ]},
                "ex": [
                    ["Δεν με χαιρέτησε *καν*.", "Ni siquiera me saludó."],
                    ["*Ούτε καν* μου είπε ευχαριστώ.", "Ni siquiera me dijo gracias."],
                    ["Δεν ξέρει *καν* πού μένω.", "Ni siquiera sabe dónde vivo."],
                    ["Είναι *τάχα* άρρωστος, αλλά τον είδα στην παραλία.", "Supuestamente está enfermo, pero lo vi en la playa."],
                    ["Έκανε *τάχα* πως δεν με είδε.", "Hizo como que no me vio."],
                ],
                "warn": "*καν* solo no niega: «ni siquiera» se arma con *δεν … καν* o con *ούτε καν*. *Με κοίταξε καν* no dice nada. Y no confundas *τάχα* con «rápido»: hoy *τάχα* no tiene nada de velocidad, es pura desconfianza.",
                "tip": "*τάχα* viene del griego antiguo *ταχύς*, «rápido» (el de «taquicardia» y «taquímetro»): ya en griego antiguo «rápido» había pasado a «tal vez», y de ahí, con los siglos, a «supuestamente».",
                "q": [
                    q("«Ni siquiera me saludó» es…", "Δεν με χαιρέτησε καν.", ["Δεν με χαιρέτησε καν.", "Με χαιρέτησε καν.", "Δεν με χαιρέτησε τάχα."]),
                    q("*Είναι τάχα άρρωστος* quiere decir…", "dice que está enfermo, pero no le creo", ["dice que está enfermo, pero no le creo", "está muy enfermo", "se enfermó de golpe"]),
                ],
            },
            {
                "h": "Άραγε, μήπως, δα: preguntarse, sospechar, insistir",
                "r": "**άραγε** es la pregunta que te hacés a vos mismo, en voz alta, sin esperar respuesta: «me pregunto si…», «¿será que…?». *Θα έρθει άραγε;* (¿vendrá?), *Πού είναι άραγε τα κλειδιά μου;* Se pone donde quieras dentro de la pregunta. Va bien con **τι να** + verbo, la forma de «¿qué será…?»: *Τι να κάνει άραγε η Ελένη;* (¿qué será de Eleni?). **μήπως** (semana 24) sospecha o pide con cuidado: «¿no será que…?», «¿por casualidad…?». *Μήπως είναι άρρωστος;* (¿no estará enfermo?), *Μήπως έχετε ψιλά;* (¿no tendrá cambio?). Con *να* propone: *Μήπως να πάρουμε ταξί;* (¿y si tomamos un taxi?). **δα** refuerza la palabra que tiene adelante: *Όχι δα!* (¡no me digas!, ¡eso sí que no!), *τόσο δα* (así de chiquito, con el gesto de la mano), *τώρα δα* (justo ahora).",
                "table": {"head": ["Partícula", "Qué hace", "Ejemplo"], "rows": [
                    ["άραγε", "me pregunto si…", "Θα βρέξει άραγε αύριο;"],
                    ["τι να … άραγε", "¿qué será…?", "Τι να κάνει άραγε ο Πέτρος;"],
                    ["μήπως", "¿no será que…?, ¿por casualidad…?", "Μήπως ξέρετε πού είναι ο σταθμός;"],
                    ["μήπως να", "¿y si…?", "Μήπως να φύγουμε;"],
                    ["όχι δα", "¡no me digas!, ¡eso no!", "Όχι δα! Πάλι;"],
                    ["τόσο δα", "así de chiquito", "Ήταν ένα τόσο δα σκυλάκι."],
                    ["τώρα δα", "justo ahora", "Τώρα δα έφυγε."],
                ]},
                "ex": [
                    ["Θα έρθει *άραγε* η Μαρία;", "¿Vendrá María? (me pregunto)"],
                    ["Τι να κάνει *άραγε* ο Πέτρος στη Γερμανία;", "¿Qué será de Petros en Alemania?"],
                    ["*Μήπως* ξέρετε πού είναι ο σταθμός;", "¿Usted sabe, por casualidad, dónde está la estación?"],
                    ["*Μήπως* να πάρουμε ταξί; Είναι αργά.", "¿Y si tomamos un taxi? Es tarde."],
                    ["— Έχασα πάλι τα κλειδιά. — Όχι *δα*!", "— Perdí otra vez las llaves. — ¡No me digas!"],
                ],
                "warn": "*άραγε* es para preguntarte a vos: no sirve para pedirle algo a otro con cortesía. «¿Tiene hora, por casualidad?» es *Μήπως έχετε ώρα;*, no *Άραγε έχετε ώρα;*. Y *μήπως* suele abrir la pregunta (*Μήπως ξέρετε…;*), aunque también va después del verbo: *Ξέρετε μήπως…;*",
                "tip": "*μήπως* es *μη* + *πως*, «no sea que de algún modo»: por eso sirve para sospechar (*μήπως είναι άρρωστος;*) y para pedir sin imponer. Es el mismo *μη* de *μην το κάνεις*.",
                "q": [
                    q("«¿No tendrá cambio, por casualidad?» es…", "Μήπως έχετε ψιλά;", ["Μήπως έχετε ψιλά;", "Άραγε έχετε ψιλά;", "Τάχα έχετε ψιλά;"]),
                    q("«¿Vendrá Eleni? (me pregunto)» es…", "Θα έρθει άραγε η Ελένη;", ["Θα έρθει άραγε η Ελένη;", "Θα έρθει καν η Ελένη;", "Θα έρθει μάλιστα η Ελένη;"]),
                    q("*Όχι δα!* es…", "¡no me digas!", ["¡no me digas!", "no, todavía no", "no, gracias"]),
                ],
            },
            {
                "h": "Ρε, βρε, μωρέ: el «che» griego",
                "r": "Como el «che» rioplatense, estas palabras llaman al otro o le dan color a lo que decís, y marcan **confianza**. Van con el vocativo del nombre: *ρε Νίκο, βρε Μαρία*. **ρε** es la más común y la más cruda: entre amigos y entre jóvenes es normalísima (*Ρε Νίκο, έλα!*), con enojo suena fuerte (*Σταμάτα, ρε!*), y a un desconocido o a una persona mayor le suena grosera. **βρε** es más suave y más de los mayores; lleva cariño o reproche: *Βρε παιδί μου, τι έκανες;* **μωρέ** también es cariñosa, y sirve para quitarle peso a algo o para insistir: *Άσε, μωρέ!* (dejá, no importa), *Ναι, μωρέ!* (¡que sí!), *Καλά, μωρέ* (está bien, che).",
                "table": {"head": ["Partícula", "Registro", "Ejemplo"], "rows": [
                    ["ρε", "muy coloquial; solo con confianza", "Ρε Κώστα, πού είσαι;"],
                    ["βρε", "coloquial, suave; cariño o reproche", "Βρε Μαρία, γιατί δεν μου το είπες;"],
                    ["μωρέ", "coloquial, cariñoso; quita peso", "Άσε, μωρέ, δεν πειράζει."],
                    ["(nada)", "con desconocidos", "Κύριε, μήπως έχετε ώρα;"],
                ]},
                "ex": [
                    ["*Ρε* Νίκο, έλα να δεις!", "¡Che, Nikos, vení a ver!"],
                    ["*Βρε* παιδί μου, πάλι άργησες;", "¡Pero, querido! ¿Llegaste tarde otra vez?"],
                    ["Άσε, *μωρέ*, δεν πειράζει.", "Dejá, che, no importa."],
                    ["— Είσαι σίγουρος; — Ναι, *μωρέ*!", "— ¿Estás seguro? — ¡Que sí!"],
                ],
                "warn": "El «che» lo usás con cualquiera; *ρε* no. A la señora del quiosco, al empleado de la oficina o a tu jefe no se les dice *ρε*: con desconocidos va *κύριε / κυρία*, o nada. *ρε* no es una mala palabra, pero dicha a quien no corresponde suena a falta de respeto.",
                "tip": "Las tres son la misma palabra: *μωρέ* viene del griego antiguo *μωρός*, «tonto», y se fue gastando en *βρε* y *ρε*. De *μωρός* sale el título del *Elogio de la locura* de Erasmo, *Μωρίας Εγκώμιον*. Llamar a un amigo «tonto» con cariño: lo mismo que hace el castellano con «boludo».",
                "q": [
                    q("¿A quién le podés decir *ρε* sin problema?", "a un amigo de tu edad", ["a un amigo de tu edad", "a una señora que no conocés", "a tu jefe en una reunión"]),
                    q("«Dejá, che, no importa» es…", "Άσε, μωρέ, δεν πειράζει.", ["Άσε, μωρέ, δεν πειράζει.", "Άσε, μάλιστα, δεν πειράζει.", "Άσε, καν, δεν πειράζει."]),
                ],
            },
            {
                "h": "Άντε, αμάν, μπα, σιγά μην: apurar, quejarse y decir que no",
                "r": "**άντε** es «dale, vamos»: apura o anima (*Άντε, πάμε! Άντε, φάε!*). También despide, a veces de mala manera: *Άντε γεια!* (¡chau, andate!), y con *να* es «a ver…»: *Άντε να δούμε* (a ver qué pasa). **αμάν** es «¡ay, por favor!», la impaciencia: *Αμάν πια!* (¡basta ya!), *Αμάν, ρε Νίκο!* **μπα** es un no blando, «qué va, no creo»: *— Θα βρέξει; — Μπα, δεν νομίζω.* Y **σιγά μην** + verbo, **sin να**, es el «ni ahí» irónico: niega algo diciendo que es ridículo pensarlo. Para el futuro va con la forma de *να* (*Σιγά μην έρθει!*, ni ahí que viene); para el pasado, con el pasado (*Σιγά μην το ήξερε!*, ¡qué lo iba a saber!).",
                "table": {"head": ["Partícula", "Qué hace", "Ejemplo"], "rows": [
                    ["άντε", "dale, vamos; andá", "Άντε, πάμε, είναι αργά!"],
                    ["άντε να", "a ver…", "Άντε να δούμε τι θα γίνει."],
                    ["αμάν", "¡ay, por favor!, ¡basta!", "Αμάν πια με αυτή τη ζέστη!"],
                    ["μπα", "qué va, no creo", "— Θα έρθει; — Μπα."],
                    ["σιγά μην", "ni ahí, ni loco", "Σιγά μην σε πιστέψω!"],
                ]},
                "ex": [
                    ["*Άντε*, φάε, θα κρυώσει το φαγητό!", "¡Dale, comé, que se enfría la comida!"],
                    ["*Αμάν* πια! Σταμάτα!", "¡Ay, basta ya! ¡Pará!"],
                    ["— Θα έρθει ο Κώστας; — *Μπα*, δεν νομίζω.", "— ¿Va a venir Kostas? — Qué va, no creo."],
                    ["*Σιγά μην* έρθει στην ώρα του!", "¡Ni ahí que llega a horario!"],
                    ["*Σιγά μην* το ήξερε!", "¡Qué lo iba a saber!"],
                ],
                "warn": "*σιγά μην* no tiene nada de «despacio»: es un no irónico y fuerte. Y no lleva *να*: *Σιγά μην έρθει*, no *Σιγά μην να έρθει*. Tampoco confundas *μπα* con el «bah» castellano, que desprecia: *μπα* es simplemente «no creo».",
                "tip": "*άντε* y *αμάν* vienen del turco (*haydi*, *aman*), como muchas palabras de la charla griega: cuatro siglos de convivencia. *αμάν* lo vas a oír también en las canciones: el *αμανές* es un canto lento de lamento, que repite «αμάν, αμάν».",
                "q": [
                    q("«¡Ni ahí que viene!» es…", "Σιγά μην έρθει!", ["Σιγά μην έρθει!", "Σιγά μην να έρθει!", "Άντε μην έρθει!"]),
                    q("— Θα βρέξει; — ___, δεν νομίζω.", "Μπα", ["Μπα", "Άντε", "Αμάν"]),
                ],
            },
            {
                "h": "Που λες, τέλος πάντων: contar y ordenar la charla",
                "r": "Para contar algo, el griego mete **που λες** en el medio del relato, como nuestro «resulta que», «te cuento»: *Πάω, που λες, στο μαγαζί και τι βλέπω;* No es una pregunta ni un relativo: es una forma de mantener al otro escuchando. **ας πούμε** es «digamos», «por ejemplo»: *Έλα αύριο, στις πέντε ας πούμε.* **τέλος πάντων** es «en fin»: cierra un tema o vuelve al principal. **έτσι κι αλλιώς** es «de todos modos». **τι να σου πω** es «qué querés que te diga», cuando no sabés o no te convence. **δε μου λες** abre una pregunta: «decime una cosa». Y **έλα ντε** es «¡eso digo yo!», «¡ahí está la cuestión!», cuando el otro pregunta lo mismo que te preguntás vos.",
                "table": {"head": ["Expresión", "Castellano", "Ejemplo"], "rows": [
                    ["που λες", "resulta que, te cuento", "Χθες, που λες, βρήκα τον Νίκο στο λεωφορείο."],
                    ["ας πούμε", "digamos, por ejemplo", "Ας βρεθούμε στις έξι, ας πούμε."],
                    ["τέλος πάντων", "en fin", "Τέλος πάντων, ας αλλάξουμε θέμα."],
                    ["έτσι κι αλλιώς", "de todos modos", "Έτσι κι αλλιώς, δεν είχα χρόνο."],
                    ["τι να σου πω", "qué querés que te diga", "Τι να σου πω, δεν ξέρω."],
                    ["δε μου λες", "decime una cosa", "Δε μου λες, πού μένεις τώρα;"],
                    ["έλα ντε", "¡eso digo yo!", "— Γιατί δεν μας το είπε; — Έλα ντε!"],
                ]},
                "ex": [
                    ["Πάω, *που λες*, στο μαγαζί και τι βλέπω; Κλειστό!", "Resulta que voy al negocio y ¿qué veo? ¡Cerrado!"],
                    ["*Τέλος πάντων*, δεν πειράζει.", "En fin, no importa."],
                    ["Δεν πειράζει, *έτσι κι αλλιώς* δεν είχα χρόνο.", "No importa, de todos modos no tenía tiempo."],
                    ["— Σου άρεσε η ταινία; — *Τι να σου πω*… Ήταν λίγο βαρετή.", "— ¿Te gustó la película? — Qué querés que te diga… Era medio aburrida."],
                    ["*Δε μου λες*, πού είναι η στάση;", "Decime una cosa, ¿dónde está la parada?"],
                ],
                "warn": "*δε μου λες* no es «no me decís»: es una pregunta que abre otra, «decime una cosa». Y *τέλος πάντων* no es «al final de todo» (eso es *στο τέλος*): es «en fin», para cortar. Ojo también con *που λες* y *πού*: el *που* de *που λες* va sin acento, el *πού* que pregunta «dónde» lo lleva.",
                "tip": "*πάντων* es un genitivo antiguo de *πας*, «todo»: *τέλος πάντων* es «el fin de todas las cosas». Es el mismo «pan-» de «panorama» y «pandemia» (todo el pueblo), y el *τέλος* de «teleología».",
                "q": [
                    q("«En fin, cambiemos de tema» es…", "Τέλος πάντων, ας αλλάξουμε θέμα.", ["Τέλος πάντων, ας αλλάξουμε θέμα.", "Στο τέλος, ας αλλάξουμε θέμα.", "Που λες, ας αλλάξουμε θέμα."]),
                    q("*Δε μου λες, πού μένεις;* quiere decir…", "Decime una cosa, ¿dónde vivís?", ["Decime una cosa, ¿dónde vivís?", "No me decís dónde vivís.", "Resulta que vivís acá."]),
                ],
            },
            {
                "h": "Ναι, καλά: la melodía de la pregunta y de la ironía",
                "r": "En griego, como en castellano, una pregunta de sí o no puede tener las mismas palabras que una afirmación: *Ήρθε ο Νίκος.* / *Ήρθε ο Νίκος;* Lo que cambia es **ο τόνος** de la voz: en la pregunta, la voz sube hacia el final y, si después de la sílaba acentuada queda alguna, vuelve a bajar un poco. Con *πού, τι, πότε* adelante, la voz baja al final, como en castellano. La **ειρωνεία** (la ironía) tampoco tiene palabra que la marque: es decir lo contrario con otro tono. *Μπράβο σου!* puede felicitar o retar; *Ωραία!* puede ser «¡qué lindo!» o «¡qué macana!»; *Ναι, καλά!* casi siempre es «sí, claro… no te creo»; *Σιγά!* es «¡qué tanto!, no exageres». Para hablar de esto: **κοροϊδεύω** (burlarse, tomar el pelo), **πειράζω** (molestar; cargar a alguien: *Σε πειράζω!*, ¡te estoy cargando!), **το ύφος** (el tono, el estilo; *με ύφος*, con aires de superioridad).",
                "table": {"head": ["Frase", "En serio", "Con ironía"], "rows": [
                    ["Μπράβο σου!", "¡Muy bien!", "¡Bien hecho, eh! (lo arruinaste)"],
                    ["Ωραία!", "¡Qué lindo!", "¡Genial! (qué macana)"],
                    ["Ναι, καλά.", "—", "Sí, claro… (no te creo)"],
                    ["Σιγά!", "¡Despacio!", "¡Qué tanto! No exageres."],
                    ["Μάλιστα…", "Sí, señor.", "Ajá… mirá vos."],
                ]},
                "ex": [
                    ["— Θα διαβάσω όλο το βράδυ. — *Ναι, καλά!*", "— Voy a estudiar toda la noche. — ¡Sí, claro!"],
                    ["Έσπασες και το δεύτερο ποτήρι; *Μπράβο σου!*", "¿Rompiste también el segundo vaso? ¡Bien hecho, eh!"],
                    ["Μη θυμώνεις, σε *πειράζω*!", "No te enojes, ¡te estoy cargando!"],
                    ["Μη με *κοροϊδεύεις*, μιλάω σοβαρά.", "No me tomes el pelo, hablo en serio."],
                    ["Μου μίλησε με *ύφος*, σαν να ήταν ο διευθυντής.", "Me habló con aires, como si fuera el director."],
                ],
                "warn": "En la ironía griega no hay palabra que te avise: el tono hace todo, y *Ναι, καλά* casi nunca es «sí, bien». Y *πειράζω* es «molestar» o «cargar» a alguien; *με πειράζει* es «me molesta» y *δεν πειράζει*, que ya conocés, «no importa».",
                "tip": "*η ειρωνεία* es la «ironía» del castellano: en griego antiguo era el «hacerse el que no sabe» de Sócrates, que preguntaba como un ignorante para dejar en evidencia al que creía saber. Y *ο τόνος* es el «tono» de la voz y también el acento escrito: el mismo de «tónico» y «barítono».",
                "q": [
                    q("*Ναι, καλά!* casi siempre quiere decir…", "sí, claro… no te creo", ["sí, claro… no te creo", "sí, está muy bien", "sí, despacio"]),
                    q("«¡Te estoy cargando!» es…", "Σε πειράζω!", ["Σε πειράζω!", "Με πειράζει!", "Δεν πειράζει!"]),
                ],
            },
        ],
    },
    "vocab": [
        ["μα", "pero; ¡pero…!", "Μα τι λες; Ο Νίκος δεν είναι εδώ."],
        ["δα", "enfático (así de chiquito; ¡no me digas!)", "Όχι δα! Πάλι έχασες τα κλειδιά σου;"],
        ["άραγε", "¿será que…?, me pregunto si", "Τι ώρα θα έρθει άραγε η Μαρία;"],
        ["ρε", "che (coloquial y de confianza)", "Ρε Κώστα, έλα να φάμε!"],
        ["βρε", "che (más suave)", "Βρε παιδί μου, γιατί δεν μου τηλεφώνησες;"],
        ["μωρέ", "che, mirá", "Άσε, μωρέ, δεν πειράζει."],
        ["άντε", "dale; andá", "Άντε, πάμε, θα χάσουμε το λεωφορείο!"],
        ["αμάν", "¡ay, por favor!", "Αμάν πια με αυτή τη ζέστη!"],
        ["μπα", "qué va, no creo", "— Θα βρέξει σήμερα; — Μπα, δεν νομίζω."],
        ["τέλος πάντων", "en fin", "Τέλος πάντων, ας μιλήσουμε για κάτι άλλο."],
        ["έτσι κι αλλιώς", "de todos modos", "Έλα αύριο· έτσι κι αλλιώς, σήμερα δεν είμαι σπίτι."],
        ["μάλιστα", "sí, señor; incluso", "— Είστε η κυρία Παπαδοπούλου; — Μάλιστα."],
        ["καν", "siquiera", "Δεν με κοίταξε καν."],
        ["τάχα", "supuestamente, como si", "Έκανε τάχα πως δεν με άκουσε."],
        ["ας πούμε", "digamos", "Ας βρεθούμε το απόγευμα, στις έξι ας πούμε."],
        ["που λες", "resulta que, te cuento", "Πάω, που λες, στο γραφείο και βρίσκω την πόρτα κλειστή."],
        ["σιγά μην", "ni ahí, ni loco", "Σιγά μην έρθει στην ώρα του ο Πέτρος!"],
        ["έλα ντε", "eso digo yo", "— Γιατί δεν μας ρώτησε; — Έλα ντε!"],
        ["τι να σου πω", "qué querés que te diga", "Τι να σου πω, δεν ξέρω αν είναι καλή ιδέα."],
        ["δε μου λες", "decime una cosa", "Δε μου λες, πού είναι η στάση του λεωφορείου;"],
        ["η ειρωνεία", "la ironía", "Το κατάλαβα από την ειρωνεία στη φωνή του."],
        ["το αστείο", "el chiste", "Μας είπε ένα πολύ καλό αστείο."],
        ["αστείος", "gracioso", "Ο Δημήτρης είναι πολύ αστείος άνθρωπος."],
        ["κοροϊδεύω", "burlarse de, tomar el pelo", "Μη με κοροϊδεύεις, μιλάω σοβαρά."],
        ["πειράζω", "molestar; cargar a alguien", "Μην πειράζεις τον αδελφό σου!"],
        ["το ύφος", "el tono; el estilo", "Μου μίλησε με ύφος, σαν να ήταν ο διευθυντής."],
        ["ο τόνος", "el tono; el acento", "Δεν μου άρεσε ο τόνος της φωνής του."],
        ["ο εμφύλιος", "la guerra civil", "Ο Εμφύλιος κράτησε από το 1946 μέχρι το 1949."],
        ["ο κομμουνιστής", "el comunista", "Ο παππούς μου ήταν κομμουνιστής και πέρασε χρόνια στη φυλακή."],
        ["αριστερός", "de izquierda; izquierdo", "Γράφω με το αριστερό χέρι."],
        ["δεξιός", "de derecha; derecho", "Το δεξιό κόμμα κέρδισε τις εκλογές."],
        ["η ιδεολογία", "la ideología", "Για πολλούς ο πόλεμος δεν ήταν θέμα ιδεολογίας."],
        ["η δίωξη", "la persecución", "Μετά τον πόλεμο άρχισαν οι διώξεις των αριστερών."],
        ["ο εξόριστος", "el desterrado", "Οι εξόριστοι έμεναν σε ένα μικρό νησί χωρίς νερό."],
        ["ο τόπος", "el lugar; la tierra de uno", "Πολλοί πρόσφυγες δεν ξαναείδαν ποτέ τον τόπο τους."],
        ["το ξερονήσι", "la isla árida (de destierro)", "Τον έστειλαν σε ένα ξερονήσι του Αιγαίου."],
        ["ο ηττημένος", "el vencido", "Οι ηττημένοι έφυγαν από τη χώρα."],
        ["ο νικητής", "el vencedor", "Την ιστορία τη γράφουν οι νικητές."],
        ["η σύγκρουση", "el choque, el conflicto", "Η σύγκρουση άρχισε το 1946."],
        ["η βία", "la violencia", "Η βία δεν λύνει κανένα πρόβλημα."],
        ["η εκδίκηση", "la venganza", "Μετά τον πόλεμο πολλοί ήθελαν εκδίκηση."],
        ["το μίσος", "el odio", "Το μίσος χώρισε οικογένειες."],
        ["η συμφιλίωση", "la reconciliación", "Η συμφιλίωση άργησε πολλά χρόνια."],
        ["το τραύμα", "la herida; el trauma", "Ο Εμφύλιος άφησε ένα βαθύ τραύμα."],
        ["η σιωπή", "el silencio", "Για χρόνια υπήρχε σιωπή για τον πόλεμο."],
        ["η αμνηστία", "la amnistía", "Η κυβέρνηση έδωσε αμνηστία στους πολιτικούς κρατούμενους."],
        ["διχάζω", "dividir", "Το θέμα δίχασε την οικογένεια."],
        ["η γενιά", "la generación", "Η γενιά των παππούδων μας έζησε τον πόλεμο."],
        ["η παράταξη", "el bando, la facción", "Τα δύο αδέλφια πολέμησαν σε διαφορετικές παρατάξεις."],
        ["η επέμβαση", "la intervención", "Η αμερικανική επέμβαση άλλαξε την πορεία του πολέμου."],
    ],
    "items": [
        # parte 0 — μα, μάλιστα, καν, τάχα, άραγε, μήπως, δα (1-18)
        ch(0, "Elegí: «¡Pero qué decís! No es verdad».", "___ τι λες; Δεν είναι αλήθεια!", "Μα", ["Μα", "Μάλιστα", "Καν"],
           "Para protestar al principio de la frase, el «¡pero…!» castellano es *μα*. *Μάλιστα* es «sí, señor» o «incluso»; *καν*, «siquiera»."),
        ch(0, "Elegí: «Vino a la fiesta, y encima con su mujer».", "Ήρθε στο πάρτι, και ___ με τη γυναίκα του.", "μάλιστα", ["μάλιστα", "μα", "καν"],
           "«Y encima, incluso» es *και μάλιστα*. *μα* opone o protesta; *καν* va con negación («ni siquiera»)."),
        ch(0, "¿Qué contesta?", "— Ο κύριος Παπαδόπουλος; — Μάλιστα.", "Sí, soy yo (con respeto).", ["Sí, soy yo (con respeto).", "Es más, soy el señor.", "No, no soy yo (molesto)."],
           "Como respuesta sola, *μάλιστα* es un «sí» formal: el del empleado, el mozo o el que atiende el teléfono."),
        li(0, "μάλιστα", ["μάλιστα", "μάλλον", "μαλλιά"],
           "*μάλιστα*: sí, señor; incluso. *μάλλον* es «probablemente» y *τα μαλλιά*, el pelo: escuchá el final, -ιστα."),
        ch(0, "Elegí: «Ni siquiera me miró».", "Δεν με κοίταξε ___.", "καν", ["καν", "τάχα", "μάλιστα"],
           "«Ni siquiera» es *δεν … καν*: el *δεν* delante del verbo y el *καν* atrás. *τάχα* es «supuestamente»."),
        ch(0, "¿Qué significa?", "Είναι τάχα άρρωστος, αλλά τον είδα στην παραλία.", "Supuestamente está enfermo, pero lo vi en la playa.", ["Supuestamente está enfermo, pero lo vi en la playa.", "Está muy enfermo, pero lo vi en la playa.", "Se enfermó de golpe, pero lo vi en la playa."],
           "*τάχα* marca que no le creés: «supuestamente». Ya no tiene nada de «rápido», aunque venga de *ταχύς*."),
        ch(0, "Elegí: «¿No tendrá cambio, por casualidad?».", "___ έχετε ψιλά;", "Μήπως", ["Μήπως", "Άραγε", "Τάχα"],
           "Para pedir con cuidado, *μήπως*: «¿por casualidad…?». *άραγε* es la pregunta que te hacés a vos mismo, no a otro."),
        ch(0, "Elegí: «¿Vendrá Eleni? (me pregunto)».", "Θα έρθει ___ η Ελένη;", "άραγε", ["άραγε", "καν", "δα"],
           "*άραγε*: «me pregunto si…». *καν* («siquiera») no expresa el «me pregunto» y *δα* refuerza otra palabra (*όχι δα, τώρα δα*)."),
        ch(0, "Elegí: «¡No me digas! ¿Otra vez?».", "— Ο Νίκος έχασε πάλι τα κλειδιά του. — Όχι ___! Πάλι;", "δα", ["δα", "καν", "άραγε"],
           "*Όχι δα!* es «¡no me digas!», «¡eso sí que no!». *δα* refuerza el *όχι*."),
        cz(0, PART + " «Llegó, y encima temprano».", "Ήρθε, και ___ νωρίς.", "μάλιστα",
           note="«Y encima, incluso» es *και μάλιστα*. No es «más»: «más» es *περισσότερο*."),
        cz(0, PART + " «Ni siquiera llamó».", "Δεν τηλεφώνησε ___.", "καν",
           note="*δεν … καν*: la negación delante del verbo y *καν* detrás. El castellano lo junta todo adelante («ni siquiera llamó»); el griego no."),
        cz(0, PART + " «Hizo como que no me vio».", "Έκανε ___ πως δεν με είδε.", "τάχα", ["τάχατε"],
           note="*κάνω τάχα πως* es «hacer como que»: *τάχα* marca que es mentira. También se dice *τάχατε*."),
        cz(0, PART + " «Justo ahora se fue».", "— Πού είναι η Μαρία; — Τώρα ___ έφυγε.", "δα",
           note="*τώρα δα* es «justo ahora», «recién»: *δα* refuerza la palabra que tiene adelante, como en *όχι δα* y *τόσο δα*."),
        tr(0, "¡Pero claro! Vení cuando quieras.", "Μα φυσικά! Έλα όταν θέλεις.",
           ["Μα φυσικά, έλα όταν θέλεις.", "Μα βέβαια! Έλα όταν θέλεις.", "Μα βέβαια, έλα όταν θέλεις.", "Μα φυσικά! Έλα όποτε θέλεις.", "Μα φυσικά, έλα όποτε θέλεις.", "Μα βέβαια! Έλα όποτε θέλεις.", "Μα βέβαια, έλα όποτε θέλεις."],
           "El «¡pero…!» de sorpresa al principio de la frase es *μα*: *Μα φυσικά!* «Vení» a uno solo, *έλα*."),
        tr(0, "Ni siquiera sabe dónde vivo.", "Δεν ξέρει καν πού μένω.",
           ["Ούτε καν ξέρει πού μένω.", "Δεν ξέρει ούτε καν πού μένω.", "Δεν ξέρει καν πού ζω.", "Ούτε καν ξέρει πού ζω."],
           "«Ni siquiera» es *δεν … καν* o *ούτε καν*. Y *πού* (dónde) lleva acento."),
        ty(0, "Convertí la frase en una pregunta que te hacés a vos mismo, con άραγε.", "Θα βρέξει αύριο.", "Θα βρέξει άραγε αύριο;",
           ["Άραγε θα βρέξει αύριο;", "Θα βρέξει αύριο άραγε;"],
           "*άραγε* entra en cualquier lugar de la pregunta, y la pregunta termina en «;». Es «me pregunto si lloverá mañana»."),
        fx(0, "Άραγε έχετε ώρα, κύριε;", "Άραγε", "Μήπως", "particula",
           "Para preguntarle algo a otro con cortesía, *μήπως*: «¿por casualidad…?». *άραγε* es para preguntarte a vos mismo."),
        di(0, "Μήπως ξέρετε πού είναι ο σταθμός;",
           note="*μήπως* con ή; *ξέρετε* con έ; *πού* (dónde) con acento; *σταθμός* con θ y ό."),
        # parte 1 — ρε, βρε, μωρέ, άντε, αμάν, μπα, σιγά μην (19-34)
        ch(1, "¿A quién le podés decir esto sin problema?", "Ρε, έλα εδώ!", "a un amigo de tu edad", ["a un amigo de tu edad", "a una señora que no conocés", "a tu jefe en una reunión"],
           "*ρε* es el «che» de mucha confianza. Con un desconocido o con un superior suena grosero: ahí va *κύριε / κυρία*, o nada."),
        ch(1, "Elegí: «Dejá, che, no importa».", "Άσε, ___, δεν πειράζει.", "μωρέ", ["μωρέ", "μάλιστα", "καν"],
           "*Άσε, μωρέ* le quita peso a algo: «dejá, no importa». *μάλιστα* sería «sí, señor» y *καν*, «siquiera»."),
        ch(1, "Elegí: una abuela reta con cariño a su nieto.", "___ παιδί μου, τι έκανες;", "Βρε", ["Βρε", "Μπα", "Καν"],
           "*βρε* es el «che» suave de los mayores, con cariño o reproche: *βρε παιδί μου*. *μπα* es «qué va» y *καν*, «siquiera»."),
        li(1, "μωρέ", ["μωρέ", "μωρό", "μόνο"],
           "*μωρέ*: che (cariñoso), con el acento al final. *το μωρό* es el bebé, con el acento también al final pero terminado en -ό."),
        ch(1, "Elegí: «— ¿Va a llover? — Qué va, no creo».", "— Θα βρέξει; — ___, δεν νομίζω.", "Μπα", ["Μπα", "Άντε", "Αμάν"],
           "*μπα* es un no blando: «qué va». *άντε* apura («dale») y *αμάν* se queja («¡ay, por favor!»)."),
        ch(1, "Elegí: «¡Dale, vamos, que es tarde!».", "___, πάμε, είναι αργά!", "Άντε", ["Άντε", "Μπα", "Μάλιστα"],
           "Para apurar o animar, *άντε*: «dale, vamos». *μπα* dice que no y *μάλιστα* es un «sí» formal."),
        ch(1, "¿Qué significa?", "Σιγά μην έρθει!", "¡Ni ahí que viene!", ["¡Ni ahí que viene!", "Que venga despacio.", "Ojalá venga."],
           "*σιγά μην* + verbo es un no irónico, «ni ahí». No tiene nada de «despacio», aunque *σιγά* solo lo sea."),
        cz(1, PART + " «¡Dale, comé, que se enfría la comida!».", "___, φάε, θα κρυώσει το φαγητό!", "Άντε", ["άντε"],
           note="*άντε* apura y anima: «dale». Con mayúscula, porque abre la frase."),
        cz(1, PART + " «¡Ni loco te creo!».", "Σιγά ___ σε πιστέψω!", "μην",
           note="*σιγά μην* + verbo, sin *να*: «ni ahí». Delante de σ valen *μην* y *μη*."),
        cz(1, "Completá con la partícula más común entre amigos jóvenes: «¡Che, Nikos! ¿Venís?».", "___ Νίκο, έρχεσαι;", "Ρε", ["ρε", "Βρε", "βρε"],
           note="*ρε* es el «che» de todos los días entre amigos: *ρε Νίκο*, con el nombre en vocativo. *βρε* también vale, más suave."),
        tr(1, "¡Ni ahí que viene!", "Σιγά μην έρθει!", ["Σιγά μην έρθει.", "Σιγά μην έρθει αυτός!", "Σιγά μην έρθει αυτή!"],
           "«Ni ahí» es *σιγά μην* + la forma de *να* del verbo (*έρθει*), pero sin *να*. *μην* conserva la ν delante de vocal."),
        tr(1, "Dejá, che, no importa.", "Άσε, μωρέ, δεν πειράζει.", ["Άσε, ρε, δεν πειράζει.", "Άσε, βρε, δεν πειράζει."],
           "*Άσε, μωρέ* es el «dejá, che» que le quita peso a algo. «No importa» es *δεν πειράζει*, que ya conocés."),
        ty(1, "Contestá que no creés, con μπα: «— Θα έρθει ο Πέτρος;».", "— Θα έρθει ο Πέτρος; — …", "Μπα, δεν νομίζω.",
           ["Μπα, δεν θα έρθει.", "Μπα.", "Μπα, δεν το νομίζω."],
           "*μπα* es «qué va, no creo»; lo más natural es seguir con *δεν νομίζω*."),
        fx(1, "Σιγά μην να έρθει ο Πέτρος.", "να", None, "particula",
           "*σιγά μην* va con el verbo directamente, sin *να*: *Σιγά μην έρθει*. El *μην* ya cumple ese lugar."),
        fx(1, "Συγγνώμη ρε κύριε, μήπως έχετε ώρα;", "ρε", None, "registro",
           "A un desconocido no se le dice *ρε*: suena grosero. Con *κύριε* y *μήπως* la pregunta ya es cortés."),
        di(1, "Αμάν πια, ρε Νίκο! Άντε, πάμε!",
           note="*αμάν* con el acento al final; *πια* sin acento (una sílaba); *άντε* con ά; *πάμε* con ά."),
        # parte 2 — που λες, τέλος πάντων…; la ironía (35-50)
        ch(2, "Elegí: «En fin, cambiemos de tema».", "___, ας αλλάξουμε θέμα.", "Τέλος πάντων", ["Τέλος πάντων", "Στο τέλος", "Που λες"],
           "«En fin», para cortar un tema, es *τέλος πάντων*. *στο τέλος* es «al final» y *που λες*, «resulta que», para contar."),
        ch(2, "Elegí: «Decime una cosa, ¿dónde vivís ahora?».", "___, πού μένεις τώρα;", "Δε μου λες", ["Δε μου λες", "Που λες", "Τι να σου πω"],
           "*δε μου λες* abre una pregunta: «decime una cosa». *που λες* es para contar y *τι να σου πω*, «qué querés que te diga»."),
        ch(2, "Elegí: «— ¿Por qué no nos dijo nada? — ¡Eso digo yo!».", "— Γιατί δεν μας είπε τίποτα; — ___!", "Έλα ντε", ["Έλα ντε", "Ας πούμε", "Τέλος πάντων"],
           "*Έλα ντε!* es «¡eso digo yo!»: el otro pregunta lo mismo que te preguntás vos. *ας πούμε* es «digamos»."),
        ch(2, "¿Qué quiere decir?", "— Θα διαβάσω όλο το βράδυ. — Ναι, καλά!", "Sí, claro… no te creo.", ["Sí, claro… no te creo.", "Sí, está muy bien.", "Sí, pero despacio."],
           "*Ναι, καλά* casi siempre es irónico: «sí, claro…». La ironía no la marca ninguna palabra, la marca el tono."),
        li(2, "ειρωνεία", ["ειρωνεία", "ειρήνη", "εργασία"],
           "*η ειρωνεία*: la ironía. *η ειρήνη* es la paz y *η εργασία*, el trabajo. Las tres empiezan casi igual: escuchá el -νεία."),
        cz(2, PART + " «Resulta que voy al negocio y ¿qué veo?».", "Πάω, ___ λες, στο μαγαζί και τι βλέπω;", "που",
           note="*που λες* es «resulta que, te cuento». Este *που* va sin acento: no es el *πού* que pregunta «dónde»."),
        cz(2, PART + " «Vení mañana, a las cinco, digamos».", "Έλα αύριο, στις πέντε ας ___.", "πούμε",
           note="*ας πούμε* es «digamos», «por ejemplo»: *ας* + la forma de *να* de *λέω* (*πούμε*)."),
        cz(2, PART + " «Qué querés que te diga… Era medio aburrida».", "— Σου άρεσε η ταινία; — Τι να σου ___… Ήταν λίγο βαρετή.", "πω",
           note="*τι να σου πω* es «qué querés que te diga»: *να* + *πω*, la forma de *λέω* para una vez."),
        cz(2, "Completá con κοροϊδεύω: «No me tomes el pelo, hablo en serio».", "Μη με ___! Μιλάω σοβαρά.", "κοροϊδεύεις", ["κοροϊδέψεις"],
           note="Con *μη* va la forma del presente para «no sigas haciéndolo»: *μη με κοροϊδεύεις*. Ojo con la diéresis: *-οϊ-*, para que no se lea *οι*."),
        cz(2, "Completá: «Me lo dijo con un tono irónico».", "Μου το είπε με ειρωνικό ___.", "τόνο", ["ύφος"],
           note="*ο τόνος* (el tono de la voz) va en acusativo después de *με*: *με ειρωνικό τόνο*. También vale *με ειρωνικό ύφος*."),
        tr(2, "En fin, no importa.", "Τέλος πάντων, δεν πειράζει.", [],
           "«En fin» es *τέλος πάντων*, no *στο τέλος* (al final). «No importa», *δεν πειράζει*."),
        tr(2, "De todos modos, no tengo tiempo.", "Έτσι κι αλλιώς, δεν έχω χρόνο.", ["Δεν έχω χρόνο έτσι κι αλλιώς.", "Δεν έχω χρόνο, έτσι κι αλλιώς."],
           "«De todos modos» es *έτσι κι αλλιώς*, con *κι* delante de vocal. Puede ir al principio o al final."),
        tr(2, "¡Te estoy cargando!", "Σε πειράζω!", ["Σε πειράζω.", "Σε πειράζω, ρε!", "Σε πειράζω, μωρέ!", "Σε κοροϊδεύω!", "Σε κοροϊδεύω."],
           "«Cargar a alguien» es *πειράζω*. El castellano usa el «estar + gerundio»; el griego, el presente solo: *σε πειράζω*."),
        ty(2, "Empezá la pregunta con «decime una cosa» (δε μου λες).", "Πού είναι η Ελένη;", "Δε μου λες, πού είναι η Ελένη;",
           note="*δε μου λες* va delante, separado por una coma, y la pregunta sigue igual. Delante de μ valen *δε* y *δεν*."),
        fx(2, "Δε μου λες, που είναι το μετρό;", "που", "πού", "tilde",
           "Acá se pregunta «dónde»: *πού*, con acento. Sin acento, *που* es el relativo o el de *που λες*."),
        di(2, "Τι να σου πω, δεν ξέρω τι να κάνω.",
           note="*τι* y *σου* sin acento (una sílaba); *ξέρω* con έ; *κάνω* con ά."),
    ],
    "lecturas": [
        {
            "emoji": "🕊️",
            "title": "Ο Εμφύλιος (1946-1949)",
            "tema": "historia",
            "grammar": "La pasiva en aoristo (κάηκαν, στάλθηκαν) y las palabras del conflicto",
            "text": """
Τον Οκτώβριο του 1944 οι Γερμανοί έφυγαν από την Αθήνα. Η ειρήνη όμως δεν ήρθε. Από τη μία πλευρά ήταν η κυβέρνηση, ο βασιλιάς και οι Βρετανοί· από την άλλη το ΕΑΜ, η μεγαλύτερη οργάνωση της Αντίστασης, που την έλεγχε το Κομμουνιστικό Κόμμα (ΚΚΕ). Τον Δεκέμβριο του 1944 οι δύο παρατάξεις πολέμησαν στους δρόμους της Αθήνας. Τον Φεβρουάριο του 1945 υπογράφτηκε μια συμφωνία στη Βάρκιζα και οι αντάρτες παρέδωσαν τα όπλα τους. Ακολούθησε όμως η λεγόμενη «λευκή τρομοκρατία»: χιλιάδες αριστεροί μπήκαν στη φυλακή ή σκοτώθηκαν από ένοπλες ομάδες της δεξιάς.

Τον Μάρτιο του 1946 έγιναν εκλογές χωρίς το ΚΚΕ, που αποφάσισε να μην πάρει μέρος. Την ίδια εποχή άρχισε ο πόλεμος στα βουνά. Οι κομμουνιστές οργάνωσαν τον Δημοκρατικό Στρατό Ελλάδας, με αρχηγό τον Μάρκο Βαφειάδη. Απέναντί του ήταν ο στρατός της κυβέρνησης, που τον βοηθούσαν πρώτα οι Βρετανοί και, από το 1947, οι Αμερικανοί: με το «Δόγμα Τρούμαν» οι Ηνωμένες Πολιτείες έστειλαν όπλα, χρήματα και συμβούλους. Ήταν μία από τις πρώτες συγκρούσεις του Ψυχρού Πολέμου. Τον Δεκέμβριο του 1947 το ΚΚΕ έγινε παράνομο.

Ο πόλεμος ήταν σκληρός και από τις δύο πλευρές. Χωριά κάηκαν, οικογένειες χωρίστηκαν, και συχνά αδέλφια πολεμούσαν σε διαφορετικές παρατάξεις. Χιλιάδες παιδιά από τα χωριά του βορρά στάλθηκαν στις χώρες του ανατολικού μπλοκ, και άλλα μαζεύτηκαν σε «παιδουπόλεις» της βασίλισσας Φρειδερίκης. Το 1948 ο Τίτο χάλασε τις σχέσεις του με τον Στάλιν, και το 1949 η Γιουγκοσλαβία έκλεισε τα σύνορα. Τον Αύγουστο του 1949, μετά τις τελευταίες μάχες στον Γράμμο και στο Βίτσι, όσοι αντάρτες έμειναν πέρασαν στην Αλβανία. Οι νεκροί ήταν δεκάδες χιλιάδες.

Οι ηττημένοι πλήρωσαν για πολλά χρόνια. Δεκάδες χιλιάδες έφυγαν ως πολιτικοί πρόσφυγες στη Σοβιετική Ένωση, στην Πολωνία, στην Ουγγαρία και σε άλλες χώρες· στην Τασκένδη ζούσαν ολόκληρες ελληνικές γειτονιές. Άλλοι στάλθηκαν εξόριστοι σε ξερονήσια: στη Μακρόνησο, απέναντι από το Λαύριο, στη Γυάρο, στον Άη Στράτη. Στη Μακρόνησο οι κρατούμενοι περνούσαν βασανιστήρια, ώσπου να υπογράψουν «δήλωση μετανοίας», ότι δηλαδή αφήνουν τον κομμουνισμό. Εκεί έζησε για ένα διάστημα και ο ποιητής Γιάννης Ρίτσος.

Για δεκαετίες ο Εμφύλιος ήταν ένα θέμα για το οποίο δεν μιλούσε κανείς. Το κράτος τον έλεγε επίσημα «συμμοριτοπόλεμο», πόλεμο εναντίον συμμοριών. Για μια δουλειά στο Δημόσιο χρειαζόσουν «πιστοποιητικό κοινωνικών φρονημάτων»: μια βεβαίωση της αστυνομίας ότι δεν ήσουν αριστερός. Μετά το 1974 το ΚΚΕ έγινε ξανά νόμιμο, και το 1982 πολλοί πολιτικοί πρόσφυγες μπόρεσαν να γυρίσουν. Το 1989 ένας νόμος ονόμασε επίσημα τη σύγκρουση «Εμφύλιο Πόλεμο», και τον ίδιο χρόνο κάηκαν εκατομμύρια φάκελοι της αστυνομίας με στοιχεία για πολίτες. Για κάποιους ήταν πράξη συμφιλίωσης· για άλλους, χάθηκαν πολύτιμες πηγές της ιστορίας. Το τραύμα πάντως κράτησε πολύ περισσότερο από τον πόλεμο.
""".strip(),
            "gloss": {
                "ακολούθησε": "siguió, vino después (de ακολουθώ)",
                "σκληρός": "duro, cruel",
                "βορρά": "del norte (de ο βορράς)",
                "ανατολικού": "oriental (το ανατολικό μπλοκ: el bloque soviético)",
                "νεκροί": "los muertos (de ο νεκρός)",
                "πράξη": "un acto, un gesto",
                "αντίστασης": "de la Resistencia (contra la ocupación)",
                "βάρκιζα": "Várkiza (pueblo costero cerca de Atenas)",
                "αντάρτες": "los guerrilleros (de ο αντάρτης)",
                "παρέδωσαν": "entregaron (de παραδίνω)",
                "λευκή": "blanca",
                "τρομοκρατία": "el terror (aquí, la represión)",
                "ένοπλες": "armadas",
                "δόγμα": "la doctrina",
                "ψυχρού": "Fría (ο Ψυχρός Πόλεμος: la Guerra Fría)",
                "παιδουπόλεις": "«ciudades de niños», internados (de η παιδούπολη)",
                "βασανιστήρια": "torturas (de το βασανιστήριο)",
                "ώσπου": "hasta que",
                "μετανοίας": "de arrepentimiento (de η μετάνοια)",
                "συμμοριτοπόλεμο": "«guerra contra bandidos»",
                "συμμοριών": "de bandas, de bandidos (de η συμμορία)",
                "φρονημάτων": "de ideas, de convicciones (de το φρόνημα)",
                "φάκελοι": "legajos, expedientes (de ο φάκελος)",
            },
            "questions": [
                ["Ποιοι βοήθησαν τον στρατό της κυβέρνησης από το 1947;", ["Οι Ηνωμένες Πολιτείες", "Η Γιουγκοσλαβία", "Η Σοβιετική Ένωση"], "Οι Ηνωμένες Πολιτείες"],
                ["Τι έπρεπε να υπογράψουν οι κρατούμενοι στη Μακρόνησο;", ["Μια δήλωση μετανοίας", "Ένα πιστοποιητικό κοινωνικών φρονημάτων", "Τη συμφωνία της Βάρκιζας"], "Μια δήλωση μετανοίας"],
                ["Τι έγινε το 1989;", ["Ένας νόμος ονόμασε τη σύγκρουση «Εμφύλιο Πόλεμο»", "Το ΚΚΕ έγινε παράνομο", "Οι αντάρτες πέρασαν στην Αλβανία"], "Ένας νόμος ονόμασε τη σύγκρουση «Εμφύλιο Πόλεμο»"],
            ],
            "vf": [
                ["Το ΚΚΕ πήρε μέρος στις εκλογές του Μαρτίου του 1946.", "λάθος"],
                ["Ο Γιάννης Ρίτσος έζησε για ένα διάστημα στη Μακρόνησο.", "σωστό"],
                ["Οι μάχες στον Γράμμο κράτησαν τρεις μήνες.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo pasivo (los que terminan en -ηκε o -ηκαν)",
                     "targets": ["υπογράφτηκε", "σκοτώθηκαν", "κάηκαν", "χωρίστηκαν", "στάλθηκαν", "μαζεύτηκαν", "χάθηκαν"]},
        },
        {
            "emoji": "☕",
            "title": "Κουβέντα στο καφενείο",
            "tema": "vida",
            "grammar": "Las partículas del discurso: μα, δα, άραγε, μήπως, τάχα, ρε, μωρέ, άντε, σιγά μην",
            "text": """
Σάββατο πρωί σε ένα καφενείο της Λάρισας. Ο Κώστας και ο Γιώργος, δύο συνταξιούχοι, παίζουν τάβλι, όπως κάθε εβδομάδα εδώ και τριάντα χρόνια. Ο Πέτρος, ο εγγονός του Κώστα, σπουδάζει γλωσσολογία και γράφει την κουβέντα τους για μια εργασία: θέλει να μετρήσει πόσες «μικρές λέξεις» λέμε όταν μιλάμε.

— Άντε, ρε Γιώργο, παίξε! Μία ώρα κοιτάς τα ζάρια.

— Σιγά, βρε Κώστα, σκέφτομαι. Δε μου λες, τον Μανώλη τον είδες καθόλου;

— Τον Μανώλη; Μπα. Ούτε καν τον άκουσα. Γιατί;

— Λένε ότι κέρδισε το λαχείο. Πενήντα χιλιάδες, μάλιστα!

— Ο Μανώλης; Σιγά μην κέρδισε! Δεν αγοράζει ποτέ λαχείο, μωρέ. Λυπάται και το ένα ευρώ.

— Έτσι λένε. Και τώρα, που λες, κυκλοφορεί τάχα σαν φτωχός, με το ίδιο παλιό σακάκι, για να μην του ζητήσουν δανεικά.

— Έλα ντε! Γι' αυτό άραγε δεν έρχεται πια στο καφενείο; Για να μην κεράσει κανέναν!

— Μα τι λες τώρα; Δεν έρχεται γιατί είναι άρρωστη η γυναίκα του.

— Αμάν, ρε Γιώργο! Και γιατί δεν το είπες από την αρχή;

— Γιατί δεν με ρώτησες! Τέλος πάντων. Μήπως να πάμε να τους δούμε το απόγευμα;

— Ναι, μωρέ, να πάμε. Έτσι κι αλλιώς, το τάβλι το χάνεις.

— Εγώ το χάνω; Όχι δα! Πέντε-τέσσερα είμαστε.

— Πέντε-τέσσερα για μένα, ας πούμε.

— Ναι, καλά! Τι να σου πω, Κώστα…

Ο Πέτρος μέτρησε: σε δέκα λεπτά οι δύο φίλοι είπαν πάνω από σαράντα τέτοιες λέξεις. Στη γραμματική λέγονται «μόρια» και μόνες τους δεν σημαίνουν σχεδόν τίποτα. Χωρίς αυτές όμως η κουβέντα θα ήταν σαν γράμμα από την εφορία: σωστή, αλλά χωρίς ύφος. Το «ρε» και το «μωρέ» δείχνουν ότι οι δύο άντρες είναι φίλοι μια ζωή· σε έναν άγνωστο δεν θα τα έλεγαν. Το «μα» και το «όχι δα» δείχνουν έκπληξη, το «σιγά μην» και το «ναι, καλά» ειρωνεία. Και ο τόνος της φωνής κάνει τα υπόλοιπα: το ίδιο «μάλιστα» μπορεί να σημαίνει «ναι, κύριε», «και κάτι ακόμα» ή «τι μου λες τώρα!».
""".strip(),
            "gloss": {
                "λάρισας": "de Larisa (ciudad de Tesalia)",
                "συνταξιούχοι": "jubilados (de ο συνταξιούχος)",
                "κουβέντα": "la charla",
                "τάβλι": "el backgammon (el juego de mesa del café griego)",
                "εγγονός": "el nieto",
                "γλωσσολογία": "lingüística",
                "ζάρια": "los dados (τα ζάρια)",
                "μανώλη": "Manolis (nombre)",
                "λαχείο": "la lotería, el billete de lotería",
                "λυπάται": "le duele gastar, le da lástima (de λυπάμαι)",
                "κυκλοφορεί": "anda, se mueve por ahí",
                "σακάκι": "el saco",
                "δανεικά": "plata prestada",
                "κεράσει": "invitar, convidar (de κερνάω)",
                "μόρια": "partículas (de το μόριο)",
                "εφορία": "la oficina de impuestos (la AFIP griega)",
                "έκπληξη": "sorpresa",
            },
            "questions": [
                ["Γιατί γράφει ο Πέτρος την κουβέντα;", ["Για μια εργασία στη γλωσσολογία", "Για να τη δείξει στον Μανώλη", "Για μια εφημερίδα της Λάρισας"], "Για μια εργασία στη γλωσσολογία"],
                ["Γιατί, σύμφωνα με τον Γιώργο, δεν έρχεται ο Μανώλης στο καφενείο;", ["Γιατί είναι άρρωστη η γυναίκα του", "Γιατί δεν θέλει να κεράσει κανέναν", "Γιατί κέρδισε το λαχείο"], "Γιατί είναι άρρωστη η γυναίκα του"],
                ["Τι δείχνουν το «ρε» και το «μωρέ», σύμφωνα με το κείμενο;", ["Ότι οι δύο άντρες είναι παλιοί φίλοι", "Ότι οι δύο άντρες είναι θυμωμένοι", "Ότι οι δύο άντρες δεν γνωρίζονται"], "Ότι οι δύο άντρες είναι παλιοί φίλοι"],
            ],
            "vf": [
                ["Ο Κώστας πιστεύει ότι ο Μανώλης κέρδισε το λαχείο.", "λάθος"],
                ["Οι δύο φίλοι σκέφτονται να επισκεφτούν τον Μανώλη το απόγευμα.", "σωστό"],
                ["Ο Μανώλης έχει τρία παιδιά.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá cada ρε, βρε, μωρέ, άντε, αμάν y μπα del texto",
                     "targets": ["ρε", "βρε", "μωρέ", "άντε", "αμάν", "μπα"]},
        },
    ],
}

WEEK["can"] = [
    ("Protestar, insistir y matizar con μα, μάλιστα, καν, τάχα y δα", [1, 2, 3, 5, 6, 9, 10, 11, 12, 13, 14, 15]),
    ("Preguntarme algo con άραγε y preguntar con cuidado con μήπως", [7, 8, 16, 17, 18]),
    ("Hablar con confianza con ρε, βρε, μωρέ, άντε, μπα y σιγά μην, sabiendo con quién no", [19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]),
    ("Contar, cambiar de tema y entender la ironía: που λες, τέλος πάντων, έτσι κι αλλιώς, ναι καλά", [35, 36, 37, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]),
]
