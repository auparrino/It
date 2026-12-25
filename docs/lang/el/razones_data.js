/*
 * «¿Por qué?»: la razón de una regla, escrita a mano (5.0).
 *
 * RAZONES_DATA["semana|título del bloque"] = una explicación en castellano: de
 * dónde sale la regla, con qué del castellano se parece o por qué ahí el
 * castellano engaña.  No repite la regla ni agrega datos (eso es «Más
 * detalle», el «more» del bloque).  Lo muestra app.js (razonHtml) debajo de
 * la trampa y el atajo; lo controla tools/lib/test_razones.js.
 */
(function (root) {
  "use strict";
  root.RAZONES_DATA = {
    "1|La sigma final y cómo escribir en griego": "Es la misma letra con dos dibujos, y suena igual. La *ς* marca el final de la palabra, como una mayúscula marca el principio. Viene de la escritura a mano, donde el último trazo se soltaba.",
    "2|μπ, ντ, γκ: la b, la d y la g duras": "La *β*, la *δ* y la *γ* antiguas se ablandaron: hoy suenan «v», «d» de «dedo» y «g» suave. El griego se quedó sin letra para la «b» fuerte, y la arma con dos: la nariz de la *μ* y el golpe de la *π* juntos.",
    "2|αυ y ευ: «av / ev» o «af / ef»": "La *υ* se volvió una consonante, y se contagia de la que sigue. Delante de una vocal o de un sonido con voz vibra, «v»; delante de *κ, π, τ, σ*, que no vibran, tampoco vibra, «f».",
    "2|Las cinco «i» y las letras dobles": "Hace dos mil años sonaban distinto. Con el tiempo las cinco se juntaron en una sola «i», pero la escritura guardó la diferencia. Por eso la ortografía muestra de qué familia es la palabra, y no se deduce del sonido.",
    "2|El verbo είμαι: ser y estar": "El castellano partió la idea en dos con el latín *esse* y *stare*. El griego no la partió: dice que algo es de cierta manera, sin aclarar si es para siempre. Si hace falta, lo aclara el resto de la frase.",
    "3|La terminación avisa": "En griego el final de la palabra es la parte que trabaja: dice el género ahora y dirá el caso después. Por eso *-ος* casi siempre es masculino y *-ο*, neutro. En el castellano ese trabajo lo hace el orden.",
    "3|El artículo con los nombres propios": "El artículo no está para «presentar» a la persona: está para llevar el caso. *Ο Νίκος* hace la acción, *τον Νίκο* la recibe. Sin artículo faltaría la mitad de la información.",
    "4|Sin pronombre, salvo para remarcar": "*Μένω* ya dice «yo»: la *-ω* es la persona. Si agregás *εγώ*, el otro entiende que contrastás, «yo, no ella». Es igual que en castellano.",
    "4|Decir que no: δεν": "*Όχι* es una respuesta entera, «no». *Δεν* no se sostiene solo: vive pegado al verbo y lo da vuelta. El castellano usa la misma palabra para los dos trabajos.",
    "5|Θέλω τον καφέ: lo que querés cambia": "La *-ς* dice «este hace la acción». Si el café es lo que querés, no hace nada: lo recibe, y la *-ς* se va. El artículo cambia por lo mismo. Con esas dos marcas el orden queda libre, y se puede decir *τον καφέ θέλω*.",
    "5|Femenino y neutro: casi gratis": "Nunca tuvieron una *-ς* que perder en el que hace la acción. El femenino solo cambia el artículo, *η* → *την*, y el neutro, nada: *το* y *το*. Para saber quién hace qué con dos neutros, mirás el sentido.",
    "5|Con las personas también: Ξέρω τον Νίκο": "El castellano pone una «a» delante de las personas para que no parezcan el sujeto: «conozco **a** Nico». El griego no la necesita, porque *τον* ya lo dice.",
    "6|σε + artículo: στον, στην, στο": "*Σε* y el artículo no tienen fuerza y se dicen de un golpe, hasta que la *ε* desaparece: *σε τον* → *στον*. Lo que queda después de la *σ* es el artículo entero, y por eso cambia con el género.",
    "6|«En» y «a»: la misma palabra": "*Σε* marca el lugar y nada más. Si estás ahí o si vas para ahí ya lo dice el verbo: *είμαι στο σπίτι*, *πάω στο σπίτι*. El castellano lo dice dos veces.",
    "8|El posesivo va después": "*Μου* no es un adjetivo como «mi»: es «de mí». Y lo que dice de quién es va detrás, como en «la casa de Ana». El artículo se queda, porque la casa sigue siendo una casa determinada: *το σπίτι μου*.",
    "8|«Su»: του, της o τους": "El castellano no aclara de quién es «su casa». El griego dice literalmente «la casa de él», «de ella», «de ellos», y elige según el dueño. Lo poseído no cambia nada.",
    "8|La edad: Πόσων χρονών είσαι;": "*Χρονών* es «de años»: *είμαι τριάντα χρονών*, «soy de treinta años». Por eso va con el verbo ser y en genitivo. Con «tener» no se dice nunca.",
    "9|El masculino: -οι → -ους": "Es la misma idea del singular: la forma que hace la acción y la que la recibe tienen que distinguirse. *Οι φίλοι* llaman; *τους φίλους* los llaman a ellos.",
    "9|Μου αρέσει, μου αρέσουν": "El sujeto es lo que gusta, y *μου* es a quién le llega. Es la misma construcción que «me gusta / me gustan». La única trampa es olvidarse del plural.",
    "9|Las cantidades: ένα κιλό ντομάτες": "Para el griego, «un kilo» y «tomates» son la misma cosa dicha de dos maneras: cuánto y qué. No hay una que sea «de» la otra. Por eso van juntas, sin nada en el medio.",
    "10|El acento que se corre: -όμαστε": "El acento griego no puede quedar más atrás de la tercera sílaba desde el final. *Έρχομαι* tiene tres y le alcanza; *ερχόμαστε* tiene cuatro, y el acento tiene que avanzar.",
    "11|Θέλω να πάω: quiero ir": "El griego antiguo tenía infinitivo y lo fue perdiendo. Lo reemplazó por la frase entera, «que yo vaya», y hoy la usa para todo. Nosotros lo hacemos cuando son dos personas: «quiero que **vayas**».",
    "11|Αγοράζω, αγοράσω: las dos formas de cada verbo": "Al griego le importa menos cuándo pasa algo que cómo lo mirás: desde adentro, mientras dura, o desde afuera, entero. «Compraba» y «compré» pasaron los dos ayer, y la diferencia es esa.",
    "12|Θα είμαι, θα έχω y cómo se niega": "*Θα* viene de *θέλω να*, «quiero que», dicho cada vez más rápido. Por eso no se conjuga y va pegado delante del verbo. *Δεν* se pone antes de todo, porque niega la frase completa: *δεν θα πάω*.",
    "13|Έγραψα: la έ que se agrega": "El acento del pasado cae en la tercera sílaba desde el final. *Γραψα* tiene dos, y no hay dónde ponerlo. La *έ-* es una sílaba de apoyo que se agrega para eso, y desaparece cuando la terminación ya es larga: *γράψαμε*.",
    "13|Ήμουν: era, estaba, fui, estuve": "*Είμαι* no tiene raíz de «una sola vez»: ser y estar se ven siempre como algo que dura. Por eso hay un solo pasado, y es el contexto el que dice si traducirlo por «era» o por «fui».",
    "13|Αγόρασα: la fuerza se corre hacia atrás": "El pasado se marca por partida doble, con el final y con la fuerza que se aleja de él. Al oído es lo que más se nota: *αγοράζει* tiene la fuerza cerca del final y *αγόρασε*, lejos.",
    "14|Dónde va: con δεν, θα y να": "El pronombre se apoya en el verbo y no se deja separar de él. *Δεν*, *θα* y *να* quedan afuera, delante: *δεν το ξέρω*, *θα το πάρω*. Es el mismo orden de «no lo sé».",
    "15|Los masculinos: -ου, o sin la ς": "El genitivo dice «de». Los en *-ος* cambian a *-ου*. Los en *-ας* y *-ης* pierden la *-ς*, que era la marca del que hace la acción. El artículo *του* aparece siempre, y es el que lo hace claro.",
    "15|Los femeninos suman una ς; los neutros": "Es justo al revés del masculino: ahí la *-ς* es del que hace la acción, y acá es la marca de «de»: *η πόρτα*, *της πόρτας*. Por eso conviene mirar el artículo antes que el final.",
    "16|Μου, σου, του: a quién": "Son las mismas palabritas del posesivo. «La casa de mí» y «me da» usan la misma forma porque en los dos hay una persona a la que algo le toca. Las distingue el lugar: detrás del sustantivo es de quién, delante del verbo es a quién.",
    "17|El pronombre va detrás: πες μου, πάρ' το": "En una orden lo primero que se oye es el verbo, y el pronombre no puede quitarle ese lugar: se cuelga atrás, como en «decime». Al prohibir, *μην* ya ocupó el principio, y vuelve adelante: *μη μου πεις*.",
    "18|Με πονάει το κεφάλι: me duele la cabeza": "La cabeza hace la acción y a vos te toca. Es igual que en castellano, pero con el pronombre directo, *με*: «la cabeza me lastima a mí». Por eso no va *μου*.",
    "19|¿-θηκα, -στηκα o -τηκα? Depende de cómo termina el verbo": "El final es siempre el mismo, *-θηκα*. Lo que cambia es el choque con la última letra de la raíz: dos sonidos soplados seguidos cuestan, y uno se endurece: *-σθ-* → *-στ-*.",
    "20|Έγραφα: escribía": "Toma la raíz del presente, la que muestra la acción en marcha, y le pone el final del pasado. Es una cuenta: raíz de «seguido» + pasado = «escribía».",
    "21|Έγραφα o έγραψα: «escribía» o «escribí»": "El final es el mismo; lo que cambia es la raíz. *Γραφ-* te mete en el medio, *γραψ-* te muestra el hecho entero. Es la elección que ya hacés con «escribía» y «escribí».",
    "22|Una vez o seguido": "El castellano dice «voy a escribir» para una carta y para un diario de todos los días. El griego no puede: tiene que elegir raíz, *θα γράψω* o *θα γράφω*. Preguntate si lo podés tachar de una lista.",
    "22|Όταν φτάσω: «cuando llegue»": "Llegar pasa una vez y todavía no pasó: raíz de una vez, sin nada más. El griego no tiene un modo aparte como el subjuntivo, y *όταν* ya dice que falta. Por eso no lleva *θα*.",
    "23|Πιο… από: más… que": "*Από* es «desde»: la comparación se mide desde el otro. *Πιο ψηλός από τον Νίκο*, «más alto partiendo de Nico». Como es una preposición, lo que sigue va en acusativo.",
    "24|Ότι y πως: lo que se sabe, se dice o se cree": "El griego tiene tres «que» porque hacen tres trabajos: *που* describe algo, *ότι* trae una información, *να* trae algo que se quiere o se puede. El castellano usa «que» en los tres y deja que el modo del verbo lo aclare.",
    "25|Βαριέμαι: el presente en -ιέμαι": "Son verbos en los que la acción se queda en quien la siente: aburrirse, acordarse, quejarse. El castellano lo marca con «me»; el griego, con el final, y por eso no lleva pronombre.",
    "28|Γράφεται: el verbo con las terminaciones de -μαι": "Es el mismo final de *πλένομαι*. En los dos casos la acción cae sobre el sujeto: uno se lava, una palabra se escribe. El castellano también usa lo mismo para las dos cosas, «se lava», «se escribe».",
    "30|Χαλασμένο: un adjetivo que sale del verbo": "Cuenta el resultado, no la acción: algo se rompió antes y así quedó. Como describe a una cosa, cambia con ella: *χαλασμένη πόρτα*, *χαλασμένο κινητό*.",
    "30|El gerundio no es el «estoy -ando»": "El presente griego ya muestra la acción en marcha: *γράφω* es «escribo» y «estoy escribiendo». El gerundio quedó libre para otra cosa: decir cómo o mientras qué se hace algo, *φεύγοντας*.",
    "34|Το κράτος, του κράτους, τα κράτη": "Parecen masculinos por la *-ς*, pero son neutros: el artículo lo dice. Son una clase antigua que el griego de los libros conservó, y por eso está llena de palabras cultas: *κράτος, έθνος, μέγεθος*."
  };
})(typeof window !== "undefined" ? window : globalThis);
