# -*- coding: utf-8 -*-
"""Semana 30 — Κλειστό, χαλασμένο.  El participio en -μένος y el gerundio en -οντας / -ώντας."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PART = "Completá con el participio."
GER = "Completá con el gerundio."

WEEK = {
    "week": 30,
    "title": "Κλειστό, χαλασμένο",
    "level": "B1",
    "focus": "El participio en -μένος (γραμμένος, κλεισμένος, χαλασμένος, δεμένος), que dice cómo quedaron las cosas, con είμαι y con έχω; y el gerundio en -οντας / -ώντας (περπατώντας), que dice cómo se hace algo.",
    "fare": "Contar una avería y hacer un reclamo: qué está roto, qué está cerrado, qué tenés pagado; decir cómo hacés algo (caminando, leyendo) sin confundirlo con el «estoy -ando» del castellano.",
    "tema": "El participio en -μένος desde el aoristo pasivo, con είμαι (estado) y con έχω (tenerlo hecho); κλειστός, ανοιχτός, γεμάτος, άδειος; el gerundio en -οντας / -ώντας; averías y reclamos",
    "keys": [
        "El participio sale del aoristo pasivo: *-θηκε* → *-μένος* (*δέθηκε* → *δεμένος*), *-στηκε* → *-σμένος* (*κλείστηκε* → *κλεισμένος*), *-φτηκε* → *-μμένος* (*γράφτηκε* → *γραμμένος*), *-χτηκε* → *-γμένος* (*ανοίχτηκε* → *ανοιγμένος*).",
        "Se declina como *καλός* y concuerda con su sustantivo: *ο σωλήνας είναι σπασμένος, η βρύση είναι χαλασμένη, το φως είναι αναμμένο*.",
        "*είναι* + participio es el estado (*Η πόρτα είναι κλεισμένη*); el aoristo pasivo, la acción (*Η πόρτα κλείστηκε*).",
        "*έχω* + objeto + participio es «tenerlo hecho»: *Έχω τον λογαριασμό πληρωμένο*. El participio concuerda con el objeto.",
        "Para abierto, cerrado, lleno y vacío se prefieren los adjetivos: *ανοιχτός, κλειστός, γεμάτος, άδειος*.",
        "El gerundio no cambia: *-οντας* en los verbos en -ω (*γράφοντας*), *-ώντας* en los en -άω y -ώ (*περπατώντας*). «Estoy leyendo» es *διαβάζω*, sin gerundio.",
    ],
    "lesson": {
        "intro": "Algo se rompe en casa y hay que explicarlo: *Το πλυντήριο είναι χαλασμένο, ο σωλήνας είναι σπασμένος*. Para decir cómo quedaron las cosas el griego usa el participio en -μένος, que sale del aoristo pasivo de la semana 29. Al final, el gerundio: *περπατώντας*, «caminando». El castellano te regala la idea de los dos; lo que hay que cuidar es la forma, el género y un uso del gerundio que el griego no tiene.",
        "parts": [
            {"h": "El participio en -μένος", "blocks": [0, 1]},
            {"h": "Con είμαι y con έχω: cómo están las cosas", "blocks": [2, 3, 4]},
            {"h": "El gerundio: περπατώντας", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Χαλασμένο: un adjetivo que sale del verbo",
                "r": "Mirá: *Το πλυντήριο είναι χαλασμένο* (el lavarropas está descompuesto). *χαλασμένο* sale de *χαλάω* (romperse, arruinar), como «roto» sale de «romper» y «cerrado» de «cerrar». Es el **participio en -μένος**: se declina como *καλός* (-ος, -η, -ο) y concuerda con su sustantivo. Dos ya los conocés: *κουρασμένος* (de *κουράζομαι*) y *παντρεμένος* (de *παντρεύομαι*).",
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Singular, nominativo", "κλεισμένος", "κλεισμένη", "κλεισμένο"],
                    ["Singular, acusativo", "κλεισμένο", "κλεισμένη", "κλεισμένο"],
                    ["Plural, nominativo", "κλεισμένοι", "κλεισμένες", "κλεισμένα"],
                    ["Plural, acusativo", "κλεισμένους", "κλεισμένες", "κλεισμένα"],
                ]},
                "ex": [
                    ["Ο σωλήνας είναι *σπασμένος*.", "El caño está roto."],
                    ["Η βρύση είναι *χαλασμένη*.", "La canilla está rota."],
                    ["Το φως είναι *αναμμένο*.", "La luz está prendida."],
                    ["Τα παράθυρα είναι *κλεισμένα*.", "Las ventanas están cerradas."],
                    ["Βρήκα ένα γράμμα *γραμμένο* στα ελληνικά.", "Encontré una carta escrita en griego."],
                ],
                "warn": "El género es el del griego, no el del castellano: *το φως* es neutro, así que «la luz está prendida» es *το φως είναι αναμμένο*, no *αναμμένη*; *το πλυντήριο* es neutro aunque «el lavarropas» sea masculino: *χαλασμένο*. Y «estar» no existe aparte: va *είναι*.",
                "tip": "La terminación *-μενος* es la de los participios del griego antiguo, y una llegó al castellano: «fenómeno» viene de *φαινόμενο*, «lo que se ve», participio de *φαίνομαι*.",
                "more": ["*το φως* hace el plural *τα φώτα*: *Τα φώτα είναι σβησμένα.*"],
                "q": [
                    q("«La puerta está cerrada» es *Η πόρτα είναι…*", "κλεισμένη", ["κλεισμένη", "κλεισμένο", "κλείνει"],
                      why="*πόρτα* es femenina: *κλεισμένη*; *κλείνει* es «se cierra»."),
                    q("«La luz está prendida» es *Το φως είναι…*", "αναμμένο", ["αναμμένο", "αναμμένη", "αναμμένος"],
                      why="*Το φως* es neutro: *αναμμένο*. «La luz» es femenina solo en castellano."),
                    q("¿Cuál de estos participios ya conocías?", "παντρεμένος", ["παντρεμένος", "παντρεύομαι", "παντρεύτηκα"],
                      why="*παντρεμένος* es «casado»: termina en *-μένος*, como todos los participios."),
                ],
            },
            {
                "h": "Cómo se arma: desde el aoristo pasivo",
                "r": "El participio sale del aoristo pasivo de la semana 29: cambiás la terminación. **-θηκε → -μένος** (*δέθηκε* → *δεμένος*); **-στηκε → -σμένος** (*κλείστηκε* → *κλεισμένος*); **-φτηκε → -μμένος** (*γράφτηκε* → *γραμμένος*); **-χτηκε → -γμένος** (*ανοίχτηκε* → *ανοιγμένος*). El acento va en la sílaba *-μέ-* en todas las formas.",
                "table": {"head": ["Verbo", "Aoristo pasivo", "Participio", "Castellano"], "rows": [
                    ["χαλάω", "χαλάστηκε", "χαλασμένος", "descompuesto, echado a perder"],
                    ["κλείνω", "κλείστηκε", "κλεισμένος", "cerrado"],
                    ["σπάω", "σπάστηκε", "σπασμένος", "roto, partido"],
                    ["σβήνω", "σβήστηκε", "σβησμένος", "apagado; borrado"],
                    ["γεμίζω", "γεμίστηκε", "γεμισμένος", "llenado"],
                    ["αδειάζω", "αδειάστηκε", "αδειασμένος", "vaciado"],
                    ["επισκευάζω", "επισκευάστηκε", "επισκευασμένος", "reparado"],
                    ["γράφω", "γράφτηκε", "γραμμένος", "escrito"],
                    ["κρύβω", "κρύφτηκε", "κρυμμένος", "escondido"],
                    ["ανάβω", "ανάφτηκε", "αναμμένος", "prendido"],
                    ["ανοίγω", "ανοίχτηκε", "ανοιγμένος", "abierto (por alguien)"],
                    ["φτιάχνω", "φτιάχτηκε", "φτιαγμένος", "hecho; arreglado"],
                    ["δένω", "δέθηκε", "δεμένος", "atado"],
                    ["λύνω", "λύθηκε", "λυμένος", "desatado; resuelto"],
                    ["πληρώνω", "πληρώθηκε", "πληρωμένος", "pagado"],
                ]},
                "ex": [
                    ["Το βιβλίο είναι *γραμμένο* στα αρχαία ελληνικά.", "El libro está escrito en griego antiguo."],
                    ["Τα κλειδιά ήταν *κρυμμένα* στην τσάντα μου.", "Las llaves estaban escondidas en mi cartera."],
                    ["Το πρόβλημα είναι *λυμένο*.", "El problema está resuelto."],
                    ["Ο λογαριασμός είναι *πληρωμένος*.", "La cuenta está pagada."],
                    ["Η σαλάτα είναι *φτιαγμένη* με φρέσκες ντομάτες.", "La ensalada está hecha con tomates frescos."],
                ],
                "warn": "No lo armes desde el presente: *γραφμένος* o *ανοιχμένος* no existen. Mirá el aoristo pasivo. Y ojo con los verbos en -εύω: la υ se cae, *παντρεύτηκε* → *παντρεμένος*, *μαγειρεύτηκε* → *μαγειρεμένος*.",
                "tip": "Muchos ya los tenías sin saberlo: *ο καλεσμένος* (el invitado, de *καλώ*) y *ο φυλακισμένος* (el preso, «el encarcelado», de *η φυλακή*). Y la doble μ de *γραμμένος* es la de *γράμμα*, la de «gramática», «programa» y «telegrama».",
                "q": [
                    q("El participio de *ανάβω* (ανάφτηκε) es…", "αναμμένος", ["αναμμένος", "ανάψει", "ανάβει"],
                      why="Los verbos en *-βω* llevan doble *μ*: *αναμμένος*."),
                    q("«Escondido» es…", "κρυμμένος", ["κρυμμένος", "κρύβει", "κρυμμένη"],
                      why="La *β* se funde con la *μ*, *κρυμμένος*; *κρυμμένη* es «escondida»."),
                    q("De *λύθηκε* sale…", "λυμένος", ["λυμένος", "λύση", "λύνει"],
                      why="Se cambia *-θηκε* por *-μένος*, sin *σ*: *λυμένος*."),
                ],
            },
            {
                "h": "Είμαι + participio: el estado, no la acción",
                "r": "Compará con la semana 29: *Η πόρτα κλείστηκε στις οκτώ* (la puerta fue cerrada a las ocho: una acción) y *Η πόρτα είναι κλεισμένη* (la puerta está cerrada: lo que quedó). Es el mismo contraste que «fue cerrada» y «está cerrada». Con *ήταν*, el estado es del pasado: *Η βρύση ήταν χαλασμένη*.",
                "table": {"head": ["La acción", "El estado"], "rows": [
                    ["Το πλυντήριο χάλασε.", "Το πλυντήριο είναι χαλασμένο."],
                    ["Η βρύση επισκευάστηκε χθες.", "Η βρύση είναι επισκευασμένη."],
                    ["Τα φώτα σβήστηκαν.", "Τα φώτα είναι σβησμένα."],
                    ["Το γράμμα γράφτηκε το 1950.", "Το γράμμα είναι γραμμένο στο χέρι."],
                ]},
                "ex": [
                    ["Η βρύση *ήταν χαλασμένη* όλη την εβδομάδα.", "La canilla estuvo rota toda la semana."],
                    ["Μην πίνεις το γάλα, *είναι χαλασμένο*.", "No tomes la leche, está en mal estado."],
                    ["Ο σκύλος *είναι δεμένος* στην αυλή.", "El perro está atado en el patio."],
                    ["Τώρα όλα *είναι φτιαγμένα*: το ρεύμα, η βρύση, το πλυντήριο.", "Ahora está todo arreglado: la luz, la canilla, el lavarropas."],
                ],
                "warn": "«La canilla está rota» no es *Η βρύση χαλάει*: eso es «se rompe» (o «se rompe seguido»). El estado es *Η βρύση είναι χαλασμένη*; lo que pasó, *Η βρύση χάλασε*. Y *χαλασμένος* sirve también para la comida: *το γάλα είναι χαλασμένο*, la leche está cortada.",
                "tip": "«Se rompió» se dice con el aoristo activo, sin ningún «se»: *χάλασε*, *έσπασε*. El griego no necesita el pronombre.",
                "q": [
                    q("«El lavarropas está roto»: *Το πλυντήριο…*", "είναι χαλασμένο", ["είναι χαλασμένο", "χαλάει", "χαλασμένος"],
                      why="«Está» es *είναι*, y *πλυντήριο* es neutro: *χαλασμένο*."),
                    q("*Το γάλα είναι χαλασμένο* quiere decir…", "la leche está en mal estado", ["la leche está en mal estado", "la leche se volcó", "la leche es cara"],
                      why="*χαλασμένο* es lo que dejó de servir, un aparato o una comida."),
                    q("¿Cuál dice cómo está la puerta ahora?", "Η πόρτα είναι κλεισμένη.", ["Η πόρτα είναι κλεισμένη.", "Η πόρτα κλείστηκε.", "Η πόρτα κλείνει."],
                      why="El estado va con *είναι* y participio; *κλείστηκε* es la acción, «fue cerrada»."),
                ],
            },
            {
                "h": "Κλειστός, ανοιχτός, γεμάτος, άδειος",
                "r": "Para algunos estados el griego prefiere un adjetivo corto: **ανοιχτός** (abierto), **κλειστός** (cerrado), **γεμάτος** (lleno), **άδειος** (vacío), **σβηστός** (apagado). Es lo que dicen los carteles de los negocios: *ανοιχτό, κλειστό*. El participio (*ανοιγμένος, κλεισμένος, γεμισμένος, αδειασμένος*) se usa cuando importa que alguien lo hizo: *ένα ανοιγμένο μπουκάλι* es una botella que ya se abrió. Y para las averías, dos que el castellano junta en «roto»: **χαλασμένος** (no anda) y **σπασμένος** (partido en pedazos).",
                "table": {"head": ["Adjetivo", "Participio", "La diferencia"], "rows": [
                    ["ανοιχτός", "ανοιγμένος", "abierto / que alguien ya abrió"],
                    ["κλειστός", "κλεισμένος", "cerrado / que alguien cerró, encerrado"],
                    ["γεμάτος", "γεμισμένος", "lleno / que alguien llenó"],
                    ["άδειος", "αδειασμένος", "vacío / que alguien vació"],
                    ["—", "χαλασμένος", "que no anda; echado a perder"],
                    ["—", "σπασμένος", "partido, quebrado"],
                ]},
                "ex": [
                    ["Το φαρμακείο είναι *κλειστό* την Κυριακή.", "La farmacia está cerrada el domingo."],
                    ["Η τράπεζα είναι *ανοιχτή* μέχρι τις δύο και μισή.", "El banco está abierto hasta las dos y media."],
                    ["Το ψυγείο είναι *άδειο*: πρέπει να πάμε στο σούπερ μάρκετ.", "La heladera está vacía: tenemos que ir al súper."],
                    ["Το ποτήρι είναι *σπασμένο* και το κινητό είναι *χαλασμένο*.", "El vaso está roto y el celular no anda."],
                    ["Το λεωφορείο ήταν *γεμάτο* κόσμο.", "El colectivo estaba lleno de gente."],
                ],
                "warn": "*σπασμένος* y *χαλασμένος* no son lo mismo, aunque en castellano los dos sean «roto»: un vaso que se cayó está *σπασμένο*; un lavarropas que no anda está *χαλασμένο*. Un *χαλασμένο ποτήρι* no se dice.",
                "tip": "*γεμάτος* va casi siempre con lo que llena en acusativo y sin preposición: *γεμάτο κόσμο, γεμάτο νερό*. El «de» del castellano no se traduce (también se oye *γεμάτο με νερό*).",
                "q": [
                    q("El cartel de un negocio que hoy no atiende dice…", "κλειστό", ["κλειστό", "κλεισμένος", "χαλασμένο"],
                      why="El negocio cerrado es *κλειστό*, un adjetivo; *κλεισμένος* dice que alguien lo cerró."),
                    q("«Un vaso roto» es *ένα ___ ποτήρι*.", "σπασμένο", ["σπασμένο", "χαλασμένο", "κλειστό"],
                      why="Lo que se rompe en pedazos está *σπασμένο*. *Χαλασμένο* es que no anda, o la comida pasada."),
                    q("«La botella está llena de agua»: *Το μπουκάλι είναι…*", "γεμάτο νερό", ["γεμάτο νερό", "γεμάτη νερό", "γεμάτο του νερού"],
                      why="*μπουκάλι* es neutro, *γεμάτο*, y lo que llena va sin preposición."),
                ],
            },
            {
                "h": "Έχω + participio: tenerlo hecho",
                "r": "Como «tengo la cuenta pagada» o «tengo las valijas hechas»: **έχω + objeto + participio**, y el participio concuerda con el objeto: *Έχω τον λογαριασμό πληρωμένο*. Dice cómo está lo que tenés. No es el perfecto de la semana 27: *Έχω πληρώσει τον λογαριασμό* cuenta la acción, y ahí la forma *πληρώσει* no cambia nunca.",
                "table": {"head": ["Perfecto (semana 27)", "έχω + participio"], "rows": [
                    ["Έχω γράψει το γράμμα.", "Έχω το γράμμα γραμμένο."],
                    ["Έχει κλείσει την πόρτα.", "Έχει την πόρτα κλεισμένη."],
                    ["Έχουμε πληρώσει το νοίκι.", "Έχουμε το νοίκι πληρωμένο."],
                    ["Έχουν δέσει τον σκύλο.", "Έχουν τον σκύλο δεμένο."],
                ]},
                "ex": [
                    ["*Το έχω γραμμένο* στο κινητό μου.", "Lo tengo anotado en el celular."],
                    ["*Έχουμε το νοίκι πληρωμένο* μέχρι τον Ιούνιο.", "Tenemos el alquiler pagado hasta junio."],
                    ["Τα δώρα; *Τα έχω κρυμμένα* στην ντουλάπα.", "¿Los regalos? Los tengo escondidos en el placard."],
                    ["Γιατί *έχεις το φως αναμμένο*; Είναι μεσημέρι!", "¿Por qué tenés la luz prendida? ¡Es mediodía!"],
                ],
                "warn": "El participio va con el objeto, no con el que tiene: *Η Άννα έχει τον λογαριασμό πληρωμένο*: *πληρωμένο* concuerda con *τον λογαριασμό* (masculino, acusativo), no con Anna. Decir *πληρωμένη* porque Anna es mujer es el error típico.",
                "tip": "Con los pronombres se usa muchísimo: *Το έχω γραμμένο* (lo tengo anotado), *Τα έχω έτοιμα* (los tengo listos). El participio también puede ir antes del objeto: *Έχω πληρωμένο τον λογαριασμό*.",
                "q": [
                    q("«Tengo la cuenta pagada»: *Έχω τον λογαριασμό…*", "πληρωμένο", ["πληρωμένο", "πληρωμένος", "πληρώσει"],
                      why="La cuenta es masculina y es lo que tenés, acusativo: *πληρωμένο*, sin *-ς*."),
                    q("*Έχω τα κλειδιά κρυμμένα* quiere decir…", "tengo las llaves escondidas", ["tengo las llaves escondidas", "escondí las llaves ayer", "se perdieron las llaves"],
                      why="*έχω* con participio dice cómo están ahora; «las escondí» es *τα έκρυψα*."),
                    q("«Tenés la luz prendida»: *Έχεις το φως…*", "αναμμένο", ["αναμμένο", "αναμμένη", "ανάψει"],
                      why="*φως* es neutro, aunque digamos «la luz»: *αναμμένο*."),
                ],
            },
            {
                "h": "Περπατώντας: el gerundio",
                "r": "«Caminando», «leyendo»: el **gerundio** griego sale del presente y no cambia nunca, ni de género ni de persona. En los verbos en -ω: tema + **-οντας**, con el acento donde estaba: *γράφω* → *γράφοντας*, *διαβάζω* → *διαβάζοντας*. En los en -άω y -ώ: **-ώντας**: *περπατάω* → *περπατώντας*, *μιλάω* → *μιλώντας*, *οδηγώ* → *οδηγώντας*. Unos pocos toman otro tema: *λέω* → *λέγοντας*, *τρώω* → *τρώγοντας*, *ακούω* → *ακούγοντας*, *πάω* → *πηγαίνοντας*. Los verbos en -μαι casi no tienen gerundio.",
                "table": {"head": ["Verbo", "Gerundio", "Castellano"], "rows": [
                    ["γράφω", "γράφοντας", "escribiendo"],
                    ["διαβάζω", "διαβάζοντας", "leyendo"],
                    ["τρέχω", "τρέχοντας", "corriendo"],
                    ["φεύγω", "φεύγοντας", "yéndose, al irse"],
                    ["περιμένω", "περιμένοντας", "esperando"],
                    ["ψάχνω", "ψάχνοντας", "buscando"],
                    ["περπατάω", "περπατώντας", "caminando"],
                    ["μιλάω", "μιλώντας", "hablando"],
                    ["γελάω", "γελώντας", "riéndose"],
                    ["οδηγώ", "οδηγώντας", "manejando"],
                    ["λέω", "λέγοντας", "diciendo"],
                    ["τρώω", "τρώγοντας", "comiendo"],
                    ["ακούω", "ακούγοντας", "escuchando"],
                    ["πάω", "πηγαίνοντας", "yendo"],
                ]},
                "ex": [
                    ["Πάω στη δουλειά *περπατώντας*.", "Voy al trabajo caminando."],
                    ["Έμαθα ελληνικά *διαβάζοντας* εφημερίδες.", "Aprendí griego leyendo diarios."],
                    ["Μου το είπε *γελώντας*.", "Me lo dijo riéndose."],
                    ["*Φεύγοντας*, έσβησε το φως.", "Al irse, apagó la luz."],
                    ["Ο Νίκος τρώει *βλέποντας* τις ειδήσεις.", "Nikos come mirando las noticias."],
                ],
                "warn": "El acento: en los verbos en -ω queda donde estaba en el presente (*γράφοντας*, no *γραφόντας*; *τρέχοντας*, no *τρεχόντας*); en los en -άω y -ώ cae en la ώ (*μιλώντας*). Y termina en -ς: *περπατώντας*, no *περπατώντα*.",
                "tip": "La -ντ- del gerundio griego es prima de la -nt- de «cantante» y «estudiante»: las dos vienen del mismo sufijo indoeuropeo, el del que está haciendo algo.",
                "q": [
                    q("El gerundio de *διαβάζω* es…", "διαβάζοντας", ["διαβάζοντας", "διαβασμένος", "διαβάζουν"],
                      why="Es *-οντας*, con *ο*, y la fuerza queda donde estaba: *διαβάζοντας*."),
                    q("El gerundio de *περπατάω* es…", "περπατώντας", ["περπατώντας", "περπατούσε", "περπάτησε"],
                      why="Los en *-άω* hacen *-ώντας*, con ω: *περπατώντας*. Las otras dos son pasado."),
                    q("«Riéndose» es…", "γελώντας", ["γελώντας", "γέλασε", "γελασμένος"],
                      why="*γελάω* es de los de *-ώντας*: *γελώντας*."),
                ],
            },
            {
                "h": "El gerundio no es el «estoy -ando»",
                "r": "El gerundio griego dice **cómo** se hace algo o **mientras** se hace, y su sujeto es el mismo que el del verbo principal: *Μπήκε στο σπίτι τρέχοντας* (entró corriendo). Lo que el castellano dice con «estar + gerundio» en griego va con el presente o el imperfecto: «estoy leyendo» es *διαβάζω*; «estaba comiendo», *έτρωγα*. Y si el que hace la acción es otro («lo vi saliendo»: salía él), tampoco va gerundio: *Τον είδα να βγαίνει*.",
                "table": {"head": ["Castellano", "Griego"], "rows": [
                    ["Estoy leyendo.", "Διαβάζω."],
                    ["Estaba comiendo cuando llamaste.", "Έτρωγα όταν τηλεφώνησες."],
                    ["Entró corriendo.", "Μπήκε τρέχοντας."],
                    ["Aprendo escuchando.", "Μαθαίνω ακούγοντας."],
                    ["Lo vi saliendo del banco (salía él).", "Τον είδα να βγαίνει από την τράπεζα."],
                ]},
                "ex": [
                    ["Τι κάνεις; – *Μαγειρεύω*.", "¿Qué estás haciendo? – Estoy cocinando."],
                    ["Τα παιδιά μπήκαν στην τάξη *τρέχοντας*.", "Los chicos entraron al aula corriendo."],
                    ["*Οδηγώντας*, δεν μιλάω στο κινητό.", "Cuando manejo, no hablo por celular."],
                    ["*Ψάχνοντας* τα κλειδιά, βρήκα το πορτοφόλι μου.", "Buscando las llaves, encontré mi billetera."],
                    ["Είδα τη Μαρία *να περπατάει* στην πλατεία.", "Vi a María caminando por la plaza."],
                ],
                "warn": "«Estoy escribiendo» no es *είμαι γράφοντας*: esa construcción no existe. Es *γράφω*. El gerundio griego no se arma con *είμαι*.",
                "more": ["Donde el castellano pone gerundio detrás de «seguir», y también detrás de «empezar a», «dejar de» y «sin», el griego pone *να*: *Συνεχίζει να βρέχει*, *Άρχισε να βρέχει*, *Έφυγε χωρίς να πάρει τα κλειδιά*."],
                "tip": "El gerundio suena un poco a texto escrito; al hablar muchas veces se prefiere *όταν* o *ενώ*: *Όταν οδηγώ, δεν μιλάω στο κινητό.*",
                "q": [
                    q("«Estoy cocinando» es…", "Μαγειρεύω.", ["Μαγειρεύω.", "Είμαι μαγειρεύοντας.", "Μαγειρεύοντας."],
                      why="El gerundio griego nunca va con *είμαι*: el presente solo ya dice «estoy cocinando»."),
                    q("«Entró corriendo» es…", "Μπήκε τρέχοντας.", ["Μπήκε τρέχοντας.", "Μπήκε τρέχει.", "Μπήκε έτρεχε."],
                      why="Dice cómo entró, y es el mismo que corre: *τρέχοντας*."),
                    q("«Lo vi cruzando la calle» (cruzaba él) es…", "Τον είδα να περνάει τον δρόμο.", ["Τον είδα να περνάει τον δρόμο.", "Τον είδα περνώντας τον δρόμο.", "Τον είδα περνάει τον δρόμο."],
                      why="Cruza el otro: *να περνάει*. *Περνώντας* sería yo, cruzando, cuando lo vi."),
                ],
            },
            {
             "h": "Ένα ποτήρι κρασί, ένα ποτήρι του κρασιού: lleno o para",
             "r": "«Una copa de vino» dice dos cosas, y el griego las separa. Si importa **lo que hay adentro**, las dos palabras van juntas, sin nada en el medio: *ένα ποτήρι κρασί*. Si importa **para qué es**, aunque esté vacía, va el genitivo con artículo: *ένα ποτήρι **του κρασιού***.",
             "table": {
              "head": [
               "Lo que hay adentro",
               "Para qué es"
              ],
              "rows": [
               [
                "ένα ποτήρι κρασί — una copa llena de vino",
                "ένα ποτήρι του κρασιού — una copa para vino"
               ],
               [
                "ένα φλιτζάνι καφέ — una taza con café",
                "ένα φλιτζάνι του καφέ — una taza para café"
               ],
               [
                "ένα ποτήρι νερό — un vaso con agua",
                "ένα ποτήρι του νερού — un vaso para agua"
               ]
              ]
             },
             "ex": [
              [
               "Θα ήθελα *ένα ποτήρι κρασί*, παρακαλώ.",
               "Quisiera una copa de vino, por favor."
              ],
              [
               "Έσπασε *ένα ποτήρι του κρασιού*.",
               "Se rompió una copa de vino."
              ],
              [
               "Πίνω *ένα φλιτζάνι καφέ* κάθε πρωί.",
               "Tomo una taza de café todas las mañanas."
              ],
              [
               "Τα *φλιτζάνια του καφέ* είναι στο ντουλάπι.",
               "Las tazas de café están en el armario."
              ]
             ],
             "warn": "Lo de adentro va en el mismo caso que el recipiente: *Θέλω ένα φλιτζάνι **καφέ***, *Έπεσε ένα φλιτζάνι **καφές***. Y en el medio no va nada, ni *από* ni otra cosa que haga de nuestro «de».",
             "tip": "Si podés decir «llena de», van juntas. Si podés decir «para», genitivo.",
             "q": [
              {
               "prompt": "Tenés sed. Pedís…",
               "answer": "ένα ποτήρι νερό",
               "options": [
                "ένα ποτήρι νερό",
                "ένα ποτήρι του νερού",
                "ένα ποτήρι από νερό"
               ],
               "why": "Querés lo que hay adentro: las dos palabras juntas."
              },
              {
               "prompt": "Comprás seis copas vacías, para vino. Son…",
               "answer": "έξι ποτήρια του κρασιού",
               "options": [
                "έξι ποτήρια του κρασιού",
                "έξι ποτήρια κρασί",
                "έξι κρασιά"
               ],
               "why": "Importa para qué son: genitivo."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["χαλάω", "romperse, descomponerse; arruinar", "Χθες χάλασε το πλυντήριο."],
        ["φτιάχνω", "arreglar; hacer", "Ο πατέρας μου φτιάχνει τη βρύση."],
        ["επισκευάζω", "reparar", "Ο τεχνικός επισκεύασε το ψυγείο."],
        ["δένω", "atar", "Δένω τον σκύλο στην αυλή."],
        ["λύνω", "desatar; resolver", "Έλυσα το πρόβλημα μόνος μου."],
        ["ανάβω", "prender", "Άναψε το φως, δεν βλέπω τίποτα."],
        ["σβήνω", "apagar; borrar", "Σβήσε τη λάμπα πριν κοιμηθείς."],
        ["γεμίζω", "llenar", "Γέμισα το ποτήρι νερό."],
        ["αδειάζω", "vaciar", "Πρέπει να αδειάσουμε το ψυγείο."],
        ["κρύβω", "esconder", "Η μητέρα κρύβει τα δώρα στην ντουλάπα."],
        ["το πλυντήριο", "el lavarropas", "Το πλυντήριο είναι στην κουζίνα."],
        ["ο τεχνικός", "el técnico", "Ο τεχνικός θα έρθει αύριο το πρωί."],
        ["η βλάβη", "la avería", "Η βλάβη είναι στον σωλήνα."],
        ["η εγγύηση", "la garantía", "Το κινητό έχει εγγύηση δύο χρόνια."],
        ["η απόδειξη", "el recibo, el ticket; la prueba", "Κράτα την απόδειξη για την εγγύηση."],
        ["το παράπονο", "la queja, el reclamo", "Έκανα παράπονο στο κατάστημα."],
        ["το ρεύμα", "la corriente, la luz (eléctrica)", "Δεν έχουμε ρεύμα από το πρωί."],
        ["η βρύση", "la canilla", "Η βρύση στο μπάνιο είναι χαλασμένη."],
        ["ο σωλήνας", "el caño", "Ο σωλήνας είναι σπασμένος και τρέχει νερό."],
        ["η λάμπα", "la lámpara", "Η λάμπα στο σαλόνι δεν ανάβει."],
        ["το φως", "la luz", "Το φως του ήλιου μπαίνει από το παράθυρο."],
        ["το σκοτάδι", "la oscuridad", "Το παιδί φοβάται το σκοτάδι."],
        ["η σκιά", "la sombra", "Καθόμαστε στη σκιά του δέντρου."],
        ["η σπηλιά", "la cueva", "Στο νησί υπάρχει μια μεγάλη σπηλιά."],
        ["το σπήλαιο", "la caverna", "Το σπήλαιο είναι ανοιχτό για τους τουρίστες."],
        ["η αλυσίδα", "la cadena", "Το ποδήλατο είναι δεμένο με αλυσίδα."],
        ["ο φυλακισμένος", "el preso", "Ο φυλακισμένος περιμένει τη δίκη του."],
        ["η εικόνα", "la imagen", "Η εικόνα στην οθόνη δεν είναι καθαρή."],
        ["η πραγματικότητα", "la realidad", "Το όνειρο και η πραγματικότητα δεν είναι το ίδιο."],
        ["η ψευδαίσθηση", "la ilusión, el espejismo", "Το νερό στον δρόμο δεν είναι αληθινό: είναι ψευδαίσθηση."],
        ["η παιδεία", "la educación, la formación", "Η παιδεία είναι δικαίωμα κάθε παιδιού."],
        ["ο μύθος", "el mito", "Ο παππούς μου διηγείται αρχαίους μύθους."],
        ["αληθινός", "verdadero", "Είναι μια αληθινή ιστορία."],
        ["ψεύτικος", "falso", "Τα λουλούδια στο τραπέζι είναι ψεύτικα."],
        ["πραγματικός", "real", "Αυτό είναι το πραγματικό πρόβλημα."],
        ["ανοιχτός", "abierto", "Το φαρμακείο είναι ανοιχτό μέχρι τις εννέα."],
        ["κλειστός", "cerrado", "Το μουσείο είναι κλειστό τη Δευτέρα."],
        ["σπασμένος", "roto, partido", "Πρόσεχε, το ποτήρι είναι σπασμένο."],
        ["χαλασμένος", "descompuesto; echado a perder", "Το γάλα είναι χαλασμένο."],
        ["τυφλός", "ciego", "Ο Όμηρος, λένε, ήταν τυφλός."],
    ],
    "can": [
        ("Decir cómo están las cosas: roto, cerrado, prendido, escrito", [2, 3, 7, 13, 17]),
        ("Contar una avería y reclamar", [14, 28, 31, 34]),
        ("Decir que tenés algo hecho, con έχω + participio", [22, 26, 30, 32]),
        ("Decir cómo hacés algo con el gerundio, sin confundirlo con «estoy -ando»", [40, 44, 45, 46]),
    ],
    "items": [
        # parte 0 — el participio en -μένος (1-17)
        ch(0, "¿Qué significa?", "Το πλυντήριο είναι χαλασμένο.", "El lavarropas está descompuesto.", ["El lavarropas está descompuesto.", "El lavarropas se va a romper.", "Arreglaron el lavarropas."], "*χαλασμένο* es el participio de *χαλάω*: dice cómo quedó, el estado. «Se va a romper» sería *θα χαλάσει*."),
        ch(0, "Elegí la forma que concuerda.", "Η βρύση είναι ___. (χαλάω)", "χαλασμένη", ["χαλασμένη", "χαλασμένος", "χαλασμένο"], "*η βρύση* es femenina: *χαλασμένη*, como *καλή*. El participio se declina como cualquier adjetivo."),
        ch(0, "Elegí la forma que concuerda.", "Το φως είναι ___. (ανάβω)", "αναμμένο", ["αναμμένο", "αναμμένη", "αναμμένος"], "*το φως* es neutro, aunque «la luz» sea femenina: *αναμμένο*. Manda el género del griego."),
        ch(0, "Elegí la forma que concuerda.", "Οι σωλήνες είναι ___. (σπάω)", "σπασμένοι", ["σπασμένοι", "σπασμένες", "σπασμένα"], "*ο σωλήνας* es masculino; en plural, *οι σωλήνες… σπασμένοι*, como *καλοί*. Que el sustantivo termine en -ες no hace femenino al adjetivo."),
        ch(0, "¿Cuál es el participio?", "γράφτηκε → ___", "γραμμένος", ["γραμμένος", "γράφοντας", "γράψιμο"], "*-φτηκε* da *-μμένος*: *γράφτηκε* → *γραμμένος*, con doble μ, como *γράμμα*. Desde el presente no sale."),
        li(0, "κλεισμένα", ["κλεισμένα", "κλεισμένη", "κλείσαμε"], "*κλεισμένα*: cerradas (cosas en neutro plural, como *τα παράθυρα*). La -α final es la del neutro plural; *κλεισμένη* termina en «i»."),
        cz(0, PART, "Το γράμμα είναι ___ στα ελληνικά. (γράφω)", "γραμμένο", note="*το γράμμα*, neutro: *γραμμένο*. De *γράφτηκε* sale *γραμμ-*, con dos μ."),
        cz(0, PART, "Η λάμπα είναι ___ όλη μέρα. (ανάβω)", "αναμμένη", note="*ανάφτηκε* → *αναμμένος*; *η λάμπα* es femenina, como en castellano: *αναμμένη*."),
        cz(0, PART, "Τα φώτα στο σαλόνι είναι ___. (σβήνω)", "σβησμένα", ["σβηστά"], "*σβήστηκε* → *σβησμένος*; *τα φώτα*, neutro plural: *σβησμένα*. También vale el adjetivo *σβηστά*."),
        cz(0, PART, "Ο λογαριασμός είναι ___. (πληρώνω)", "πληρωμένος", note="*πληρώθηκε* → *πληρωμένος*: *-θηκε* da *-μένος*, sin σ. *ο λογαριασμός* es masculino: -ος."),
        cz(0, PART, "Ο σκύλος είναι ___ στην αυλή. (δένω)", "δεμένος", note="*δέθηκε* → *δεμένος*. No lleva σ, porque el aoristo pasivo es *-θηκε* y no *-στηκε*."),
        cz(0, PART, "Τα δώρα είναι ___ στην ντουλάπα. (κρύβω)", "κρυμμένα", note="*κρύφτηκε* → *κρυμμένος*, con doble μ; *τα δώρα*, neutro plural: *κρυμμένα*."),
        tr(0, "La puerta está cerrada.", "Η πόρτα είναι κλεισμένη.", ["Η πόρτα είναι κλειστή.", "Είναι κλεισμένη η πόρτα.", "Είναι κλειστή η πόρτα."], "«Estar» + participio es *είναι* + participio. *η πόρτα*, femenina: *κλεισμένη* (o el adjetivo *κλειστή*)."),
        tr(0, "El caño está roto.", "Ο σωλήνας είναι σπασμένος.", ["Ο σωλήνας είναι χαλασμένος.", "Είναι σπασμένος ο σωλήνας.", "Είναι χαλασμένος ο σωλήνας."], "*ο σωλήνας* es masculino: *σπασμένος*, con su -ς. Si no anda, también *χαλασμένος*."),
        ty(0, "Pasá al plural: cambiá *το ποτήρι* por *τα ποτήρια*.", "Το ποτήρι είναι σπασμένο.", "Τα ποτήρια είναι σπασμένα.", ["Είναι σπασμένα τα ποτήρια."], note="El participio sigue al sustantivo: neutro plural, *σπασμένα*, como *καλά*."),
        fx(0, "Το πλυντήριο είναι χαλασμένος.", "χαλασμένος", "χαλασμένο", "concordancia", "*το πλυντήριο* es neutro («el lavarropas» engaña): *χαλασμένο*."),
        di(0, "Το φως στην κουζίνα είναι αναμμένο.", note="*αναμμένο* con doble μ (de *ανάφτηκε*); *κουζίνα* con ου; *φως* con ω."),
        # parte 1 — con είμαι y con έχω (18-34)
        ch(1, "¿Cuál dice cómo está la puerta ahora?", "La puerta está cerrada.", "Η πόρτα είναι κλεισμένη.", ["Η πόρτα είναι κλεισμένη.", "Η πόρτα κλείστηκε χτες.", "Η πόρτα κλείνει τώρα."], "El estado: *είναι* + participio. *κλείστηκε* es la acción (fue cerrada); *κλείνει* es «cierra» o «se cierra»."),
        ch(1, "¿Qué significa?", "Μην πίνεις το γάλα, είναι χαλασμένο.", "No tomes la leche, está en mal estado.", ["No tomes la leche, está en mal estado.", "No tomes la leche, está muy fría.", "No tomes la leche, ya se volcó."], "*χαλασμένος* sirve también para la comida: echado a perder."),
        ch(1, "¿*σπασμένο* o *χαλασμένο*?", "Έπεσε το ποτήρι και τώρα είναι ___.", "σπασμένο", ["σπασμένο", "χαλασμένο", "κλειστό"], "Un vaso que se cae se parte en pedazos: *σπασμένο*. *χαλασμένο* es lo que no anda, como un lavarropas."),
        ch(1, "Elegí.", "Το φαρμακείο είναι ___ την Κυριακή.", "κλειστό", ["κλειστό", "κλεισμένος", "σπασμένο"], "Para un negocio que no atiende va el adjetivo *κλειστό*, en neutro como *το φαρμακείο*. *κλεισμένος* no concuerda."),
        ch(1, "Elegí.", "Έχω τον λογαριασμό ___.", "πληρωμένο", ["πληρωμένο", "πληρωμένος", "πληρώσει"], "*έχω* + objeto + participio: concuerda con *τον λογαριασμό*, acusativo: *πληρωμένο*. *πληρώσει* es del perfecto y va pegado a *έχω*."),
        li(1, "σπασμένος", ["σπασμένος", "σπασμένους", "σπάσαμε"], "*σπασμένος*: roto, masculino singular. *σπασμένους* termina en «us»: es el acusativo plural."),
        cz(1, "Completá con el adjetivo «vacío».", "Το ψυγείο είναι ___: δεν έχει τίποτα μέσα.", "άδειο", ["αδειασμένο"], "*το ψυγείο*, neutro: *άδειο*. Para «vacío» el griego prefiere el adjetivo; *αδειασμένο* dice que alguien lo vació."),
        cz(1, "Completá con el adjetivo «lleno».", "Το λεωφορείο ήταν ___ κόσμο.", "γεμάτο", note="*γεμάτος* + acusativo, sin preposición: *γεμάτο κόσμο*. El «de» del castellano no se traduce."),
        cz(1, PART, "Γιατί έχεις το φως ___; Είναι μεσημέρι! (ανάβω)", "αναμμένο", note="*έχω* + objeto + participio: *το φως* es neutro, *αναμμένο*."),
        cz(1, PART, "Τα κλειδιά; Τα έχω ___ στην τσάντα μου. (κρύβω)", "κρυμμένα", note="*τα* son *τα κλειδιά*, neutro plural: *κρυμμένα*. Concuerda con el objeto, no con el que habla."),
        tr(1, "El lavarropas está descompuesto.", "Το πλυντήριο είναι χαλασμένο.", ["Είναι χαλασμένο το πλυντήριο.", "Το πλυντήριο χάλασε."], "*το πλυντήριο* es neutro: *χαλασμένο*. *χάλασε* (se rompió) también se usa para contar la avería."),
        tr(1, "El negocio está cerrado los domingos.", "Το κατάστημα είναι κλειστό τις Κυριακές.", ["Το μαγαζί είναι κλειστό τις Κυριακές.", "Το μαγαζί είναι κλειστό την Κυριακή.", "Τις Κυριακές το μαγαζί είναι κλειστό.", "Το κατάστημα είναι κλειστό την Κυριακή.", "Τις Κυριακές το κατάστημα είναι κλειστό.", "Την Κυριακή το κατάστημα είναι κλειστό."], "Para un negocio, el adjetivo: *κλειστό*, neutro como *το κατάστημα*. «Los domingos»: *τις Κυριακές* o *την Κυριακή*."),
        tr(1, "Tengo la cuenta pagada.", "Έχω τον λογαριασμό πληρωμένο.", ["Έχω πληρωμένο τον λογαριασμό.", "Εγώ έχω τον λογαριασμό πληρωμένο."], "*έχω* + objeto + participio, que concuerda con el objeto: *τον λογαριασμό πληρωμένο*."),
        ty(1, "Decí cómo está ahora: empezá con *Η βρύση* y usá *είναι* + participio.", "Ο τεχνικός επισκεύασε τη βρύση.", "Η βρύση είναι επισκευασμένη.", ["Η βρύση είναι φτιαγμένη."], "*επισκευάστηκε* → *επισκευασμένος*; *η βρύση*, femenina: *επισκευασμένη*."),
        fx(1, "Η Άννα έχει τον λογαριασμό πληρωμένη.", "πληρωμένη", "πληρωμένο", "concordancia", "El participio concuerda con el objeto *τον λογαριασμό*, no con Anna: *πληρωμένο*."),
        fx(1, "Το ποτήρι έπεσε και τώρα είναι χαλασμένο.", "χαλασμένο", "σπασμένο", "lexico", "Un vaso que se cae se parte: *σπασμένο*. *χαλασμένο* es lo que no anda o se echó a perder."),
        di(1, "Μην πίνεις το γάλα, είναι χαλασμένο.", note="*χαλασμένο* con σ antes de -μένο (de *χαλάστηκε*); *πίνεις* con ει; *μην* delante de π conserva la ν."),
        # parte 2 — el gerundio (35-50)
        ch(2, "¿Qué significa?", "Πάω στη δουλειά περπατώντας.", "Voy al trabajo caminando.", ["Voy al trabajo caminando.", "Voy a caminar hasta el trabajo.", "Caminé hasta el trabajo."], "*περπατώντας* es el gerundio: dice cómo voy. No cambia con la persona."),
        ch(2, "¿Cuál es el gerundio?", "διαβάζω → ___", "διαβάζοντας", ["διαβάζοντας", "διαβασμένος", "διαβάζουν"], "Verbo en -ω: tema + *-οντας*, con el acento donde estaba en el presente: *διαβάζοντας*."),
        ch(2, "¿Cuál es el gerundio?", "μιλάω → ___", "μιλώντας", ["μιλώντας", "μιλούσε", "μίλησε"], "Los verbos en -άω hacen *-ώντας*, con el acento en la ώ: *μιλώντας*."),
        ch(2, "«Estoy leyendo el diario». Elegí.", "___ την εφημερίδα.", "Διαβάζω", ["Διαβάζω", "Είμαι διαβάζοντας", "Διαβάζοντας"], "«Estar + gerundio» es el presente en griego: *Διαβάζω*. *είμαι* + gerundio no existe."),
        li(2, "γελώντας", ["γελώντας", "γελάσαμε", "γελάτε"], "*γελώντας*: riéndose. El gerundio de los verbos en -άω termina en *-ώντας*."),
        cz(2, GER, "Μου το είπε ___. (γελάω)", "γελώντας", note="*γελάω* es de los en -άω: *-ώντας*, *γελώντας*. «Riéndose», sin ningún «se»."),
        cz(2, GER, "Έμαθα ελληνικά ___ εφημερίδες. (διαβάζω)", "διαβάζοντας", note="Cómo aprendí: gerundio. Verbo en -ω: *διαβάζοντας*, con el acento en la misma sílaba que *διαβάζω*."),
        cz(2, GER, "Τα παιδιά μπήκαν στην τάξη ___. (τρέχω)", "τρέχοντας", note="*τρέχω* → *τρέχοντας*. El acento no se mueve: *τρεχόντας* está mal."),
        cz(2, GER, "___ τα κλειδιά μου, βρήκα ένα παλιό γράμμα. (ψάχνω)", "Ψάχνοντας", ["ψάχνοντας"], note="El mismo sujeto busca y encuentra: gerundio, *ψάχνοντας*."),
        tr(2, "Volvimos a casa caminando. (con el gerundio)", "Γυρίσαμε στο σπίτι περπατώντας.", ["Επιστρέψαμε στο σπίτι περπατώντας.", "Επιστρέψαμε σπίτι περπατώντας.", "Γυρίσαμε σπίτι περπατώντας.", "Περπατώντας γυρίσαμε στο σπίτι.", "Γυρίσαμε περπατώντας στο σπίτι."], "El gerundio no cambia con la persona: *περπατώντας* vale para «nosotros» igual que para «yo»."),
        tr(2, "Estoy escribiendo un mensaje.", "Γράφω ένα μήνυμα.", ["Γράφω μήνυμα.", "Εγώ γράφω ένα μήνυμα.", "Τώρα γράφω ένα μήνυμα."], "«Estoy escribiendo» es el presente: *γράφω*. El gerundio griego no va con *είμαι*."),
        tr(2, "Manejando, no hablo por celular.", "Οδηγώντας, δεν μιλάω στο κινητό.", ["Δεν μιλάω στο κινητό οδηγώντας.", "Όταν οδηγώ, δεν μιλάω στο κινητό.", "Οδηγώντας, δε μιλάω στο κινητό."], "*οδηγώ* → *οδηγώντας*. «Hablar por celular» es *μιλάω στο κινητό*, con *σε*."),
        ty(2, "Decí que Nikos come mirando las noticias: usá el gerundio de *βλέπω*.", "Ο Νίκος τρώει. Βλέπει τις ειδήσεις.", "Ο Νίκος τρώει βλέποντας τις ειδήσεις.", ["Βλέποντας τις ειδήσεις, ο Νίκος τρώει.", "Ο Νίκος τρώει βλέποντας ειδήσεις."], "El mismo sujeto hace las dos cosas: la segunda pasa a gerundio, *βλέποντας*."),
        fx(2, "Τώρα είμαι γράφοντας ένα γράμμα.", "είμαι γράφοντας", "γράφω", "conjugacion", "«Estoy escribiendo» es el presente, *γράφω*. *είμαι* + gerundio es un calco del castellano."),
        fx(2, "Μπήκε στο σπίτι τρεχόντας.", "τρεχόντας", "τρέχοντας", "tilde", "En los verbos en -ω el acento queda donde estaba en el presente: *τρέχω* → *τρέχοντας*."),
        di(2, "Φεύγοντας, έσβησε το φως και έκλεισε την πόρτα.", note="*φεύγοντας* con ευ y ο; *έσβησε* con η; *την πόρτα*, con ν delante de π."),
        # lo que piden los programas oficiales y no estaba
        bl(7, ch(2, "Elegí la forma correcta.", "Διψάω πολύ! Θέλω ένα ποτήρι ___.", "νερό", ["νερό", "του νερού", "νερά"], "Querés lo que hay adentro → las dos palabras juntas.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Αγόρασα έξι ποτήρια ___, αλλά δεν πίνω!", "του κρασιού", ["του κρασιού", "κρασί", "κρασιά"], "Están vacías, y son **para** vino → genitivo.")),
        bl(7, cz(2, "Completá.", "Θα ήθελα ένα φλιτζάνι ___, παρακαλώ. (café)", "καφέ", note="Lo de adentro va solo, en acusativo.")),
        bl(7, cz(2, "Completá.", "Τα φλιτζάνια ___ είναι άδεια στο ντουλάπι. (para café)", "του καφέ", note="Para qué son → genitivo con artículo.")),
        bl(7, tr(2, "Quiero un vaso de agua.", "Θέλω ένα ποτήρι νερό", note="Lo que hay adentro, sin nada en el medio.")),
        bl(7, fx(2, "Διψάω, φέρε μου ένα ποτήρι του νερού!", "του νερού", "νερό", "caso", "Querés el agua, no el vaso: *ένα ποτήρι νερό*.")),
    ],
    "lecturas": [
        {
            "emoji": "🕯️",
            "title": "Ο μύθος του σπηλαίου",
            "tema": "filosofía",
            "grammar": "el participio en -μένος (δεμένοι, αναμμένη, χαλασμένα) y el gerundio (κρατώντας, κλείνοντας)",
            "text": """
