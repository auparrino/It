# -*- coding: utf-8 -*-
"""Estação 3 — Mar Aberto (semanas 27-39, B1 → B2)."""

LESSONS = {

27: {
"intro": ("«Cuando **llegue**», «si **querés**», «apenas **pueda**»: para lo que todavía no pasó, "
   "el portugués tiene una forma propia que el castellano perdió, *quando eu **chegar***. Se"
   " oye todo el tiempo. En la mayoría de los verbos es igual al infinitivo, así que es más "
   "fácil de lo que parece."),
"parts": [
 {"h": "La forma: regulares e irregulares", "blocks": [0, 1, 2]},
 {"h": "ver / vir y los momentos futuros", "blocks": [3, 4]},
 {"h": "Condiciones abiertas y la principal", "blocks": [5, 6]},
 {"h": "Quanto mais, melhor", "blocks": [7]},
],
"blocks": [
 {"h": "Quando eu chegar: cuando llegue",
  "r": ("Después de *quando*, *se* y *assim que* (apenas), si hablás de algo que todavía no pasó:"
   " ***quando** eu **chegar**, te ligo*, cuando llegue, te llamo; ***se** você **quiser***,"
   " si querés."),
  "p": [("Se llama *futuro do subjuntivo*, y vas a ver ese nombre en las consignas. El castellano "
    "también lo tuvo: queda en «sea lo que **fuere**».")],
  "ex": [["Quando eu *chegar* em Copacabana, te ligo.", "Cuando llegue a Copacabana, te llamo."],
   ["Se você *quiser*, a gente vai à praia.", "Si querés, vamos a la playa."],
   ["Assim que ela *puder*, ela vem.", "Apenas pueda, viene."],
   ["Enquanto eu *estiver* no Rio, moro em Botafogo.", "Mientras esté en Río, vivo en Botafogo."]],
  "warn": ("«Cuando **llegue**» te empuja a decir *quando eu chegue*. Es el error más común de los "
   "que hablamos castellano.")},

 {"h": "Voltar, voltarmos, voltarem",
  "q": [{"prompt": "Completá: Quando nós ___ (terminar) a mudança, a gente descansa.",
    "answer": "terminarmos",
    "options": ["terminarmos", "terminemos", "terminamos"],
    "why": "*Quando* hacia adelante pide futuro do subjuntivo, y con *nós* suma *-mos*: *terminarmos*."},
   {"prompt": "Completá: Se vocês ___ (comer) açaí, vão adorar.",
    "answer": "comerem",
    "options": ["comerem", "comam", "comem"],
    "why": "*Se* hacia adelante pide futuro do subjuntivo, y con *vocês* suma *-em*: *comerem*."}],
  "r": ("En los verbos regulares es el infinitivo tal cual: *quando você **voltar***. Con *nós* "
   "se agrega *-mos*, *se nós **sairmos***, y con *eles*, *-em*, *quando eles **abrirem***."),
  "table": {"head": ["", "falar", "comer", "abrir"],
   "rows": [["eu", "falar", "comer", "abrir"],
    ["ele / você", "falar", "comer", "abrir"],
    ["nós", "falarmos", "comermos", "abrirmos"],
    ["eles / vocês", "falarem", "comerem", "abrirem"]]},
  "ex": [["Quando você *voltar*, me avisa.", "Cuando vuelvas, avisame."],
   ["Se nós *sairmos* cedo, pegamos o metrô vazio.", "Si salimos temprano, agarramos el subte vacío."],
   ["Quando eles *abrirem* a loja, eu compro.", "Cuando abran el local, compro."]]},

 {"h": "Tiver, fizer, puder, quiser",
  "r": ("Los irregulares salen del pasado. Tomá la forma de *eles* y sacale *-am*. De *tiveram*, "
    "tuvieron, queda ***tiver***. De *fizeram*, hicieron, queda ***fizer***. De *puderam*, "
    "pudieron, queda ***puder***."),
  "p": [("Los que más vas a usar son *tiver*, *puder*, *quiser*, *for* y *estiver*. Aprendelos "
     "con *se* o con *quando* adelante: *quando eu tiver tempo* es «cuando tenga tiempo» y "
     "*se você quiser*, «si querés».")],
  "table": {"head": ["Infinitivo", "Perfeito (eles)", "Futuro do subj.", "Ejemplo"],
   "rows": [["ser (ser) / ir (ir)", "foram", "for", "quando eu for rico (cuando sea rico)"],
    ["ter (tener)", "tiveram", "tiver", "quando eu tiver tempo (cuando tenga)"],
    ["estar (estar)", "estiveram", "estiver", "enquanto você estiver aqui (mientras estés)"],
    ["fazer (hacer)", "fizeram", "fizer", "se fizer sol (si hace sol)"],
    ["poder (poder)", "puderam", "puder", "assim que puder (apenas pueda)"],
    ["querer (querer)", "quiseram", "quiser", "se Deus quiser (si Dios quiere)"],
    ["saber (saber)", "souberam", "souber", "quando souber (cuando sepas)"],
    ["dizer (decir)", "disseram", "disser", "o que ele disser (lo que diga)"],
    ["trazer (traer)", "trouxeram", "trouxer", "se você trouxer vinho (si traés vino)"],
    ["dar (dar)", "deram", "der", "se der tempo (si da el tiempo)"],
    ["pôr (poner)", "puseram", "puser", "onde você puser a mala (donde pongas)"],
    ["haver (haber)", "houveram", "houver", "se houver vaga (si hay lugar)"]]},
  "ex": [["Quando eu *tiver* tempo, vou ao Pão de Açúcar.", "Cuando tenga tiempo, voy al Pan de Azúcar."],
   ["Se você *fizer* a feijoada, eu levo a caipirinha.", "Si hacés la feijoada, llevo la caipiriña."],
   ["Se Deus *quiser*!", "¡Si Dios quiere! (fórmula fija)"]]},

 {"h": "Se eu vir, quando eu vier, quando eu for",
  "q": [{"prompt": "«Cuando veas a Bia, dale un beso.» → Quando você ___ a Bia, dá um beijo nela.",
    "answer": "vir",
    "options": ["vir", "ver", "vier"],
    "why": "El de *ver* es *vir*, porque sale de *viram*; *vier* es el de *vir*, venir."},
   {"prompt": "«Si venís a Río…» → Se você ___ ao Rio…",
    "answer": "vier",
    "options": ["vier", "vir", "vem"],
    "why": "El de *vir*, venir, es *vier*, porque sale de *vieram*; *vir* es el de *ver*."}],
  "r": ("Dos se cruzan. El de *ver* es ***vir***: *se você **vir** o Rafa*, si ves a Rafa. El de "
   "*vir* es ***vier***: *quando você **vier***, cuando vengas."),
  "p": ["*For* sirve para *ser* y para *ir*: *quando eu **for** velho*, *se a gente **for** ao Maracanã*."],
  "ex": [["Se você *vir* o Rafa, fala com ele.", "Si ves a Rafa, hablá con él."],
   ["Quando vocês *vierem* a Salvador, fiquem lá em casa.", "Cuando vengan a Salvador, quédense en casa."],
   ["Quando eu *for* velho, vou morar em Santa Teresa.", "Cuando sea viejo, voy a vivir en Santa Teresa."],
   ["Se a gente *for* ao Maracanã, eu te chamo.", "Si vamos al Maracaná, te aviso."]],
  "warn": "*Quando eu ver* lo dicen hasta los brasileños. Escrito, está mal."},

 {"h": "Assim que, enquanto, sempre que",
  "r": ("Va con todas las palabras que marcan un momento por venir: *assim que* (apenas), "
   "*enquanto* (mientras), *depois que*, *sempre que* (siempre que): ***enquanto** você "
   "**estiver** aqui, a casa é sua*."),
  "ex": [["*Assim que* o bloco *passar*, a gente vai pra Lapa.", "Apenas pase el bloco, vamos a Lapa."],
   ["*Logo que* eu *souber* o resultado, te conto.", "Apenas sepa el resultado, te cuento."],
   ["*Enquanto* você *estiver* aqui, a casa é sua.", "Mientras estés acá, la casa es tuya."],
   ["*Sempre que* você *quiser*, pode vir.", "Siempre que quieras, podés venir."],
   ["*Depois que* eles *se mudarem*, a gente visita.", "Después de que se muden, los visitamos."]],
  "warn": "Dos no entran: *antes que* y *até que*. Ahí va la forma de la semana 24, *antes que **chova***.",
  "more": [("Si el hecho es habitual o ya pasó, va indicativo como en español: *quando eu chego em "
    "casa, tomo banho* (siempre); *quando cheguei, ela saiu* (ayer). El futuro do subjuntivo "
    "es solo para lo que todavía no pasó.")]},

 {"h": "Como você quiser, quem chegar primeiro",
  "q": [{"prompt": "«Vení como quieras.» → Vem como você ___.",
    "answer": "quiser",
    "options": ["quiser", "queira", "quer"],
    "why": "«Como quieras» mira adelante y va en futuro do subjuntivo: *querer → quiser*."}],
  "r": ("También cuando dejás algo abierto: *faz **como** você **quiser***, hacé como quieras; "
   "***quem chegar** primeiro*, el que llegue primero; ***onde** você **estiver***, donde "
   "estés."),
  "ex": [["*Se* *chover*, a gente fica em casa.", "Si llueve, nos quedamos en casa."],
   ["Faz *como* você *achar* melhor.", "Hacé como te parezca mejor."],
   ["*Quem* *chegar* primeiro pega a mesa do boteco.", "El que llegue primero agarra la mesa del bar."],
   ["*O que* você *decidir*, eu apoio.", "Lo que decidas, te apoyo."],
   ["*Onde* você *estiver*, eu vou.", "Donde estés, voy."]],
  "more": [("Ojo con el calco. El castellano dice «quien quiera», «lo que digas», «adonde vayas». "
     "Cuando es algo que todavía no pasó, el portugués usa el futuro do subjuntivo: *quem "
     "quiser*, *o que você disser*, *aonde você for*. En el mail formal son fórmulas: *para o "
     "que for necessário*, *como preferir*.")]},

 {"h": "Se chover, fico em casa",
  "r": ("La otra mitad de la frase es libre: *se chover, **fico** em casa*, ***vou ficar** em "
   "casa*, o una orden, *quando chegar, **me liga***."),
  "ex": [["Se der tempo, *passo* na feira.", "Si da el tiempo, paso por la feria."],
   ["Quando a mudança acabar, *vou descansar*.", "Cuando termine la mudanza, voy a descansar."],
   ["Se vocês se mudarem para Niterói, *terão* uma vista linda.", "Si se mudan a Niterói, van a tener una vista hermosa."],
   ["Quando souber o preço do aluguel, *me conta*.", "Cuando sepas el precio del alquiler, contame."],
   ["Quando a Constituição de 1988 *fizer* cinquenta anos, *será* 2038.",
    "Cuando la Constitución de 1988 cumpla cincuenta años, será 2038."]],
  "tip": "Dos frases hechas de todos los días: *se der*, si se puede, y *quando der*, cuando se pueda.",
  "more": ["En presente, *dá para* (*dá pra*) + infinitivo = se puede: *dá pra ir a pé*, *não dá para mudar*.",
   ("Este tiempo aparece en contratos y leyes (*quem infringir…*, *se houver…*), y el español"
    " jurídico todavía tiene su gemelo: «el que infringiere». En portugués está vivo en la "
    "calle: *se Deus quiser*, *quando der*, *seja o que for*.")]},

 {"h": "Quanto mais, melhor: «cuanto más…»",
  "q": [{"prompt": "«Cuanto más practiques, mejor vas a hablar.»",
    "answer": "Quanto mais você praticar, melhor vai falar.",
    "options": ["Quanto mais você praticar, melhor vai falar.", "Quanto mais você praticasse, melhor vai falar.", "Quanto mais você praticou, melhor vai falar."],
    "why": "Todavía no pasó: futuro do subjuntivo, *praticar*."},
   {"prompt": "«Cuanto antes, mejor.»",
    "answer": "Quanto antes, melhor.",
    "options": ["Quanto antes, melhor.", "Quanto antes, mais melhor.", "Quando antes, melhor."],
    "why": "*Melhor* ya es «mejor», y *quanto* no es *quando*."}],
  "r": ("«Cuanto más, mejor» es *quanto mais, melhor*. Si pasa siempre, los dos verbos en "
   "presente: *quanto mais **leio**, mais aprendo*. Si es para adelante, el primero cambia: "
   "*quanto mais você **praticar**, melhor vai falar*."),
  "table": {"head": ["Cuándo", "Portugués", "Castellano"],
   "rows": [["siempre", "Quanto mais leio, mais aprendo.", "Cuanto más leo, más aprendo."],
    ["lo que viene", "Quanto mais você praticar, mais fácil vai ficar.", "Cuanto más practiques, más fácil va a ser."],
    ["con menos", "Quanto menos gente, melhor.", "Cuanta menos gente, mejor."],
    ["sin verbo", "Quanto antes, melhor.", "Cuanto antes, mejor."]]},
  "ex": [["*Quanto mais* leio, *mais* aprendo.", "Cuanto más leo, más aprendo."],
   ["*Quanto mais* você *praticar*, melhor vai falar.", "Cuanto más practiques, mejor vas a hablar."],
   ["*Quanto menos* gente, melhor.", "Cuanta menos gente, mejor."],
   ["Me liga *quanto antes*!", "¡Llamame cuanto antes!"]]},
]},

28: {
"intro": ("«Si **pudiera**, viajaría», «quería que **vinieras**», «como si **fuera** de acá». Va en"
   " los mismos lugares que en castellano, y se reconoce por la doble *s*: *pudesse*, "
   "*viesse*, *fosse*."),
"parts": [
 {"h": "La forma en -sse", "blocks": [0, 1, 2]},
 {"h": "Se eu pudesse, viajaria", "blocks": [3, 4]},
 {"h": "Queria que, como se, y la trampa del -ra", "blocks": [5, 6]},
 {"h": "Opinar por escrito", "blocks": [7, 8]},
],
"blocks": [
 {"h": "Falasse, comesse, partisse",
  "r": ("Es nuestro «hablase», «comiese»: *se eu **falasse** bem*, si hablara bien. Se arma "
   "sacándole *-ram* al pasado de *eles* y poniendo *-sse*: *falaram*, *fala**sse***."),
  "p": ["Se llama *imperfeito do subjuntivo*."],
  "table": {"head": ["", "falar", "comer", "partir", "ser / ir"],
   "rows": [["eu", "falasse", "comesse", "partisse", "fosse"],
    ["ele / você", "falasse", "comesse", "partisse", "fosse"],
    ["nós", "falássemos", "comêssemos", "partíssemos", "fôssemos"],
    ["eles / vocês", "falassem", "comessem", "partissem", "fossem"]]},
  "ex": [["Se eu *falasse* bem, trabalharia no Brasil.", "Si hablara bien, trabajaría en Brasil."],
   ["Se ela *comesse* menos açúcar…", "Si comiera menos azúcar…"],
   ["Se o ônibus *partisse* agora, chegaríamos a tempo.", "Si el micro partiera ahora, llegaríamos a tiempo."],
   ["Se nós *fôssemos* ricos, moraríamos no Leblon.", "Si fuéramos ricos, viviríamos en Leblon."]]},

 {"h": "Tivesse, fizesse, viesse, soubesse",
  "q": [{"prompt": "Completá: Se eu ___ (ter) coragem, largaria tudo.",
    "answer": "tivesse",
    "options": ["tivesse", "tinha", "tiver"],
    "why": "Lo imaginado, tras *se*, va con *-sse*: *tiveram → tivesse*; *tiver* diría que es posible."},
   {"prompt": "Completá: Se você ___ (vir) ao Rio, eu te mostraria a Lapa.",
    "answer": "viesse",
    "options": ["viesse", "visse", "vier"],
    "why": "*Vir* hace *vieram → viesse*; *visse* es de *ver*, y *vier* diría que es posible."}],
  "r": ("Salen del mismo lugar, así que ya los sabés: *tiveram*, ***tivesse***; *fizeram*, "
   "***fizesse***; *vieram*, ***viesse***; *souberam*, ***soubesse***."),
  "table": {"head": ["Infinitivo", "Perfeito (eles)", "Imperf. do subj.", "Ejemplo"],
   "rows": [["ter (tener)", "tiveram", "tivesse", "se eu tivesse tempo (si tuviera)"],
    ["estar (estar)", "estiveram", "estivesse", "se ela estivesse aqui (si estuviera)"],
    ["fazer (hacer)", "fizeram", "fizesse", "se fizesse sol (si hiciera sol)"],
    ["poder (poder)", "puderam", "pudesse", "se eu pudesse (si pudiera)"],
    ["querer (querer)", "quiseram", "quisesse", "se você quisesse (si quisieras)"],
    ["vir (venir)", "vieram", "viesse", "queria que viesse (que viniera)"],
    ["ver (ver)", "viram", "visse", "se você visse o mar (si vieras)"],
    ["saber (saber)", "souberam", "soubesse", "se eu soubesse (si supiera)"],
    ["dizer (decir)", "disseram", "dissesse", "se ele dissesse a verdade (si dijera)"],
    ["trazer (traer)", "trouxeram", "trouxesse", "pediu que eu trouxesse (que trajera)"],
    ["dar (dar)", "deram", "desse", "se desse (si se pudiera)"],
    ["pôr (poner)", "puseram", "pusesse", "se pusesse sal (si pusiera sal)"],
    ["haver (haber)", "houveram", "houvesse", "se houvesse vaga (si hubiera lugar)"]]},
  "ex": [["Se eu *soubesse*, te contaria.", "Si supiera, te contaría."],
   ["Se *desse*, eu ia.", "Si se pudiera, iría."],
   ["Se você *visse* o pôr do sol no Arpoador…", "Si vieras la puesta de sol en el Arpoador…"]],
  "tip": "*Se desse* es «si se pudiera»: *se **desse**, eu ia hoje*."},

 {"h": "Pudéssemos, tivéssemos, fôssemos",
  "q": [{"prompt": "«Si pudiéramos, nos quedaríamos más.»",
    "stem": "Se nós ___, ficaríamos mais.",
    "answer": "pudéssemos",
    "options": ["pudéssemos", "pudermos", "podíamos"],
    "why": "Lo imaginado con *nós* lleva *-ssemos* y tilde: *pudéssemos*; *pudermos* diría que es posible."}],
  "r": ("Con *nós* la palabra se alarga y lleva una tilde: *se **pudéssemos***, si pudiéramos; "
   "*se **fôssemos** ricos*, si fuéramos ricos."),
  "ex": [["Se *tivéssemos* grana, íamos para Noronha.", "Si tuviéramos plata, íbamos a Noronha."],
   ["Ela queria que *fôssemos* juntos.", "Ella quería que fuéramos juntos."],
   ["Se *pudéssemos*, ficaríamos mais.", "Si pudiéramos, nos quedaríamos más."]],
  "warn": "En los verbos regulares en *-er* la tilde es el sombrerito: *comêssemos*."},

 {"h": "Se eu pudesse, viajaria",
  "q": [{"prompt": "«Si pudiera, iría.» → Se eu ___, iria.",
    "answer": "pudesse",
    "options": ["pudesse", "poderia", "puder"],
    "why": "Tras *se*, lo imaginado va con *-sse*, nunca con *-ria*: *se eu pudesse*."},
   {"prompt": "«Si tuviera tiempo, te ayudaría.» → Se eu tivesse tempo, te ___.",
    "answer": "ajudaria",
    "options": ["ajudaria", "ajudasse", "ajudara"],
    "why": "El *-sse* va con *se*; la otra mitad, lo que harías, va con *-ria*: *ajudaria*."}],
  "r": ("Para imaginar lo que no es: ***se** eu **pudesse**, **viajaria***, si pudiera, viajaría."
   " Las dos mitades son iguales a las nuestras."),
  "ex": [["Se eu *morasse* no Rio, *iria* à praia todo dia.", "Si viviera en Río, iría a la playa todos los días."],
   ["Se ele *soubesse* sambar, *dançaria* no bloco.", "Si supiera sambar, bailaría en el bloco."],
   ["O que você *faria* se *ganhasse* na Mega-Sena?", "¿Qué harías si ganaras la lotería?"],
   ["Se Machado *vivesse* hoje, *escreveria* crônicas sobre as redes?",
    "Si Machado viviera hoy, ¿escribiría crónicas sobre las redes?"]],
  "warn": "Detrás de *se* nunca va *-ria*. *Se eu poderia* es como «si podría»."},

 {"h": "Se desse, eu ia hoje",
  "q": [{"prompt": "«Si se pudiera, iba hoy.» (charla)",
    "stem": "Se ___, eu ia hoje.",
    "answer": "desse",
    "options": ["desse", "dava", "dá"],
    "why": "Hablando cambia la otra mitad, *eu ia*; detrás de *se* sigue el subjuntivo, *desse*."}],
  "r": ("Al hablar, la segunda mitad se acorta: *se eu tivesse grana, **comprava** um apê*, si "
   "tuviera plata, me compraba un depto. Es exactamente lo que hacemos nosotros."),
  "p": [("Comparalas: *se desse, eu **iria*** es la escrita, y *se desse, eu **ia***, la de la "
    "charla. Dicen lo mismo.")],
  "ex": [["Se eu tivesse grana, *comprava* um apê em Botafogo.", "Si tuviera plata, me compraba un depto en Botafogo."],
   ["Se desse, eu *ia* hoje.", "Si se pudiera, iba hoy."],
   ["Se ela me ligasse, eu *atendia*.", "Si me llamara, atendía."]],
  "warn": "Al escribir va la larga: *compraria*."},

 {"h": "Queria que você viesse",
  "r": ("Si el primer verbo está en pasado, el segundo lleva *-sse*: ***queria** que você "
   "**viesse***, quería que vinieras; *ela **pediu** que eu **trouxesse***, me pidió que "
   "trajera."),
  "ex": [["*Queria que* você *viesse* comigo.", "Quería que vinieras conmigo."],
   ["*Era importante que* eles *soubessem*.", "Era importante que supieran."],
   ["Ela *pediu que* eu *trouxesse* o biscoito Globo.", "Me pidió que trajera los Globo."],
   ["*Seria bom que* vocês *chegassem* cedo.", "Sería bueno que llegaran temprano."]],
  "warn": ("En el Río de la Plata decimos «me pidió que **venga**». En portugués eso no se puede: "
   "*pediu que eu **viesse***.")},

 {"h": "Como se fosse carioca",
  "q": [{"prompt": "«Si fuera más barato…» → Se ___ mais barato…",
    "answer": "fosse",
    "options": ["fosse", "fora", "for"],
    "why": "Lo imaginado va con *-sse*, *foram → fosse*; *for* dice que puede pasar."}],
  "r": ("«Como si» es *como se*, siempre con *-sse*: *ele fala **como se fosse** carioca*. «Yo "
   "que vos» se dice *se eu **fosse** você*."),
  "p": ["Nuestra otra forma, «fuera», «tuviera», no existe en portugués con este sentido. Solo hay una."],
  "ex": [["Ele fala *como se fosse* carioca.", "Habla como si fuera carioca."],
   ["Se eu *fosse* você, não iria.", "Yo que vos, no iría (si fuera vos)."],
   ["Os sebastianistas esperavam *como se* D. Sebastião *pudesse* voltar.",
    "Los sebastianistas esperaban como si el rey Sebastián pudiera volver."]],
  "more": [("*tivera, fizera, fora* existen, pero son el pluscuamperfecto literario (semana 41): *ele"
    " fizera* = había hecho. Por eso el «si tuviera» del español se dice siempre *se "
    "tivesse*.")]},

 {"h": "Acredito que ajudam, talvez precisem",
  "q": [{"prompt": "Completá.",
    "stem": "É possível que a gente ___ mais feliz com menos opções.",
    "answer": "seja",
    "options": ["seja", "é", "será"],
    "why": "*É possível que* pide subjuntivo: *seja*."}],
  "r": ("Para opinar que sí, el verbo queda como siempre: ***acredito que** menos opções "
   "**ajudam***. Para dejar una duda, cambia: ***talvez** os jovens **precisem** de mais "
   "tempo*. Con *acredito que* también vas a leer el verbo cambiado, *que ajudem*: suena un poco "
   "menos seguro."),
  "ex": [["*Acredito que* menos opções *ajudam* a escolher.", "Creo que menos opciones ayudan a elegir."],
   ["*Talvez* os jovens *precisem* de mais tempo.", "Tal vez los jóvenes necesiten más tiempo."],
   ["*É possível que* o excesso *cause* ansiedade.", "Es posible que el exceso cause ansiedad."],
   ["*Na minha opinião*, a escola *deveria* ajudar.", "En mi opinión, la escuela debería ayudar."],
   ["*Não acho que* a solução *seja* proibir.", "No creo que la solución sea prohibir."]],
  "tip": "Para no repetir *eu acho*, alterná con *na minha opinião* y *a meu ver*."},

 {"h": "Sotaque da semana: Pará",
  "q": [{"prompt": "En Belém, ¿con qué se toma el açaí?", "answer": "con pescado frito o farinha", "options": ["con pescado frito o farinha", "con granola y banana", "con leche condensada"], "why": "En Pará acompaña la comida, salado, con harina o pescado. Lo de la granola y la banana es de Río y San Pablo."}],
  "r": "En Belém se usa *tu* con su verbo (*tu vais*, *tu queres*), la *s* final chia como en Río y la exclamación es *égua!*.",
  "ex": [["*Égua*, que calor!", "¡Uh, qué calor!"], ["*Tu vais* ao Círio?", "¿Vas al Círio? (la procesión de octubre en Belém)"], ["Me vê um *açaí* com peixe frito.", "Dame un açaí con pescado frito."]],
  "tip": "En Belém el açaí se toma salado, con pescado o farinha, no como postre. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

]},

29: {
"intro": ("*É melhor **irmos***: el portugués le agrega la persona al infinitivo, algo que casi "
   "ningún idioma hace. Sirve para decir «para que vayamos» con menos palabras. Parece raro "
   "y es fácil: se le suma *-mos* o *-em*, y nada más."),
"parts": [
 {"h": "La forma y su trampa", "blocks": [0, 1]},
 {"h": "Sujeto propio y preposiciones", "blocks": [2, 3]},
 {"h": "Cuándo no flexionar; el habla", "blocks": [4, 5]},
 {"h": "La carta formal: abrir y cerrar", "blocks": [6]},
 {"h": "Mandar, deixar, fazer", "blocks": [7]},
],
"blocks": [
 {"h": "Irmos, saírem: el infinitivo con persona",
  "r": ("Al infinitivo se le agrega la persona: con *nós*, *-mos*, y con *eles* y *vocês*, *-em*."
   " *É melhor **irmos** de metrô*, es mejor que vayamos en subte; *antes de **saírem***, "
   "antes de que salgan."),
  "p": ["Funciona con todos los verbos, también los irregulares. Con *eu* y *você* no se agrega nada."],
  "table": {"head": ["", "falar", "ser", "fazer", "sair"],
   "rows": [["eu", "falar", "ser", "fazer", "sair"],
    ["tu", "falares", "seres", "fazeres", "saíres"],
    ["ele / você", "falar", "ser", "fazer", "sair"],
    ["nós", "falarmos", "sermos", "fazermos", "sairmos"],
    ["eles / vocês", "falarem", "serem", "fazerem", "saírem"]]},
  "ex": [["É melhor *irmos* de metrô.", "Es mejor que vayamos en subte."],
   ["Trouxe o mapa para vocês *acharem* o Cristo.", "Traje el mapa para que encuentren el Cristo."],
   ["Antes de *saírem*, passem protetor.", "Antes de salir, pónganse protector."]]},

 {"h": "Para eles fazerem, quando eles fizerem",
  "q": [{"prompt": "«Es hora de que ellos hagan la tarea.» → Está na hora de eles ___ o dever.",
    "answer": "fazerem",
    "options": ["fazerem", "fizerem", "façam"],
    "why": "Tras *de* va infinitivo, y con *eles* suma *-em*: *fazerem*; *fizerem* es para *quando* y *se*."},
   {"prompt": "«Para que tengamos tiempo…» → Para nós ___ tempo…",
    "answer": "termos",
    "options": ["termos", "tivermos", "tenhamos"],
    "why": "Tras *para* va infinitivo, y con *nós* suma *-mos*: *termos*; *tenhamos* iría con *para que*."}],
  "r": ("Se confunden dos formas parecidas. Detrás de *para*, *de* o *sem*, el infinitivo: *hora "
   "de eles **fazerem** as malas*. Detrás de *quando* y *se*, la de la semana 27: *quando "
   "eles **fizerem** as malas*."),
  "table": {"head": ["Verbo", "Infinitivo pessoal (para eles…)", "Futuro do subj. (quando eles…)"],
   "rows": [["fazer (hacer)", "fazerem", "fizerem"],
    ["ter (tener)", "terem", "tiverem"],
    ["ver (ver)", "verem", "virem"],
    ["vir (venir)", "virem", "vierem"],
    ["pôr (poner)", "porem", "puserem"],
    ["falar (hablar)", "falarem", "falarem"]]},
  "ex": [["É hora de eles *fazerem* as malas.", "Es hora de que hagan las valijas."],
   ["Quando eles *fizerem* as malas, a gente sai.", "Cuando hagan las valijas, salimos."],
   ["Abri a janela para vocês *verem* o mar.", "Abrí la ventana para que vean el mar."],
   ["Se vocês *virem* o Rafa, avisem.", "Si ven a Rafa, avisen."],
   ["Antes de eles *virem*, arrumamos a casa.", "Antes de que vengan, ordenamos la casa."]]},

 {"h": "É bom vocês chegarem cedo",
  "r": ("Se usa cuando el segundo verbo lo hace otro: *é bom **vocês chegarem** cedo*, es bueno "
   "que lleguen temprano; *está na hora de **irmos***, es hora de irnos."),
  "ex": [["*É bom vocês chegarem* cedo ao Maracanã.", "Es bueno que lleguen temprano al Maracaná."],
   ["*É importante eles saberem* os direitos.", "Es importante que sepan sus derechos."],
   ["O chefe mandou *os estagiários saírem*.", "El jefe mandó que los pasantes salieran."],
   ["*Está na hora de irmos*.", "Es hora de irnos."]],
  "more": [("El español dice «es bueno que lleguen» con subjuntivo; el portugués puede decir *é bom "
    "que vocês cheguem* o, más ágil, *é bom vocês chegarem*. Las dos son correctas: la "
    "segunda es la que más vas a oír.")]},

 {"h": "Para eles entenderem, sem nós sabermos",
  "q": [{"prompt": "«Sin que nosotros sepamos…» → Sem nós ___…",
    "answer": "sabermos",
    "options": ["sabermos", "soubermos", "saibamos"],
    "why": "Tras *sem* va infinitivo, y con *nós* suma *-mos*: *sabermos*; *saibamos* iría con *sem que*."}],
  "r": ("Sirve sobre todo después de *para*, *sem*, *antes de*, *depois de*: *falei devagar "
   "**para eles entenderem***, hablé despacio para que entendieran. Con una sola forma te "
   "ahorrás elegir el tiempo."),
  "ex": [["Falei devagar *para eles entenderem*.", "Hablé despacio para que entendieran."],
   ["Saíram *sem nós sabermos*.", "Se fueron sin que supiéramos."],
   ["*Antes de vocês saírem*, fechem a janela.", "Antes de que salgan, cierren la ventana."],
   ["*Ao chegarmos* à rodoviária, ligamos.", "Al llegar a la terminal, llamamos."],
   ["Paulo Freire alfabetizava adultos *para eles lerem* o mundo, não só a palavra.",
    "Paulo Freire alfabetizaba adultos para que leyeran el mundo, no solo la palabra."]],
  "more": [("*ao* es «al»; *até*, «hasta que»; *por*, la causa. Funcionan igual: *depois de "
    "jantarmos, saímos* (después de cenar); *espera até eles chegarem* (hasta que lleguen); "
    "*foram multados por estacionarem mal* (por estacionar mal).")]},

 {"h": "Queremos morar: cuando no se agrega nada",
  "q": [{"prompt": "¿Cuál está bien? «Queremos vivir en Floripa.»",
    "answer": "Queremos morar em Floripa.",
    "options": ["Queremos morar em Floripa.", "Queremos morarmos em Floripa.", "Queremos a morar em Floripa."],
    "why": "Quieren y viven los mismos: el segundo verbo queda sin persona, *queremos morar*."},
   {"prompt": "¿Cuál está bien? «Pueden salir ahora.»",
    "answer": "Eles podem sair agora.",
    "options": ["Eles podem sair agora.", "Eles podem saírem agora.", "Eles podem de sair agora."],
    "why": "Detrás de *poder* el infinitivo no lleva persona ni *de*: *podem sair*."},
   {"prompt": "Elegí la que va",
    "stem": "Nós vamos ___ para o vestibular.",
    "answer": "estudar",
    "options": ["estudar", "estudarmos", "estudamos"],
    "why": "Detrás de *ir* el infinitivo no lleva persona: *vamos estudar*."}],
  "r": ("Si los dos verbos los hace la misma persona, y van pegados, el segundo queda como en el "
   "diccionario: *queremos **morar** em Floripa*, *eles podem **sair***."),
  "table": {"head": ["Caso", "¿Se flexiona?", "Ejemplo"],
   "rows": [["sujeto propio, dicho o sobreentendido", "sí (obligatorio)", "é bom vocês chegarem; é hora de irmos"],
    ["preposición + mismo sujeto", "opcional", "saímos para almoçar / almoçarmos"],
    ["querer, poder, dever, ir, precisar + mismo sujeto", "no (prohibido)", "podem sair; precisamos sair"],
    ["deixar, mandar, ver, ouvir + sujeto + infinitivo", "opcional; con *me, te, os* adelante, no", "vi eles saírem / sair; vi-os sair; deixa eu ver"]]},
  "ex": [["Nós *queremos morar* em Floripa.", "Queremos vivir en Floripa."],
   ["Eles *podem sair* agora.", "Pueden salir ahora."],
   ["*Vamos estudar* para o vestibular.", "Vamos a estudiar para el examen de ingreso."],
   ["Eles *precisam trabalhar* amanhã.", "Tienen que trabajar mañana."]],
  "more": [("*É hora de irmos* (nosotros) no es *é hora de ir* (en general): la terminación dice el "
    "sujeto aunque no lo nombres. Con *deixar, mandar, ver, ouvir*, en el habla: *deixa eu "
    "ver*, *vi eles saírem*; escrito: *deixe-me ver*, *vi-os sair*. Ante la duda, flexioná si"
    " eso aclara quién hace la acción.")]},

 {"h": "Pra gente ir, para vocês saberem",
  "q": [{"prompt": "«Para que vayamos…» (habla) → Pra gente ___…",
    "answer": "ir",
    "options": ["ir", "irmos", "vamos"],
    "why": ("*A gente* lleva el infinitivo como el singular, sin nada: *pra gente ir*. *Irmos* va "
     "con *nós*: *para irmos*.")}],
  "r": ("Al hablar, casi nadie dice *para que vocês saibam*. Dicen *para vocês **saberem***. Con "
   "*a gente* no se agrega nada: *fala mais alto **pra gente ouvir***."),
  "ex": [["Fala mais alto *pra gente ouvir*.", "Hablá más fuerte para que escuchemos."],
   ["Liguei *para vocês saberem*.", "Llamé para que supieran."],
   ["Liguei *para que vocês soubessem*.", "Lo mismo, más formal."]]},

 {"h": "Abrir y cerrar una carta formal",
  "q": [{"prompt": "¿Cómo se cierra una carta a la gerente de Recursos Humanos?",
    "answer": "Atenciosamente,",
    "options": ["Atenciosamente,", "Beijos,", "Um abraço,"],
    "why": ("*Atenciosamente* es el cierre formal de siempre. *Um abraço* es para gente con "
     "confianza, y *beijos*, para amigos.")}],
  "r": ("Empezá con ***Prezada** Sra. Andrade*, decí enseguida para qué escribís, *escrevo "
   "para…*, y cerrá con ***Atenciosamente*** y tu nombre completo."),
  "ex": [["*Prezada Sra. Beatriz Andrade*,", "Estimada Sra. Beatriz Andrade:"],
   ["*Escrevo para* solicitar uma cópia do termo de compromisso.", "Le escribo para solicitar una copia del convenio."],
   ["*Gostaria de* sugerir uma reunião.", "Quisiera sugerir una reunión."],
   ["*Desde já, agradeço* a atenção.", "Desde ya, le agradezco la atención."],
   ["*Atenciosamente*, Lucas Ferreira", "Atentamente, Lucas Ferreira"]],
  "warn": "En una carta formal no va *você*. Es *o senhor* o *a senhora*."},

 {"h": "Mandei consertar, deixa eu pagar, me fez rir",
  "q": [{"prompt": "«Mandé a arreglar la compu.»",
    "answer": "Mandei consertar o computador.",
    "options": ["Mandei consertar o computador.", "Mandei a consertar o computador.", "Mandei que consertar o computador."],
    "why": "*Mandar* + infinitivo, sin *a*."},
   {"prompt": "«La lluvia hizo que volviéramos.»",
    "answer": "A chuva fez com que a gente voltasse.",
    "options": ["A chuva fez com que a gente voltasse.", "A chuva fez com que a gente voltou.", "A chuva deixou que a gente voltar."],
    "why": "*Fazer com que* + subjuntivo: *voltasse*."}],
  "r": ("Encargar algo es *mandar* con el verbo pegado: ***mandei consertar** o celular*, mandé "
   "**a** arreglar el celular. Permitir es *deixar*: ***deixa eu** pagar*, dejame pagar."),
  "p": ["«Hizo que llegara tarde» suma una palabra: *fez **com que** eu chegasse tarde*."],
  "table": {"head": ["Qué hacés", "Portugués", "Castellano"],
   "rows": [["lo encargás", "Mandei consertar o carro.", "Mandé a arreglar el auto."],
    ["lo permitís", "Deixa eu ver!", "¡Dejame ver!"],
    ["lo provocás", "O filme me fez chorar.", "La película me hizo llorar."],
    ["lo provocás, con otra oración", "A chuva fez com que a gente voltasse.", "La lluvia hizo que volviéramos."]]},
  "ex": [["*Mandei consertar* o celular.", "Mandé a arreglar el celular."],
   ["*Deixa eu* pagar desta vez.", "Dejame pagar a mí esta vez."],
   ["Você me *fez rir*!", "¡Me hiciste reír!"],
   ["O trânsito *fez com que* eu chegasse tarde.", "El tránsito hizo que llegara tarde."]]},
]},

30: {
"intro": ("«Si **hubiera sabido**, **habría ido**», «espero que te **haya gustado**», «cuando "
   "**haya terminado**». Son las mismas formas que ya sabés, con dos piezas. La primera es "
   "siempre *ter*."),
"parts": [
 {"h": "Los compuestos y el pasado que no fue", "blocks": [0, 1, 2]},
 {"h": "Tenha feito, tiver feito y el habla", "blocks": [3, 4, 5]},
 {"h": "Contar un relato", "blocks": [6]},
],
"blocks": [
 {"h": "Tivesse visto, tiver terminado, terei feito",
  "q": [{"prompt": "«Si lo hubiera visto, habría avisado.»",
    "stem": "Se eu ___ visto, teria avisado.",
    "answer": "tivesse",
    "options": ["tivesse", "teria", "tiver"],
    "why": "Tras *se*, lo que no pasó va con *tivesse*; *teria* es la otra mitad, lo que habría pasado."},
   {"prompt": "«Cuando haya terminado, te llamo.»",
    "stem": "Quando eu ___ terminado, te ligo.",
    "answer": "tiver",
    "options": ["tiver", "tenha", "tivesse"],
    "why": "*Quando* hacia adelante pide futuro do subjuntivo: *tiver*; *tenha* iría con *espero que*."},
   {"prompt": "«Para diciembre habré terminado.»",
    "stem": "Até dezembro eu ___ terminado.",
    "answer": "terei",
    "options": ["terei", "teria", "tenho"],
    "why": ("«Habré» es el futuro de *ter*, *terei*; *teria* es «habría», y *tenho terminado*, «vengo"
     " terminando».")}],
  "r": ("Todas se arman con *ter* y el verbo en *-ado* o *-ido*. Cambiás *ter* y tenés las demás:"
   " *se eu **tivesse** visto*, si lo hubiera visto; *até dezembro **terei** terminado*, "
   "para diciembre habré terminado."),
  "table": {"head": ["Compuesto", "Ejemplo", "Español", "Se usa para"],
   "rows": [["subj. perfeito", "que eu tenha feito", "que haya hecho", "deseo o duda de hoy sobre algo ya pasado: espero que…"],
    ["subj. mais-que-perfeito", "se eu tivesse feito", "si hubiera hecho", "hipótesis sobre el pasado, que ya no se puede cambiar"],
    ["futuro composto do subj.", "quando eu tiver feito", "cuando haya hecho", "tras quando / se / assim que: algo futuro ya terminado"],
    ["futuro do pretérito composto", "eu teria feito", "habría hecho", "lo que habría pasado: la otra mitad de se tivesse…"],
    ["futuro composto", "eu terei feito", "habré hecho", "lo que ya habrá pasado para un momento futuro"],
    ["(ya visto) pret. perfeito composto", "eu tenho feito", "vengo haciendo", "repetición hasta hoy (semana 21); «he hecho» es fiz"],
    ["(ya visto) mais-que-perfeito composto", "eu tinha feito", "había hecho", "algo anterior a otro pasado (semana 21)"]]},
  "ex": [["Se eu *tivesse visto*, teria avisado.", "Si lo hubiera visto, habría avisado."],
   ["Até dezembro *terei terminado* o curso.", "Para diciembre habré terminado el curso."]]},

 {"h": "Se eu tivesse sabido, teria ido",
  "q": [{"prompt": "«Si hubiera llovido, nos habríamos quedado.» → Se tivesse chovido, ___ ficado.",
    "answer": "teríamos",
    "options": ["teríamos", "tivéssemos", "temos"],
    "why": "Lo que habría pasado va con *teria* + participio, *teríamos ficado*; *tivesse* va con *se*."},
   {"prompt": "«Si me hubieras avisado…» → Se você ___ avisado…",
    "answer": "tivesse me",
    "options": ["tivesse me", "teria me", "tiver me"],
    "why": "Lo que no pasó va, tras *se*, con *tivesse* + participio; *tiver* diría que aún puede pasar."}],
  "r": ("Para lo que no pasó: ***se** eu **tivesse** sabido, **teria** ido*, si hubiera sabido, "
   "habría ido."),
  "table": {"head": ["Tipo", "Si…", "entonces…", "Español"],
   "rows": [["real (futuro, semana 27)", "Se eu tiver tempo,", "vou / irei.", "Si tengo tiempo, voy."],
    ["posible (presente, semana 28)", "Se eu tivesse tempo,", "iria (habla: ia).", "Si tuviera tiempo, iría."],
    ["imposible (pasado, hoy)", "Se eu tivesse tido tempo,", "teria ido (habla: tinha ido).", "Si hubiera tenido tiempo, habría ido."]]},
  "ex": [["Se eu *tivesse sabido*, *teria ido* ao show.", "Si hubiera sabido, habría ido al show."],
   ["Se vocês *tivessem chegado* cedo, *teriam visto* o Cristo sem nuvens.",
    "Si hubieran llegado temprano, habrían visto el Cristo sin nubes."],
   ["Se ela não *tivesse perdido* o voo, *teria vindo*.", "Si no hubiera perdido el vuelo, habría venido."]],
  "warn": ("Nosotros decimos también «si hubiera sabido, **hubiera** ido». El portugués de todos "
    "los días no arma así la segunda mitad: al escribir va *teria* y al hablar también se "
    "oye *tinha*."),
  "more": [("Con *poder*: *ele podia ter ligado* (podría haber llamado, y no llamó: un reproche) y "
    "*ele pode ter ligado* (puede que haya llamado: no se sabe).")]},

 {"h": "Se tivesse aceitado, hoje moraria em Recife",
  "r": ("Se puede cruzar el pasado con el presente: *se eu **tivesse aceitado** o emprego, hoje "
   "**moraria** em Recife*, si hubiera aceptado, hoy viviría en Recife. Cada mitad lleva su "
   "tiempo."),
  "ex": [["Se eu *tivesse aceitado* aquele emprego, hoje *moraria* em Recife.",
    "Si hubiera aceptado aquel trabajo, hoy viviría en Recife."],
   ["Se ele *fosse* mais pontual, não *teria perdido* o BRT.", "Si fuera más puntual, no habría perdido el BRT."],
   ["Se a gente *tivesse comprado* antes, *teria saído* mais barato.",
    "Si hubiéramos comprado antes, nos habría salido más barato."],
   ["Se a corte não *tivesse vindo* em 1808, o Rio *seria* outra cidade?",
    "Si la corte no hubiera venido en 1808, ¿Río sería otra ciudad?"]]},

 {"h": "Espero que tenham gostado",
  "q": [{"prompt": "«Espero que les haya gustado.» → Espero que vocês ___ gostado.",
    "answer": "tenham",
    "options": ["tenham", "tivessem", "têm"],
    "why": "*Espero*, en presente, pide *tenham* + participio; *tivessem* iría con *esperava*."}],
  "r": ("Para desear u opinar hoy sobre algo que ya pasó: *espero que **tenham gostado***, espero"
   " que les haya gustado; *talvez ela já **tenha saído***."),
  "ex": [["*Espero que* vocês *tenham gostado* do passeio.", "Espero que les haya gustado el paseo."],
   ["*Talvez* ela já *tenha saído*.", "Quizás ya haya salido."],
   ["*Não acredito que* ele *tenha dito* isso!", "¡No puedo creer que haya dicho eso!"],
   ["*É bom que* você *tenha vindo*.", "Qué bueno que hayas venido."]],
  "more": [("Si la principal está en pasado, pasa a *tivesse*: *esperava que tivessem gostado*. Es la"
    " misma correlación que en español: «espero que hayan…» / «esperaba que hubieran…».")]},

 {"h": "Quando tiver terminado, aviso",
  "r": ("«Cuando **haya** terminado» lleva *tiver*, porque es para adelante: *quando **tiver** "
   "terminado, aviso*. Es la forma de la semana 27 con dos piezas."),
  "p": ["Para lo que ya va a estar hecho, *terei*: *às oito o bloco já **terá passado***."],
  "ex": [["*Quando tiver terminado*, aviso.", "Cuando haya terminado, aviso."],
   ["*Se* até sexta você não *tiver recebido*, me liga.", "Si para el viernes no recibiste nada, llamame."],
   ["Em 2030 eu *terei aprendido* português.", "En 2030 habré aprendido portugués."],
   ["Às oito o bloco já *terá passado*.", "A las ocho el bloco ya habrá pasado."]]},

 {"h": "Se eu soubesse, tinha ido",
  "r": ("Al hablar, *teria* se reemplaza por *tinha*: *se eu soubesse, **tinha ido***, si sabía, "
   "iba. Y *teria sido ótimo* se vuelve *tinha sido ótimo*. Al escribir, *teria*."),
  "ex": [["Se eu *soubesse*, *tinha ido* com vocês.", "Si hubiera sabido, iba con ustedes."],
   ["Se ela tivesse ligado, eu *tinha buscado* ela.", "Si hubiera llamado, la iba a buscar."],
   ["*Teria sido* ótimo. / *Tinha sido* ótimo.", "Habría sido genial (formal / habla)."]],
  "more": [("En el habla también se oye *se eu soubesse* con valor de pasado («si hubiera sabido»). "
    "En un texto o un examen usá la correlación completa: *se tivesse sabido, teria ido*.")]},

 {"h": "Contar un relato: los tres pasados",
  "q": [{"prompt": "Completá el relato.",
    "stem": "Eu ___ em Córdoba quando conheci a Bia.",
    "answer": "morava",
    "options": ["morava", "morei", "tenho morado"],
    "why": "Vivir en Córdoba es el fondo, *morava*, en imperfeito; conocer a Bia es el hecho."}],
  "r": ("Para contar bien una historia se usan tres pasados. Uno es para lo que pasa y hace "
    "avanzar el cuento: *a luz **acabou***, se cortó la luz. Otro es para el fondo, para "
    "cómo eran las cosas: *eu **morava** em Córdoba*, yo vivía en Córdoba."),
  "p": [("El tercero es para lo que ya había pasado antes: *eu **tinha esquecido** a chave*, me "
     "había olvidado la llave."),
    "Si dudás, decilo en castellano: «se cortó», «vivía» y «me había olvidado» se reparten igual."],
  "ex": [["*Foi em* 2019, quando eu *morava* em Córdoba.", "Fue en 2019, cuando vivía en Córdoba."],
   ["Um dia, a vizinha me *disse* que eu *tinha esquecido* a chave.",
    "Un día, la vecina me dijo que me había olvidado la llave."],
   ["*De repente*, a luz *acabou*.", "De pronto, se cortó la luz."],
   ["*Foi então que* eu *entendi* tudo.", "Fue entonces cuando entendí todo."],
   ["*Hoje percebo que* aquele dia mudou a minha vida.", "Hoy me doy cuenta de que ese día me cambió la vida."]],
  "tip": "Para cerrar el relato, pasá al presente: *hoje sei que…*, hoy sé que…",
  "more": [("Para los cambios que avanzan el relato (semana 22): *ficar* + adjetivo es «ponerse, "
    "quedarse» (*fiquei nervoso*, sin *me*; *ficou rico*); *virar* + sustantivo en la charla "
    "y *tornar-se* por escrito: *virou médico*, *tornou-se presidente*.")]},

]},

31: {
"intro": ("Contar lo que dijo otro: «dijo que iba», «me pidió que fuera», «preguntó si venía». "
   "Funciona como en castellano, con el verbo un paso atrás. Vas a usarlo para contar una "
   "charla y también para resumir un texto."),
"parts": [
 {"h": "Ele disse que…: los tiempos retroceden", "blocks": [0, 1]},
 {"h": "Pedidos, pronombres y adverbios", "blocks": [2, 3]},
 {"h": "Preguntas y verbos de decir", "blocks": [4, 5]},
 {"h": "Atribuir y resumir", "blocks": [6]},
 {"h": "Quedar: los verbos", "blocks": [7]},
],
"blocks": [
 {"h": "Ele disse que ia",
  "q": [{"prompt": "«Vou à praia.» → Ele disse que naquele dia ___ à praia.",
    "answer": "ia",
    "options": ["ia", "vai", "foi"],
    "why": "Contado después, *vou* retrocede a *ia*; *vai* solo queda si lo dicho todavía vale hoy."},
   {"prompt": "«Estou cansada.» → Ela disse que naquele dia ___ cansada.",
    "answer": "estava",
    "options": ["estava", "está", "esteve"],
    "why": "Contado después, *estou* retrocede a *estava*; *está* diría que sigue cansada hoy."}],
  "r": ("Al contar lo que dijo otro, el verbo da un paso atrás: *«**Vou**»*, *disse que **ia***; "
   "*«**Estou** cansada»*, *disse que **estava** cansada*. En castellano hacemos lo mismo."),
  "ex": [["«*Moro* em Niterói.» → Disse que *morava* em Niterói.", "Dijo que vivía en Niterói."],
   ["«*Vou* ao show.» → Disse que *ia* ao show.", "Dijo que iba al show."],
   ["«*Gosto* de samba.» → Contou que *gostava* de samba.", "Contó que le gustaba el samba."]],
  "more": [("Si lo dicho sigue siendo verdad hoy, también vale el presente: *disse que mora em "
    "Niterói* (todavía vive ahí).")]},

 {"h": "Vi, tinha visto; farei, faria",
  "r": ("Cada tiempo retrocede uno. *Vi* pasa a *tinha visto*, y *farei*, a *faria*: *«**Vi** o "
   "jogo»*, *disse que **tinha visto***; *«**Farei** isso»*, *prometeu que **faria***."),
  "table": {"head": ["Discurso directo", "Discurso indirecto", "Qué tiempo cambia"],
   "rows": [["«Trabalho aqui.»", "disse que trabalhava lá", "presente → imperfeito"],
    ["«Comprei o ingresso.»", "disse que tinha comprado o ingresso", "perfeito → tinha + participio"],
    ["«Vou viajar.»", "disse que ia viajar", "vou + inf. → ia + inf."],
    ["«Viajarei.»", "disse que viajaria", "futuro → futuro do pretérito"],
    ["«Espero que chova.»", "disse que esperava que chovesse", "pres. do subj. → imperf. do subj."],
    ["«Quando puder, venho.»", "disse que, quando pudesse, viria", "fut. do subj. → imperf. do subj."]]},
  "ex": [["«*Vi* o jogo.» → Disse que *tinha visto* o jogo.", "Dijo que había visto el partido."],
   ["«*Farei* isso.» → Prometeu que *faria* isso.", "Prometió que haría eso."]],
  "more": [("El futuro do subjuntivo se vuelve imperfeito do subjuntivo: *«se puder, vou»* → *disse "
    "que, se pudesse, iria* (o *ia*). El imperfeito y el futuro do pretérito ya no cambian.")]},

 {"h": "Pediu que eu fosse, pediu para eu ir",
  "q": [{"prompt": "«¡Andá!» → Ela pediu que eu ___.",
    "answer": "fosse",
    "options": ["fosse", "vá", "for"],
    "why": ("*Pediu*, en pasado, pide imperfeito do subjuntivo: *que eu fosse*. *Vá* iría con *pede*;"
     " *for*, con *quando* o *se*.")}],
  "r": ("Una orden se cuenta de dos maneras. La escrita, *pediu que eu **fosse***. La hablada, "
   "más fácil, *pediu **para eu ir***."),
  "ex": [["«*Fecha* a porta!» → Mandou que eu *fechasse* a porta.", "Me mandó cerrar la puerta."],
   ["«*Tragam* bebida!» → Pediu que *trouxéssemos* bebida.", "Pidió que lleváramos bebida."],
   ["«*Não saia*!» → Pediu *para eu não sair*.", "Me pidió que no saliera."]],
  "warn": "«Me pidió que **vaya**» es de acá. En portugués, *pediu que eu **fosse***.",
  "more": [("*Pediu para sair*, sin sujeto: sale el mismo que pide (pidió permiso para salir). *Pediu"
    " para eu sair*: el que sale soy yo.")]},

 {"h": "Naquele dia, no dia seguinte, lá",
  "r": ("También cambian las palabras que dependían de quién hablaba y cuándo: *hoje* pasa a "
   "*naquele dia*, *amanhã*, a *no dia seguinte*, *ontem*, a *no dia anterior*, *aqui*, a "
   "*lá*."),
  "table": {"head": ["Directo", "Indirecto", "Significa"],
   "rows": [["hoje", "naquele dia", "hoy → ese día"],
    ["ontem", "no dia anterior / na véspera", "ayer → el día anterior"],
    ["amanhã", "no dia seguinte", "mañana → al día siguiente"],
    ["agora", "naquele momento", "ahora → en ese momento"],
    ["aqui", "lá / ali", "acá → allá"],
    ["este / isto", "aquele / aquilo", "este, esto → aquel, aquello"]]},
  "ex": [["«*Hoje* é feriado.» → Disse que *naquele dia* era feriado.", "Dijo que ese día era feriado."],
   ["«Fui *ontem*.» → Disse que tinha ido *no dia anterior*.", "Dijo que había ido el día anterior."],
   ["«Chego *amanhã*.» → Disse que chegava *no dia seguinte*.", "Dijo que llegaba al día siguiente."],
   ["«Estou *aqui agora*.» → Disse que estava *lá naquele momento*.",
    "Dijo que estaba allá en ese momento."],
   ["«*Este* é o *meu* bairro.» → Disse que *aquele* era o bairro *dele*.",
    "Dijo que aquel era su barrio."]]},

 {"h": "Perguntou se eu ia, perguntou onde ficava",
  "q": [{"prompt": "«¿Venís al bloco?» → Ela me perguntou ___ eu ia ao bloco.",
    "answer": "se",
    "options": ["se", "que se", "que"],
    "why": "Una pregunta de sí o no se cuenta con *se*. Con *que* se cuenta una afirmación: *disse que ia*."}],
  "r": ("Si la pregunta era de sí o no, va *se*: *perguntou **se** eu ia*. Si tenía una palabra "
   "como *onde*, queda: *perguntou **onde** ficava*."),
  "ex": [["«Você vem?» → Perguntou *se* eu ia.", "Preguntó si iba."],
   ["«Onde fica a Lapa?» → Perguntou *onde ficava* a Lapa.", "Preguntó dónde quedaba Lapa."],
   ["«Quanto custa?» → Quis saber *quanto custava*.", "Quiso saber cuánto costaba."]],
  "warn": "Nuestro «me preguntó **que si** venía» no pasa al portugués."},

 {"h": "Contou, avisou, garantiu, comentou",
  "r": ("Si decís *disse* en todas las frases, cansa. Elegí un verbo que cuente también cómo lo "
    "dijo. *Contou* es «contó», *avisou* es «avisó», *garantiu* es «aseguró» y *prometeu*, "
    "«prometió»."),
  "table": {"head": ["Verbo", "Significa", "Ejemplo"],
   "rows": [["afirmar", "afirmar, declarar", "afirmou que não haveria aumento"],
    ["contar", "contar (una historia, una noticia)", "contou que tinha se mudado"],
    ["comentar", "comentar, mencionar al pasar", "comentou que o síndico tinha saído"],
    ["explicar", "explicar", "explicou que o metrô estava fechado"],
    ["avisar", "avisar, advertir", "avisou que ia chegar tarde"],
    ["garantir", "garantizar, asegurar", "garantiu que chegaria a tempo"],
    ["prometer", "prometer", "prometeu que faria isso"],
    ["responder", "responder, contestar", "respondeu que não sabia"],
    ["pedir", "pedir (un favor, una acción)", "pediu que eu fosse"],
    ["perguntar", "preguntar", "perguntou se eu ia"]]},
  "ex": [["O ministro *afirmou* que não haveria aumento.", "El ministro afirmó que no habría aumento."],
   ["A vizinha *comentou* que o síndico tinha saído.", "La vecina comentó que el administrador se había ido."],
   ["Ele *garantiu* que chegaria a tempo.", "Garantizó que llegaría a tiempo."],
   ["Na carta-testamento, Vargas *escreveu* que saía da vida para entrar na história.",
    "En su carta-testamento, Vargas escribió que salía de la vida para entrar en la historia."]],
  "more": [("*pedir* sirve para pedidos (*pediu que eu fosse*), *perguntar* para preguntas "
    "(*perguntou se eu ia*). «Pedir una pregunta» o «preguntar un favor» son cruces a evitar."
    " Y *contar* también es «contar una historia»: *contou que tinha se mudado*.")]},

 {"h": "Segundo a repórter, o texto trata de",
  "q": [{"prompt": "Completá.",
    "stem": "___ a reportagem, metade dos municípios não tem jornal.",
    "answer": "Segundo",
    "options": ["Segundo", "Seguindo", "Segunda"],
    "why": "«Según» es *segundo*; *seguindo* es «siguiendo», y *segunda*, la segunda o el lunes."}],
  "r": ("Para decir de dónde sale un dato, *segundo* o *de acordo com*: ***segundo** a repórter*,"
   " según la periodista. Para resumir, *o texto **trata de***, trata de, y *a autora "
   "**aponta** que*, señala que."),
  "ex": [["*Segundo* a repórter, a cidade ficou sem notícias.", "Según la periodista, la ciudad se quedó sin noticias."],
   ["*De acordo com* o estudo, metade dos municípios não tem jornal.",
    "De acuerdo con el estudio, la mitad de los municipios no tiene diario."],
   ["O texto *trata dos* desertos de notícias.", "El texto trata sobre los desiertos de noticias."],
   ["A autora *aponta* que as rádios comunitárias ajudam.", "La autora señala que las radios comunitarias ayudan."],
   ["*Por fim*, o texto *conclui* que falta jornalismo local.", "Por último, el texto concluye que falta periodismo local."]],
  "tip": "En un resumen no opinás, así que nada de *eu acho*."},

 {"h": "Ficar, sobrar, combinar: quedar",
  "q": [{"prompt": "«Quedamos a las ocho.»",
    "answer": "Combinamos às oito.",
    "options": ["Combinamos às oito.", "Ficamos às oito.", "Sobramos às oito."],
    "why": "Arreglaron un encuentro: *combinar*. *Ficar* es quedarse en un lugar."},
   {"prompt": "«Quedó torta de ayer.»",
    "answer": "Sobrou bolo de ontem.",
    "options": ["Sobrou bolo de ontem.", "Combinou bolo de ontem.", "Marcou bolo de ontem."],
    "why": "Es lo que sobra: *sobrar*."}],
  "r": ("Quedarse, y quedar en un lugar, es *ficar*: *onde **fica** o museu?* Lo que sobra, "
   "*sobrar*: *não **sobrou** nada*. Quedar con alguien, *combinar*: ***combinamos** às "
   "oito*."),
  "table": {"head": ["Castellano", "Portugués", "Ejemplo"],
   "rows": [["quedarse", "ficar", "Fiquei em casa."],
    ["quedar lindo", "ficar bem", "Azul fica bem em você."],
    ["quedar en un lugar", "ficar", "O hotel fica no centro."],
    ["quedar, sobrar", "sobrar", "Sobrou bolo de ontem."],
    ["quedar con alguien", "combinar", "Combinamos às oito."]]},
  "ex": [["*Fiquei* em casa no domingo.", "Me quedé en casa el domingo."],
   ["Onde *fica* o museu?", "¿Dónde queda el museo?"],
   ["Não *sobrou* nada!", "¡No quedó nada!"],
   ["*Combinamos* de jantar na sexta.", "Quedamos en cenar el viernes."]]},
]},

32: {
"intro": ("«Se vende», «dicen que», «acá pagás en la entrada»: cómo hablar sin decir quién. El "
   "portugués tiene las mismas maneras que nosotros, y cambia cuál se escribe en un cartel y"
   " cuál se dice."),
"parts": [
 {"h": "La pasiva con se", "blocks": [0, 1, 2]},
 {"h": "Sujeto indeterminado y el habla", "blocks": [3, 4, 5, 6]},
],
"blocks": [
 {"h": "Vende-se, vendem-se",
  "q": [{"prompt": "Cartel: ___ apartamentos em Botafogo.",
    "answer": "Alugam-se",
    "options": ["Alugam-se", "Aluga-se", "Alugam"],
    "why": "*Apartamentos* es el sujeto y es plural: *alugam-se*."},
   {"prompt": "Cartel: ___ bicicleta usada.",
    "answer": "Vende-se",
    "options": ["Vende-se", "Vendem-se", "Se vendem"],
    "why": "Hay una sola bicicleta, y el verbo va en singular: *vende-se*."}],
  "r": ("Es «se vende», «se venden», con el *se* detrás y un guion: ***vende-se** casa*, "
   "***vendem-se** casas*. El verbo acompaña a la cosa, igual que en castellano."),
  "ex": [["*Aluga-se* quarto em Santa Teresa.", "Se alquila cuarto en Santa Teresa."],
   ["*Vendem-se* pranchas de surfe.", "Se venden tablas de surf."],
   ["*Consertam-se* bicicletas.", "Se arreglan bicicletas."],
   ["*Falam-se* três línguas nesta loja.", "En este negocio se hablan tres idiomas."],
   ["No século XVIII, *extraíram-se* toneladas de ouro de Minas.", "En el siglo XVIII se extrajeron toneladas de oro de Minas."]]},

 {"h": "Precisa-se de garçons",
  "r": ("Si el verbo lleva *de*, queda en singular aunque sean muchos: ***precisa-se de** "
   "garçons*, se necesitan mozos; ***trata-se de** casos raros*, se trata de casos raros."),
  "ex": [["*Precisa-se de* garçons.", "Se necesitan mozos."],
   ["*Trata-se de* casos raros.", "Se trata de casos raros."],
   ["Aqui *se gosta de* samba.", "Acá les gusta el samba."],
   ["*Vive-se* bem no Rio.", "Se vive bien en Río."]],
  "warn": "«Se **necesitan**» te empuja al plural. El *de* lo frena."},

 {"h": "Aluga-se, não se aceitam",
  "r": ("Al empezar, el *se* va detrás: ***aluga-se***. Si adelante hay *não*, *aqui* o *que*, se"
   " adelanta: ***não se** aceitam cartões*, *aqui **se** fala espanhol*."),
  "table": {"head": ["Cartel", "Qué dice"],
   "rows": [["Aluga-se", "Se alquila"],
    ["Vendem-se lotes", "Se venden terrenos"],
    ["Precisa-se de ajudante", "Se necesita ayudante"],
    ["Não se aceitam cheques", "No se aceptan cheques"],
    ["Entrega-se em domicílio", "Envíos a domicilio"],
    ["Proibido estacionar", "Prohibido estacionar"]]},
  "ex": [["*Aluga-se* casa com vista.", "Se alquila casa con vista (detrás, con guion)."],
   ["*Não se aceitam* cartões.", "No se aceptan tarjetas (delante: não)."],
   ["Aqui *se fala* espanhol.", "Acá se habla español (delante: aqui)."],
   ["É o bairro *que se vê* do Cristo.", "Es el barrio que se ve desde el Cristo (delante: que)."]]},

 {"h": "Dizem que, roubaram meu celular",
  "q": [{"prompt": "«Me robaron el celular.» → ___ meu celular.",
    "answer": "Roubaram",
    "options": ["Roubaram", "Se roubou", "Roubou-se"],
    "why": "No se sabe quién fue: tercera del plural y sin pronombre, *roubaram meu celular*."}],
  "r": ("Igual que «dicen que» y «me robaron»: ***dizem que** vai chover*, ***roubaram** meu "
   "celular*. No se pone *eles*, porque no se sabe quién fue."),
  "ex": [["*Dizem que* o açaí de lá é o melhor.", "Dicen que el açaí de ahí es el mejor."],
   ["*Falaram que* o metrô vai fechar.", "Dijeron que el subte va a cerrar."],
   ["*Ligaram* pra você.", "Te llamaron."],
   ["*Abriram* um boteco novo na esquina.", "Abrieron un bar nuevo en la esquina."],
   ["*Contam que* D. Pedro gritou «Independência ou morte!» no Ipiranga.",
    "Cuentan que don Pedro gritó «¡Independencia o muerte!» en el Ipiranga."]]},

 {"h": "Aqui você paga na entrada",
  "r": ("Al hablar en general se usa *você*, como nuestro «vos»: *aqui **você paga** na entrada*,"
   " acá pagás en la entrada. También *a gente*, nosotros, y *o pessoal*, la gente."),
  "ex": [["No bandejão, *você* pega a bandeja e se serve.", "En el comedor, agarrás la bandeja y te servís."],
   ["Nessa praia, *a gente* não entra no mar.", "En esa playa, no nos metemos al mar."],
   ["*O pessoal* fala que é perigoso.", "La gente dice que es peligroso."]]},

 {"h": "Tres maneras de decir lo mismo",
  "r": ("La misma idea, de la más formal a la más hablada: ***diz-se que***, se dice que; "
   "***dizem que***, dicen que; ***o pessoal tá falando que***, la gente anda diciendo que."),
  "table": {"head": ["Significa", "Formal", "Neutro", "Habla"],
   "rows": [["Dicen que va a llover.", "Diz-se que vai chover.", "Dizem que vai chover.", "O pessoal tá falando que vai chover."],
    ["Se aceptan tarjetas.", "Aceitam-se cartões.", "Aceitam cartão.", "Pode pagar no cartão."],
    ["Se necesita mozo.", "Precisa-se de garçom.", "Estão precisando de garçom.", "Tá precisando de garçom lá."]]},
  "ex": [["*Diz-se que* o bairro vai mudar.", "Se dice que el barrio va a cambiar (formal)."],
   ["*Dizem que* o bairro vai mudar.", "Dicen que el barrio va a cambiar."],
   ["*O pessoal tá falando que* o bairro vai mudar.", "La gente anda diciendo que el barrio va a cambiar."]],
  "more": [("En los carteles de comercio vas a ver también *vende casas* o *aluga salas*, sin *se*. "
    "Es muy común, pero la norma pide *se*: *vendem-se casas*. En tus textos, con *se* y "
    "concordancia.")]},

 {"h": "Sotaque da semana: Lisboa",
  "q": [{"prompt": "¿Cómo se dice «estou lendo» en Portugal?", "answer": "estou a ler", "options": ["estou a ler", "estou ler", "estou de ler"], "why": "Donde Brasil usa el gerundio, Portugal usa *estar a* + infinitivo: *estou a ler*."}],
  "r": "En Portugal las vocales sin acento casi desaparecen (*telefone* ≈ «tlfón»), se usa *tu* con su verbo y *estar a* + infinitivo en lugar del gerundio.",
  "ex": [["*Estou a ler* o jornal.", "Estoy leyendo el diario. (Brasil: estou lendo)"], ["*Tu queres* um café?", "¿Querés un café?"], ["Apanhei o *autocarro* para o centro.", "Tomé el colectivo al centro. (Brasil: peguei o ônibus)"]],
  "tip": "La lengua es la misma; cambian los sonidos y algunas palabras. El cierre, con Portugal y África, en la semana 46."},

]},

33: {
"intro": ("Al hablar, *me dá* y *te ligo*, siempre adelante. Al escribir formal hay otras reglas, y"
   " vas a leer cosas como *disse-me* y *vendê-lo*. Esta semana es para reconocerlas y "
   "usarlas en un texto. En la calle no hacen falta."),
"parts": [
 {"h": "Próclise y ênclise", "blocks": [0, 1, 2]},
 {"h": "Formas enclíticas y mesóclise", "blocks": [3, 4]},
 {"h": "Tiempos compuestos, perífrasis y habla", "blocks": [5, 7, 6]},
 {"h": "La resenha", "blocks": [8]},
],
"blocks": [
 {"h": "Me disse, disse-me, dir-me-á",
  "r": ("La palabrita *me* puede ir en tres lugares. Adelante del verbo es como se habla: *ela "
    "**me** disse*, ella me dijo. Detrás y con un guion es de la escritura: *disse-**me***. "
    "En el medio del verbo aparece solo en textos muy formales: *dir-**me**-á*, me dirá."),
  "p": [("En los libros de gramática, ponerla adelante se llama *próclise*, ponerla detrás se "
     "llama *ênclise* y ponerla en el medio, *mesóclise*.")],
  "table": {"head": ["Nombre", "Ejemplo", "Dónde"],
   "rows": [["próclise (antes)", "não me disse", "habla; en lo escrito, tras sujeto, não, que…"],
    ["ênclise (después)", "disse-me", "escritura formal: al empezar, sin sujeto delante"],
    ["mesóclise (en medio)", "dir-me-á", "solo formal, futuro y condicional"]]},
  "ex": [["Ela *me disse* a verdade.",
    "Ella me dijo la verdad (habla, y escrito con sujeto delante)."],
   ["*Disse-me* a verdade.", "Me dijo la verdad (escrito)."],
   ["*Dir-me-á* a verdade.", "Me dirá la verdad (muy formal)."]]},

 {"h": "Chamo-me, entregou-lhe: al empezar un texto",
  "q": [{"prompt": "Texto formal: «Me dijeron que no.» →",
    "answer": "Disseram-me que não.",
    "options": ["Disseram-me que não.", "Me disseram que não.", "Disseram-me de que não."],
    "why": "En lo formal no se empieza con pronombre: va detrás del verbo, *disseram-me*."}],
  "r": ("En un texto formal no se empieza una frase con la palabrita. Va detrás, con guion: "
   "***Chamo-me** Martín*, ***Entregou-lhe** o prêmio*."),
  "ex": [["*Entregou-lhe* o prêmio.", "Le entregó el premio."],
   ["*Chamo-me* Martín.", "Me llamo Martín (formal)."],
   ["Os leitores *enviaram-nos* cartas.", "Los lectores nos enviaron cartas."],
   ["Fique quieto e *escute-me*.",
    "Quedate quieto y escuchame (formal: con «você», el imperativo toma el subjuntivo)."]],
  "more": [("Con sujeto expreso delante (*Ela me disse*, *O governo nos informou*), la norma "
    "brasileña acepta la próclise, y es lo que más se lee en la prensa; *Ela disse-me* "
    "también vale, pero suena más solemne o lusitano. La ênclise es obligatoria al empezar la"
    " oración o tras pausa: *Disse-me que…*, *Ontem, disse-me que…*")]},

 {"h": "Não me disse, o livro que me deram",
  "q": [{"prompt": "Formal: Ele ___ a verdade.",
    "answer": "nunca me disse",
    "options": ["nunca me disse", "nunca disse-me", "me nunca disse"],
    "why": "*Nunca* atrae el pronombre y lo pone delante del verbo: *nunca me disse*."}],
  "r": ("Aun al escribir, algunas palabras la llaman adelante: *não*, *nunca*, *que*, *quem*, "
   "*já*, *quando*, *tudo*: ***não me** disse nada*, *o livro **que me** deram*."),
  "table": {"head": ["Atractor", "Ejemplo", "Español"],
   "rows": [["negación: não, nunca, ninguém", "Nunca me disseram isso.", "Nunca me dijeron eso."],
    ["que (relativo o conjunción)", "Acho que se enganou.", "Creo que se equivocó."],
    ["quem y los interrogativos", "Quem te contou?", "¿Quién te contó?"],
    ["adverbios: já, sempre, aqui, talvez", "Sempre me ajudou.", "Siempre me ayudó."],
    ["indefinidos: tudo, alguém, todos", "Alguém me ligou.", "Alguien me llamó."],
    ["conjunciones: quando, se, embora", "Quando o vi, entendi.", "Cuando lo vi, entendí."]]},
  "ex": [["*Não me* disse nada.", "No me dijo nada."],
   ["O livro *que me* deram é ótimo.", "El libro que me dieron es buenísimo."],
   ["*Já lhe* contei a história?", "¿Ya le conté la historia?"],
   ["*Tudo se* resolveu.", "Todo se resolvió."],
   ["*Quando o* vi, entendi.", "Cuando lo vi, entendí."]]},

 {"h": "Vendê-lo, trazem-nas",
  "q": [{"prompt": "Formal: vender + o →",
    "answer": "vendê-lo",
    "options": ["vendê-lo", "vender-o", "vende-o"],
    "why": "Tras *-r*, la *r* cae y *o* pasa a *lo*: *vendê-lo*; *vende-o* sería «lo vende»."},
   {"prompt": "Formal: fazem + a →",
    "answer": "fazem-na",
    "options": ["fazem-na", "fazem-la", "fazem-a"],
    "why": "Tras un final nasal, como *-em*, nada cae y *a* pasa a *na*: *fazem-na*."}],
  "r": ("Detrás de un verbo que termina en *-r*, *-s* o *-z*, esa letra se cae y *o* se vuelve "
    "*lo*: *vender* y *o* dan ***vendê-lo***. Si el verbo termina por la nariz, como en *-m* "
    "o en *-ão*, se vuelve *no*: *trazem-**nas***, *dão-**no***."),
  "table": {"head": ["Unión", "Resultado", "Español"],
   "rows": [["comprar + o", "comprá-lo", "comprarlo"],
    ["vender + a", "vendê-la", "venderla"],
    ["partir + os", "parti-los", "partirlos"],
    ["fiz + o", "fi-lo", "lo hice"],
    ["fazemos + a", "fazemo-la", "la hacemos"],
    ["dão + o", "dão-no", "lo dan"],
    ["fazem + as", "fazem-nas", "las hacen"]]},
  "ex": [["Preciso *vendê-lo* logo.", "Tengo que venderlo pronto (-r)."],
   ["*Fazemo-lo* todos os dias.", "Lo hacemos todos los días (-s)."],
   ["*Fi-lo* sem pensar.", "Lo hice sin pensar (-z)."],
   ["As sardinhas? Os pescadores *trazem-nas* do mar.", "¿Las sardinas? Los pescadores las traen del mar (nasal)."]]},

 {"h": "Mesóclise: dir-lhe-ei",
  "r": ("Con el futuro, los textos muy formales la meten en el medio: ***dir-lhe-ei***, le diré; "
   "***far-se-ia***, se haría. Reconocela, y vos escribí *não lhe direi* o *eu lhe direi*."),
  "ex": [["*Dir-lhe-ei* toda a verdade.", "Le diré toda la verdad."],
   ["*Far-se-ia* a obra em 2030.", "La obra se haría en 2030."],
   ["*Encontrar-nos-emos* no cais.", "Nos encontraremos en el muelle."],
   ["*Não lhe direi* nada.", "No le diré nada."],
   ["Nos sermões de Vieira, *dir-se-ia* que cada frase é um argumento.",
    "En los sermones de Vieira, se diría que cada frase es un argumento."]],
  "more": [("El futuro y el condicional se arman sobre el infinitivo (*direi* = *dir-* + *-ei*), y el"
    " pronombre se mete en la juntura. Solo vas a verla en discursos, leyes y literatura; en "
    "Brasil casi nadie la usa al hablar. Con reconocerla, alcanza.")]},

 {"h": "Vou te ligar, tinha lhe dito",
  "q": [{"prompt": "Habla de Brasil: «Te voy a llamar.»",
    "answer": "Vou te ligar.",
    "options": ["Vou te ligar.", "Te vou ligar.", "Vou ligar-te."],
    "why": "En Brasil el pronombre va pegado al infinitivo, delante: *vou te ligar*."}],
  "r": ("Con dos verbos, en Brasil va entre los dos y sin guion: *vou **te** ligar*, *estou "
   "**te** esperando*, *tinha **lhe** dito*."),
  "ex": [["*Tinha-lhe dito* que não viesse.", "Le había dicho que no viniera (formal)."],
   ["Eu *tinha lhe dito* isso.", "Yo le había dicho eso (Brasil)."],
   ["*Vou te ligar* amanhã.", "Te voy a llamar mañana."],
   ["*Estou te esperando* no calçadão.", "Te estoy esperando en la rambla."]],
  "warn": "Nunca va detrás de un verbo en *-ado* o *-ido*: *tinha dito-lhe* no existe."},

 {"h": "Habla y escritura",
  "q": [{"prompt": "En la escritura formal, «Vi ele ontem.» es…",
    "answer": "Vi-o ontem.",
    "options": ["Vi-o ontem.", "Vi-lo ontem.", "Vi-lhe ontem."],
    "why": "*Vi* termina en vocal y el pronombre no cambia: *vi-o*; *lo* es para *-r, -s, -z*."},
   {"prompt": "En la escritura formal, «Me dá um café?» es…",
    "answer": "Dê-me um café.",
    "options": ["Dê-me um café.", "Me dê um café.", "Dê-lhe um café."],
    "why": "Lo formal pide *dê* y no abre la frase con pronombre: *dê-me*; *lhe* sería «a él»."}],
  "r": ("Conviene tener las dos listas separadas en la cabeza. En una charla se dice *me dá*, "
    "*te amo* y *vi ele*. En un texto formal se escribe *dê-me* y *vi-o*. Lo que suena mal "
    "es mezclarlas."),
  "table": {"head": ["Habla", "Escritura formal", "Español"],
   "rows": [["Me dá um café?", "Dê-me um café.", "¿Me das un café?"],
    ["Vi ele ontem.", "Vi-o ontem.", "Lo vi ayer."],
    ["Te amo.", "Amo-te.", "Te amo."],
    ["Vou te contar.", "Vou contar-te.", "Te voy a contar."],
    ["Nunca me disse.", "Nunca me disse.", "Nunca me dijo (nunca atrae)."]]},
  "tip": ("Si dudás al escribir, poné la palabrita detrás del verbo: *vi-o*. Va adelante cuando "
    "antes del verbo hay un *não*, un *que*, una palabra como *nunca* o *já*, o la persona "
    "que hace la acción: *eu o vi*.")},

 {"h": "Cheguei a pensar, vive reclamando, ficou de ligar",
  "r": ("*Voltar a* y *chegar a* son como en castellano: ***voltei a** fumar*, ***cheguei a** "
   "pensar*. ***Vive** reclamando* es «se la pasa quejándose». ***Ficou de** ligar* es "
   "«quedó en llamar»."),
  "table": {"head": ["Portugués", "Español"],
   "rows": [["voltar a + inf.", "volver a"],
    ["chegar a + inf.", "llegar a (al punto de)"],
    ["vir a + inf.", "llegar a, terminar (con el tiempo)"],
    ["andar / viver + gerúndio", "andar / pasársela + gerundio"],
    ["ficar de + inf.", "quedar en (acordar)"]]},
  "ex": [["*Voltei a* fumar.", "Volví a fumar."],
   ["*Cheguei a* pensar que você não vinha.", "Llegué a pensar que no venías."],
   ["Ele *veio a* ser presidente do clube.", "Llegó a ser presidente del club."],
   ["Ela *vive* reclamando.", "Se la pasa quejándose."],
   ["A gente *ficou de* se ver na sexta.", "Quedamos en vernos el viernes."]]},

 {"h": "Contar un libro: o ponto alto é, vale a pena",
  "q": [{"prompt": "¿Cuál es la fórmula correcta para recomendar?",
    "answer": "Vale a pena ler.",
    "options": ["Vale a pena ler.", "Vale o pena ler.", "Valha a pena ler."],
    "why": "Es *a pena*, femenino y con artículo portugués: *vale a pena*. *Valha* se usa para desear o dudar, no para recomendar."}],
  "r": ("Decí qué es y de qué trata, contá qué funciona y qué no, y terminá recomendándolo o no: "
   "***o ponto alto é** a linguagem*; ***deixa a desejar** no ritmo*; ***vale a pena** ler*."),
  "ex": [["*Publicado em* 2024, o conto *narra* a volta de uma filha à casa do pai.",
    "Publicado en 2024, el cuento narra la vuelta de una hija a la casa del padre."],
   ["*O ponto alto é* a linguagem.", "Lo mejor es el lenguaje."],
   ["*Por outro lado*, o final *peca por* explicar demais.", "Por otro lado, el final peca de explicar demasiado."],
   ["O livro *deixa a desejar* no ritmo.", "El libro deja que desear en el ritmo."],
   ["*Recomendo para quem* gosta de histórias de família.", "Lo recomiendo a quien le gusten las historias de familia."]],
  "tip": "En lugar de *muito bom*, un adjetivo que diga algo: *comovente*, *previsível*."},

]},

34: {
"intro": ("«Sin embargo», «por lo tanto», «además», «o sea»: las palabras que unen un texto. Muchas"
   " engañan porque se parecen a otras nuestras: *todavia* no es «todavía». Con una por cada"
   " idea ya escribís mucho mejor."),
"parts": [
 {"h": "Oponer: mas, porém, contudo", "blocks": [0, 1]},
 {"h": "Concluir y explicar", "blocks": [2, 3, 7]},
 {"h": "aliás, inclusive, ou seja; concesión", "blocks": [4, 5]},
 {"h": "Argumentar: ordenar y conceder", "blocks": [6]},
],
"blocks": [
 {"h": "No entanto, porém, contudo: sin embargo",
  "q": [{"prompt": "«Todavia» significa…",
    "answer": "sin embargo",
    "options": ["sin embargo", "todavía", "mientras tanto"],
    "why": "*Todavia* es «sin embargo»; «todavía» es *ainda*."},
   {"prompt": "«Todavía no llegó.» →",
    "answer": "Ainda não chegou.",
    "options": ["Ainda não chegou.", "Todavia não chegou.", "Entretanto não chegou."],
    "why": "«Todavía» es *ainda*; *todavia* y *entretanto* son «sin embargo»."}],
  "r": ("Al hablar, «pero» es *mas*. Al escribir hay varias palabras para «sin embargo»: *no "
    "entanto*, *porém* y *contudo*. Significan lo mismo, así que alcanza con usar una o dos: "
    "*o projeto é bom; **no entanto**, custa muito*."),
  "ex": [["O Rio é lindo, *mas* é caro.", "Río es hermoso, pero es caro."],
   ["O projeto é bom; *no entanto*, custa muito.", "El proyecto es bueno; sin embargo, cuesta mucho."],
   ["Choveu muito. *Contudo*, não houve enchente.", "Llovió mucho. Sin embargo, no hubo inundación."],
   ["A lei existe; *todavia*, ninguém a cumpre.", "La ley existe; sin embargo, nadie la cumple."],
   ["Para Sérgio Buarque, o brasileiro é cordial; *entretanto*, cordial não quer dizer educado.",
    "Para Sérgio Buarque, el brasileño es «cordial»; sin embargo, cordial no quiere decir cortés."]],
  "warn": ("*Todavia* no es «todavía»: es «sin embargo». Nuestro «todavía» se dice *ainda*. "
    "*Entretanto* también engaña: parece «entre tanto» y es otro «sin embargo»."),
  "more": [("Para «no esto, sino aquello» lo más común es *não… mas sim* o *não… e sim*: *não era o "
     "ângulo reto que o atraía, e sim a curva* (no el ángulo recto, sino la curva). En lo "
     "escrito vas a ver también *senão*: *não faz outra coisa senão reclamar* (no hace sino "
     "quejarse)."),
    ("*já* al comienzo de una frase también opone, como «en cambio»: *o texto é bom; já o "
     "título exagera* (el texto es bueno; el título, en cambio, exagera).")]},

 {"h": "O plano, porém, falhou",
  "r": ("*Mas* va siempre al principio de su frase. Las otras pueden ir en el medio, entre comas:"
   " *o plano, **porém**, falhou*."),
  "ex": [["O plano, *porém*, falhou.", "El plan, sin embargo, fracasó."],
   ["Gosto da ideia; o prazo, *contudo*, é curto.", "Me gusta la idea; el plazo, sin embargo, es corto."],
   ["Queria ir, *mas* não deu.", "Quería ir, pero no se pudo."]]},

 {"h": "Portanto, por isso, então",
  "q": [{"prompt": "«Por lo tanto» (formal) →",
    "answer": "portanto",
    "options": ["portanto", "por tanto", "no entanto"],
    "why": "«Por lo tanto» es *portanto*, una sola palabra; *no entanto* es «sin embargo»."}],
  "r": ("Para lo que sale de lo anterior, *por isso*, por eso, y *então*, entonces. Más escrito, "
   "*portanto*, por lo tanto: *choveu muito; **portanto**, a rua alagou*."),
  "table": {"head": ["Conector", "Significa", "Ejemplo"],
   "rows": [["portanto", "por lo tanto (formal)", "Choveu; portanto, adiaram o jogo."],
    ["logo", "luego, así que", "Penso, logo existo."],
    ["por isso", "por eso", "Estava cansado, por isso dormi."],
    ["então", "entonces, así que", "O metrô fechou, então fui de ônibus."],
    ["assim", "así, de este modo", "Plantaram árvores; assim, a rua ficou fresca."],
    ["pois (entre comas)", "pues, por lo tanto", "É tarde; fica, pois, aqui."]]},
  "ex": [["Desmataram a encosta; *portanto*, houve deslizamento.", "Deforestaron la ladera; por lo tanto, hubo un derrumbe."],
   ["Penso, *logo* existo.", "Pienso, luego existo."],
   ["Estava chovendo, *por isso* ficamos.", "Estaba lloviendo, por eso nos quedamos."],
   ["A água é pouca; devemos, *pois*, economizar.", "El agua es poca; debemos, pues, ahorrar."]],
  "warn": "*Portanto* va en una sola palabra."},

 {"h": "Porque, já que, pois, uma vez que",
  "r": ("*Porque* y *já que* (ya que) son las de siempre. Al escribir vas a ver también *pois*, "
   "que es «porque», y *uma vez que*, «dado que»: *leve guarda-chuva, **pois** vai chover*."),
  "ex": [["Leve guarda-chuva, *pois* vai chover.", "Llevá paraguas, que va a llover."],
   ["*Já que* você está aqui, me ajuda.", "Ya que estás acá, ayudame."],
   ["*Uma vez que* o esgoto não é tratado, a baía sofre.", "Dado que las cloacas no se tratan, la bahía sufre."],
   ["*Visto que* ninguém veio, cancelamos.", "Visto que nadie vino, cancelamos."],
   ["Lisboa foi reconstruída em quadras retas *porque* o terremoto de 1755 a destruiu.",
    "Lisboa se reconstruyó en manzanas rectas porque el terremoto de 1755 la destruyó."]],
  "warn": "*Uma vez que* no es «una vez que». Para eso, *assim que*.",
  "more": [("*pois* tiene dos caras: al principio explica (*fica, pois está tarde*); entre comas, "
    "después del verbo, concluye (*está tarde; fica, pois, aqui*). Y *pois é* en el habla es "
    "«y sí, así es»."),
   ("Los cuatro *porquês* (semana 8): *por que* al principio de la pregunta y cuando vale "
    "«por qué motivo» (*não sei por que saiu*); *por quê* al final; *porque* da la causa; *o "
    "porquê* es «el motivo».")]},

 {"h": "Aliás, inclusive, ou seja, além disso",
  "q": [{"prompt": "«Vinieron todos, incluso el administrador.» → Vieram todos, ___ o síndico.",
    "answer": "inclusive",
    "options": ["inclusive", "incluso", "aliás"],
    "why": "«Incluso» es *inclusive*; en portugués *incluso* es «incluido», y *aliás*, «por cierto»."}],
  "r": "*Aliás* es «por cierto»; *inclusive*, «incluso»; *ou seja*, «o sea»; *além disso*, «además».",
  "ex": [["O show foi ótimo. *Aliás*, você viu o Caetano?", "El show estuvo genial. Por cierto, ¿viste a Caetano?"],
   ["Todos reciclam, *inclusive* o prédio vizinho.", "Todos reciclan, incluso el edificio de al lado."],
   ["Ela é carioca, *ou seja*, ama praia.", "Es carioca, o sea, ama la playa."],
   ["É barato e, *além disso*, fica perto.", "Es barato y, además, queda cerca."],
   ["O VLT, *isto é*, o bonde moderno, liga o Centro à rodoviária.",
    "El VLT, es decir, el tranvía moderno, une el Centro con la terminal."]],
  "warn": "*Incluso* en portugués quiere decir «incluido»: *o café está **incluso***.",
  "more": [("*aliás* tiene dos usos: agrega un dato al pasar (por cierto, como en el ejemplo) o "
    "corrige y refuerza lo dicho (es más, mejor dicho): *Ele não é paulista; aliás, nunca foi"
    " a São Paulo* (es más, nunca fue a São Paulo)."),
   ("*bem como* no es «bien como»: es «así como, y también», para sumar en lo escrito: *o "
    "relatório analisa os dados, bem como as entrevistas*.")]},

 {"h": "Embora chova, apesar da crise",
  "r": ("Con un verbo, *embora*, que lo cambia siempre: ***embora chova** muito*. Con una cosa, "
   "*apesar de*, que se junta: ***apesar da** crise*, ***apesar do** calor*."),
  "p": ["*Apesar de* también va con el verbo sin cambiar: *apesar de **estar** cansado, fui*."],
  "ex": [["*Embora* chova muito, falta água.", "Aunque llueve mucho, falta agua."],
   ["*Mesmo que* seja caro, vale a pena.", "Aunque sea caro, vale la pena."],
   ["*Apesar da* crise, o bairro cresceu.", "A pesar de la crisis, el barrio creció."],
   ["*Apesar de* estar cansado, fui ao debate.", "A pesar de estar cansado, fui al debate."]]},

 {"h": "Em primeiro lugar, é verdade que… no entanto",
  "q": [{"prompt": "Elegí el conector para sumar un argumento.",
    "stem": "As enchentes custam caro. ___, afetam sobretudo os mais pobres.",
    "answer": "Além disso",
    "options": ["Além disso", "Demais", "No entanto"],
    "why": "*Além disso* suma otro argumento; *no entanto* se opone, y *demais* es «demasiado»."}],
  "r": ("Para defender una idea, ordená las razones. ***Em primeiro lugar*** es «en primer "
    "lugar» y ***além disso*** es «además». Al final cerrá con *portanto*, por lo tanto."),
  "p": [("Antes de decir lo contrario, reconocé algo: ***é verdade que** as obras são caras; **no "
     "entanto**, as enchentes custam mais*. Es decir: «es cierto que las obras son caras; sin "
     "embargo, las inundaciones cuestan más».")],
  "ex": [["*Em primeiro lugar*, a cidade precisa de mais árvores.", "En primer lugar, la ciudad necesita más árboles."],
   ["*Além disso*, as calçadas permeáveis absorvem a chuva.", "Además, las veredas permeables absorben la lluvia."],
   ["*É verdade que* as obras são caras; *no entanto*, as enchentes custam mais.",
    "Es cierto que las obras son caras; sin embargo, las inundaciones cuestan más."],
   ["*Há quem diga que* proibir o plástico não resolve.", "Hay quien dice que prohibir el plástico no resuelve nada."],
   ["*Portanto*, é preciso agir agora.", "Por lo tanto, hay que actuar ya."]],
  "warn": "*Demais* parece «además», pero quiere decir «demasiado». «Además» es *além disso*."},

 {"h": "Tão cansado que dormi",
  "q": [{"prompt": "«Estaba tan cansado que me dormí en el colectivo.»",
    "stem": "Estava ___ cansado que dormi no ônibus.",
    "answer": "tão",
    "options": ["tão", "tanto", "muito"],
    "why": "Delante de un adjetivo va *tão… que*; *tanto* acompaña a un verbo."},
   {"prompt": "«Llovió tanto que la calle se inundó.»",
    "stem": "Choveu ___ que a rua alagou.",
    "answer": "tanto",
    "options": ["tanto", "tão", "muito"],
    "why": "Con un verbo va *tanto que*; *tão* pide un adjetivo al lado."}],
  "r": ("«Tan… que» es *tão… que*: *estava **tão** cansado **que** dormi*. «Tanto que», con un "
   "verbo, *tanto que*: *choveu **tanto que** a rua alagou*. Igual que en castellano."),
  "ex": [["Estava *tão* cansado *que* dormi no ônibus.", "Estaba tan cansado que me dormí en el colectivo."],
   ["Choveu *tanto que* a rua alagou.", "Llovió tanto que la calle se inundó."],
   ["Tinha *tanta* gente *que* desistimos.", "Había tanta gente que desistimos."],
   ["Saí cedo, *de modo que* cheguei a tempo.", "Salí temprano, así que llegué a tiempo."]]},

]},

35: {
"intro": ("*Assistir **a***, *namorar* sin nada, *sonhar **com***: cada verbo trae su palabra. Al "
   "hablar los brasileños se saltean varias, así que también ves cuándo hace falta "
   "cuidarlas, que es al escribir."),
"parts": [
 {"h": "assistir a, obedecer a, preferir, namorar", "blocks": [0, 1, 2]},
 {"h": "Sin preposición; chegar e ir", "blocks": [3, 4]},
 {"h": "lembrar, esquecer y el relativo", "blocks": [5, 6]},
 {"h": "Si sabés inglés", "blocks": [7]},
],
"blocks": [
 {"h": "Assistir ao jogo: ver un partido",
  "q": [{"prompt": "Norma culta: «Vimos el partido en el Maracaná.» → Assistimos ___ jogo no Maracanã.",
    "answer": "ao",
    "options": ["ao", "o", "no"],
    "why": "*Assistir*, «ver», pide *a*, y *a + o jogo* se funde: *ao jogo*."}],
  "r": ("Para un partido, una película o un show, al escribir con cuidado se usa *assistir a*: "
    "*assistimos **ao** jogo*. También se dice *ver o jogo*, y está bien."),
  "ex": [["*Assistimos ao* desfile na Sapucaí.", "Vimos el desfile en el Sambódromo."],
   ["O enfermeiro *assiste os* doentes.", "El enfermero atiende a los enfermos."],
   ["*Assisti a* uma palestra ótima.", "Fui a una charla buenísima."]],
  "tip": "Al hablar casi todos se comen la *a*, *assisti o jogo*. Al escribir, ponela."},

 {"h": "Prefiro praia a montanha",
  "r": ("*Preferir* se arma como en castellano, «prefiero la playa a la montaña»: *prefiro praia "
   "**a** montanha*. *Obedecer* también lleva *a*: *obedecer **às** placas*."),
  "ex": [["*Prefiro* samba *a* funk.", "Prefiero el samba al funk."],
   ["*Prefiro* ir a pé *a* pegar ônibus.", "Prefiero ir a pie que tomar el colectivo."],
   ["Os motoristas devem *obedecer às* placas.", "Los conductores deben obedecer las señales."]],
  "warn": "*Prefiro mais* repite la idea. *Preferir* ya quiere decir que te gusta más."},

 {"h": "Namora o Rafa, casou com ele, sonho em viajar",
  "q": [{"prompt": "Norma culta: «Bia está de novia con Rafa.» → A Bia ___ o Rafa.",
    "answer": "namora",
    "options": ["namora", "namora com", "namora a"],
    "why": "*Namorar* va derecho, sin *com*: *namora o Rafa*."},
   {"prompt": "«Sueño con una casa en Río.» → Sonho ___ uma casa no Rio.",
    "answer": "com",
    "options": ["em", "com", "de"],
    "why": "Se sueña *com* algo: *sonho com uma casa*."}],
  "r": ("*Namorar* va sin nada: *a Bia **namora o** Rafa*. *Casar* y *sonhar* llevan *com*, como "
   "en castellano: *sonhei **com** você*. Si soñás con hacer algo, *sonho **em** morar no "
   "Rio*."),
  "ex": [["A Bia *namora o* Rafa há dois anos.", "Bia está de novia con Rafa hace dos años."],
   ["Ela *casou com* um mineiro.", "Se casó con un mineiro."],
   ["*Sonhei com* você.", "Soñé con vos."],
   ["*Sonho em* morar em Ipanema.", "Sueño con vivir en Ipanema."],
   ["*Penso em* você.", "Pienso en vos."]],
  "more": [("*namorar com* es muy común al hablar; en un texto formal, *namorar alguém*. *casar* "
    "también se usa como *casar-se com*. Y *gostar de*, *precisar de*, *lembrar de* ya los "
    "viste en la semana 14.")]},

 {"h": "Ajudei o vizinho: sin «a»",
  "q": [{"prompt": "«Ayudé a mi vecina.» →",
    "answer": "Ajudei a minha vizinha.",
    "options": ["Ajudei a minha vizinha.", "Ajudei à minha vizinha.", "Ajudei para a minha vizinha."],
    "why": "*Ajudar* va sin preposición: la *a* de *a minha vizinha* es solo el artículo."}],
  "r": ("«Ayudé **a** mi vecino», «espero **a** Ana», «invité **a** Lucas»: esa «a» no existe en "
   "portugués. *Ajudei **o** vizinho*, *convidei **o** Lucas*."),
  "ex": [["*Espero a* Ana na estação.", "Espero a Ana en la estación (a = artículo)."],
   ["*Ajudei o* vizinho com a mudança.", "Ayudé al vecino con la mudanza."],
   ["Vou *visitar meus* avós em Recife.", "Voy a visitar a mis abuelos en Recife."],
   ["*Convidei* o Lucas pro churrasco.", "Invité a Lucas al asado."],
   ["*Conheci o* Rafa no bloco.", "Conocí a Rafa en el bloco."]],
  "warn": "En *espero **a** Ana*, la *a* es el artículo, «la Ana». Con un varón se ve: *espero **o** João*.",
  "more": [("Dos más, de registro formal: *responder a* (*respondi ao e-mail*; al hablar, *respondi o"
    " e-mail*) y *visar* (tener por objetivo): *o projeto visa (a) reduzir a evasão*; con "
    "objeto directo, *visar um documento* es visarlo, sellarlo.")]},

 {"h": "Chegamos ao Rio, cheguei em casa",
  "r": ("Al escribir, *chegar **a*** e *ir **a***: *chegamos **ao** Rio*. Al hablar, *chegar "
   "**em***: *cheguei **em** casa*. *Morar* lleva *em* siempre."),
  "ex": [["*Chegamos ao* Rio de madrugada.", "Llegamos a Río de madrugada (norma)."],
   ["*Cheguei em* casa tarde.", "Llegué a casa tarde (habla)."],
   ["*Vou à* feira de São Cristóvão.", "Voy a la feria de São Cristóvão."],
   ["*Moro na* rua da praia.", "Vivo en la calle de la playa."]],
  "more": [("*ir a* o *ir para*: con *a*, una visita o un trámite y volvés (*vou à farmácia e já "
    "volto*); con *para*, el destino donde te quedás o vivís un tiempo (*vou para Salvador: "
    "arrumei emprego lá*). Al hablar, *ir no* (o *ir pro*) suele reemplazar a *ir a*: *fui no"
    " mercado*.")]},

 {"h": "Esqueci a senha, esqueci-me da senha",
  "r": ("Hay dos maneras de decirlo, y las dos están bien. Corta, *esqueci **a senha***. Larga, "
   "*esqueci-**me da** senha*. Si ponés *me*, ponés *de*."),
  "table": {"head": ["Verbo", "Con persona o cosa", "Ojo"],
   "rows": [["lembrar(-se) (acordarse)", "lembrar algo / lembrar-se de algo", "habla: lembrar de algo"],
    ["esquecer(-se) (olvidar)", "esquecer algo / esquecer-se de algo", "habla: esquecer de algo"],
    ["simpatizar (caer bien)", "simpatizar com alguém", "nunca «simpatizar-se»"],
    ["implicar (acarrear)", "implicar algo", "sin «em» en la norma"],
    ["pagar / perdoar (pagar / perdonar)", "pagar algo a alguém", "a la persona, con a"],
    ["morar / residir (vivir)", "morar em", "nunca «morar a»"]]},
  "ex": [["*Esqueci* a senha. / *Esqueci-me da* senha.", "Me olvidé de la contraseña."],
   ["*Lembrei* o nome dela. / *Lembrei-me do* nome dela.", "Me acordé de su nombre."],
   ["*Simpatizei com* ela.", "Me cayó bien."],
   ["A mudança *implica* custos altos.", "La mudanza implica costos altos."],
   ["*Paguei* a conta *ao* garçom.", "Le pagué la cuenta al mozo."]],
  "warn": "Lo que no se puede es mezclarlas: *esqueci-me a senha*."},

 {"h": "O filme a que assisti",
  "q": [{"prompt": "«La película que vi (assistir a)…» → O filme ___ assisti…",
    "answer": "a que",
    "options": ["a que", "que", "ao que"],
    "why": "*Assistir* pide *a*, y la preposición sube delante de *que*: *o filme a que assisti*."}],
  "r": ("La palabra del verbo pasa adelante de *que*: *assistir **a***, *o filme **a que** "
   "assisti*; *falar **de***, *a pessoa **de quem** falei*; *morar **em***, *o bairro **em "
   "que** moro*."),
  "ex": [["O show *a que* assisti foi incrível.", "El show que vi fue increíble."],
   ["A pessoa *de quem* te falei é carioca.", "La persona de la que te hablé es carioca."],
   ["O bairro *em que* moro é tranquilo.", "El barrio en el que vivo es tranquilo."],
   ["O cara *com quem* ela casou é gaúcho.", "El chico con el que se casó es gaúcho."],
   ["A revolução *a que* Portugal assistiu em 1974 foi quase sem tiros.",
    "La revolución que vivió Portugal en 1974 fue casi sin tiros."]]},
 {"h": "Atualmente, na verdade, pretender",
  "q": [{"prompt": "Parece caro, pero en realidad es barato.",
    "answer": "Parece caro, mas na verdade é barato.",
    "options": ["Parece caro, mas na verdade é barato.", "Parece caro, mas atualmente é barato.", "Parece caro, mas eventualmente é barato."],
    "why": "«En realidad», el *actually* del inglés: *na verdade*. *Atualmente* es «ahora»."},
   {"prompt": "Se hizo el dormido.",
    "answer": "Fingiu que estava dormindo.",
    "options": ["Fingiu que estava dormindo.", "Pretendeu que estava dormindo.", "Assumiu que estava dormindo."],
    "why": "Hacer como que = *fingir*. *Pretender* es tener la intención."}],
  "r": ("Si sabés inglés, hacele caso al castellano: *atualmente* es «actualmente», no "
   "*actually*. «En realidad» es *na verdade*."),
  "p": ["*Pretendo viajar* quiere decir «pienso viajar». Hacerse el dormido es *fingir*."],
  "table": {"head": ["Portugués", "Es", "El inglés te hace pensar", "Eso se dice"],
   "rows": [["atualmente", "actualmente", "actually", "na verdade"],
    ["eventualmente", "de vez en cuando", "eventually", "no fim, finalmente"],
    ["pretender", "tener intención de", "to pretend", "fingir"],
    ["assumir", "hacerse cargo", "to assume", "supor"],
    ["realizar", "llevar a cabo", "to realize", "perceber"],
    ["puxar", "tirar hacia vos", "to push", "empurrar"],
    ["bravo", "enojado", "brave", "corajoso"],
    ["data", "fecha", "data", "os dados"]]},
  "ex": [["*Atualmente* moro em Recife.", "Actualmente vivo en Recife."],
   ["Parece fácil, mas *na verdade* é difícil.", "Parece fácil, pero en realidad es difícil."],
   ["*Pretendo* viajar em julho.", "Pienso viajar en julio."],
   ["Só agora *percebi* o erro.", "Recién ahora me di cuenta del error."]]},
]},

36: {
"intro": ("La tilde de *à* se llama *crase*, y confunde hasta a los brasileños. A vos te conviene "
   "pensarla en castellano: donde decimos «a la», casi siempre va *à*. Con eso y un truco "
   "resolvés la mayoría."),
"parts": [
 {"h": "Qué es la crase y el truco del masculino", "blocks": [0, 1, 2]},
 {"h": "Cuándo nunca, y los lugares", "blocks": [3, 4]},
 {"h": "àquele y las locuciones", "blocks": [5, 6, 7, 9, 8]},
],
"blocks": [
 {"h": "Vou à praia: dos a en una",
  "q": [{"prompt": "Vou ___ praia de Ipanema.",
    "answer": "à",
    "options": ["à", "a", "há"],
    "why": "*Vou a* + *a praia*: las dos *a* se juntan en *à*; *há* es «hay»."}],
  "r": ("*Vou **a*** y ***a** praia* juntan dos *a*, y se escribe una sola con tilde: *vou **à** "
   "praia*. Es nuestro «a la». En plural, *às*: *fomos **às** lojas*."),
  "ex": [["Vou *à* praia.", "Voy a la playa."],
   ["Entreguei o livro *à* professora.", "Le entregué el libro a la profesora."],
   ["Fomos *às* lojas do Saara.", "Fuimos a las tiendas del Saara."],
   ["Obedeça *às* placas.", "Obedecé las señales."]],
  "warn": "La tilde va para el otro lado que la de siempre. Y no cambia cómo suena."},

 {"h": "Vou ao mercado, vou à feira: el truco",
  "q": [{"prompt": "(Pensá: vou ao mercado) Vou ___ feira.",
    "answer": "à",
    "options": ["à", "a", "na"],
    "why": "Si con masculino es *ao*, con femenino es *à*: *a* + *a feira*. Sin acento falta el artículo."},
   {"prompt": "(Pensá: fui a pé) Fui ___ cavalo.",
    "answer": "a",
    "options": ["a", "à", "ao"],
    "why": "*Cavalo* es masculino y va sin artículo: *a cavalo*, como *a pé*, sin crase."}],
  "r": ("Si dudás, cambiá la palabra por una masculina. Si te sale *ao*, con la femenina va *à*: "
   "*vou **ao** mercado*, *vou **à** feira*. Si te sale *o*, no lleva tilde: *conheço **o** "
   "Rafa*, *conheço **a** Bia*."),
  "ex": [["Fui *ao* cinema → Fui *à* praia.", "ao con masc. → à con fem."],
   ["Refiro-me *ao* aluno → Refiro-me *à* aluna.", "Me refiero al alumno / a la alumna."],
   ["Conheço *o* Rafa → Conheço *a* Bia.", "Sin crase: «conhecer» no lleva preposición."]]},

 {"h": "Às nove, das oito às seis",
  "r": "Con la hora va siempre: ***às** nove*, *das oito **às** seis*, ***à** uma*. Es nuestro «a las».",
  "ex": [["O show começa *às* nove.", "El show empieza a las nueve."],
   ["Abre *das* oito *às* seis.", "Abre de ocho a seis."],
   ["Chegou *à* uma da manhã.", "Llegó a la una de la mañana."],
   ["Estou aqui *desde as* sete.", "Estoy acá desde las siete."],
   ["O jantar ficou *para as* oito.", "La cena quedó para las ocho."]],
  "warn": ("Si adelante hay una palabrita como *desde* o *para*, no va: *desde **as** sete*, *para "
    "**as** oito*. Con *até* valen las dos: *até as oito* y *até às oito*.")},

 {"h": "A pé, a chover, a ela: nunca",
  "q": [{"prompt": "Falei ___ ela ontem.",
    "answer": "a",
    "options": ["a", "à", "há"],
    "why": "*Ela* no lleva artículo, así que no hay dos *a* para juntar: *falei a ela*."},
   {"prompt": "Começou ___ chover.",
    "answer": "a",
    "options": ["a", "à", "há"],
    "why": "Delante de un verbo no hay artículo, y sin artículo no hay crase: *a chover*."}],
  "r": ("La tilde junta dos *a*: la de «a» y la de «la». Si no puede ir «la», no hay tilde. "
    "Nadie dice «la llover» ni «la ella». Por eso es *começou **a** chover*, empezó a "
    "llover, y *disse **a** ela*, le dijo a ella."),
  "p": [("*Pé* es masculino, «el pie», y tampoco puede llevar «la»: *vou **a** pé*, voy a pie. "
     "Con *esta* pasa igual, porque nadie dice «la esta»: *refiro-me **a** esta lei*, me "
     "refiero a esta ley."),
    ("Mirá también el plural. Si la *a* quedó en singular delante de varias cosas, ahí no hay "
     "«las», y va sin tilde: *falou **a** pessoas importantes*, habló a personas importantes.")],
  "ex": [["Andei *a* pé.", "Anduve a pie (masculino)."],
   ["Começou *a* chover.", "Empezó a llover (verbo)."],
   ["Disse isso *a* ela.", "Le dije eso a ella (pronombre)."],
   ["Refiro-me *a* esta lei.", "Me refiero a esta ley."],
   ["Falou *a* pessoas importantes.", "Habló a personas importantes."]]},

 {"h": "Vou à Lapa, vou a Copacabana",
  "r": ("Con un lugar, pensá en la vuelta. *Volto **da** Lapa*: hay un «la», entonces *vou **à** "
   "Lapa*. *Volto **de** Copacabana*: no lo hay, entonces *vou **a** Copacabana*."),
  "table": {"head": ["Volto…", "Vou…", "¿Crase?"],
   "rows": [["da Lapa", "à Lapa", "sí"],
    ["da Bahia", "à Bahia", "sí"],
    ["da Urca", "à Urca", "sí"],
    ["de Copacabana", "a Copacabana", "no"],
    ["de Ipanema", "a Ipanema", "no"],
    ["do Leblon", "ao Leblon", "masculino"],
    ["de São Paulo", "a São Paulo", "no"]]},
  "ex": [["Amanhã vou *à* Tijuca.", "Mañana voy a Tijuca."],
   ["Nunca fui *a* Salvador.", "Nunca fui a Salvador."],
   ["Em 1808 a corte chegou *à* Bahia e, depois, *ao* Rio.", "En 1808 la corte llegó a Bahía y, después, a Río."]]},

 {"h": "Fui àquele bar",
  "r": ("*A* también se junta con *aquele*: *fui **àquele** bar*, fui a aquel bar; *não dei "
   "importância **àquilo***. Con *este* y *esse* no: *fui **a este** bar*."),
  "ex": [["Fui *àquele* boteco da Lapa.", "Fui a aquel bar de Lapa."],
   ["Refiro-me *àquela* reunião.", "Me refiero a aquella reunión."],
   ["Não dei importância *àquilo*.", "No le di importancia a aquello."],
   ["Fui *a* esta praia uma vez.", "Fui a esta playa una vez (sin crase)."]]},

 {"h": "À noite, às vezes, à vontade",
  "q": [{"prompt": "«Pagué al contado.» → Paguei ___.",
    "answer": "à vista",
    "options": ["à vista", "a vista", "ao contado"],
    "why": "«Al contado» es *à vista*, con crase, como otras frases hechas con palabra femenina."}],
  "r": ("Muchas frases hechas la llevan, y conviene aprenderlas así: ***à** noite*, ***às** "
   "vezes*, ***à** vontade* (ponete cómodo), ***à** vista* (al contado), ***às** pressas* (a"
   " las apuradas)."),
  "table": {"head": ["Locución", "Significa", "Ejemplo"],
   "rows": [["à noite", "de noche, a la noche", "Saio à noite."],
    ["às vezes", "a veces", "Às vezes chove."],
    ["à vontade", "cómodo, a gusto", "Fique à vontade!"],
    ["às pressas", "a las apuradas", "Saímos às pressas."],
    ["à beira-mar", "frente al mar", "Moramos à beira-mar."],
    ["à vista", "al contado", "Paguei à vista."],
    ["à (moda de)", "a la manera de", "filé à parmegiana"]]},
  "ex": [["Fique *à vontade*!", "¡Ponete cómodo!"],
   ["O boteco só abre *à noite*.", "El bar solo abre a la noche."],
   ["*Às vezes* a gente janta *à beira-mar*.", "A veces cenamos frente al mar."],
   ["Um filé *à* parmegiana, por favor.", "Una milanesa a la parmesana, por favor."],
   ["Paguei *à vista* e saí *às pressas*.", "Pagué al contado y salí a las apuradas."]],
  "more": [("Ante posesivo femenino, la crase es optativa porque el artículo también lo es: *vou à "
    "minha casa* o *vou a minha casa*. Y *casa* sin determinar (la propia) no lleva: *voltei "
    "a casa*; pero *voltei à casa da Ana*."),
   ("*Bater à porta* es llamar para que abran (en la charla, *bater na porta*); *bater a "
    "porta*, sin crase, es cerrarla de un golpe.")]},

 {"h": "À medida que, à procura de",
  "q": [{"prompt": "«A medida que pasaban los años, el barrio cambiaba.»",
    "stem": "___ os anos passavam, o bairro mudava.",
    "answer": "À medida que",
    "options": ["À medida que", "A medida que", "Ao medida que"],
    "why": "*À medida que* lleva crase, porque *medida* es femenina, y va sin *em*."}],
  "r": ("Hay frases hechas que unen ideas y también llevan la tilde. ***À medida que*** es «a "
    "medida que». ***À procura de*** es «en busca de» y ***à frente de*** es «al frente de»."),
  "p": [("Acá el castellano no te avisa, porque no decimos «la». La pista está en la palabra que "
     "sigue: *medida*, *procura* y *frente* son femeninas en portugués.")],
  "table": {"head": ["Locución", "Significa", "Ejemplo"],
   "rows": [["à medida que", "a medida que", "À medida que a noite cai, a Lapa enche."],
    ["à procura de", "en busca de", "Estou à procura de um apartamento."],
    ["à custa de", "a costa de", "Ele vive à custa dos pais."],
    ["à frente de", "al frente de, delante de", "Ela está à frente do projeto."],
    ["à base de", "a base de", "É um bolo à base de mandioca."]]},
  "ex": [["*À medida que* a noite cai, a Lapa fica cheia.", "A medida que cae la noche, Lapa se llena."],
   ["Estamos *à procura de* um apartamento no Flamengo.", "Estamos buscando un departamento en Flamengo."],
   ["Ela está *à frente do* projeto desde março.", "Ella está al frente del proyecto desde marzo."],
   ["Ele vive *à custa dos* pais.", "Vive a costa de sus padres."]],
  "warn": "*À medida **em** que* es una mezcla de dos frases distintas. La que va es *à medida que*, sin *em*."},

 {"h": "Sotaque da semana: Luanda",
  "q": [{"prompt": "En Luanda, «Gosto bué desta música» quiere decir…", "answer": "Me gusta mucho esta música.", "options": ["Me gusta mucho esta música.", "Me gusta poco esta música.", "Me gustaba esta música."], "why": "*Bué* es «mucho» en el habla de Angola."}],
  "r": "En Angola el portugués es lengua de todos los días, con palabras del kimbundu: *bué* (mucho), *kota* (persona mayor), *kamba* (amigo).",
  "ex": [["Gosto *bué* desta música!", "¡Me encanta esta música!"], ["O *kota* está à espera.", "El señor mayor está esperando."], ["Ele é meu *kamba*.", "Es mi amigo."]],
  "tip": "La grafía y la gramática siguen la norma europea (*estar à espera*, *desta*). La voz de la app es la estándar: el acento no se oye, las palabras sí."},

 {"h": "Há dois anos, daqui a dois anos",
  "q": [{"prompt": "Moro no Rio ___ dois anos.",
    "answer": "há",
    "options": ["há", "a", "à"],
    "why": "Tiempo que ya pasó: *há*, de *haver*, «hace». Con *a* mira adelante: *daqui a dois anos*."},
   {"prompt": "A praia fica ___ dois quarteirões.",
    "answer": "a",
    "options": ["a", "há", "à"],
    "why": "Es una distancia, no un tiempo que pasó: *a dois quarteirões*; *há* no entra."}],
  "r": ("Suenan igual y son distintas. *Há* mira para atrás, «hace»: ***há** dois anos*. *A* mira"
   " para adelante o mide una distancia: *daqui **a** dois anos*, ***a** dois quarteirões*."),
  "table": {"head": ["Forma", "Qué marca", "Ejemplo"],
   "rows": [["há", "tiempo pasado (= hace)", "Cheguei há dois anos."],
    ["daqui a", "tiempo futuro (= dentro de)", "Volto daqui a uma semana."],
    ["a", "distancia", "O metrô fica a cem metros."],
    ["à, às", "a + a: hora, lugar", "O show é às duas."],
    ["devido à, graças à, em relação à", "locución con a + a", "Graças à chuva, ficamos em casa."]]},
  "ex": [["Conheci a Bia *há* dois anos.", "Conocí a Bia hace dos años."],
   ["A obra termina *daqui a* três meses.", "La obra termina dentro de tres meses."],
   ["O voo foi cancelado *devido à* tempestade.", "El vuelo se canceló debido a la tormenta."],
   ["*Em relação ao* aluguel, não mudou nada.", "En cuanto al alquiler, no cambió nada."]],
  "warn": "Probá con *faz*. Si entra, *faz dois anos*, es *há*."},

]},

37: {
"intro": ("*Manter*, *propor*, *prever*: verbos largos que se arman igual que uno corto que ya "
   "sabés, *ter*, *pôr*, *ver*. No hay que aprender una tabla nueva. Hay que reconocer al "
   "padre."),
"parts": [
 {"h": "Familias de ter y vir", "blocks": [0, 1]},
 {"h": "Familias de pôr y ver", "blocks": [2, 3]},
 {"h": "-ear, -iar y los sueltos", "blocks": [4, 5, 6]},
],
"blocks": [
 {"h": "Mantém, manteve: como ter",
  "q": [{"prompt": "Ellos mantienen (presente): Eles ___ a tradição.",
    "answer": "mantêm",
    "options": ["mantêm", "mantém", "mantenham"],
    "why": "*Eles* lleva circunflejo, *mantêm*; *mantém*, con agudo, es de *ele*."},
   {"prompt": "Perfeito: A equipe ___ ótimos resultados.",
    "answer": "obteve",
    "options": ["obteve", "obtém", "obtive"],
    "why": "*Obter* se conjuga como *ter*: *ele teve*, *ela obteve*."}],
  "r": ("*Manter*, *obter* y *conter* se arman como *ter*: *ele **teve***, *ele man**teve***; *eu"
   " **tenho***, *eu man**tenho***."),
  "table": {"head": ["", "ter (tener)", "manter (mantener)", "obter (obtener)"],
   "rows": [["eu (pres.)", "tenho", "mantenho", "obtenho"],
    ["ele (pres.)", "tem", "mantém", "obtém"],
    ["eles (pres.)", "têm", "mantêm", "obtêm"],
    ["ele (perf.)", "teve", "manteve", "obteve"],
    ["que eu", "tenha", "mantenha", "obtenha"]]},
  "ex": [["Palmares *manteve* a resistência por quase um século.", "Palmares mantuvo la resistencia durante casi un siglo."],
   ["Os abolicionistas *obtiveram* a Lei Áurea em 1888.", "Los abolicionistas consiguieron la Ley Áurea en 1888."]],
  "warn": "Llevan una tilde que *tem* no tiene: *ele man**té**m*, *eles man**tê**m*."},

 {"h": "Interveio, convém: como vir",
  "r": ("*Intervir* y *convir* siguen a *vir*: *ele **veio***, *a polícia inter**veio***, "
   "intervino; *convém*, conviene."),
  "ex": [["O governo *interveio* no porto.", "El gobierno intervino en el puerto."],
   ["*Convém* chegar cedo.", "Conviene llegar temprano."],
   ["Espero que ninguém *intervenha*.", "Espero que nadie intervenga."],
   ["A polícia *interveio* na briga.", "La policía intervino en la pelea."]],
  "warn": "*Interviu* se oye y está mal. Viene de *vir*, no de *ver*."},

 {"h": "Propôs, compôs, supõe: como pôr",
  "q": [{"prompt": "Perfeito: Ela ___ uma solução.",
    "answer": "propôs",
    "options": ["propôs", "propus", "propõe"],
    "why": "*Propor* se conjuga como *pôr*: *ele pôs*, *ela propôs*; *propus* es de *eu*."}],
  "r": ("Todos los que terminan en *-por* siguen a *pôr*: *ele **pôs***, *ela pro**pôs***, "
   "propuso; *eu **ponho***, *eu pro**ponho***. Son los nuestros en «-poner»."),
  "table": {"head": ["", "pôr (poner)", "propor (proponer)", "supor (suponer)"],
   "rows": [["eu (pres.)", "ponho", "proponho", "suponho"],
    ["ele (pres.)", "põe", "propõe", "supõe"],
    ["ele (perf.)", "pôs", "propôs", "supôs"],
    ["eles (perf.)", "puseram", "propuseram", "supuseram"],
    ["que eu", "ponha", "proponha", "suponha"]]},
  "ex": [["Depois do terremoto de 1755, Pombal *propôs* uma Lisboa nova.",
    "Después del terremoto de 1755, Pombal propuso una Lisboa nueva."],
   ["Tom Jobim *compôs* «Garota de Ipanema» com Vinicius.", "Tom Jobim compuso «Garota de Ipanema» con Vinicius."]]},

 {"h": "Previu, preveem: como ver",
  "q": [{"prompt": "«Nadie previó la tormenta.»",
    "stem": "Ninguém ___ a tempestade.",
    "answer": "previu",
    "options": ["previu", "preveniu", "previa"],
    "why": "*Prever* va como *ver*: *ele viu*, *ele previu*. *Preveniu* es de *prevenir*, avisar o evitar."}],
  "r": ("*Prever* y *rever* siguen a *ver*: *ele **viu***, *ninguém pre**viu***, nadie previó; "
   "*eles **veem***, *eles pre**veem***."),
  "ex": [["Os cientistas *preveem* mais calor.", "Los científicos prevén más calor."],
   ["Ninguém *previu* a tempestade.", "Nadie previó la tormenta."],
   ["Quando você *revir* o texto, me avisa.", "Cuando revises el texto, avisame."],
   ["Espero que o app *preveja* o trânsito.", "Espero que la app prevea el tránsito."]]},

 {"h": "Passeio, passeamos",
  "q": [{"prompt": "Eu ___ no calçadão todo domingo.",
    "answer": "passeio",
    "options": ["passeio", "passeia", "passeie"],
    "why": "Los en *-ear* suman una *i* cuando la voz carga ahí: *eu passeio*; *passeia* es de *ele*."}],
  "r": ("Los verbos en *-ear* suman una *i* cuando la fuerza cae ahí: *eu pass**ei**o*, *eles "
   "pass**ei**am*. Con *nós* la fuerza se corre, y la *i* no aparece: *passeamos*."),
  "table": {"head": ["", "passear (pasear)", "frear (frenar)"],
   "rows": [["eu", "passeio", "freio"],
    ["ele", "passeia", "freia"],
    ["nós", "passeamos", "freamos"],
    ["eles", "passeiam", "freiam"],
    ["que eu", "passeie", "freie"]]},
  "ex": [["Eles *passeiam* pelo Aterro.", "Pasean por el Aterro."],
   ["*Bloqueie* o cartão pelo app.", "Bloqueá la tarjeta desde la app."]]},

 {"h": "Copio, anuncio, odeio",
  "r": ("Los verbos en *-iar* son normales: *copio*, *anuncio*. El raro que más vas a usar es "
   "*odiar*: *eu **odeio** acordar cedo*."),
  "ex": [["Eu *odeio* acordar cedo.", "Odio levantarme temprano."],
   ["Eu *copio* o arquivo na pasta.", "Copio el archivo en la carpeta."],
   ["Quem *medeia* o debate?", "¿Quién modera el debate?"],
   ["Eles *anunciam* os resultados hoje.", "Anuncian los resultados hoy."]],
  "tip": "Hay otros cuatro como *odiar*, pero se usan poco: *mediar*, *ansiar*, *remediar*, *incendiar*."},

 {"h": "Caibo, valho, perco, meço",
  "q": [{"prompt": "Eu não ___ nessa roupa.",
    "answer": "caibo",
    "options": ["caibo", "cabe", "coube"],
    "why": "*Caber* es irregular en *eu*: *caibo*; *cabe* es de *ele*, y *coube*, del pasado."}],
  "r": ("Estos cuatro cambian solo con *eu*: *caibo* (quepo), *valho* (valgo), *perco* (pierdo), "
   "*meço* (mido). Con los demás, normales: *cabe*, *vale*, *perde*, *mede*."),
  "table": {"head": ["Verbo", "eu (pres.)", "ele (pres.)", "que eu"],
   "rows": [["caber (caber, entrar)", "caibo", "cabe", "caiba"],
    ["valer (valer)", "valho", "vale", "valha"],
    ["perder (perder)", "perco", "perde", "perca"],
    ["medir (medir)", "meço", "mede", "meça"],
    ["construir (construir)", "construo", "constrói (eles constroem)", "construa"],
    ["divertir-se (divertirse)", "me divirto", "se diverte (eles se divertem)", "me divirta"]]},
  "ex": [["Não *coube* tudo na mala.", "No entró todo en la valija."],
   ["Sem café, eu não *valho* nada.", "Sin café, no valgo nada."],
   ["Sempre *perco* o metrô.", "Siempre pierdo el subte."],
   ["Espero que você não *perca* o voo.", "Espero que no pierdas el vuelo."],
   ["— Quanto você *mede*? — *Meço* 1,80.", "—¿Cuánto medís? —Mido 1,80."]]},
]},

38: {
"intro": ("*Tô chegando*, *cadê a chave?*, *vi ele*: así habla la gente. Esta semana juntás lo que "
   "se oye en la calle y en los chats, para entenderlo todo y usarlo con amigos. Al escribir"
   " algo formal, va la otra forma."),
"parts": [
 {"h": "Reducciones y marcadores", "blocks": [0, 1, 2]},
 {"h": "cadê y ter por haver", "blocks": [3, 4]},
 {"h": "Pronombres del habla y registro", "blocks": [5, 6]},
 {"h": "Orden y énfasis del habla", "blocks": [7, 8]},
 {"h": "Dá para", "blocks": [9]},
],
"blocks": [
 {"h": "tá, tô, pra, pro, cê",
  "q": [{"prompt": "«Vou para o Arpoador» dicho rápido →",
    "answer": "Vou pro Arpoador.",
    "options": ["Vou pro Arpoador.", "Vou pelo Arpoador.", "Vou pra Arpoador."],
    "why": "*Para o* se reduce a *pro*; *pra* vale por *para* y por *para a*. *Pelo* es «por el»."}],
  "r": ("Al hablar todo se acorta: *estou* es *tô*, *está* es *tá*, *para* es *pra*, *para o* es "
   "*pro* y *você*, *cê*. En un chat se escriben así."),
  "table": {"head": ["Forma plena", "Habla", "Ejemplo"],
   "rows": [["estou / está / estava", "tô / tá / tava", "Tô cansado."],
    ["para / para a", "pra", "Vou pra praia."],
    ["para o / para os", "pro / pros", "Vou pro Leblon."],
    ["você", "cê", "Cê vem?"],
    ["espera aí", "pera aí", "Pera aí!"],
    ["em um / em uma", "num / numa", "Tô num bar."]]},
  "warn": "*Cê* va solo delante del verbo. Al final o después de *pra*, *você* entero: *é pra **você***."},

 {"h": "né, então, tipo, aí",
  "r": ("*Né?* es nuestro «¿no?». *Então* arranca, como «bueno…». *Tipo* es «tipo», igual que "
   "acá. *Aí* hace avanzar lo que contás, «y ahí»: *fui no bar, **aí** encontrei o Rafa*."),
  "ex": [["Tá quente hoje, *né*?", "Hace calor hoy, ¿no?"],
   ["*Então*, eu queria te falar uma coisa.", "Bueno, te quería decir algo."],
   ["Ele chegou, *tipo*, meia-noite.", "Llegó, tipo, a medianoche."],
   ["Fui no bar, *aí* encontrei o Rafa.", "Fui al bar, y ahí me encontré con Rafa."]]},

 {"h": "Reacciones: pois é, sei lá, nossa",
  "r": ("Son respuestas cortas que no dicen nada nuevo: muestran que estás escuchando. *Pois é* "
    "es «y sí» y *sei lá* es «qué sé yo». *Nossa!* es «¡guau!». *Que isso!* contesta a un "
    "gracias: «¡por favor, de nada!»."),
  "ex": [["— Tá caro, né? — *Pois é*.", "—Está caro, ¿no? —Y sí."],
   ["*Sei lá*, acho que ele vem.", "Qué sé yo, creo que viene."],
   ["*Nossa*, que vista!", "¡Guau, qué vista!"],
   ["*Caraca*, que fila!", "¡Uh, qué fila!"],
   ["— Obrigado! — *Que isso*!", "—¡Gracias! —¡Por favor, de nada!"]],
  "more": [("*nossa* viene de *Nossa Senhora* y ya no tiene nada de religioso. *caraca*, *maneiro* "
    "(copado), *irado* (buenísimo), *partiu!* (¡vamos!) y *mermão* (hermano, muy informal) "
    "suenan cariocas; usalos con amigos, nunca en una entrevista.")]},

 {"h": "Cadê a chave?",
  "q": [{"prompt": "«¿Dónde están las llaves?» (habla) →",
    "answer": "Cadê as chaves?",
    "options": ["Cadê as chaves?", "Cadê estão as chaves?", "Onde cadê as chaves?"],
    "why": "*Cadê* ya trae el «dónde está»: no lleva verbo ni *onde*. Y sirve igual para el plural."}],
  "r": ("«¿Dónde está?» al hablar es *cadê*, sin verbo: ***cadê** a chave?*, ***cadê** vocês?* "
   "Sirve para uno y para varios."),
  "ex": [["*Cadê* meu celular?", "¿Dónde está mi celular?"],
   ["*Cadê* vocês?", "¿Dónde están ustedes?"],
   ["*Cadê* o biscoito Globo que eu comprei?", "¿Dónde están los Globo que compré?"]]},

 {"h": "Tem um bar na esquina",
  "r": ("Para «hay», al hablar siempre *tem*: ***tem** um bar na esquina*; ***tinha** muita "
   "gente*, había mucha gente. *Há* queda para escribir."),
  "ex": [["*Tem* um boteco ótimo na esquina.", "Hay un bar buenísimo en la esquina."],
   ["*Tinha* muita gente no bloco.", "Había mucha gente en el bloco."],
   ["Não *tem* problema.", "No hay problema."],
   ["*Há* vagas para estagiários.", "Hay vacantes para pasantes (escrito)."],
   ["«No meio do caminho *tinha* uma pedra.» (Drummond)",
    "«En medio del camino había una piedra»: el poeta eligió el ter del habla."]],
  "tip": "No va en plural, aunque sean muchos: ***tem** muitas pessoas*."},

 {"h": "Vi ele, me dá, eu te amo",
  "q": [{"prompt": "Habla de Brasil: «¿Lo viste a João?» →",
    "answer": "Você viu o João?",
    "options": ["Você viu o João?", "Você viu ao João?", "Você o viu a João?"],
    "why": "El objeto de persona va sin «a» y no se repite con pronombre: *viu o João*."}],
  "r": ("Tres cosas que los libros corrigen y todo el mundo dice: *vi **ele***, lo vi; ***me** "
   "dá*, dame; y *te* junto con *você*: *você sabe que eu **te** amo*."),
  "table": {"head": ["Habla", "Norma escrita", "Español"],
   "rows": [["Vi ele na praia.", "Vi-o na praia.", "Lo vi en la playa."],
    ["Me dá um minuto.", "Dê-me um minuto.", "Dame un minuto."],
    ["Você sabe que eu te amo.", "Você sabe que eu o amo.", "Sabés que te amo."],
    ["A gente vai.", "Nós vamos.", "Vamos."],
    ["Tô te esperando.", "Estou esperando você.", "Te estoy esperando."]]},
  "ex": [["Liga pra mim quando *cê* chegar.", "Llamame cuando llegues."]]},

 {"h": "Cuándo usarlo",
  "r": ("Las formas cortas, como *tô* o *cê*, son para hablar con amigos, para los chats y para "
    "las redes. En un mail formal o en un examen se escribe la palabra entera: *estou*, "
    "*para*, *você*. Entenderlas te va a hacer falta siempre."),
  "ex": [["*Tô* chegando, *pera aí*!", "¡Estoy llegando, esperá!"],
   ["*Partiu* praia?", "¿Vamos a la playa?"],
   ["Que show *maneiro*!", "¡Qué show copado!"],
   ["Estou a caminho.", "Estoy en camino (formal)."]]},

 {"h": "Esse filme, eu já vi",
  "q": [{"prompt": "«Ese libro ya lo leí.» (habla de Brasil)",
    "answer": "Esse livro, eu já li.",
    "options": ["Esse livro, eu já li.", "Esse livro, já li-o.", "Esse livro, eu já li ela."],
    "why": ("Primero el tema, después la frase, y el libro no se repite. El hueco que en castellano "
     "llena «lo» queda vacío.")}],
  "r": ("Al hablar se pone adelante eso de lo que hablás, igual que nosotros: ***esse filme**, eu"
   " já vi*, esa película ya la vi. La diferencia es que no se retoma con nada: falta "
   "nuestro «la»."),
  "ex": [["*Esse filme*, eu já vi duas vezes.", "Esa película ya la vi dos veces."],
   ["*A minha irmã*, ela mora em Recife.", "Mi hermana vive en Recife."],
   ["*Feijoada*, eu adoro.", "La feijoada me encanta."],
   ["*A Bia*, eu falei com ela ontem.", "Con Bia hablé ayer."],
   ["*O ônibus* chegou.", "Llegó el colectivo (en Brasil, más sujeto + verbo)."]]},

 {"h": "Foi a Bia que me contou; eu é que não vou",
  "q": [{"prompt": "«Fueron ellos los que rompieron el vidrio.»",
    "answer": "Foram eles que quebraram o vidro.",
    "options": ["Foram eles que quebraram o vidro.", "Foi eles que quebraram o vidro.", "Foram eles o que quebraram o vidro."],
    "why": "*Eles* es plural y *ser* concuerda: *foram eles que*; «los que» no pasa al portugués."},
   {"prompt": "«Eu é que não vou!» quiere decir…",
    "answer": "¡Yo sí que no voy!",
    "options": ["¡Yo sí que no voy!", "Es que no voy.", "No soy yo el que va."],
    "why": "*É que*, detrás del sujeto, lo resalta: «yo sí que no voy»."}],
  "r": ("Para señalar a alguien, *foi… que*: ***foi** a Bia **que** me contou*, fue Bia la que me"
   " contó. Con *é que* se remarca: *eu **é que** não vou!*, ¡yo sí que no voy!"),
  "ex": [["*Foi* a Bia *que* me contou.", "Fue Bia la que me contó."],
   ["*Foi* em 1988 *que* saiu a Constituição.", "Fue en 1988 cuando salió la Constitución."],
   ["*O que* eu quero *é* dormir.", "Lo que quiero es dormir."],
   ["Eu *é que* não vou!", "¡Yo sí que no voy!"],
   ["Você *é que* sabe.", "Vos sabrás. / Decidí vos."]],
  "warn": "Nuestro «la que» se acorta: *foi a Bia **que***."},

 {"h": "Dá para ir a pé, não deu para ir",
  "q": [{"prompt": "«Ayer no pude ir.»",
    "answer": "Ontem não deu para ir.",
    "options": ["Ontem não deu para ir.", "Ontem não dei para ir.", "Ontem não pôde para ir."],
    "why": "No cambia con la persona: *não deu*."},
   {"prompt": "«¿Se puede ir caminando?»",
    "answer": "Dá para ir a pé?",
    "options": ["Dá para ir a pé?", "Pode para ir a pé?", "Dão para ir a pé?"],
    "why": "*Dá para* + infinitivo."}],
  "r": ("*Dá para* es «se puede»: ***dá para** ir a pé*. Con una cantidad, «alcanza»: ***dá "
   "para** dez pessoas*. En pasado, *não **deu para** ir*, no pude ir."),
  "table": {"head": ["Portugués", "Castellano", "Qué dice"],
   "rows": [["Dá pra ir a pé?", "¿Se puede ir caminando?", "se puede"],
    ["Não deu pra ir.", "No pude ir.", "no se pudo"],
    ["O bolo dá pra dez pessoas.", "La torta alcanza para diez.", "alcanza"],
    ["Dá pra falar mais baixo?", "¿Podés hablar más bajo?", "un pedido"]]},
  "ex": [["Fica perto: *dá para* ir a pé.", "Queda cerca: se puede ir caminando."],
   ["Ontem não *deu para* passar na sua casa.", "Ayer no pude pasar por tu casa."],
   ["Essa comida *dá para* todo mundo?", "¿Esta comida alcanza para todos?"],
   ["*Dá pra* abrir a janela?", "¿Se puede abrir la ventana?"]],
  "warn": "No cambia con la persona. Es *não deu*, aunque el que no pudo hayas sido vos."},
]},

39: {
"intro": ("Cierre de la tercera estación, sin teoría nueva. Repasás lo que más pesa: *quando eu "
   "for*, *se eu pudesse*, la tilde de *à* y cómo contar lo que dijo otro."),
"parts": [
 {"h": "Repaso: subjuntivos, condicionales, discurso", "blocks": [0, 1, 2, 6]},
 {"h": "Repaso: regencia, crase, conectores, trampas", "blocks": [3, 4, 5]},
],
"blocks": [
 {"h": "Quando eu for, para vocês verem",
  "q": [{"prompt": "Quando você ___ (ver) a Bia, avisa.",
    "answer": "vir",
    "options": ["vir", "ver", "vier"],
    "why": "El futuro do subjuntivo de *ver* es *vir*; *vier* es el de *vir*, venir."},
   {"prompt": "É bom vocês ___ (fazer) a reserva.",
    "answer": "fazerem",
    "options": ["fazerem", "fizerem", "façam"],
    "why": "*É bom* + persona pide infinitivo pessoal, *fazerem*; *façam* iría con *que*."}],
  "r": ("Detrás de *quando* y *se*, la forma que sale del pasado: *quando eu **for***, *se você "
   "**puder***. Detrás de *para* o *é bom*, el infinitivo con persona: *para vocês "
   "**verem***."),
  "ex": [["Quando eu *for* ao Rio, te ligo.", "Cuando vaya a Río, te llamo."],
   ["Se você *puder*, vem.", "Si podés, vení."],
   ["É hora de *irmos*.", "Es hora de irnos."],
   ["Trouxe isso para vocês *verem*.", "Traje esto para que vean."]]},

 {"h": "Se chover, se chovesse, se tivesse chovido",
  "r": ("Puede pasar, *se **chover**, a gente fica*. Lo imaginás, *se **chovesse**, a gente "
   "ficaria*. Ya no fue, *se **tivesse chovido**, teria ficado*. Detrás de *se*, nunca "
   "*-ria*."),
  "table": {"head": ["Tipo", "Condición", "Resultado", "Español"],
   "rows": [["real (futuro)", "Se eu tiver tempo,", "vou / irei.", "Si tengo tiempo, voy."],
    ["posible (presente)", "Se eu tivesse tempo,", "iria (habla: ia).", "Si tuviera tiempo, iría."],
    ["imposible (pasado)", "Se eu tivesse tido tempo,", "teria ido (habla: tinha ido).", "Si hubiera tenido tiempo, habría ido."]]},
  "ex": [["Se *chover*, a gente fica.", "Si llueve, nos quedamos."],
   ["Se *chovesse*, a gente ficaria.", "Si lloviera, nos quedaríamos."],
   ["Se *tivesse chovido*, a gente *teria ficado*.", "Si hubiera llovido, nos habríamos quedado."]]},

 {"h": "Ela disse que voltaria",
  "r": ("Al contar lo que dijo otro, el verbo da un paso atrás: *vou*, *ia*; *fui*, *tinha ido*; "
   "*voltarei*, *voltaria*. Una orden, *pediu que eu **fosse***."),
  "table": {"head": ["Dijo", "Se reporta"],
   "rows": [["«Vou.»", "disse que ia"],
    ["«Fui.»", "disse que tinha ido"],
    ["«Irei.»", "disse que iria"],
    ["«Vá!»", "pediu que eu fosse"],
    ["«Você vem?»", "perguntou se eu ia"]]},
  "ex": [["Ela disse que *voltaria* no dia seguinte.", "Dijo que volvería al día siguiente."]]},

 {"h": "Assisti ao jogo, namora o Rafa, vou à Lapa",
  "q": [{"prompt": "Norma culta: Vou ___ Lapa hoje à noite.",
    "answer": "à",
    "options": ["à", "a", "na"],
    "why": "*Lapa* lleva artículo (*venho da Lapa*), y *a + a* se junta: *à*; *na* es del habla."},
   {"prompt": "Norma culta: A Bia namora ___ Rafa.",
    "answer": "o",
    "options": ["o", "com o", "ao"],
    "why": "*Namorar* va sin preposición: *namora o Rafa*."}],
  "r": ("Cuatro para no olvidar: *assistir **a***, *preferir uma coisa **a** outra*, *namorar* "
   "sin nada, *casar **com***. Y para la tilde, cambiá por un masculino: si sale *ao*, va "
   "*à*."),
  "ex": [["Assisti *ao* jogo.", "Vi el partido."],
   ["Prefiro praia *a* montanha.", "Prefiero playa a montaña."],
   ["Chegamos *às* dez.", "Llegamos a las diez."],
   ["Vou *a* Copacabana e depois *à* Urca.", "Voy a Copacabana y después a Urca."]]},

 {"h": "No entanto, vendem-se casas, disse-me",
  "r": ("*Todavia* y *entretanto* son «sin embargo». ***Vendem-se** casas*, pero ***precisa-se "
   "de** garçons*. Y al escribir formal no se empieza con *me*: ***disse-me***."),
  "ex": [["Choveu; *no entanto*, fomos.", "Llovió; sin embargo, fuimos."],
   ["*Alugam-se* quartos.", "Se alquilan cuartos."],
   ["*Precisa-se de* garçons.", "Se necesitan mozos."],
   ["*Disse-me* que não vinha.", "Me dijo que no venía (formal)."],
   ["*Não me* disse nada.", "No me dijo nada."]]},

 {"h": "Los errores que más nos salen",
  "r": ("Frases que el castellano nos hace decir mal. Tapá la columna de la derecha, corregilas y"
   " después mirá."),
  "table": {"head": ["No", "Sí"],
   "rows": [["quando eu chegue", "quando eu chegar"],
    ["quando eu ver", "quando eu vir"],
    ["se eu poderia", "se eu pudesse"],
    ["se tivesse sabido, tivesse ido", "se tivesse sabido, teria ido"],
    ["para eles fizerem", "para eles fazerem"],
    ["pediu que eu vá", "pediu que eu fosse"],
    ["precisam-se de garçons", "precisa-se de garçons"],
    ["prefiro mais X do que Y", "prefiro X a Y"],
    ["vou à Copacabana", "vou a Copacabana"],
    ["todavia não chegou (por «todavía»)", "ainda não chegou"]]}},

 {"h": "Espero que gostem, esperava que gostassem",
  "q": [{"prompt": "«Quería que vinieras.»",
    "stem": "Queria que você ___.",
    "answer": "viesse",
    "options": ["viesse", "venha", "vier"],
    "why": "*Queria* pide *-sse*, *viesse*; *venha* iría con *quero*."},
   {"prompt": "«Cuando llegue, llamo.» contado en pasado:",
    "stem": "Disse que, quando ___, ligaria.",
    "answer": "chegasse",
    "options": ["chegasse", "chegar", "chegue"],
    "why": "Contado en pasado, el *quando eu chegar* de la promesa pasa a *quando chegasse*."}],
  "r": ("El primer verbo manda. Si está en presente, *espero que **gostem***. Si está en pasado, "
   "*esperava que **gostassem***."),
  "table": {"head": ["Principal", "Subordinada", "Ejemplo"],
   "rows": [["presente, futuro, imperativo", "presente do subj.", "quero que você venha"],
    ["pasado o futuro do pretérito", "imperfeito do subj.", "queria / seria bom que você viesse"],
    ["quando / se + futuro", "futuro do subj.", "quando ele chegar, eu ligo"],
    ["lo mismo, contado en pasado", "imperfeito do subj.", "disse que, quando ele chegasse, ligaria"]]},
  "ex": [["*Espero* que *gostem*. / *Esperava* que *gostassem*.", "Espero que les guste. / Esperaba que les gustara."],
   ["*Peço* que *assine*. / *Pedi* que *assinasse*.", "Le pido que firme. / Le pedí que firmara."],
   ["*Se puder*, vou. / Disse que, *se pudesse*, iria.", "Si puedo, voy. / Dijo que, si podía, iría."]],
  "warn": "«Quería que **vengas**» es del Río de la Plata. En portugués, *queria que **viesse***."},
]},

}
