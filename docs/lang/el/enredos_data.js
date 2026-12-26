/* Enredos del griego (docs/js/enredos.js; los controla tools/lib/check_enredos.js).
   Cada oración: [semana, oración con ___, forma, castellano, (cuál verbo, tiempo)]. */
(function (root) {
  "use strict";
  root.ENREDOS_DATA = {
    tiempos: { pres: "pres", na1: "inf", aor: "perf" },
    semanas: { pres: 11, na1: 11, aor: 13 },
    nombres: { pres: "Hoy (presente)", na1: "Después de *να* y de *θα*", aor: "Ayer (aoristo)" },
    lista: [
      { id: "vlepoleopinopao", week: 11, v: ["βλέπω", "λέω", "πίνω", "πάω"], es: ["ver", "decir", "beber", "ir"],
        por: "Después de *να* se achican a una sílaba: *δω*, *πω*, *πιω*, *πάω*. Y en el pasado también se parecen: *είδα*, *είπα*, *ήπια*, *πήγα*.",
        claves: [
          [11, "*Να δω*, ver: la **δ** tiene un ojo en la panza.", "do"],
          [11, "*Να πω*, decir: la **ω** es una boca que habla.", "po"],
          [11, "*Να πιω*, tomar, conserva la **ι** de *πίνω*: es la pajita del vaso. *Πω*, decir, no la tiene.", "pio"],
          [11, "*Πεις* es de *λέω* (decir); *πιεις*, de *πίνω* (tomar); *πας*, de *πάω* (ir)."],
          [13, "*Είδα*, vi, con la **δ** de *δω*; *είπα*, dije, con la **π** de *πω*."],
          [13, "*Ήπια*, tomé, conserva la **ι** de *πίνω*, la pajita del vaso. *Πήγα*, fui, tiene la **γ** de *πηγαίνω*."]
        ],
        items: [
          [11, "Θέλω να ___ μια ταινία.", "δω", "Quiero ver una película."],
          [11, "Θέλω να σου ___ κάτι.", "πω", "Quiero decirte algo."],
          [11, "Θέλω να ___ έναν καφέ.", "πιω", "Quiero tomar un café."],
          [11, "Θέλω να ___ στην παραλία.", "πάω", "Quiero ir a la playa."],
          [11, "Μπορείς να μου ___ την ώρα;", "πεις", "¿Me podés decir la hora?"],
          [11, "Τι θέλεις να ___; Έχω νερό και χυμό.", "πιεις", "¿Qué querés tomar? Tengo agua y jugo."],
          [11, "Πρέπει να ___ στον γιατρό.", "πας", "Tenés que ir al médico."],
          [11, "Μπορείς να ___ τη θάλασσα από εδώ.", "δεις", "Desde acá podés ver el mar."],
          [11, "Θέλουμε να ___ στην Κρήτη.", "πάμε", "Queremos ir a Creta."],
          [11, "Θέλουμε να ___ το μουσείο.", "δούμε", "Queremos ver el museo."],
          [13, "Χθες ___ τη Μαρία στην αγορά.", "είδα", "Ayer vi a María en el mercado."],
          [13, "Χθες ___ στην αγορά με τα πόδια.", "πήγα", "Ayer fui al mercado a pie."],
          [13, "Χθες ___ τρεις καφέδες και δεν κοιμήθηκα.", "ήπια", "Ayer tomé tres cafés y no dormí."],
          [13, "Σου το ___ χθες: δεν έρχομαι.", "είπα", "Te lo dije ayer: no voy."],
          [13, "Τι σου ___ ο Νίκος;", "είπε", "¿Qué te dijo Nikos?"],
          [13, "Η Ελένη ___ στο σχολείο με το λεωφορείο.", "πήγε", "Eleni fue a la escuela en colectivo."],
          [13, "Ο παππούς ___ όλο το κρασί.", "ήπιε", "El abuelo se tomó todo el vino."],
          [13, "Κανένας δεν ___ τον κλέφτη.", "είδε", "Nadie vio al ladrón."],
          [13, "Το Σάββατο ___ στη θάλασσα όλοι μαζί.", "πήγαμε", "El sábado fuimos al mar todos juntos."]
        ] },
      { id: "bainovgainovrisko", week: 14, v: ["μπαίνω", "βγαίνω", "βρίσκω"], es: ["entrar", "salir", "encontrar"],
        por: "*Μπω*, *βγω*, *βρω*: entrar, salir y encontrar, en una sílaba y con una letra de diferencia. En el pasado, igual: *μπήκα*, *βγήκα*, *βρήκα*.",
        claves: [
          [14, "*Μπω*, entrar (suena «bo»): la **π** es una puerta.", "bo"],
          [14, "*Βγω*, salir (suena «vgo»): la **γ** es un camino que se va para abajo.", "vgo"],
          [14, "*Βρω*, encontrar (suena «vro»): la **ρ** es una lupa.", "vro"],
          [14, "La letra de adentro sale del presente: **γ** de *βγαίνω*, **ρ** de *βρίσκω*."],
          [14, "*Μπήκα*, entré; *βγήκα*, salí; *βρήκα*, encontré."]
        ],
        items: [
          [14, "Μπορώ να ___; Έξω βρέχει.", "μπω", "¿Puedo entrar? Afuera llueve."],
          [14, "Θέλω να ___ έξω, έχει ήλιο.", "βγω", "Quiero salir afuera, hay sol."],
          [14, "Δεν μπορώ να ___ τα κλειδιά μου.", "βρω", "No puedo encontrar mis llaves."],
          [14, "Πρέπει να ___ στο σπίτι τώρα, κάνει κρύο.", "μπεις", "Tenés que entrar a la casa ahora, hace frío."],
          [14, "Πού μπορώ να ___ ένα φαρμακείο;", "βρω", "¿Dónde puedo encontrar una farmacia?"],
          [14, "Το βράδυ θέλουμε να ___ με φίλους.", "βγούμε", "A la noche queremos salir con amigos."],
          [14, "Χθες ___ είκοσι ευρώ στον δρόμο.", "βρήκα", "Ayer encontré veinte euros en la calle."],
          [14, "Χθες ___ από το γραφείο αργά.", "βγήκα", "Ayer salí tarde de la oficina."],
          [14, "Η γάτα ___ στην κουζίνα και έφαγε το ψάρι.", "μπήκε", "La gata entró a la cocina y se comió el pescado."],
          [14, "Ο σκύλος ___ στον κήπο και δεν γύρισε.", "βγήκε", "El perro salió al jardín y no volvió."],
          [14, "Η Μαρία ___ το διαβατήριό της στην τσάντα.", "βρήκε", "María encontró su pasaporte en la cartera."],
          [14, "Πότε ___ από το σπίτι χθες;", "βγήκες", "¿Cuándo saliste de tu casa ayer?"],
          [14, "Πού ___ αυτό το βιβλίο;", "βρήκες", "¿Dónde encontraste este libro?"],
          [14, "Οι τουρίστες ___ στο μουσείο στις εννέα.", "μπήκαν", "Los turistas entraron al museo a las nueve."],
          [14, "Κάθε πρωί ο Γιάννης ___ στην ίδια καφετέρια.", "μπαίνει", "Todas las mañanas Yanis entra al mismo café."],
          [14, "Δεν ___ τα γυαλιά μου!", "βρίσκω", "¡No encuentro mis anteojos!"],
          [14, "Τι ώρα ___ από τη δουλειά;", "βγαίνεις", "¿A qué hora salís del trabajo?"]
        ] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