Στο έβδομο βιβλίο της «Πολιτείας» του Πλάτωνα, ο Σωκράτης διηγείται στον Γλαύκωνα έναν μύθο. Ο μύθος, λέει, δείχνει τι κάνει η παιδεία στον άνθρωπο και τι γίνεται χωρίς αυτήν.

Κάτω από τη γη υπάρχει μια μεγάλη σπηλιά. Μέσα κάθονται άνθρωποι δεμένοι με αλυσίδες από τότε που ήταν παιδιά. Έχουν δεμένα τα πόδια και τον λαιμό, με την πλάτη γυρισμένη προς την είσοδο, και δεν μπορούν να γυρίσουν το κεφάλι: βλέπουν μόνο τον τοίχο μπροστά τους. Πίσω τους, ψηλά και μακριά, υπάρχει μια αναμμένη φωτιά. Ανάμεσα στη φωτιά και στους φυλακισμένους περνάνε άλλοι άνθρωποι, κρατώντας αγάλματα ανθρώπων και ζώων από ξύλο και πέτρα. Οι φυλακισμένοι δεν βλέπουν ποτέ τα αγάλματα: βλέπουν μόνο τις σκιές τους στον τοίχο. Και επειδή δεν έχουν δει τίποτα άλλο, πιστεύουν ότι οι σκιές είναι η πραγματικότητα.

