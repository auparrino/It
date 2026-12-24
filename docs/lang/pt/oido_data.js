/*
 * El oído en la oración: dos oraciones que existen, son naturales y dicen otra
 * cosa por UN sonido (o por el lugar del acento).  Se escuchan sin ver el
 * texto y el contexto no decide: decide el oído.  Todos los contrastes están
 * en la ortografía (nada de homógrafos), porque la voz grabada lee lo escrito.
 * Las palabras sueltas se practican en ascolto_data.js; acá, adentro de la
 * oración, con la velocidad y el ritmo de una frase.
 */
(function (root) {
  "use strict";

  function P(id, week, a, b, ea, eb, son, why) {
    return { id: id, week: week, a: a, b: b, ea: ea, eb: eb, son: son, why: why };
  }

  root.OIDO_DATA = [
    P("oi-01", 1, "Sou eu.", "Só eu.", "Soy yo.", "Solo yo.", "sou / só",
      "*Sou*, con ô cerrada; *só*, con ó abierta, la boca más grande."),
    P("oi-02", 2, "Tem coco na praia.", "Tem cocô na praia.", "Hay coco en la playa.", "Hay caca en la playa.", "coco / cocô",
      "*CO-co* carga la voz al principio; *co-CÔ*, al final. Conviene no equivocarse."),
    P("oi-03", 3, "É de lã.", "É de lá.", "Es de lana.", "Es de allá.", "lã / lá",
      "*Lã* sale también por la nariz; *lá*, solo por la boca."),
    P("oi-04", 3, "Que sono!", "Que sonho!", "¡Qué sueño que tengo!", "¡Qué sueño (el que soñé)!", "sono / sonho",
      "*Sono*, con n, son las ganas de dormir; *sonho*, con nh (ñ), lo que se sueña."),
    P("oi-05", 3, "Tem uma bala ali.", "Tem uma vala ali.", "Hay un caramelo ahí.", "Hay una zanja ahí.", "bala / vala",
      "En *bala* se juntan los labios; en *vala*, los dientes tocan el labio de abajo y zumba."),
    P("oi-06", 4, "É mel.", "É meu.", "Es miel.", "Es mío.", "mel / meu",
      "La l final suena u, así que decide la vocal: *mel* con é abierta, *meu* con ê cerrada."),
    P("oi-07", 4, "Que caro!", "Que carro!", "¡Qué caro!", "¡Qué auto!", "caro / carro",
      "*Caro*, con un golpecito de lengua; *carro*, con la rr brasileña, casi una j suave."),
    P("oi-08", 4, "São os pais da Bia.", "São os pães da Bia.", "Son los padres de Bia.", "Son los panes de Bia.", "pais / pães",
      "*Pães* sale por la nariz de punta a punta; *pais*, solo por la boca, como «país» en una sílaba."),
    P("oi-09", 4, "Olha esse queijo!", "Olha esse queixo!", "¡Mirá ese queso!", "¡Mirá ese mentón!", "queijo / queixo",
      "*Queijo* zumba en el medio; *queixo* es sorda, «sh»."),
    P("oi-10", 5, "Vovó mora aqui.", "Vovô mora aqui.", "La abuela vive acá.", "El abuelo vive acá.", "vovó / vovô",
      "La última o: abierta para la abuela (*vovó*), cerrada para el abuelo (*vovô*)."),
    P("oi-11", 5, "Você tem irmã?", "Você tem irmão?", "¿Tenés hermana?", "¿Tenés hermano?", "irmã / irmão",
      "Las dos son nasales, pero *irmão* termina cerrándose hacia la u."),
    P("oi-12", 5, "A fila não anda.", "A filha não anda.", "La fila no avanza.", "La hija no camina.", "fila / filha",
      "*Lh* se dice con la lengua ancha contra el paladar; *l*, solo con la punta."),
    P("oi-13", 6, "Ele quer casar.", "Ele quer caçar.", "Se quiere casar.", "Quiere cazar.", "casar / caçar",
      "La s entre vocales zumba (*casar*); la ç es la s de siempre (*caçar*). Al revés de lo que uno espera."),
    P("oi-14", 6, "Eu não ouso.", "Eu não ouço.", "No me atrevo.", "No oigo.", "ouso / ouço",
      "*Ouso* zumba en la s; *ouço* tiene la s sorda, la tuya."),
    P("oi-15", 6, "Quero chá.", "Quero já.", "Quiero té.", "Lo quiero ya.", "chá / já",
      "*Chá* es sorda, «sh»; *já* zumba. Es la «y» porteña de ahora contra la de antes."),
    P("oi-16", 7, "Quero doze.", "Quero doce.", "Quiero doce (12).", "Quiero dulce.", "doze / doce",
      "El número zumba (*doze*, con z); lo dulce, no (*doce*)."),
    P("oi-17", 8, "Cuidado com o olho!", "Cuidado com o óleo!", "¡Cuidado con el ojo!", "¡Cuidado con el aceite!", "olho / óleo",
      "*Olho* empieza con ô cerrada y termina en lh; *óleo*, con ó abierta y l simple, tiene una vocal más."),
    P("oi-18", 9, "Moro no Rio.", "Morro no Rio.", "Vivo en Río.", "Me muero en Río.", "moro / morro",
      "Una r, golpecito de lengua: vivo. Dos, el soplido de la garganta: me muero."),
    P("oi-19", 9, "Tem um camelo na praça.", "Tem um camelô na praça.", "Hay un camello en la plaza.", "Hay un vendedor ambulante en la plaza.", "camelo / camelô",
      "*ca-ME-lo* es el animal; *ca-me-LÔ*, el que vende en la vereda."),
    P("oi-20", 10, "O céu é lindo.", "O seu é lindo.", "El cielo es hermoso.", "El tuyo es hermoso.", "céu / seu",
      "*Céu*, con é abierta; *seu*, con ê cerrada. La s es igual en los dos."),
    P("oi-21", 10, "É a baba do Léo.", "É a babá do Léo.", "Es la baba de Léo.", "Es la niñera de Léo.", "baba / babá",
      "*BA-ba* se limpia; *ba-BÁ* te cuida al nene. Decide el acento."),
    P("oi-22", 11, "Ele não pode vir.", "Ele não pôde vir.", "No puede venir.", "No pudo venir.", "pode / pôde",
      "Presente con ó abierta (*pode*); pasado con ô cerrada (*pôde*)."),
    P("oi-23", 11, "Só vim ontem.", "Só vi ontem.", "Recién vine ayer.", "Recién lo vi ayer.", "vim / vi",
      "*Vim*, de venir, sale por la nariz; *vi*, de ver, no."),
    P("oi-24", 11, "Fui a pé.", "Foi a pé.", "Fui caminando.", "Fue caminando.", "fui / foi",
      "Con u, yo; con o, él o ella. Una vocal cambia de persona."),
    P("oi-25", 11, "Falo com ela.", "Falou com ela.", "Hablo con ella.", "Habló con ella.", "falo / falou",
      "*FA-lo* es ahora y yo; *fa-LOU*, con la fuerza al final, ya pasó y es otro."),
    P("oi-26", 12, "Come tudo.", "Comi tudo.", "Se come todo.", "Me comí todo.", "come / comi",
      "La e final suena casi i, así que manda el acento: *CO-me*, *co-MI*."),
    P("oi-27", 12, "Fale com a secretaria.", "Fale com a secretária.", "Hable con la secretaría (la oficina).", "Hable con la secretaria (la persona).", "secretaria / secretária",
      "*secreta-RI-a* es la oficina; *secre-TÁ-ria*, la persona."),
    P("oi-28", 13, "Perdi o metro.", "Perdi o metrô.", "Perdí el metro (la cinta de medir).", "Perdí el subte.", "metro / metrô",
      "*ME-tro* mide; *me-TRÔ* te lleva."),
    P("oi-29", 13, "O galo caiu.", "O galho caiu.", "Se cayó el gallo.", "Se cayó la rama.", "galo / galho",
      "El gallo va con l simple; con lh es una rama."),
    P("oi-30", 14, "Gosto de maio.", "Gosto de maiô.", "Me gusta mayo.", "Me gusta la malla enteriza.", "maio / maiô",
      "*MAI-o* es el mes; *mai-Ô*, el traje de baño."),
    P("oi-31", 14, "Ela gosta de rosa.", "Ela gosta de roça.", "A ella le gusta el rosa.", "A ella le gusta el campo.", "rosa / roça",
      "*Rosa* zumba en la s; *roça* tiene la s sorda."),
    P("oi-32", 14, "Eu acho assim.", "Eu ajo assim.", "Yo pienso así.", "Yo actúo así.", "acho / ajo",
      "*Acho*, de *achar*, es «sh»; *ajo*, de *agir*, zumba."),
    P("oi-33", 15, "Queimaram a manta.", "Queimaram a mata.", "Quemaron la manta.", "Quemaron el monte.", "manta / mata",
      "En *manta* la primera a sale por la nariz y no se oye una n suelta; en *mata* es una a limpia."),
    P("oi-34", 16, "Ela tem uma bola no pé.", "Ela tem uma bolha no pé.", "Tiene una pelota en el pie.", "Tiene una ampolla en el pie.", "bola / bolha",
      "*Bola*, l simple; *bolha*, con lh, duele. La primera o de *bolha* es cerrada."),
    P("oi-35", 17, "Chegaram cedo.", "Chegarão cedo.", "Llegaron temprano.", "Van a llegar temprano.", "chegaram / chegarão",
      "Suenan igual salvo el acento: *che-GA-ram* ya pasó, *chega-RÃO* todavía no."),
    P("oi-36", 19, "Adoro esse forro.", "Adoro esse forró.", "Me encanta este forro.", "Me encanta este forró (la música).", "forro / forró",
      "*FO-rro* va adentro del saco; *fo-RRÓ* se baila."),
    P("oi-37", 20, "Quebraram a tela.", "Quebraram a telha.", "Rompieron la pantalla.", "Rompieron la teja.", "tela / telha",
      "Con l simple, la pantalla; con lh, la teja."),
    P("oi-38", 22, "É um livro muito lindo.", "É um livro muito lido.", "Es un libro muy lindo.", "Es un libro muy leído.", "lindo / lido",
      "En *lindo* la i sale por la nariz; en *lido*, no."),
    P("oi-39", 22, "Esse é o preso.", "Esse é o preço.", "Ese es el preso.", "Ese es el precio.", "preso / preço",
      "*Preso* zumba; *preço*, no."),
    P("oi-40", 41, "Ele falara com ela.", "Ele falará com ela.", "Había hablado con ella.", "Va a hablar con ella.", "falara / falará",
      "*fa-LA-ra* mira muy atrás; *fala-RÁ*, adelante. Decide el acento.")
  ];
})(typeof window !== "undefined" ? window : globalThis);
