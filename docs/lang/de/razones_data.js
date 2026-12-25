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
    "1|Vocales, diéresis y diptongos": "La diéresis no es un adorno: es otra vocal. La *ü* es una *i* dicha con los labios de *u*, y la *ö*, una *e* con los labios de *o*. Nació de una *e* chiquita escrita arriba, y por eso *ue* y *oe* la reemplazan si el teclado no la tiene.",
    "3|Masculino, femenino y neutro": "El género es una clase de palabras, no de cosas: *das Mädchen* es neutro porque todo lo que termina en *-chen* lo es. Importa tanto porque el sustantivo casi no cambia, y es el artículo el que lleva la información de quién hace qué.",
    "4|Raíz en -t o -d: una e de apoyo": "*Arbeit-st* y *arbeit-t* no se pueden decir: se amontonan las consonantes o la *t* desaparece. La *e* está para que la terminación se escuche. No significa nada.",
    "4|El acusativo: solo cambia el masculino": "El artículo tiene que mostrar si algo hace la acción o la recibe. Con el masculino lo logra: *der* hace, *den* recibe. En el femenino, el neutro y el plural las dos formas terminaron iguales con el tiempo, y ahí lo aclara el orden.",
    "4|möchte: lo que querrías": "Es una forma del condicional: «me gustaría». Pone el deseo un paso más lejos de la realidad, y por eso suena amable. *Ich will* lo planta como una decisión.",
    "6|La trampa de halb": "El alemán mira la hora que se está llenando: *halb acht* es «la mitad de la octava hora», o sea, siete y media. El castellano cuenta lo que ya pasó desde las siete.",
    "7|können: poder y saber": "La palabra es prima de *kennen*, conocer: poder hacer algo es, primero, saber hacerlo. Por eso alcanza con *ich kann Deutsch*, sin otro verbo.",
    "7|dürfen y sollen: permiso y encargo": "En los dos hay otra persona atrás. *Dürfen*: alguien lo permite. *Sollen*: alguien lo pidió. Con *müssen* no hay nadie: la obligación está en la cosa misma.",
    "9|Imperativo con du": "Se saca lo que marca la persona, *du* y *-st*, porque el otro está enfrente y ya sabe que es él. Queda la raíz desnuda: *kommst* → *komm!*",
    "10|«su»: sein, ihr o Ihr": "El castellano mira solo lo poseído («su casa»). El alemán mira a los dos: la palabra la elige el dueño, *sein* de él, *ihr* de ella, y la terminación, la cosa: *seine Wohnung*.",
    "10|es gibt: hay": "Quiere decir «ello da». El sujeto es ese *es*, que no nombra nada, y lo que hay es lo que él da: el objeto. Por eso va en acusativo y el verbo queda en singular aunque haya cien.",
    "12|Los participios del viaje": "Es el corchete de siempre: el verbo que lleva la persona va segundo, y el que lleva el sentido cierra. El que escucha espera hasta el final para saber qué pasó, y esa última palabra es la que más pesa.",
    "12|sein, bleiben, passieren": "*Haben* mira algo que hiciste; *sein* mira al que cambió o quedó. *Bleiben* y *sein* no mueven nada, pero hablan solo del sujeto, no de un objeto, y se quedaron de ese lado.",
    "13|Los artículos en dativo": "El dativo marca al que le llega algo: *ich helfe dem Mann*, «le doy ayuda al hombre». El castellano lo marca con «a»; el alemán, con la *-m* o la *-r* del artículo. La preposición, cuando está, ya no hace falta que lo repita.",
    "13|Verbos que piden dativo": "*Helfen, danken, gefallen*: en todos hay alguien al que le llega algo, no una cosa que se toca o se transforma. En castellano también se ve: «le ayudo», «le agradezco», «le gusta».",
    "13|gefallen y schmecken": "Funcionan como «gustar»: la cosa hace la acción y la persona la recibe. *Das Buch gefällt mir* es «el libro me gusta». Por eso el verbo concuerda con el libro.",
    "14|¿Dónde o adónde?": "El dativo es quieto y el acusativo se mueve hacia un blanco. *Ich gehe in den Park*: el parque es la meta. *Ich bin im Park*: es donde ya estoy. El verbo ayuda, pero lo que cuenta es si se cruza el borde: caminar adentro del parque es *im Park*.",
    "14|hängen, setzen y sitzen": "Hay pares: uno pone y otro está. *Setzen* sienta a alguien, *sitzen* es estar sentado. El que pone lleva acusativo, porque algo va a un lugar; el que está, dativo.",
    "15|Dativo y plural: siempre -en": "El artículo ya mostró el caso y el número. El adjetivo no tiene que repetirlo, y se queda con la terminación neutra, *-en*. Trabaja solo cuando el artículo no dice nada: *ein kleiner Hund*.",
    "16|Más … que: -er als": "El alemán pega el «más» a la palabra, como nosotros en «mejor» o «mayor», pero con todas. Por eso un *mehr* adelante lo diría dos veces.",
    "18|denn: el «porque» que no mueve nada": "*Weil* mete la causa adentro de la oración: es una parte más, y el verbo se va al final para mostrarlo. *Denn* pone una oración completa al lado de otra, como un punto con una razón. Por eso el orden no cambia.",
    "19|Sin artículo: guter Kaffee, nette Kollegen": "Alguien tiene que mostrar el género y el caso. Si no hay artículo, el trabajo le toca al adjetivo, y toma su terminación: *de**r** Kaffee* → *gute**r** Kaffee*.",
    "20|zum, zur, beim, vom · zu o nach": "*Nach* apunta a un nombre en el mapa: *nach Berlin*. *Zu* lleva hasta una persona o un lugar con una función: *zum Arzt*, *zur Post*. Y se funden porque el artículo sin fuerza se apoya en la preposición, como «al».",
    "21|¿Perfekt o Präteritum?": "En el alemán hablado no es una diferencia de tiempo, como «comí» y «he comido»: es de canal. Se habla en Perfekt y se narra por escrito en Präteritum. *Sein*, *haben* y los modales quedaron en Präteritum también al hablar porque son más cortos.",
    "22|Sentimientos: sich freuen auf / über": "La preposición dice hacia dónde mira el sentimiento. *Auf* mira a algo que viene, como quien espera; *über*, a algo que ya está ahí.",
    "22|darauf, dass…: anunciar una oración": "La preposición necesita algo atrás, y una oración entera no puede ir en ese lugar. *Da-* se lo ocupa, «en eso», y la oración llega después: *ich freue mich darauf, dass du kommst*.",
    "23|Infinitivo con zu": "Si los dos verbos tienen el mismo sujeto, no hace falta nombrarlo otra vez, y alcanza el infinitivo. *Zu* marca dónde empieza ese segundo verbo. Los modales no lo llevan porque forman un solo bloque con él.",
    "23|damit: para que (otro sujeto)": "*Um … zu* tiene un infinitivo, y un infinitivo no puede decir quién. Si el que hace la segunda acción es otro, hay que nombrarlo, y para eso está *damit*. Es la diferencia entre «para» y «para que».",
    "24|dem, der, dem, denen: el relativo en dativo": "El relativo mira para los dos lados. El género lo copia del sustantivo de atrás; el caso se lo da el verbo de adelante. *Der Mann, dem ich helfe*: masculino por *Mann*, dativo por *helfen*.",
    "25|könnte, müsste, sollte, dürfte": "La diéresis aleja la acción de la realidad: *konnte* es «podía», pasó; *könnte* es «podría», está en el aire. En castellano ese trabajo lo hace la terminación «-ía».",
    "26|wegen y trotz": "Vienen de sustantivos: *wegen* es «por los caminos de», *trotz*, «a despecho de». Lo que sigue es su dueño, y el dueño va en genitivo. Al hablar muchos usan dativo; por escrito se cuida.",
    "27|werden + participio": "*Werden* es «pasar a ser». Con un participio, algo pasa a estar hecho: *das Haus wird gebaut*. Con *sein* ya está hecho: *das Haus ist gebaut*. El castellano dice «es construida» y «está construida».",
    "27|Pasiva sin sujeto: Hier wird geraucht": "El alemán necesita algo en el primer lugar, pero no necesita un sujeto. Se cuenta solo la actividad: «acá se fuma». El verbo queda en singular porque no hay con quién concordar.",
    "30|Sin wenn: el auxiliar adelante": "El verbo adelante es la marca de una pregunta, y una pregunta también deja algo abierto. *Hätte ich Zeit…* suena a «¿tuviera tiempo?», y con eso alcanza: *wenn* sobra.",
    "35|Cuando el Konjunktiv I no se nota: el II": "El Konjunktiv I avisa «lo dice otro». Si la forma es igual a la común (*sie haben*), el aviso no se escucha. Se toma prestada la del II, que sí se distingue: *sie hätten*."
  };
})(typeof window !== "undefined" ? window : globalThis);