Ο Σωκράτης φαντάζεται ότι κάποια μέρα λύνουν έναν φυλακισμένο. Λυμένος πια, πρέπει να σηκωθεί και να κοιτάξει προς τη φωτιά· τα μάτια του πονάνε και θέλει να γυρίσει στις σκιές. Μετά κάποιος τον τραβάει έξω, στο φως του ήλιου. Στην αρχή, κλείνοντας τα μάτια από τον πόνο, δεν βλέπει τίποτα. Σιγά σιγά όμως βλέπει τις σκιές, μετά τις εικόνες των πραγμάτων στο νερό, μετά τα ίδια τα πράγματα, τα αστέρια τη νύχτα και, στο τέλος, τον ήλιο. Τότε καταλαβαίνει ότι όσα έβλεπε κάτω ήταν ψεύτικα.

Ο Σωκράτης φαντάζεται τώρα ότι ο άνθρωπος κατεβαίνει ξανά και κάθεται στη θέση του. Μέσα στο σκοτάδι δεν βλέπει καλά, και οι άλλοι γελάνε μαζί του: «Ανέβηκε και γύρισε με χαλασμένα μάτια», λένε. Και όποιον προσπαθεί να τους λύσει και να τους βγάλει έξω, είναι έτοιμοι να τον σκοτώσουν. Οι αναγνώστες του Πλάτωνα καταλάβαιναν τι εννοούσε: η Αθήνα είχε καταδικάσει τον ίδιο τον Σωκράτη σε θάνατο το 399 π.Χ.

