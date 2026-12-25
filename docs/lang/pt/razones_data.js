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
    "1|Tu y você: cómo tratar a alguien": "*Você* sale de *vossa mercê*, «vuestra merced», igual que «usted». Por eso va con el verbo de *ele*: *você é*. En Brasil bajó de rango y hoy es el trato de todos los días, así que hizo falta otra forma para el respeto: *o senhor, a senhora*.",
    "1|Vocales abiertas y cerradas": "El castellano tiene una sola *e* y una sola *o*, y el oído junta las dos del portugués. Son vocales distintas: con *é* la boca se abre más. *Avó* es la abuela y *avô*, el abuelo: ahí decide la vocal y nada más.",
    "1|ser, estar y ter": "*Ter* hace el trabajo de «tener» y, al hablar, también el de «haber»: *tem uma praia aqui*. La idea es que el lugar tiene la playa. Por eso no cambia aunque haya muchas: el que tiene es el lugar, *tem três praias*.",
    "3|em + artículo: no, na, nos, nas": "Es lo que hace el castellano con «al» y «del», llevado más lejos. *Em* y *o* se dicen siempre juntos y sin fuerza, y terminaron soldados: *em + o* → *no*. Quedó solo la *n* de la preposición.",
    "3|a + artículo y por + artículo": "*Por* antes era *per*, y con el artículo viejo *lo* daba *pelo*. Hoy se dice *por* cuando va solo, pero la unión guarda la forma antigua. Con *a + a* las dos vocales se funden en una, y el acento de *à* avisa que ahí hay dos.",
    "5|-ar, -er, -ir en presente": "*Eu* termina en *-o* en las tres, como en castellano. La diferencia grande está en que se usan pocas personas: *você*, *ele* y *a gente* comparten la misma forma. Por eso el portugués dice el pronombre mucho más que el castellano: sin él no se sabe quién.",
    "8|estar + gerúndio: lo que está pasando": "El gerundio cuenta la acción por adentro, mientras pasa. *Estar* le pone el momento. Los estados no se cuentan por adentro: por eso no va con saber o querer, salvo que algo esté cambiando.",
    "9|Por y para: lo que cambia": "*Para* mira hacia adelante: el destino, la meta. *Por* mira lo que hay atrás o en el medio: la causa, el camino, el cambio. *Trabalho para você* te tiene como destino; *trabalho por você* es en tu lugar o por tu causa.",
    "10|Los posesivos": "*Seu* sirve para *você* y para *ele*, porque los dos usan la misma persona del verbo. Al hablar eso confunde, y Brasil lo resolvió poniendo al dueño detrás: *o carro dele*, «el auto de él». Así, *seu* quedó casi siempre para «tuyo».",
    "12|Imperativo de você": "Una orden no describe algo que pasa: pide que pase. Por eso toma la forma del subjuntivo, como «hable» en castellano. En la calle también se oye *fala!*, que es más directo y más de confianza.",
    "12|Reflexivos: el pronombre adelante": "El pronombre no tiene fuerza y se apoya en la palabra de al lado. En Portugal se cuelga del verbo; en Brasil suena más fuerte y puede abrir la frase: *me levanto cedo*. Por eso va adelante sin problema.",
    "14|Con infinitivo, en negativo y en pasado": "En *gostar* el sujeto es la persona, al revés de «gustar»: *eu gosto*, como «yo disfruto». Lo que gusta queda como complemento y necesita su *de*, igual que «disfruto **de**». Delante de un infinitivo sigue haciendo falta: *gosto de dançar*.",
    "14|lembrar de y esquecer de": "Piden *de* por la misma razón que «acordarse de» y «olvidarse de»: la cosa no recibe la acción, es el tema de lo que te pasa en la cabeza. Si sacás el *de*, el verbo la toma como objeto, *lembrar algo a alguém*, y cambia el sentido.",
    "15|Verbos que cambian de sentido": "El imperfeito deja el estado abierto: *eu sabia*, ya lo sabía. El perfeito lo cierra, y un estado con comienzo y final se vuelve un hecho: *eu soube*, me enteré. No cambia el verbo: cambia que ahora tiene un borde.",
    "15|La acción interrumpida": "El imperfeito es el fondo, que ya venía pasando; el perfeito es lo que aparece encima. *Eu dormia quando o telefone tocou*: dormir no tiene principio en la frase, el teléfono sí.",
    "16|El pronombre va delante": "En Brasil estos pronombres se dicen con algo de fuerza y pueden empezar una frase: *te ligo amanhã*. En Portugal son tan débiles que necesitan apoyarse atrás del verbo. No es descuido: son dos maneras de pronunciarlos.",
    "16|Tras -r, -s, -z: -lo, -la, -los, -las": "El pronombre antes era *lo, la*, como el castellano. Pegado a un verbo terminado en *-r*, la *r* se cayó y la *l* quedó a la vista: *comprar + o* → *comprá-lo*. El acento muestra dónde estaba la fuerza.",
    "19|maior, menor, melhor, pior": "Vienen hechos del latín y se usan tanto que nunca se emparejaron con los demás. Como ya dicen «más», un *mais* adelante lo diría dos veces.",
    "20|tudo ≠ todo": "*Tudo* es una cosa sola, «todo eso», y no acompaña a nadie: *entendi tudo*. *Todo* acompaña a un sustantivo y cambia con él: *toda a casa*, *todos os dias*. Si detrás hay algo a qué pegarse, *todo*.",
    "20|«Não sei não»: negar al final": "El *não* de adelante, al hablar rápido, casi se pierde: *num sei*. El del final lo repone, con toda la voz. Por eso suena enfático y de confianza, y no va por escrito.",
    "22|virar, tornar-se, passar a, ficar: cambiar de estado": "El portugués pregunta qué clase de cambio fue. *Ficar* es quedar en un estado, de ánimo sobre todo; *virar* es pasar a ser otra cosa; *tornar-se* es lo mismo en ropa formal. El castellano hace un reparto parecido con «ponerse», «volverse» y «hacerse».",
    "23|Duda: talvez, é possível que": "Cuando *talvez* va delante, avisa antes de llegar al verbo que nada es seguro, y el verbo lo acompaña en subjuntivo. Si va después, el verbo ya se dijo como un hecho: *ele vem, talvez*.",
    "24|embora: siempre subjuntivo": "*Embora* no pone el acento en si es cierto: dice «esto no pesa». La lluvia existe, pero queda en segundo plano frente a lo que sigue. El castellano deja elegir («aunque llueve», «aunque llueva»); el portugués lo dejó fijo.",
    "24|Los que no piden subjuntivo": "*Porque*, *já que*, *mas* y *apesar de que* presentan un hecho y se hacen cargo. El subjuntivo aparece cuando algo se busca, se teme o se pone como condición, no cuando se informa.",
    "25|alguém que fale / alguém que fala": "Con *fala* ya la tenés en la cabeza: existe y sabés quién es. Con *fale* describís a alguien que todavía no encontraste. Es la misma diferencia que «busco a alguien que habla» y «que hable».",
    "27|Los momentos futuros": "El castellano usa «cuando llegues», el mismo subjuntivo que para un deseo. El portugués guardó una forma aparte para lo que todavía no pasó pero se espera: *quando você chegar*. El castellano también la tuvo («fuere»), y la dejó para las leyes.",
    "27|Condiciones abiertas: se, como, onde, quem": "*Se você quiser* no apuesta nada: puede ser que sí o que no. Ese futuro abierto es lo que dice la forma. Con el presente, *se você quer*, suena a que ya sabés que quiere.",
    "29|Con un sujeto propio": "El infinitivo solo no nombra a nadie. Cuando hace falta decir quién, el portugués le suma la marca de persona, y se ahorra el *que* y el subjuntivo: *é bom vocês chegarem*, «es bueno que lleguen».",
    "30|Se tivesse…, teria…": "Son dos mundos que ya no pueden cambiar. *Tivesse feito* pone la condición en un pasado imaginado, y *teria feito*, su consecuencia. El participio, en las dos, es el que dice «ya se cerró».",
    "31|Ele disse que ia": "Su «voy» se dijo ayer, y hoy lo contás vos. El «ahora» del otro quedó en el pasado, y todo el verbo baja un paso con él: *vou* → *ia*.",
    "33|Ênclise por defecto": "Por escrito se sigue la norma antigua, cuando el pronombre no podía abrir una frase. Por eso *me disseram* se vuelve *disseram-me*. Un *não* o un *que* adelante le dan dónde apoyarse, y vuelve a ir antes del verbo."
  };
})(typeof window !== "undefined" ? window : globalThis);
