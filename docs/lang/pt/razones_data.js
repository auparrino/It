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
    "1|Você: cómo se dice «vos»": "*Você* viene de *vossa mercê*, «vuestra merced», igual que nuestro «usted». Era un trato de respeto, y por eso lleva el verbo de «él». Después se volvió el trato de todos los días, pero el verbo quedó.",
    "1|Avó, avô: la e y la o de dos maneras": "El castellano tiene una sola *e* y una sola *o*, y el oído junta las dos del portugués. Son vocales distintas: con *é* la boca se abre más. *Avó* es la abuela y *avô*, el abuelo: ahí decide la vocal y nada más.",
    "1|Sou, estou, tenho": "*Ter* hace el trabajo de «tener» y, al hablar, también el de «haber»: *tem uma praia aqui*. La idea es que el lugar tiene la playa. Por eso no cambia aunque haya muchas: el que tiene es el lugar, *tem três praias*.",
    "1|Pão, bom: por la nariz": "En latín, «pan» y «mano» tenían una *n*. El castellano la conservó. El portugués dejó de pronunciarla, y lo único que quedó de ella es el aire por la nariz: *pão*, *mão*. La tilde *~* empezó siendo una *n* chiquita escrita encima.",
    "1|Tia, dia, Brasil, Rio: cómo suenan": "La lengua se adelanta sola al pasar de la *t* a la *i*, y por el camino suena «ch». Probá decir «tía» muy rápido y vas a notar que casi te sale. Brasil terminó diciéndolo así siempre.",
    "2|Los plurales de -ão": "En latín eran tres finales distintos, y el castellano los mantuvo: «-on», «-an», «-ano». El portugués los juntó a todos en *-ão*. En el plural se volvieron a separar, y por eso el castellano sirve de pista.",
    "2|Animais, flores: plurales en -l, -r, -z": "El portugués dejó caer muchas *l* que estaban entre dos vocales. *Animales* se quedó sin la suya: *anima-es*, *animais*. Es lo mismo que pasó con «color», *cor*, y con «salir», *sair*.",
    "3|No, na: en el, en la": "*Em* y *o* son dos golpes muy cortos seguidos, y al hablar se funden en uno. La *n* de *no* es lo que quedó de «en». El portugués lo escribe como suena.",
    "3|Ao, à, pelo, pela": "Si «a la playa» se escribiera *a praia*, no se distinguiría de «la playa». La tilde está para eso: avisa que hay dos *a* donde se ve una sola.",
    "4|Muito: «muy» y «mucho»": "«Muy» es «mucho» acortado: el castellano hizo dos palabras y el portugués se quedó con una. Al decir «muy», habla de la cualidad, que no es femenina ni plural, y por eso no cambia.",
    "5|Falo, como, abro: el presente": "*Eu* termina en *-o* en las tres, como en castellano. La diferencia grande está en que se usan pocas personas: *você*, *ele* y *a gente* comparten la misma forma. Por eso el portugués dice el pronombre mucho más que el castellano: sin él no se sabe quién.",
    "6|Você gosta de samba? — Gosto!": "En castellano viejo también se decía «gusto de leer». El portugués siguió por ese camino: vos sos el que hace algo. En «me gusta», en cambio, el que hace algo es la cosa, que te gusta a vos.",
    "7|Segunda, terça, quarta: los días": "Los nombres nuestros vienen de dioses romanos: martes de Marte, viernes de Venus. En Portugal la Iglesia los reemplazó por números, contando desde el domingo, para no nombrarlos.",
    "8|Estou comendo: lo que pasa ahora": "El gerundio cuenta la acción por adentro, mientras pasa. *Estar* le pone el momento. Los estados no se cuentan por adentro: por eso no va con saber o querer, salvo que algo esté cambiando.",
    "8|Vou viajar: lo que vas a hacer": "En «voy a viajar» la «a» quedó de cuando «ir» era moverse hasta un lugar. En portugués *vou* ya no habla de moverse. Es solo la marca de que algo viene después, y va pegada al verbo.",
    "9|Obrigado pela ajuda: por y para": "*Para* mira hacia adelante: el destino, la meta. *Por* mira lo que hay atrás o en el medio: la causa, el camino, el cambio. *Trabalho para você* te tiene como destino; *trabalho por você* es en tu lugar o por tu causa.",
    "9|De ônibus, de metrô, a pé": "*De* dice de qué manera lo hacés, como en «de a poco» o «de memoria». El colectivo no es el lugar donde estás, es el modo de llegar.",
    "10|Meu, minha, seu, nosso": "*Seu* sirve para *você* y para *ele*, porque los dos usan la misma persona del verbo. Al hablar eso confunde, y Brasil lo resolvió poniendo al dueño detrás: *o carro dele*, «el auto de él». Así, *seu* quedó casi siempre para «tuyo».",
    "10|Seu es «tu»; «de él» es dele": "*Você* lleva el verbo de «él», y se llevó también su «su». Como lo usás todo el día para hablar con alguien, *seu* quedó ocupado por «tu». Para «él» hizo falta otra palabra, y salió de juntar *de* y *ele*.",
    "11|Comi: «comí» y también «he comido»": "En España «he comido» acerca lo que pasó a hoy. El portugués no hace esa diferencia, y el rioplatense tampoco: decimos «hoy comí». Por eso acá tu castellano te ayuda, y el de los libros te confunde.",
    "12|Fale, coma, abra: la orden que se escribe": "No es una orden directa sino un deseo: «que usted hable». Por eso suena más respetuosa, y por eso las vocales se cruzan, como en «quiero que hable».",
    "12|Eu me levanto, você se chama": "El pronombre no tiene fuerza y se apoya en la palabra de al lado. En Portugal se cuelga del verbo; en Brasil suena más fuerte y puede abrir la frase: *me levanto cedo*. Por eso va adelante sin problema.",
    "12|Fala, olha, vem cá: la orden que se dice": "Es la orden de *tu*, que quedó viva aunque *tu* se use poco. En muchas partes de Brasil la gente dice *você* y da las órdenes con *tu*, igual que nosotros mezclamos «vos» con «te».",
    "14|Gosto de dançar, gostei do show": "En *gostar* el sujeto es la persona, al revés de «gustar»: *eu gosto*, como «yo disfruto». Lo que gusta queda como complemento y necesita su *de*, igual que «disfruto **de**». Delante de un infinitivo sigue haciendo falta: *gosto de dançar*.",
    "14|Lembro do show, esqueci a chave": "Piden *de* por la misma razón que «acordarse de» y «olvidarse de»: la cosa no recibe la acción, es el tema de lo que te pasa en la cabeza. Sin *me*, y con otra persona adentro, *lembrar* ya es hacerle acordar: *lembrei a Ana da reunião*.",
    "15|Eu sabia, eu soube: sabía, me enteré": "El imperfeito deja el estado abierto: *eu sabia*, ya lo sabía. El perfeito lo cierra, y un estado con comienzo y final se vuelve un hecho: *eu soube*, me enteré. No cambia el verbo: cambia que ahora tiene un borde.",
    "15|Eu estava dormindo quando o telefone tocou": "El imperfeito es el fondo, que ya venía pasando; el perfeito es lo que aparece encima. *Eu dormia quando o telefone tocou*: dormir no tiene principio en la frase, el teléfono sí.",
    "15|Fiquei nervoso, fiquei em casa": "La idea de fondo es terminar en un estado y seguir ahí. Puede ser un lugar, *fiquei em casa*, o una manera de estar, *fiquei nervoso*. Nosotros usamos dos verbos para eso, y con los dos ponemos «me».",
    "16|Me dá, te ligo: siempre adelante": "En Brasil estos pronombres se dicen con algo de fuerza y pueden empezar una frase: *te ligo amanhã*. En Portugal son tan débiles que necesitan apoyarse atrás del verbo. No es descuido: son dos maneras de pronunciarlos.",
    "16|Comprá-lo, vendê-la: solo al escribir": "El pronombre antes era *lo, la*, como el castellano. Pegado a un verbo terminado en *-r*, la *r* se cayó y la *l* quedó a la vista: *comprar + o* → *comprá-lo*. El acento muestra dónde estaba la fuerza.",
    "16|Vi ele, conheço ela: lo que se dice": "*O* y *a* son una sola vocal y al hablar se pierden entre las otras: en *eu o vi* casi no se oye. *Ele* tiene cuerpo. La calle eligió la que se entiende, y los libros guardaron la vieja.",
    "17|Vou trabalhar: lo que se dice": "Nosotros también decimos «voy a trabajar» mucho más que «trabajaré». El portugués de Brasil fue un paso más, y dejó *trabalharei* para lo solemne.",
    "18|Queria um café, você podia me ajudar?": "Contar el pedido como si fuera de antes lo aleja, y el otro queda más libre para decir que no. Por eso «quería un café» suena mejor que «quiero», acá y allá.",
    "19|maior, menor, melhor, pior": "Vienen hechos del latín y se usan tanto que nunca se emparejaron con los demás. Como ya dicen «más», un *mais* adelante lo diría dos veces.",
    "20|Entendi tudo, todo dia": "*Tudo* es una cosa sola, «todo eso», y no acompaña a nadie: *entendi tudo*. *Todo* acompaña a un sustantivo y cambia con él: *toda a casa*, *todos os dias*. Si detrás hay algo a qué pegarse, *todo*.",
    "20|Não sei não; vou; tô não": "El primer *não* se dice tan rápido que casi no se oye, *num sei*. El del final lo asegura. Y repetir el verbo en vez de *sim* viene del latín, que no tenía una palabra para «sí».",
    "21|Tenho dormido mal: vengo durmiendo mal": "*Ter* conserva algo de «tener»: es lo que venís juntando noche tras noche. El castellano gastó «haber» hasta que «he dormido» quiso decir solo «dormí».",
    "22|Ficou vermelho, virou médico, passei a comer menos": "El portugués pregunta qué clase de cambio fue. *Ficar* es quedar en un estado, de ánimo sobre todo; *virar* es pasar a ser otra cosa; *tornar-se* es lo mismo en ropa formal. El castellano hace un reparto parecido con «ponerse», «volverse» y «hacerse».",
    "22|Tinha entregado, foi entregue": "Con *ter* hablás de lo que alguien hizo, y va la forma que se parece al verbo. Con *ser* y *estar* hablás de cómo quedó la cosa, y va la corta, que ya es casi un adjetivo.",
    "23|Talvez ele venha": "Cuando *talvez* va delante, avisa antes de llegar al verbo que nada es seguro, y el verbo lo acompaña en subjuntivo. Si va después, el verbo ya se dijo como un hecho: *ele vem, talvez*.",
    "24|Embora esteja chovendo: aunque": "*Embora* viene de *em boa hora*, «en buena hora»: era un deseo, «que esté lloviendo, en buena hora». Por eso arrastra la forma de los deseos aunque hoy diga un hecho.",
    "24|Já que você está aqui: con un hecho": "*Porque*, *já que*, *mas* y *apesar de que* presentan un hecho y se hacen cargo. El subjuntivo aparece cuando algo se busca, se teme o se pone como condición, no cuando se informa.",
    "25|alguém que fale / alguém que fala": "Con *fala* ya la tenés en la cabeza: existe y sabés quién es. Con *fale* describís a alguien que todavía no encontraste. Es la misma diferencia que «busco a alguien que habla» y «que hable».",
    "27|Assim que, enquanto, sempre que": "El castellano usa «cuando llegues», el mismo subjuntivo que para un deseo. El portugués guardó una forma aparte para lo que todavía no pasó pero se espera: *quando você chegar*. El castellano también la tuvo («fuere»), y la dejó para las leyes.",
    "27|Como você quiser, quem chegar primeiro": "*Se você quiser* no apuesta nada: puede ser que sí o que no. Ese futuro abierto es lo que dice la forma. Con el presente, *se você quer*, suena a que ya sabés que quiere.",
    "27|Quando eu chegar: cuando llegue": "El castellano mete en una sola bolsa todo lo que no es un hecho. El portugués separa lo que se desea, *que ele chegue*, de lo que se espera que pase, *quando ele chegar*. Esta segunda no duda de que vas a llegar: solo dice que falta.",
    "28|Queria que você viesse": "El segundo verbo acompaña al primero. Si *quero* pide *venha*, *queria* se fue al pasado y lo arrastra. El castellano de los libros hace lo mismo; el rioplatense hablado aflojó, y por eso hay que prestar atención.",
    "29|É bom vocês chegarem cedo": "El infinitivo solo no nombra a nadie. Cuando hace falta decir quién, el portugués le suma la marca de persona, y se ahorra el *que* y el subjuntivo: *é bom vocês chegarem*, «es bueno que lleguen».",
    "29|Irmos, saírem: el infinitivo con persona": "«Es mejor ir» no dice quién. El castellano lo arregla cambiando toda la frase, «es mejor que vayamos». El portugués le cuelga la persona al infinitivo y listo.",
    "30|Se eu tivesse sabido, teria ido": "Son dos mundos que ya no pueden cambiar. *Tivesse feito* pone la condición en un pasado imaginado, y *teria feito*, su consecuencia. El participio, en las dos, es el que dice «ya se cerró».",
    "31|Ele disse que ia": "Su «voy» se dijo ayer, y hoy lo contás vos. El «ahora» del otro quedó en el pasado, y todo el verbo baja un paso con él: *vou* → *ia*.",
    "32|Precisa-se de garçons": "En *vendem-se casas*, las casas son las que se venden, y el verbo las sigue. En *precisa-se de garçons*, el *de* pone a los mozos detrás de una puerta: ya no pueden mandar sobre el verbo, y queda en singular.",
    "33|Chamo-me, entregou-lhe: al empezar un texto": "Por escrito se sigue la norma antigua, cuando el pronombre no podía abrir una frase. Por eso *me disseram* se vuelve *disseram-me*. Un *não* o un *que* adelante le dan dónde apoyarse, y vuelve a ir antes del verbo.",
    "34|No entanto, porém, contudo: sin embargo": "*Todavia* quería decir «por todo el camino», siempre. El castellano se quedó con «todavía sigue», y el portugués, con «aun así, sin embargo». Es la misma palabra que tomó dos rumbos.",
    "36|Vou à praia: dos a en una": "Al hablar, *a a praia* suena como una sola *a*. Si se escribiera así nomás, nadie sabría que hay dos. La tilde le avisa al que lee, y por eso solo aparece donde de verdad hay dos.",
    "38|Esse filme, eu já vi": "El que escucha ya sabe de qué hablás, porque lo pusiste primero. El castellano igual lo repite, «la vi»; el brasileño no ve la necesidad.",
    "41|Falara no es «hablara»": "En latín esa forma quería decir «había hablado». El portugués la dejó así. El castellano la fue corriendo hasta usarla para lo imaginado, y se olvidó del sentido viejo, que todavía asoma en los diarios: «el que **fuera** presidente».",
    "45|Puxar, latir, contestar, brincar": "*Puxar* y el inglés *push* son primos: los dos salen del latín *pulsare*, mover con fuerza. Al inglés le quedó la fuerza que aleja, y al portugués, la que trae algo hacia vos.",
    "47|Acredito que, não acho que, a meu ver": "Decir «creo que sí» es tomar partido, y el verbo lo afirma. Decir «no creo que» deja la idea en el aire, como algo que otros piensan, y el verbo se corre un paso.",
    "50|Custe o que custar, venha o que vier": "El primero es un deseo, «que cueste», y el segundo, el precio que todavía no conocés, «lo que vaya a costar». El castellano tenía las dos formas, «cueste lo que **costare**», y perdió la segunda."
  };
})(typeof window !== "undefined" ? window : globalThis);