Για τον Πλάτωνα, λοιπόν, η παιδεία δεν είναι να βάζεις γνώσεις σε μια άδεια ψυχή, σαν να βάζεις φως σε τυφλά μάτια. Είναι να γυρίσεις όλη την ψυχή από το σκοτάδι προς το φως.
""",
            "gloss": {"πραγμάτων": "de las cosas", 
                "πολιτείας": "la «República» (el libro de Platón)",
                "γλαύκωνα": "Glaucón, hermano de Platón",
                "γη": "la tierra",
                "γυρισμένη": "vuelta, girada (participio de γυρίζω)",
                "προς": "hacia",
                "ψηλά": "arriba, en lo alto",
                "ζώων": "de animales (genitivo plural de το ζώο)",
                "ξύλο": "madera",
                "πέτρα": "piedra",
                "φαντάζεται": "imagina",
                "τραβάει": "tira de, arrastra",
                "κρατώντας": "sosteniendo, llevando (gerundio de κρατάω)",
                "σιγά": "despacio (σιγά σιγά: de a poco)",
                "όμως": "pero, sin embargo",
                "αστέρια": "estrellas",
                "νύχτα": "noche",
                "τέλος": "fin (στο τέλος: al final)",
                "λύσει": "desatar (να λύσει, de λύνω)",
                "βγάλει": "sacar (de βγάζω)",
                "αναγνώστες": "lectores",
                "εννοούσε": "quería decir",
                "καταδικάσει": "condenado (είχε καταδικάσει: había condenado)",
                "ψυχή": "alma",
            },
            "questions": [
                ["Τι βλέπουν οι φυλακισμένοι στον τοίχο;", ["τις σκιές των αγαλμάτων", "τα ίδια τα αγάλματα", "τις εικόνες στο νερό"], "τις σκιές των αγαλμάτων"],
                ["Τι είναι η παιδεία για τον Πλάτωνα;", ["να γυρίσεις την ψυχή προς το φως", "να βάλεις γνώσεις σε μια ψυχή", "να μάθεις να βλέπεις στο σκοτάδι"], "να γυρίσεις την ψυχή προς το φως"],
                ["Τι λένε οι άλλοι για αυτόν που γυρίζει στη σπηλιά;", ["ότι γύρισε με χαλασμένα μάτια", "ότι δεν έφτασε ποτέ στο φως", "ότι θέλει να τους σκοτώσει"], "ότι γύρισε με χαλασμένα μάτια"],
            ],
            "vf": [
                ["Οι φυλακισμένοι έχουν δεμένα τα πόδια τους.", "σωστό"],
                ["Έξω από τη σπηλιά ο άνθρωπος βλέπει αμέσως τον ήλιο.", "λάθος", "Στην αρχή, κλείνοντας τα μάτια από τον πόνο, δεν βλέπει τίποτα."],
                ["Στη σπηλιά υπάρχουν εκατό φυλακισμένοι.", "δεν αναφέρεται"],
                ["Οι φυλακισμένοι βλέπουν τη φωτιά.", "λάθος", "βλέπουν μόνο τον τοίχο μπροστά τους"],
                ["Ο Γλαύκων ήταν μαθητής του Πλάτωνα.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los participios en -μένος",
                     "targets": ["δεμένοι", "δεμένα", "γυρισμένη", "αναμμένη", "λυμένος", "χαλασμένα", "φυλακισμένους", "φυλακισμένοι", "φυλακισμένο"]},
        },
        {
            "emoji": "🧺",
            "title": "Χαλασμένο πλυντήριο",
            "tema": "vida",
            "grammar": "el participio en -μένος con είμαι y έχω, y el gerundio (φεύγοντας, περιμένοντας)",
            "text": """
Καλησπέρα σας,

Λέγομαι Κατερίνα Παππά. Πριν από τρεις μήνες αγόρασα ένα πλυντήριο από το κατάστημά σας στη Θεσσαλονίκη. Το πλυντήριο έχει εγγύηση δύο χρόνων. Σας στέλνω μαζί και την απόδειξη.

Την περασμένη Δευτέρα το πλυντήριο χάλασε. Το έβαλα να πλύνει, αλλά μετά από δέκα λεπτά σταμάτησε και έσβησαν όλα τα φώτα του. Η πόρτα έμεινε κλειδωμένη, με τα ρούχα βρεγμένα μέσα, και το πάτωμα της κουζίνας γέμισε νερά. Έκλεισα αμέσως τη βρύση και το ρεύμα.

Την Τετάρτη ήρθε ο τεχνικός σας. Κοίταξε το πλυντήριο για πέντε λεπτά και, φεύγοντας, μου είπε ότι ο σωλήνας είναι σπασμένος και ότι αυτή η βλάβη δεν καλύπτεται από την εγγύηση. Δεν επισκεύασε τίποτα, αλλά πήρε σαράντα ευρώ για την επίσκεψη.

Ο σωλήνας όμως δεν είναι σπασμένος. Ο γείτονάς μου, που είναι υδραυλικός, τον κοίταξε: είναι καινούριος και δεμένος σωστά. Το πρόβλημα είναι η πόρτα, που δεν ανοίγει.

Έχω τα ρούχα μου κλεισμένα στο πλυντήριο πέντε μέρες τώρα και, περιμένοντας, πλένω στο χέρι. Σας παρακαλώ να στείλετε έναν άλλο τεχνικό μέσα σε αυτή την εβδομάδα και να μου επιστρέψετε τα σαράντα ευρώ. Είμαι έτοιμη να κάνω παράπονο και στον Συνήγορο του Καταναλωτή.

Με εκτίμηση, Κατερίνα Παππά
""",
            "gloss": {
                "πλύνει": "lavar (de πλένω)",
                "φώτα": "luces (plural de το φως)",
                "κλειδωμένη": "cerrada con llave",
                "βρεγμένα": "mojados",
                "πάτωμα": "piso, suelo",
                "νερά": "agua (mucha, en plural)",
                "καλύπτεται": "está cubierta",
                "επίσκεψη": "visita",
                "όμως": "pero, sin embargo",
                "υδραυλικός": "plomero",
                "καινούριος": "nuevo",
                "συνήγορο": "defensor (ο Συνήγορος του Καταναλωτή: la defensoría del consumidor)",
                "καταναλωτή": "consumidor",
                "εκτίμηση": "estima (με εκτίμηση: saludos cordiales)",
            },
            "questions": [
                ["Πότε χάλασε το πλυντήριο;", ["την περασμένη Δευτέρα", "την περασμένη Τετάρτη", "πριν από τρεις μήνες"], "την περασμένη Δευτέρα"],
                ["Τι είπε ο τεχνικός;", ["ότι ο σωλήνας είναι σπασμένος", "ότι η εγγύηση έχει τελειώσει", "ότι η πόρτα είναι χαλασμένη"], "ότι ο σωλήνας είναι σπασμένος"],
                ["Τι θέλει η Κατερίνα;", ["έναν άλλο τεχνικό και τα σαράντα ευρώ", "τον ίδιο τεχνικό, αλλά χωρίς να πληρώσει", "ένα καινούριο πλυντήριο με εγγύηση"], "έναν άλλο τεχνικό και τα σαράντα ευρώ"],
            ],
            "vf": [
                ["Η Κατερίνα έχει την απόδειξη.", "σωστό"],
                ["Ο τεχνικός επισκεύασε το πλυντήριο.", "λάθος", "Κοίταξε το πλυντήριο για πέντε λεπτά και, φεύγοντας, μου είπε ότι ο σωλήνας είναι σπασμένος"],
                ["Το πλυντήριο κόστισε πεντακόσια ευρώ.", "δεν αναφέρεται"],
                ["Για τον γείτονα, ο σωλήνας δεν έχει πρόβλημα.", "σωστό"],
                ["Ο γείτονας πήρε λεφτά για τη βοήθεια.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los participios en -μένος",
                     "targets": ["κλειδωμένη", "βρεγμένα", "σπασμένος", "δεμένος", "κλεισμένα"]},
        },
    ],
}
