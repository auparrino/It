# -*- coding: utf-8 -*-
"""Estação 2 — Pé na Estrada (semanas 14-26, A2 → B1)."""

LESSONS = {

14: {
"intro": ("«Me gusta» se arma en portugués como «yo gusto de»: *eu gosto de samba*. Esta semana lo "
   "fijás bien, y ves otros verbos que también traen una palabra pegada: *preciso **de***, "
   "*penso **em***, *sonho **com***."),
"parts": [
 {"h": "Gostar de: el gusto al revés", "blocks": [0, 1, 2]},
 {"h": "Cada verbo con su preposición", "blocks": [3, 4, 5]},
 {"h": "Achar: opinar y encontrar", "blocks": [6]},
],
"blocks": [
 {"h": "Eu gosto, ela gosta, eles gostam",
  "q": [{"prompt": "«Nos gustan las comparsas de carnaval.»",
    "stem": "Nós ___ dos blocos de carnaval.",
    "answer": "gostamos",
    "options": ["gostamos", "gostam", "gosta"],
    "why": "El verbo concuerda con el que siente, *nós*, y no con los blocos: *gostamos*."},
   {"prompt": "¿Cuál está bien? «Me gusta Río.»",
    "answer": "Eu gosto do Rio.",
    "options": ["Eu gosto do Rio.", "Me gosta o Rio.", "Eu gosto o Rio."],
    "why": "El que siente es el sujeto, *eu gosto*, y lo que gusta va con *de*: *de + o Rio = do Rio*."}],
  "r": ("El verbo sigue a la persona, no a la cosa: *eu gosto*, *ela gosta*, *eles gostam*. "
   "Aunque te gusten muchas cosas, vos sos uno: *eu **gosto** das praias*, me gustan las "
   "playas."),
  "table": {"head": ["", "gostar (presente)", "gostar (perfeito)"],
   "rows": [["eu", "gosto", "gostei"],
    ["você / ele / ela / a gente", "gosta", "gostou"],
    ["nós", "gostamos", "gostamos"],
    ["vocês / eles / elas", "gostam", "gostaram"]]},
  "ex": [["Eu *gosto* de açaí.", "Me gusta el açaí."],
   ["A Bia *gosta* de samba.", "A Bia le gusta el samba."],
   ["Nós *gostamos* de praia.", "Nos gusta la playa."],
   ["Os turistas *gostam* do Arpoador.", "A los turistas les gusta el Arpoador."]],
  "warn": "*Me gosta* sale solo y no existe. No hay ningún «me»."},

 {"h": "Gosto do mar, gosto da praia",
  "q": [{"prompt": "«¿Te gustó el show?»",
    "stem": "Você gostou ___ show?",
    "answer": "do",
    "options": ["do", "o", "no"],
    "why": "*Gostar* pide *de*, y con *o show* se funde: *do show*."}],
  "r": ("La cosa que te gusta va siempre después de *de*, que se junta con el artículo: *gosto "
   "**do** mar*, *gosto **da** praia*. Con una persona, *gosto **dele***, me cae bien."),
  "p": [("Sin artículo hablás en general, *gosto de feijoada*. Con artículo, de una en particular,"
    " *gosto **da** feijoada da minha avó*.")],
  "table": {"head": ["de + o = do (del)", "de + a = da (de la)", "de + os = dos (de los)", "de + as = das (de las)"],
   "rows": [["do mar", "da praia", "dos shows", "das festas"],
    ["dele (de + ele: de él)", "dela (de + ela: de ella)", "deles (de ellos)", "delas (de ellas)"]]},
  "ex": [["Você gosta *do* Maracanã?", "¿Te gusta el Maracanã?"],
   ["Ela não gosta *da* chuva.", "No le gusta la lluvia."],
   ["Gosto muito *das* músicas do Tom Jobim.", "Me gustan mucho las canciones de Tom Jobim."],
   ["Eu gosto *dele*.", "Él me cae bien (o me gusta)."]]},

 {"h": "Gosto de dançar, gostei do show",
  "q": [{"prompt": "«No me gusta correr.»",
    "stem": "Não gosto ___ correr.",
    "answer": "de",
    "options": ["de", "do", "a"],
    "why": "Con otro verbo detrás, *gostar* también lleva *de*, sin artículo: *gosto de correr*."}],
  "r": ("Con un verbo detrás también va *de*: *gosto **de** dançar*, me gusta bailar. «Me gustó» "
   "es *gostei*: *gostei do show*."),
  "ex": [["A gente *gosta de* correr no calçadão.", "Nos gusta correr por la costanera."],
   ["Não *gosto de* acordar cedo.", "No me gusta despertarme temprano."],
   ["*Gostei* muito do show na Lapa.", "Me gustó mucho el show en Lapa."],
   ["— *Gostou* do pão de queijo? — *Gostei*!", "—¿Te gustó el pan de queso? —¡Sí!"]],
  "warn": "En pasado el verbo sigue siendo tuyo: *eu gostei*, *você gostou?*, y no *me gostou*.",
  "more": [("Parientes de *gostar*: *adorar* y *amar* van sin *de* (*adoro praia*, *amo o Rio*); "
    "*curtir* (coloquial) es disfrutar: *curti muito a festa*. Para responder, en Brasil se "
    "repite el verbo: —*Gosta de funk?* —*Gosto.* / —*Não gosto.*")]},

 {"h": "Preciso de ajuda, preciso sair",
  "q": [{"prompt": "«Necesito un taxi.»",
    "stem": "Preciso ___ um táxi.",
    "answer": "de",
    "options": ["de", "a", "em"],
    "why": "*Precisar* de una cosa lleva siempre *de*: *preciso de um táxi*."}],
  "r": ("*Precisar* es necesitar. Con una cosa lleva *de*: *preciso **de** um táxi*. Con un "
   "verbo, no: *preciso **sair***, tengo que salir."),
  "ex": [["*Preciso de* protetor solar.", "Necesito protector solar."],
   ["Você *precisa do* meu número?", "¿Necesitás mi número?"],
   ["*Preciso* trabalhar amanhã.", "Mañana tengo que trabajar."],
   ["Não *precisa*!", "¡No hace falta!"]],
  "warn": "Nosotros decimos «necesito plata», y por eso sale *preciso dinheiro*. Falta el *de*.",
  "more": [("Con un verbo detrás también vas a ver *preciso de sair*, pero en Brasil lo corriente es "
     "sin *de*: *preciso sair*. Y *precisa de reserva?*, sin decir quién, es «¿hace falta "
     "reservar?».")]},

 {"h": "Lembro do show, esqueci a chave",
  "r": ("*Lembrar de* es acordarse: *você **lembra do** show?* *Esquecer* es olvidarse: *esqueci "
   "a chave*, me olvidé la llave."),
  "ex": [["Você *lembra do* Carnaval de 2020?", "¿Te acordás del Carnaval de 2020?"],
   ["Eu *me lembro da* minha primeira feijoada.", "Me acuerdo de mi primera feijoada."],
   ["*Esqueci do* nome dele.", "Me olvidé de su nombre."],
   ["*Esqueci* a chave em casa.", "Me olvidé la llave en casa."],
   ["*Lembra dele*?", "¿Te acordás de él?"]],
  "warn": "*Acordar* es despertarse. Si decís *acordei de você*, entienden otra cosa.",
  "more": [("La norma culta prefiere *lembrar algo* o *lembrar-se de algo*; en el habla brasileña "
    "*lembrar de*, sin pronombre, es lo más común. *esquecer* admite las tres: *esqueci o "
    "nome*, *esqueci do nome*, *me esqueci do nome*.")]},

 {"h": "Penso em você, sonhei com o Rio",
  "q": [{"prompt": "«Creo en vos.»",
    "stem": "Acredito ___ você.",
    "answer": "em",
    "options": ["em", "de", "com"],
    "why": "*Acreditar* va con *em*, igual que «creer en»: *acredito em você*."},
   {"prompt": "«Pienso en ella todo el día.»",
    "stem": "Penso ___ o dia todo.",
    "answer": "nela",
    "options": ["nela", "nele", "dela"],
    "why": "*Pensar* va con *em*, y *em + ela* se funde: *nela*; *nele* sería «en él»."}],
  "r": ("Cada verbo pide su palabra, y casi siempre es la misma que en castellano. *Penso **em** "
    "você* es «pienso en vos», *sonhei **com** o Rio* es «soñé con Río» y *depende **de** "
    "você* es «depende de vos»."),
  "p": [("Hay cuatro que no coinciden. «Votar a alguien» es *votar **em** alguém*. «Extrañar» es "
     "*sentir falta **de***. «Enamorarse de alguien» es *se apaixonar **por** alguém*. Y "
     "*namorar*, que es ser novio de alguien, va sin nada: *ela namora o Rafa*, es novia de "
     "Rafa.")],
  "table": {"head": ["Verbo", "Español", "Ejemplo"],
   "rows": [["pensar em", "pensar en", "Penso no verão."],
    ["acreditar em", "creer en", "Acredito em você."],
    ["confiar em", "confiar en", "Confio nela."],
    ["votar em", "votar a", "Votei nela."],
    ["sonhar com", "soñar con", "Sonhei com o Rio."],
    ["casar com", "casarse con", "Ele casou com a Bia."],
    ["depender de", "depender de", "Depende do tempo."],
    ["namorar (sin prep.)", "ser novio de", "Ela namora o Rafa."],
    ["interessar-se por", "interesarse por", "Me interesso por música."],
    ["apaixonar-se por", "enamorarse de", "Ela se apaixonou por ele."],
    ["sentir falta de", "extrañar", "Sinto falta da praia."]]},
  "ex": [["*Penso muito na* minha família.", "Pienso mucho en mi familia."],
   ["Tudo *depende do* tempo.", "Todo depende del clima."],
   ["*Sonhei com* você.", "Soñé con vos."],
   ["O Lucas *namora* a Sofía.", "Lucas es novio de Sofía."]],
  "warn": ("*Em* se junta también con *ele* y con *ela*. «Pienso en él» es *penso **nele*** y "
    "«pienso en ella» es *penso **nela***."),
  "more": [("En el deporte se gana *de* alguien y se pierde *para* alguien: *meu time ganhou do "
    "Flamengo*, *perdeu para o Vasco*.")]},

 {"h": "Acho que sim, achei a chave",
  "q": [{"prompt": "«¿Qué te parece el bar?»",
    "stem": "O que você ___ do bar?",
    "answer": "acha",
    "options": ["acha", "crê", "parece"],
    "why": "Para pedir una opinión se usa *achar*, con la persona de sujeto: *o que você acha?*"}],
  "r": ("*Achar* se usa para dos cosas. Una es dar una opinión, como «creer»: *acho que vai "
    "chover*, creo que va a llover. La otra es «encontrar»: *achei a chave*, encontré la "
    "llave."),
  "tip": "Fijate qué viene después. Si viene *que*, es «creer». Si viene una cosa y nada más, es «encontrar».",
  "p": [("Para pedir una opinión se dice *o que você acha?*, ¿qué te parece? Para contar qué te "
     "pareció algo se dice, por ejemplo, *achei o filme ótimo*, la película me pareció "
     "buenísima.")],
  "ex": [["*Acho que* vai chover.", "Creo que va a llover."],
   ["O que você *acha*?", "¿Qué te parece? / ¿Qué opinás?"],
   ["*Acho que* não.", "Creo que no."],
   ["*Achei* meu celular no táxi.", "Encontré mi celular en el taxi."],
   ["*Achei* o filme ótimo.", "La película me pareció genial."]]},
]},

15: {
"intro": ("Ya contás lo que pasó, *morei*, *comi*. Ahora aprendés a contar cómo eran las cosas: "
   "*morava*, vivía; *comia*, comía. La forma es fácil, y para elegir entre las dos tu "
   "castellano te ayuda casi siempre."),
"parts": [
 {"h": "La forma y los cuatro irregulares", "blocks": [0, 1]},
 {"h": "Imperfeito o perfeito", "blocks": [2, 3]},
 {"h": "Acción interrumpida y verbos que cambian", "blocks": [4, 5]},
 {"h": "Ponerse, quedarse, empezar, dejar, seguir", "blocks": [6, 7]},
],
"blocks": [
 {"h": "Morava, comia, abria",
  "q": [{"prompt": "«Comíamos açaí todos los días.»",
    "stem": "A gente ___ açaí todo dia.",
    "answer": "comia",
    "options": ["comia", "comíamos", "comiam"],
    "why": "*A gente* lleva la forma de *ele*, *comia*; *comíamos* iría con *nós*."}],
  "r": ("Los verbos en *-ar* hacen *-ava*: *morava*, vivía. Los que terminan en *-er* y en *-ir* "
    "hacen *-ia*: *comia*, *abria*. Es nuestro «-aba» y nuestro «-ía», con otra letra. Solo "
    "cuatro verbos se salen, y los ves enseguida."),
  "p": ["Con *eu* y con *você* es igual, así que conviene decir quién."],
  "table": {"head": ["", "falar", "comer", "abrir"],
   "rows": [["eu", "falava", "comia", "abria"],
    ["tu", "falavas", "comias", "abrias"],
    ["você / ele / ela", "falava", "comia", "abria"],
    ["nós", "falávamos", "comíamos", "abríamos"],
    ["vocês / eles / elas", "falavam", "comiam", "abriam"]]},
  "ex": [["Eu *morava* em Botafogo.", "Yo vivía en Botafogo."],
   ["A gente *brincava* na rua.", "Jugábamos en la calle."],
   ["Meu avô *vendia* mate na praia.", "Mi abuelo vendía mate en la playa."],
   ["Nós *saíamos* cedo.", "Salíamos temprano."]],
  "warn": "Se escribe con *v*, y suena *v*: *falava*, no *falaba*."},

 {"h": "Era, tinha, vinha, punha",
  "q": [{"prompt": "«Tenía un perro.»",
    "stem": "Eu ___ um cachorro.",
    "answer": "tinha",
    "options": ["tinha", "tive", "tinham"],
    "why": "«Tenía» es *tinha*; *tive* es «tuve», un hecho terminado, y *tinham* es de *eles*."},
   {"prompt": "«Éramos vecinos.»",
    "stem": "Nós ___ vizinhos.",
    "answer": "éramos",
    "options": ["éramos", "fomos", "eram"],
    "why": "*Éramos* pinta cómo eran las cosas; *fomos* lo cuenta como algo que empezó y terminó."}],
  "r": ("Solo cuatro no siguen la regla: *ser*, *era*; *ter*, *tinha* (tenía); *vir*, *vinha* "
   "(venía); *pôr*, *punha* (ponía)."),
  "table": {"head": ["", "ser", "ter", "vir", "pôr"],
   "rows": [["eu", "era", "tinha", "vinha", "punha"],
    ["você / ele / ela", "era", "tinha", "vinha", "punha"],
    ["nós", "éramos", "tínhamos", "vínhamos", "púnhamos"],
    ["vocês / eles / elas", "eram", "tinham", "vinham", "punham"]]},
  "ex": [["Quando eu *era* criança...", "Cuando era chico..."],
   ["Ela *tinha* dez anos.", "Ella tenía diez años."],
   ["Eles *vinham* de Niterói de barca.", "Venían de Niterói en barco."],
   ["Eu *ia* à praia todo sábado.", "Iba a la playa todos los sábados."]],
  "warn": "«Tenía» y «venía» llevan *nh*. *Tenia* y *venia* son castellano.",
  "more": [("«Había» (= existía) es *tinha* al hablar y *havia* al escribir, siempre en singular: "
    "*tinha muita gente*, *havia muitas pessoas*. Lo mismo en los otros tiempos: «hubo» = "
    "*teve* / *houve*; «habrá» = *vai ter* / *haverá*. Nunca «haviam» ni «houveram» con este "
    "sentido.")]},

 {"h": "Eu tinha dez anos: cómo eran las cosas",
  "q": [{"prompt": "«Hacía calor.» (el decorado)",
    "stem": "___ muito calor.",
    "answer": "Fazia",
    "options": ["Fazia", "Fez", "Faz"],
    "why": "El clima de fondo va en imperfeito, *fazia calor*; *fez* lo da por terminado."}],
  "r": ("Va para el fondo de la historia: las costumbres, cómo era alguien, cuántos años tenías, "
   "qué hora era, si hacía calor. Nada pasa todavía. Es donde nosotros decimos «era», "
   "«tenía», «iba»."),
  "table": {"head": ["Uso", "Ejemplo"],
   "rows": [["costumbre", "Todo domingo a gente ia ao Maracanã."],
    ["descripción", "A casa era velha e tinha um quintal."],
    ["edad", "Eu tinha oito anos."],
    ["hora", "Eram três da tarde."],
    ["clima", "Fazia muito calor."]]},
  "ex": [["*Costumava* ir de bonde a Santa Teresa.", "Solía ir en tranvía a Santa Teresa."],
   ["O Rio *era* mais tranquilo.", "Río era más tranquilo."],
   ["*Eram* seis horas e *estava* escuro.", "Eran las seis y estaba oscuro."]],
  "tip": "Para «soler» está *costumar*: *costumava jogar bola*, solía jugar a la pelota."},

 {"h": "Chovia, mas fomos: el fondo y lo que pasó",
  "q": [{"prompt": "«Llovía mucho, pero fuimos a la playa.»",
    "stem": "Chovia muito, mas nós ___ à praia.",
    "answer": "fomos",
    "options": ["fomos", "íamos", "vamos"],
    "why": "Ir a la playa es lo que pasó: *fomos*, en perfeito; la lluvia es el decorado."},
   {"prompt": "«Vivía en Niterói cuando conocí a Bia.»",
    "stem": "Eu ___ em Niterói quando conheci a Bia.",
    "answer": "morava",
    "options": ["morava", "morei", "moro"],
    "why": "Vivir en Niterói es el decorado, *morava*; conocer a Bia es el hecho."}],
  "r": ("Lo que pasa y hace avanzar la historia va con la otra forma: ***chovia** muito, mas nós "
   "**fomos** à praia*, llovía mucho, pero fuimos. Decilo en castellano y copialo."),
  "table": {"head": ["Imperfeito", "Perfeito"],
   "rows": [["costumbre", "hecho único"],
    ["descripción, estado", "cambio de estado"],
    ["escena de fondo", "lo que pasó en la escena"],
    ["edad, hora", "hecho terminado"]]},
  "ex": [["Quando eu *era* criança, *morava* no interior; um dia, *mudamos*.",
    "Cuando era chico vivía en el interior; un día nos mudamos."],
   ["*Chovia* muito, mas nós *fomos* à praia.", "Llovía mucho, pero fuimos a la playa."],
   ["*Morei* dez anos em Niterói.", "Viví diez años en Niterói."],
   ["Todo verão *íamos* a Búzios, mas em 2019 *fomos* a Salvador.",
    "Todos los veranos íbamos a Búzios, pero en 2019 fuimos a Salvador."]],
  "warn": ("No mires si duró mucho. ***Morei** dez anos em Niterói* fueron diez años y ya se "
   "cerraron: viví, no «vivía».")},

 {"h": "Eu estava dormindo quando o telefone tocou",
  "q": [{"prompt": "«Estaba lloviendo cuando salí.»",
    "stem": "___ chovendo quando eu saí.",
    "answer": "Estava",
    "options": ["Estava", "Esteve", "Está"],
    "why": "Lo que estaba en curso cuando pasó otra cosa va en imperfeito: *estava chovendo*."}],
  "r": ("Lo que estaba pasando, *estava* y el verbo en *-ndo*; lo que lo cortó, la forma de "
   "*tocou*: *eu **estava dormindo** quando o telefone **tocou***."),
  "ex": [["Eu *estava dormindo* quando o telefone *tocou*.", "Estaba durmiendo cuando sonó el teléfono."],
   ["*Estávamos jantando* e a luz *acabou*.", "Estábamos cenando y se cortó la luz."],
   ["Enquanto ela *tomava* banho, eu *fazia* o café.", "Mientras ella se bañaba, yo hacía el café."]],
  "more": [("*enquanto* (mientras) une dos acciones de fondo, las dos en imperfeito. Con *quando* "
    "suele haber un hecho que corta: *quando cheguei, eles estavam comendo*.")]},

 {"h": "Eu sabia, eu soube: sabía, me enteré",
  "q": [{"prompt": "«Me enteré de la noticia ayer.»",
    "stem": "Eu ___ da notícia ontem.",
    "answer": "soube",
    "options": ["soube", "sabia", "soubemos"],
    "why": "*Soube* es «me enteré», un momento; *sabia* es «ya lo sabía»."}],
  "r": ("Igual que en castellano, algunos cambian de sentido. *Eu **conhecia** o Rafa* es «lo "
   "conocía», y ***conheci** o Rafa*, «lo conocí» ese día. *Eu **sabia***, sabía; *eu "
   "**soube***, me enteré."),
  "ex": [["Eu *sabia*. / Eu *soube* ontem.", "Yo lo sabía. / Me enteré ayer."],
   ["Eu *conhecia* o Rafa. / *Conheci* o Rafa na Lapa.", "Conocía a Rafa. / Conocí a Rafa en Lapa."],
   ["Eu *queria* ir. / Eu *quis* ir.", "Quería ir. / Quise ir (y fui, o lo intenté)."],
   ["*Podia* nadar ali. / *Pude* nadar ali.", "Se podía nadar ahí. / Pude nadar ahí."]],
  "more": [("Con un horario, *era* es el previsto (*o almoço era às duas*, así estaba arreglado) y "
    "*foi*, lo que pasó de verdad (*o almoço foi às duas*).")]},

 {"h": "Fiquei nervoso, fiquei em casa",
  "q": [{"prompt": "«Me puse nervioso.»",
    "answer": "Fiquei nervoso.",
    "options": ["Fiquei nervoso.", "Me pus nervoso.", "Me fiquei nervoso."],
    "why": "Los cambios de ánimo van con *ficar*, y sin pronombre: *fiquei nervoso*."},
   {"prompt": "«Me quedé esperando.»",
    "answer": "Fiquei esperando.",
    "options": ["Fiquei esperando.", "Fiquei esperar.", "Me fiquei esperando."],
    "why": "«Quedarse» haciendo algo es *ficar* + gerundio, sin *me*: *fiquei esperando*."}],
  "r": ("*Ficar* es «ponerse», cuando cambia tu ánimo: *fiquei nervoso*, me puse nervioso. Y "
   "también «quedarse»: *fiquei em casa*; *fiquei esperando*, me quedé esperando."),
  "table": {"head": ["Castellano", "Portugués"],
   "rows": [["me puse nervioso / triste", "fiquei nervoso / triste"],
    ["se puso rojo", "ficou vermelho"],
    ["nos quedamos en casa", "ficamos em casa"],
    ["me quedé esperando una hora", "fiquei esperando uma hora"],
    ["se quedó mirando el mar", "ficou olhando o mar"]]},
  "ex": [["Quando vi a nota, *fiquei* muito feliz.", "Cuando vi la nota, me puse muy contento."],
   ["Ela *ficou* vermelha e não disse nada.", "Se puso colorada y no dijo nada."],
   ["No domingo a gente *ficou* em casa.", "El domingo nos quedamos en casa."],
   ["*Fiquei olhando* o mar a tarde toda.", "Me quedé mirando el mar toda la tarde."]],
  "warn": "Va siempre sin «me». En Brasil no se dice *me fiquei*."},

 {"h": "Começou a chover, parei de fumar",
  "q": [{"prompt": "«Sigo viviendo en Río.»",
    "answer": "Continuo morando no Rio.",
    "options": ["Continuo morando no Rio.", "Continuo morar no Rio.", "Continuo de morar no Rio."],
    "why": "*Continuar* lleva gerundio, como «seguir»: *continuo morando*."},
   {"prompt": "«Dejé de fumar.»",
    "answer": "Parei de fumar.",
    "options": ["Parei de fumar.", "Parei a fumar.", "Deixei fumar."],
    "why": "«Dejar de» es *parar de* o *deixar de*, y el *de* no se cae: *parei de fumar*."}],
  "r": ("Empezar y volver llevan *a*, *começou **a** chover*, *voltei **a** estudar*. Dejar lleva"
   " *de*, *parei **de** fumar*. Hasta ahí, como en castellano."),
  "p": ["«Sigo trabajando» se dice con otro verbo: ***continuo** trabalhando*."],
  "table": {"head": ["Castellano", "Portugués", "Ejemplo"],
   "rows": [["empezar a", "começar a", "Começou a chover."],
    ["dejar de", "parar de / deixar de", "Parei de fumar."],
    ["seguir + gerundio", "continuar + gerúndio", "Continuo morando no Rio."],
    ["volver a", "voltar a", "Voltei a estudar."],
    ["soler", "costumar", "Costumo acordar cedo."]]},
  "ex": [["De repente *começou a* chover.", "De repente empezó a llover."],
   ["*Parei de* comer carne em 2020.", "Dejé de comer carne en 2020."],
   ["Ela *continua trabalhando* no banco.", "Ella sigue trabajando en el banco."],
   ["Depois da viagem, *voltei a* jogar bola.", "Después del viaje, volví a jugar a la pelota."]],
  "more": [("Con *a* van también *aprender a*, *ensinar a* y la distancia: *fica a três horas do "
    "Rio*. Y ojo: *parou de fumar* es que dejó el cigarrillo; *parou para fumar*, que frenó y"
    " se puso a fumar.")]},
]},

16: {
"intro": ("«Lo vi», «te llamo», «vení conmigo». Acá lo que se escribe y lo que se dice se separan "
   "mucho: en un libro vas a leer *eu o vi* y en la calle vas a oír *vi ele*. Aprendés las "
   "dos, y cuándo va cada una."),
"parts": [
 {"h": "El cuadro y el lugar del pronombre", "blocks": [0, 1]},
 {"h": "-lo, -la; «vi ele» y lhe", "blocks": [2, 3, 4]},
 {"h": "Pronombres con preposición", "blocks": [5]},
 {"h": "Muletillas del relato, elogios y el tu del Sur", "blocks": [6, 7, 8]},
],
"blocks": [
 {"h": "Me, te, o, a, lhe: me, te, lo, la, le",
  "q": [{"prompt": "«La vi en Ipanema.» (escrito)",
    "stem": "Eu ___ vi em Ipanema.",
    "answer": "a",
    "options": ["a", "o", "lhe"],
    "why": "«La», escrito, es *a*, igual que el artículo: *eu a vi*. *O* sería «lo vi», y *lhe* es «le»."}],
  "r": ("*Me*, *te* y *nos* son iguales a los nuestros. «Lo» y «la», al escribir, son *o* y *a*: "
   "*comprei o livro e **o** li*, compré el libro y lo leí. «Le» es *lhe*."),
  "table": {"head": ["", "directo", "indirecto", "Significa", "Ejemplo"],
   "rows": [["eu", "me", "me", "me", "Ela *me* viu."],
    ["tu / você (habla)", "te", "te", "te", "Eu *te* amo."],
    ["ele / ela / você", "o / a", "lhe", "lo, la / le", "Eu *o* vi. Eu *lhe* disse."],
    ["nós", "nos", "nos", "nos", "Ela *nos* convidou."],
    ["eles / elas / vocês", "os / as", "lhes", "los, las / les", "Eu *os* conheço. Isso *lhes* interessa."]]},
  "ex": [["Ela *me* ligou ontem.", "Me llamó ayer."],
   ["Eu *te* amo.", "Te amo."],
   ["Comprei o livro e *o* li na praia.", "Compré el libro y lo leí en la playa."],
   ["Nós *lhe* demos um presente.", "Le dimos un regalo."]],
  "warn": "*O* y *a* son también «el» y «la». Si están pegadas a un verbo, son «lo» y «la»."},

 {"h": "Me dá, te ligo: siempre adelante",
  "r": ("En Brasil van delante del verbo, también donde nosotros las pegamos atrás: ***me** dá*, "
   "dame; ***me** empresta sua caneta?*, prestame la birome."),
  "p": ["Si hay dos verbos, quedan en el medio: *vou **te** ligar*, te voy a llamar."],
  "ex": [["*Me* empresta sua caneta?", "¿Me prestás tu birome? (habla)"],
   ["*Empreste-me* sua caneta.", "Présteme su birome. (escrito formal)"],
   ["Ele não *me* viu.", "No me vio."],
   ["Vou *te* ligar amanhã.", "Te voy a llamar mañana."]],
  "warn": ("Al escribir formal no se empieza una frase con *me*: va *empreste-me sua caneta*. En "
    "una charla, en cambio, poner el *me* atrás suena a Portugal."),
  "more": [("Al escribir: con *não*, *nunca*, *que*, *quem*, *já* y similares, el pronombre va "
    "delante siempre: *não me diga*, *quem te contou?* Al comienzo absoluto de "
    "frase, va detrás (*Diga-me*); al hablar, en Brasil, adelante (*Me diz*). En"
    " el examen escrito, respetá la norma.")]},

 {"h": "Comprá-lo, vendê-la: solo al escribir",
  "q": [{"prompt": "«Quiero venderla.» (escrito)",
    "stem": "Quero ___.",
    "answer": "vendê-la",
    "options": ["vendê-la", "vendê-lo", "vender-lhe"],
    "why": "Tras infinitivo la *-r* cae y *a* pasa a *-la*: *vendê-la*; *-lo* sería «venderlo»."}],
  "r": ("En un texto formal, «comprarlo» es *comprá-lo*: el verbo pierde la *-r* y *o* se vuelve "
   "*lo*. «Venderla», *vendê-la*."),
  "p": ["Al hablar nadie lo usa. Reconocelo cuando leas y escribilo solo en algo formal."],
  "table": {"head": ["Forma", "+ o / a", "Resultado"],
   "rows": [["comprar", "o", "comprá-lo"],
    ["vender", "a", "vendê-la"],
    ["abrir", "a", "abri-la"],
    ["fiz", "o", "fi-lo"],
    ["fazemos", "o", "fazemo-lo"],
    ["dão (nasal)", "o", "dão-no"]]},
  "ex": [["Vou *comprá-lo* amanhã.", "Voy a comprarlo mañana."],
   ["Quero *vê-la* hoje.", "Quiero verla hoy."],
   ["Não consigo *abri-la*.", "No puedo abrirla."]],
  "more": [("Tras una forma que termina en nasal (*-m, -ão, -õe*) el pronombre pasa a *-no, -na, "
    "-nos, -nas*: *dão-no* (lo dan), *põe-na* (la pone), *compraram-nos* (los compraron). "
    "También es solo de la escritura formal.")]},

 {"h": "Vi ele, conheço ela: lo que se dice",
  "q": [{"prompt": "«—¿Conocés a Bia? —Sí, la conozco.» (lo más natural al hablar)",
    "stem": "— Você conhece a Bia? — ___.",
    "answer": "Conheço",
    "options": ["Conheço", "Conheço ele", "Conheço-lhe"],
    "why": "Al hablar alcanza con repetir el verbo: *conheço*; y *ele* sería un hombre."}],
  "r": ("Al hablar, «lo vi» es *vi **ele***, como si dijeras «vi él», y «la conozco» es *conheço "
    "**ela***. Si ya se sabe de qué hablás, alcanza con el verbo: *comprou o pão? "
    "**Comprei***, sí, lo compré."),
  "ex": [["Eu vi *ele* ontem. (habla)", "Lo vi ayer."],
   ["Eu *o* vi ontem. (escrito)", "Lo vi ayer."],
   ["— Você comprou o pão? — *Comprei*.", "—¿Compraste el pan? —Sí, lo compré."],
   ["Leva *ela* pra casa. (habla)", "Llevala a casa."]],
  "warn": ("En un texto o en un examen se escribe *eu o vi*. Entre amigos se dice *vi ele*. Lo que "
    "suena raro es usar una en el lugar de la otra."),
  "more": [("Hay algo todavía más brasileño: —*Viu o jogo?* —*Vi.* Contestar con "
    "el verbo solo, sin «lo», es la respuesta más natural. «Lo vi» dicho como *o vi* en una "
    "charla entre amigos suena rígido.")]},

 {"h": "Dei para ela: le di",
  "r": ("«Le di el regalo» es *dei o presente **para ela***, con *para* y la persona. *Lhe* "
   "existe, pero suena formal, y casi siempre se entiende como «a usted»."),
  "ex": [["Posso *lhe* fazer uma pergunta?", "¿Le puedo hacer una pregunta? (a usted)"],
   ["Dei o presente *para ela*.", "Le di el regalo (a ella)."],
   ["Mandei uma mensagem *pro* João.", "Le mandé un mensaje a João. (habla)"],
   ["Eu *te* disse!", "¡Te lo dije!"]],
  "warn": ("Nosotros decimos «**le** di el regalo **a ella**», dos veces. En portugués, una. Y «se "
   "lo di» es *dei para ele*.")},

 {"h": "Para mim, comigo, conosco",
  "q": [{"prompt": "«¿Venís conmigo?»",
    "stem": "Você vem ___?",
    "answer": "comigo",
    "options": ["comigo", "com mim", "consigo"],
    "why": "*Com + mim* tiene forma propia, *comigo*; *consigo* es «con él mismo»."},
   {"prompt": "«Es para mí.»",
    "stem": "É para ___.",
    "answer": "mim",
    "options": ["mim", "me", "eu"],
    "why": "Detrás de una preposición va *mim*: *para mim*; *eu* es solo para el que hace la acción."}],
  "r": ("«Para mí» es *para **mim***, y «conmigo», ***comigo***. «Con nosotros» también es una "
   "sola palabra: ***conosco***. Con los demás no cambia nada: *para você*, *com ele*."),
  "table": {"head": ["", "para / de / sem...", "com"],
   "rows": [["eu", "para mim", "comigo"],
    ["tu", "para ti", "contigo"],
    ["você", "para você", "com você"],
    ["ele / ela", "para ele / ela", "com ele / ela"],
    ["nós", "para nós", "conosco"],
    ["vocês / eles", "para vocês / eles", "com vocês / eles"]]},
  "ex": [["Isso é *para mim*?", "¿Esto es para mí?"],
   ["Vem *comigo* ao Maracanã!", "¡Vení conmigo al Maracanã!"],
   ["Eles jantaram *conosco*.", "Cenaron con nosotros."],
   ["Sem *você* não tem graça.", "Sin vos no tiene gracia."]],
  "warn": ("Si después viene un verbo que hacés vos, va *eu*: *para **eu** ver*, para que yo vea. "
   "*Para mim ver* se oye, pero está mal.")},

 {"h": "Palavras que não estão no dicionário (3): aí, tipo, sabe?, entendeu?",
  "q": [{"prompt": "En «Cheguei na festa e aí vi o João», ¿qué es aí?", "answer": "y entonces", "options": ["y entonces", "allá", "ahí mismo, en ese lugar"], "why": "Acá *aí* encadena el relato: «y entonces». El lugar ya está dicho, *na festa*. Como lugar iría con *estar*: *ele está aí*."}],
  "r": "Para contar: *aí* encadena (= y entonces), *tipo* aproxima o ejemplifica, *sabe?* y *entendeu?* chequean que el otro te sigue.",
  "ex": [["Cheguei na festa e *aí* vi o João.", "Llegué a la fiesta y entonces lo vi a João."], ["Eram *tipo* umas dez pessoas.", "Eran como unas diez personas."], ["Ela é muito tímida, *sabe*?", "Ella es muy tímida, ¿sabés?"], ["Tem que virar à direita, *entendeu*?", "Tenés que doblar a la derecha, ¿entendiste?"]],
  "warn": "*aí* en un relato no es un lugar: es «y entonces». En un texto escrito, cambialo por *então* o *depois*.",
  "tip": "*entendeu?* repetido suena a reto; *sabe?* es más suave.",
  "more": ["Otra que engaña: *de repente*. En un relato es «de golpe», como "
           "en español; pero en una charla, sobre todo para proponer o "
           "suponer, es «capaz que, a lo mejor»: *de repente eu vou* = capaz "
           "que voy; *de repente a gente pode ir à praia* = a lo mejor "
           "podemos ir a la playa."]},

 {"h": "Elogiar e responder a um elogio",
  "q": [{"prompt": "—Que blusa linda! Elegí la respuesta más natural.",
    "answer": "Ah, obrigada! Comprei na feira.",
    "options": ["Ah, obrigada! Comprei na feira.", "Sim, eu sei.", "De nada."],
    "why": ("Se agradece y se le baja el precio: *comprei na feira*. *De nada* contesta un «gracias»,"
     " no un elogio.")}],
  "r": ("Si te elogian, agradecé y bajale el precio, como hacemos nosotros: ***obrigada!** "
   "Comprei na feira*. O devolvelo: ***que bom que você gostou!***"),
  "ex": [["Que casa *linda*!", "¡Qué linda casa!"],
   ["*Ficou ótimo!*", "¡Quedó genial!"],
   ["Você cozinha *muito bem*!", "¡Cocinás muy bien!"],
   ["— Adorei o bolo! — *Que bom que você gostou!*", "—¡Me encantó la torta! —¡Qué bueno que te gustó!"],
   ["— Que lindo! — *Imagina*, é simples.", "—¡Qué lindo! —No es nada, es simple."]]},

 {"h": "Sotaque da semana: Rio Grande do Sul, y el tu",
  "q": [{"prompt": "En Porto Alegre te preguntan «Tu vai no jogo?». ¿Qué quiere decir?", "answer": "¿Vas al partido?", "options": ["¿Vas al partido?", "¿Va usted al partido?", "¿Fuiste al partido?"], "why": "En el Sur *tu* va con el verbo de *ele* y es trato de confianza: *tu vai* es «vas»."}],
  "r": "El gaúcho usa *tu*, casi siempre con el verbo de *você* (*tu vai*, *tu quer*), y sus palabras: *bah* (asombro), *tchê* (che), *guri* (chico).",
  "ex": [["*Bah*, que frio!", "¡Uh, qué frío!"], ["*Tu vai* no jogo do Grêmio?", "¿Vas al partido de Grêmio?"], ["Ô *tchê*, *tu quer* chimarrão?", "Che, ¿querés mate? (chimarrão = mate)"], ["O *guri* já chegou.", "El chico ya llegó."]],
  "tip": "El *chimarrão* es el mate gaúcho, como en el Río de la Plata. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

]},

17: {
"intro": ("El futuro que se escribe, *falarei*, es muy parecido a nuestro «hablaré». Pero al hablar"
   " los brasileños usan otra cosa, *vou falar*. Esta semana aprendés la forma escrita, y "
   "sobre todo cuándo no usarla."),
"parts": [
 {"h": "La forma y los tres irregulares", "blocks": [0, 1]},
 {"h": "Hablado y escrito", "blocks": [2, 5]},
 {"h": "Previsiones, promesas y el clima", "blocks": [3, 4]},
],
"blocks": [
 {"h": "Falarei, falará, falarão",
  "q": [{"prompt": "«Ellos viajarán en julio.»",
    "stem": "Eles ___ em julho.",
    "answer": "viajarão",
    "options": ["viajarão", "viajaram", "viajavam"],
    "why": "*Viajarão*, con *-ão*, todavía no pasó; *viajaram*, con *-am*, ya pasó."}],
  "r": ("Se le agrega el final al verbo entero, como en castellano: *falar**ei***, hablaré; "
   "*falar**á***, hablará; *falar**emos***; *falar**ão***, hablarán."),
  "table": {"head": ["", "falar", "comer", "partir"],
   "rows": [["eu", "falarei", "comerei", "partirei"],
    ["tu", "falarás", "comerás", "partirás"],
    ["você / ele / ela", "falará", "comerá", "partirá"],
    ["nós", "falaremos", "comeremos", "partiremos"],
    ["vocês / eles / elas", "falarão", "comerão", "partirão"]]},
  "ex": [["Amanhã *choverá* no Rio.", "Mañana lloverá en Río."],
   ["O show *começará* às nove.", "El show empezará a las nueve."],
   ["Nós *estudaremos* juntos.", "Estudiaremos juntos."]],
  "warn": "*Falar**ão*** es «hablarán» y *falar**am***, «hablaron». Al escribir, una letra cambia el tiempo."},

 {"h": "Farei, direi, trarei",
  "q": [{"prompt": "«Tendremos una reunión.»",
    "stem": "___ uma reunião.",
    "answer": "Teremos",
    "options": ["Teremos", "Tivemos", "Temos"],
    "why": "*Ter* es regular en el futuro, *ter + emos*; *tivemos* es «tuvimos», y *temos*, «tenemos»."},
   {"prompt": "«Lo haré mañana.»",
    "stem": "Eu ___ isso amanhã.",
    "answer": "farei",
    "options": ["farei", "fará", "fiz"],
    "why": "*Fazer* pierde *-ze-* en el futuro: *farei*; *fará* es de *ele*, y *fiz* ya pasó."}],
  "r": ("Solo tres se acortan: *fazer*, *farei*; *dizer*, *direi*; *trazer*, *trarei*. Los que en"
   " castellano son raros, acá son normales: *terei* (tendré), *poderei* (podré), *virei* "
   "(vendré)."),
  "table": {"head": ["Infinitivo", "Futuro", "Español"],
   "rows": [["fazer", "farei", "haré"],
    ["dizer", "direi", "diré"],
    ["trazer", "trarei", "traeré"],
    ["ter", "terei", "tendré"],
    ["poder", "poderei", "podré"],
    ["vir", "virei", "vendré"],
    ["sair", "sairei", "saldré"],
    ["pôr", "porei", "pondré"]]},
  "ex": [["Eu *farei* o possível.", "Haré lo posible."],
   ["Ela *dirá* a verdade.", "Dirá la verdad."],
   ["Vocês *terão* tempo.", "Tendrán tiempo."],
   ["Eles *virão* de Recife.", "Vendrán de Recife."]]},

 {"h": "Vou trabalhar: lo que se dice",
  "q": [{"prompt": "Lo más natural al hablar: «Mañana voy a cocinar.»",
    "stem": "Amanhã eu ___ cozinhar.",
    "answer": "vou",
    "options": ["vou", "irei", "vai"],
    "why": "Al hablar, el futuro es *vou* + infinitivo; *irei cozinhar* suena a texto formal."}],
  "r": ("En una charla casi nadie dice *trabalharei*. Se dice *vou trabalhar amanhã*, o el "
   "presente con un «cuándo»: *sábado a gente vai pra praia*. La otra forma queda para "
   "diarios y discursos."),
  "ex": [["Amanhã *vou trabalhar* cedo.", "Mañana voy a trabajar temprano."],
   ["Sábado a gente *vai* pra Ilha Grande.", "El sábado nos vamos a Ilha Grande."],
   ["*Vou* à praia depois. / *Vou ir* à praia depois. (habla)", "Voy a ir a la playa después."],
   ["O presidente *viajará* amanhã. (noticia)", "El presidente viajará mañana."]]},

 {"h": "Será que vai chover?",
  "q": [{"prompt": "«¿Vendrá?» (con duda, a la brasileña)",
    "stem": "___ que ele vem?",
    "answer": "Será",
    "options": ["Será", "Serás", "Seria"],
    "why": "Para preguntarse algo, Brasil usa *será que*, que no cambia, y después el verbo."}],
  "r": ("*Será que…?* es la manera brasileña de preguntarse algo: ***será que** vai chover?*, "
   "¿lloverá?; *onde **será que** ele está?*, ¿dónde estará? Se oye todo el tiempo."),
  "p": ["Donde nosotros suponemos con «estará» o «serán las tres», ellos ponen *será que* adelante."],
  "ex": [["*Será que* vai chover?", "¿Irá a llover? / ¿Lloverá?"],
   ["Prometo que *ligarei* todo dia.", "Prometo que voy a llamar todos los días."],
   ["Você *verá*: tudo *dará* certo.", "Vas a ver: todo va a salir bien."],
   ["*Será* que ela esqueceu?", "¿Se habrá olvidado?"]],
  "more": [("*Será que...?* se oye todo el tiempo: introduce una pregunta dudosa o una sospecha, con "
    "el verbo siguiente en cualquier tiempo: *Será que ele vem?*, *Será que ela gostou?* "
    "Suaviza la pregunta directa.")]},

 {"h": "Faz calor, está chovendo",
  "r": ("El clima se dice casi como en castellano: *faz calor*, *faz frio*, *está chovendo*, "
   "*está nublado*. *Tempo* es el clima y también el tiempo."),
  "ex": [["*Faz* muito calor no Rio em fevereiro.", "En febrero hace mucho calor en Río."],
   ["Hoje *está* nublado.", "Hoy está nublado."],
   ["Amanhã *vai fazer* sol.", "Mañana va a hacer sol."],
   ["A previsão diz que *choverá* à tarde.", "El pronóstico dice que lloverá a la tarde."]]},

 {"h": "Dir-lhe-ei: solo para leer",
  "q": [{"prompt": "¿Cuál suena natural en una charla en Río?",
    "answer": "Vou te ligar amanhã.",
    "options": ["Vou te ligar amanhã.", "Ligar-te-ei amanhã.", "Ligarei-te amanhã."],
    "why": ("Al hablar, *vou te ligar*; meter el pronombre en el futuro, *ligar-te-ei*, es de textos "
     "muy formales.")}],
  "r": ("En textos muy formales vas a ver la palabrita metida en el medio del verbo: ***dir-lhe-"
   "ei** a verdade*, le diré la verdad. Alcanza con que la reconozcas. Para escribir, *eu "
   "lhe direi*."),
  "ex": [["*Dir-lhe-ei* a verdade.", "Le diré la verdad. (muy formal)"],
   ["Eu *lhe direi* a verdade.", "Le diré la verdad. (formal, Brasil)"],
   ["Vou *te* dizer a verdade.", "Te voy a decir la verdad. (habla)"]]},
]},

18: {
"intro": ("«Me gustaría», «¿podría?», «deberías»: para pedir, aconsejar e imaginar. En portugués es"
   " *gostaria*, *poderia*, *deveria*, casi igual que en castellano. También ves qué dicen "
   "los brasileños en su lugar cuando charlan."),
"parts": [
 {"h": "La forma", "blocks": [0, 1]},
 {"h": "Pedir con cortesía", "blocks": [2, 3]},
 {"h": "Sugerir, imaginar y el futuro del pasado", "blocks": [4, 5, 6]},
],
"blocks": [
 {"h": "Gostaria, poderia, moraria",
  "q": [{"prompt": "«Me gustaría ver el menú.»",
    "stem": "Eu ___ de ver o cardápio.",
    "answer": "gostaria",
    "options": ["gostaria", "gostarei", "gostariam"],
    "why": "Para pedir con cortesía, *gostar* en condicional: *eu gostaria*; *gostarei* es «me va a gustar»."}],
  "r": ("Al verbo entero se le agrega *-ia*: *gostar**ia***, me gustaría. *Poder**ia*** es "
    "podría y *morar**ia***, viviría. Es casi como en castellano, pero sin la tilde. Solo la "
    "lleva la forma de *nós*: *gostaríamos*."),
  "table": {"head": ["", "falar", "comer", "partir"],
   "rows": [["eu", "falaria", "comeria", "partiria"],
    ["tu", "falarias", "comerias", "partirias"],
    ["você / ele / ela", "falaria", "comeria", "partiria"],
    ["nós", "falaríamos", "comeríamos", "partiríamos"],
    ["vocês / eles / elas", "falariam", "comeriam", "partiriam"]]},
  "ex": [["Eu *gostaria* de um suco.", "Me gustaría un jugo."],
   ["Você *poderia* repetir?", "¿Podría repetir?"],
   ["Nós *moraríamos* em Santa Teresa.", "Viviríamos en Santa Teresa."]]},

 {"h": "Faria, diria, traria",
  "q": [{"prompt": "«¿Tendrían una mesa para dos?»",
    "stem": "Vocês ___ uma mesa para dois?",
    "answer": "teriam",
    "options": ["teriam", "terão", "tiveram"],
    "why": "Para preguntar con cortesía, condicional: *teriam*; *terão* pregunta por el futuro."}],
  "r": ("Son los tres del futuro: *faria* (haría), *diria* (diría), *traria* (traería). Los demás"
   " no se acortan: *teria* es «tendría» y *poderia*, «podría»."),
  "table": {"head": ["Infinitivo", "Condicional", "Español"],
   "rows": [["fazer", "faria", "haría"],
    ["dizer", "diria", "diría"],
    ["trazer", "traria", "traería"],
    ["ter", "teria", "tendría"],
    ["poder", "poderia", "podría"],
    ["vir", "viria", "vendría"],
    ["sair", "sairia", "saldría"]]},
  "ex": [["Eu nunca *faria* isso.", "Yo nunca haría eso."],
   ["O que você *diria* a ele?", "¿Qué le dirías?"],
   ["*Teria* um quarto livre?", "¿Tendría una habitación libre?"]]},

 {"h": "Eu gostaria de, você poderia",
  "q": [{"prompt": "«¿Me podría ayudar?»",
    "stem": "Você ___ me ajudar?",
    "answer": "poderia",
    "options": ["poderia", "poderá", "pôde"],
    "why": "El pedido cortés va en condicional, y *poder* queda entero: *poderia*."}],
  "r": ("Para pedir en un hotel o un restaurante, *eu **gostaria de** fazer uma reserva*, "
   "quisiera hacer una reserva; *você **poderia** me trazer a conta?*, ¿me podría traer la "
   "cuenta?"),
  "ex": [["*Eu gostaria de* fazer uma reserva.", "Quisiera hacer una reserva."],
   ["*Você poderia* me trazer a conta?", "¿Me podría traer la cuenta?"],
   ["*Seria possível* trocar de quarto?", "¿Sería posible cambiar de habitación?"],
   ["*Você se importaria de* fechar a janela?", "¿Le molestaría cerrar la ventana?"]],
  "warn": "No te olvides el *de*: *gostaria **de** um café*."},

 {"h": "Queria um café, você podia me ajudar?",
  "r": ("En una charla se usa la forma de «quería» y «podía», igual que hacemos nosotros: *eu "
   "**queria** um café*; *você **podia** me ajudar?* Es amable y menos formal."),
  "ex": [["*Eu queria* um mate e um biscoito Globo.", "Quería un mate helado (el de la playa) y un Biscoito Globo."],
   ["*Você podia* me passar o sal?", "¿Me pasabas la sal?"],
   ["Eu *ia* adorar!", "¡Me encantaría!"],
   ["No seu lugar, eu *ficava* em casa.", "En tu lugar, me quedaba en casa. (habla)"]],
  "tip": "«Me encantaría» se dice mucho *eu **ia adorar***, con *ia* y el verbo."},

 {"h": "Você deveria, no seu lugar eu…",
  "r": ("Para aconsejar se dice *você **deveria***: *você deveria conhecer a Lapa*, deberías "
    "conocer Lapa. Para ponerte en el lugar del otro se dice ***no seu lugar***: *no seu "
    "lugar, eu pediria a moqueca*, en tu lugar, yo pediría la moqueca."),
  "p": [("Para proponer algo, empezá con ***que tal***. El verbo que sigue queda como en el "
     "diccionario: *que tal ir à praia?*, ¿qué tal si vamos a la playa?")],
  "ex": [["Você *deveria* conhecer a Lapa.", "Deberías conocer Lapa."],
   ["*Seria bom* ir de metrô.", "Estaría bueno ir en subte."],
   ["No seu lugar, eu *pediria* a moqueca.", "En tu lugar, pediría la moqueca."],
   ["Que tal *ir* ao Pão de Açúcar?", "¿Qué tal si vamos al Pan de Azúcar?"]]},

 {"h": "Ele disse que viria: dijo que vendría",
  "q": [{"prompt": "«Dijo que vendría.»",
    "stem": "Ele disse que ___.",
    "answer": "viria",
    "options": ["viria", "virá", "veio"],
    "why": "Lo que alguien anunció en el pasado va con *-ia*, *viria*; *virá* lo mira desde hoy."}],
  "r": ("Va igual que en castellano: *ele disse que **viria***, dijo que vendría. Al hablar se "
   "oye más *disse que **ia vir***, que iba a venir."),
  "ex": [["Ela disse que *chegaria* às oito.", "Dijo que llegaría a las ocho."],
   ["Eu sabia que você *gostaria*.", "Sabía que te gustaría."],
   ["Ele prometeu que *ia ligar*.", "Prometió que iba a llamar. (habla)"]]},

 {"h": "Recusar um convite sem ofender",
  "q": [{"prompt": "Te invitan a un asado el sábado y no podés. Elegí lo más natural.",
    "answer": "Poxa, adoraria, mas vou viajar. Fica pra próxima!",
    "options": ["Poxa, adoraria, mas vou viajar. Fica pra próxima!", "Não, obrigado.", "Não posso. Tchau."],
    "why": "Lástima, motivo y otra vez será: *Poxa… mas… fica pra próxima*. El *não* pelado suena a portazo."}],
  "r": ("Un «no» brasileño casi nunca es un «no» solo. Lamentate, da una razón y dejá la puerta "
   "abierta: ***poxa, adoraria, mas** vou viajar. **Fica pra próxima!***"),
  "ex": [["*Adoraria*, mas já tenho compromisso.", "Me encantaría, pero ya tengo un compromiso."],
   ["*Que pena*, nesse dia não *vai dar*.", "Qué lástima, ese día no voy a poder."],
   ["*Fica pra próxima!*", "¡Queda para la próxima!"],
   ["*Obrigado pelo convite*, de verdade.", "Gracias por la invitación, de verdad."],
   ["*Vou ver* e te falo.", "Voy a ver y te aviso."]],
  "warn": ("Al revés, si te contestan *vou ver e te falo*, voy a ver y te aviso, muchas veces quiere"
   " decir que no.")},

]},

19: {
"intro": ("«Más caro que», «tan lindo como», «el mejor de todos». Se arma casi igual que en "
   "castellano. Lo que hay que fijar es *mais*, con «i», el *do que*, y que «más grande» es "
   "una sola palabra: *maior*."),
"parts": [
 {"h": "Más, menos, tan", "blocks": [0, 1, 2]},
 {"h": "El más... y -íssimo", "blocks": [3, 4, 5, 6]},
],
"blocks": [
 {"h": "Mais caro do que: más que",
  "q": [{"prompt": "«Río es más grande que Niterói.» (¡ojo!)",
    "stem": "O Rio é ___ Niterói.",
    "answer": "maior do que",
    "options": ["maior do que", "o maior do que", "maior de"],
    "why": ("*Grande* compara con una sola palabra, *maior*, y sigue con *do que*. *O maior* es «el "
     "más grande», y ése pide *de*.")}],
  "r": ("«Más caro que» es *mais caro **do que***. También podés decir solo *que*. «Menos» es "
   "igual que en castellano: *menos confortável do que o outro*."),
  "ex": [["Ipanema é *mais cara do que* Botafogo.", "Ipanema es más cara que Botafogo."],
   ["O metrô é *mais rápido que* o ônibus.", "El subte es más rápido que el colectivo."],
   ["Esse tênis é *menos confortável do que* o outro.", "Estas zapatillas son menos cómodas que las otras."],
   ["Ela tem *mais* paciência *do que* eu.", "Tiene más paciencia que yo."]],
  "warn": ("*Mais*, con «i», es «más». *Mas*, sin «i», es «pero». Suenan casi igual, y al escribir "
   "se confunden mucho.")},

 {"h": "Tão quente quanto: igual de",
  "q": [{"prompt": "«Es tan linda como Florianópolis.»",
    "stem": "É ___ bonita quanto Florianópolis.",
    "answer": "tão",
    "options": ["tão", "tanto", "tanta"],
    "why": "Delante de un adjetivo va *tão*: *tão bonita quanto*; *tanto* y *tanta* son cantidades."}],
  "r": ("«Tan caluroso como» es *tão quente **quanto***. Con cantidades, *tanto* y *tanta*: *não "
   "tenho **tanta** sorte quanto você*."),
  "ex": [["Salvador é *tão* quente *quanto* o Rio.", "Salvador es tan caluroso como Río."],
   ["Ela fala *tão* bem *como* a professora.", "Habla tan bien como la profesora."],
   ["Não tenho *tanta* sorte *quanto* você.", "No tengo tanta suerte como vos."],
   ["Ele trabalha *tanto quanto* eu.", "Trabaja tanto como yo."]]},

 {"h": "maior, menor, melhor, pior",
  "r": ("Cuatro se dicen con una sola palabra: *melhor* y *pior*, como en castellano, y también "
   "*maior*, más grande, y *menor*, más chico."),
  "table": {"head": ["Adjetivo", "Comparativo", "Español"],
   "rows": [["grande", "maior", "más grande, mayor"],
    ["pequeno", "menor", "más chico, menor"],
    ["bom", "melhor", "mejor"],
    ["ruim / mau", "pior", "peor"],
    ["velho / novo (edad)", "mais velho / mais novo", "mayor / menor (de edad)"]]},
  "ex": [["O Maracanã é *maior* que o Engenhão.", "El Maracanã es más grande que el Engenhão."],
   ["Esse açaí é *melhor* que o de ontem.", "Este açaí es mejor que el de ayer."],
   ["O trânsito hoje está *pior*.", "Hoy el tránsito está peor."],
   ["Meu apartamento é *menor* que o seu.", "Mi departamento es más chico que el tuyo."]],
  "warn": "Nosotros decimos «más grande» todo el día, y por eso sale *mais grande*. En Brasil suena a error.",
  "more": [("Vas a ver *mais bem* y *mais mal* delante de formas como *preparado* o *feito*: *o "
     "aluno mais bem preparado*. *Melhor* y *pior* también dicen cómo se hace algo: *ela "
     "canta melhor que eu*.")]},

 {"h": "A praia mais bonita do Brasil",
  "q": [{"prompt": "«El barrio más caro de Río.»",
    "stem": "O bairro mais caro ___ Rio.",
    "answer": "do",
    "options": ["do", "ao", "que o"],
    "why": "«El más… de» lleva *de*, y *de + o Rio* se funde: *do Rio*."}],
  "r": ("«La más linda de» se arma igual: *a praia **mais bonita do** Brasil*; *o **melhor** "
   "jogador **do** time*. El *de* se junta con el artículo."),
  "ex": [["É *a praia mais bonita do* Brasil.", "Es la playa más linda de Brasil."],
   ["O Cristo é *o lugar mais famoso da* cidade.", "El Cristo es el lugar más famoso de la ciudad."],
   ["Ele é *o melhor* jogador *do* time.", "Es el mejor jugador del equipo."],
   ["Foi *o pior* dia *da* minha vida.", "Fue el peor día de mi vida."]]},

 {"h": "Caríssimo, ótimo, péssimo",
  "r": ("Nuestro «-ísimo» también existe, *caríssimo*, pero lo que más se oye es *ótimo*, "
   "buenísimo, y *péssimo*, malísimo. Con esas dos opinás de casi todo."),
  "table": {"head": ["Adjetivo", "Superlativo", "Nota"],
   "rows": [["caro", "caríssimo", "cae la vocal final"],
    ["rico", "riquíssimo", "c → qu"],
    ["feliz", "felicíssimo", "z → c"],
    ["fácil / difícil", "facílimo / dificílimo", "-il → -ílimo"],
    ["amável", "amabilíssimo", "-vel → -bilíssimo"]]},
  "ex": [["A feijoada estava *ótima*!", "¡La feijoada estaba buenísima!"],
   ["Esse restaurante é *caríssimo*.", "Este restaurante es carísimo."],
   ["O show foi *superlegal*.", "El show estuvo buenísimo. (habla)"]],
  "warn": "Las palabras en *-mente* no llevan tilde: *rápida*, *rapidamente*.",
  "more": [("En diarios y textos cultos vas a ver otro «-ísimo», terminado en *-érrimo*. Es solo "
     "para reconocerlo: *paupérrimo* es pobrísimo y *celebérrimo*, famosísimo. En la charla "
     "se dice *pobríssimo* o *superpobre*. Para flaquísimo, lo culto es *macérrimo*, y en la "
     "calle se oye *magérrimo*.")]},

 {"h": "Bem perto, caro mesmo, é mesmo?",
  "q": [{"prompt": "«¿En serio?» (sorpresa)",
    "stem": "É ___?",
    "answer": "mesmo",
    "options": ["mesmo", "bem", "muito"],
    "why": "*É mesmo?* es «¿en serio?»; *bem* y *muito* piden otra palabra detrás."}],
  "r": ("*Bem* delante de un adjetivo es «muy»: *é **bem** perto*. *Mesmo* detrás es «de verdad»:"
   " *é caro **mesmo***. Y *é **mesmo**?* es «¿en serio?»."),
  "ex": [["O hotel é *bem* perto da praia.", "El hotel está muy cerca de la playa."],
   ["Está *bem* frio hoje.", "Hoy hace bastante frío."],
   ["É caro *mesmo*.", "Es realmente caro."],
   ["*Mesmo* assim, eu fui.", "Aun así, fui."]]},

 {"h": "Um grande amigo, um velho amigo",
  "q": [{"prompt": "«Pelé fue un gran jugador» (no por la altura):",
    "answer": "Pelé foi um grande jogador.",
    "options": ["Pelé foi um grande jogador.", "Pelé foi um jogador grande.", "Pelé foi um jogador muito grande."],
    "why": "*Grande* adelante habla del valor, *grande jogador*; atrás, del tamaño."},
   {"prompt": "«Las personas adecuadas»",
    "answer": "as pessoas certas",
    "options": ["as pessoas certas", "as certas pessoas", "certas pessoas"],
    "why": "*Certas* detrás es «adecuadas»; delante, *certas pessoas*, es «algunas»."}],
  "r": ("Pasa igual que en castellano: *um **grande** amigo* habla del cariño, y *um homem "
   "**grande***, del tamaño. *Um **velho** amigo* es de hace mucho."),
  "table": {"head": ["Delante", "Detrás"],
   "rows": [["um grande escritor (importante)", "um escritor grande (alto, grandote)"],
    ["um pobre homem (pobre, digno de lástima)", "um homem pobre (sin plata)"],
    ["um velho amigo (de hace años)", "um amigo velho (de edad)"],
    ["certas pessoas (algunas)", "as pessoas certas (las adecuadas)"],
    ["um simples erro (un mero error)", "um erro simples (fácil de arreglar)"]]},
  "ex": [["Machado de Assis foi um *grande escritor*.", "Machado de Assis fue un gran escritor."],
   ["O Lucas é um *velho amigo* meu.", "Lucas es un viejo amigo mío."],
   ["Você chegou na *hora certa*.", "Llegaste justo a tiempo."]],
  "warn": "«Gran» no existe. Queda entero: *um **grande** amigo*. Y *a hora **certa*** es la hora justa."},
]},

20: {
"intro": ("«Todo», «nadie», «ningún», «algo»: las palabras para hablar de cuánto y de quién. Se "
   "parecen a las nuestras y se usan igual. Lo más brasileño viene al final: cómo dicen que "
   "no, y cómo contestan que sí sin decir «sí»."),
"parts": [
 {"h": "tudo, todo y los indefinidos", "blocks": [0, 1, 9, 5, 10]},
 {"h": "Negar en portugués de Brasil", "blocks": [2, 3, 4]},
 {"h": "Reaccionar y no coincidir sin pelear", "blocks": [6, 7, 8]},
],
"blocks": [
 {"h": "Entendi tudo, todo dia",
  "q": [{"prompt": "«¿Entendiste todo?»",
    "stem": "Você entendeu ___?",
    "answer": "tudo",
    "options": ["tudo", "todo", "todos"],
    "why": "Sin sustantivo al lado, «todo» es *tudo*; *todo* necesita uno: *todo dia*."},
   {"prompt": "«Voy a la playa todos los días.»",
    "stem": "Vou à praia ___ dia.",
    "answer": "todo",
    "options": ["todo", "tudo", "todos"],
    "why": "Con sustantivo al lado va *todo*: *todo dia* es «todos los días»; *tudo* va solo."}],
  "r": ("Son dos palabras. Si va sola, *tudo*: *comi **tudo***, me comí todo. Si acompaña a una "
   "cosa, *todo* y cambia: ***todos** os meus amigos*, ***toda** a cidade*."),
  "ex": [["Comi *tudo*.", "Me comí todo."],
   ["*Tudo* bem?", "¿Todo bien?"],
   ["*Todos* os meus amigos foram.", "Fueron todos mis amigos."],
   ["*Toda* a cidade parou.", "Se paró toda la ciudad."]],
  "more": [("*todo dia* (sin artículo) = cada día, todos los días; *o dia todo* o *todo o dia* = el "
    "día entero. *todo mundo* = todo el mundo, todos: *todo mundo gosta de praia*.")]},

 {"h": "Alguém, ninguém, nenhum, nada",
  "r": ("Para personas, *alguém* (alguien) y *ninguém* (nadie). Para cosas, *alguma coisa* o "
   "*algo* (algo) y *nada*. Con una palabra detrás, *algum* y *nenhum*: *não tenho "
   "**nenhuma** ideia*."),
  "table": {"head": ["", "afirmativo", "negativo", "Ejemplo"],
   "rows": [["persona", "alguém (alguien)", "ninguém (nadie)", "*Alguém* ligou? — *Ninguém*."],
    ["cosa", "algo, alguma coisa (algo)", "nada (nada)", "Quer *algo*? — *Nada*, obrigado."],
    ["+ sustantivo", "algum / alguma (algún, alguna)", "nenhum / nenhuma (ningún, ninguna)", "*Algum* problema? — *Nenhum*."],
    ["tiempo", "sempre, alguma vez (siempre, alguna vez)", "nunca (nunca)", "*Sempre* vou. / *Nunca* vou."],
    ["lugar", "em algum lugar (en algún lado)", "em lugar nenhum (en ningún lado)", "Está *em algum lugar*. / Não está *em lugar nenhum*."]]},
  "ex": [["Tem *alguém* aí?", "¿Hay alguien ahí?"],
   ["*Nenhum* amigo veio.", "No vino ningún amigo."],
   ["Não tenho *nenhuma* ideia.", "No tengo ninguna idea."],
   ["Você quer *alguma coisa*?", "¿Querés algo?"]],
  "tip": "*Qualquer* es «cualquier» y «cualquiera»: ***qualquer** dia*."},

 {"h": "Não vi ninguém: negar dos veces",
  "q": [{"prompt": "«No vino nadie.»",
    "stem": "___ veio.",
    "answer": "Ninguém",
    "options": ["Ninguém", "Não ninguém", "Nenhum"],
    "why": "*Ninguém* delante del verbo ya niega y va sin *não*; *nenhum* acompaña a una cosa."}],
  "r": ("Igual que en castellano. Si *ninguém*, *nada* o *nunca* van después del verbo, adelante "
   "hace falta *não*: ***não** vi **ninguém***. Si van antes, no: ***ninguém** sabe*."),
  "ex": [["*Não* vi *ninguém* na praia.", "No vi a nadie en la playa."],
   ["*Ninguém* sabe.", "Nadie sabe."],
   ["*Não* comi *nada*.", "No comí nada."],
   ["*Nunca* fui a Manaus. / *Não* fui *nunca*.", "Nunca fui a Manaos."]]},

 {"h": "Eu também não, nem eu",
  "q": [{"prompt": "«—No fui. —Yo tampoco.»",
    "stem": "— Não fui. — Eu ___.",
    "answer": "também não",
    "options": ["também não", "também", "também sim"],
    "why": "«Yo tampoco» son dos palabras, en ese orden: *eu também não*; *eu também* es «yo también»."}],
  "r": ("«Yo tampoco» es *eu **também não***, palabra por palabra «yo también no». O más corto, "
   "***nem** eu*. *Nem* es también «ni»: ***nem** café **nem** chá*."),
  "ex": [["— Não gosto de chuva. — Eu *também não*.", "—No me gusta la lluvia. —A mí tampoco."],
   ["*Nem* eu!", "¡Ni yo!"],
   ["Não bebo *nem* café *nem* chá.", "No tomo ni café ni té."],
   ["*Nem* pensar!", "¡Ni loco! / ¡Ni lo pienses!"]]},

 {"h": "Não sei não; vou; tô não",
  "q": [{"prompt": "— Você vai? (contestás que sí, bien brasileño)",
    "answer": "— Vou.",
    "options": ["— Vou.", "— Sim.", "— Vai."],
    "why": "Se contesta con el verbo en tu persona, *vou*; *sim* solo suena seco, y *vai* es de *ele*."}],
  "r": ("Al hablar, el *não* se repite al final: ***não** sei **não***. A veces queda solo el "
   "último: *sei **não***."),
  "p": ["Y para decir que sí, se repite el verbo: *você vai? **Vou**. Gostou? **Gostei!*** Un *sim* solo suena seco."],
  "ex": [["*Não* gosto *não*.", "No, no me gusta. (habla)"],
   ["Sei *não*.", "No sé. (habla, nordeste y Río)"],
   ["— Você vai? — *Vou*. / — *Não vou*.", "—¿Vas? —Sí. / —No."],
   ["— Tá cansado? — *Tô não*.", "—¿Estás cansado? —No."]],
  "more": [("*tá* y *tô* son *está* y *estou* recortados: muy frecuentes al hablar y en mensajes, "
    "nunca en un texto formal. Lo mismo *pra* por *para*.")]},

 {"h": "Muitas pessoas, comi demais, bom demais",
  "r": ("*Muito* y *pouco* cambian con la cosa, *muitas pessoas*, y no cambian con un adjetivo, "
   "*muito caro*. *Demais* va detrás y es «demasiado», *comi **demais***, o un gran elogio: "
   "*bom **demais**!*, ¡buenísimo!"),
  "ex": [["Tinha *muitas* pessoas no bloco.", "Había mucha gente en la comparsa."],
   ["Ela é *muito* simpática.", "Es muy simpática."],
   ["Comi *demais*.", "Comí demasiado."],
   ["Esse show foi bom *demais*!", "¡Ese show estuvo buenísimo!"],
   ["Tenho *pouco* tempo.", "Tengo poco tiempo."]],
  "tip": "«Un poco de» es *um pouco **de***."},

 {"h": "Palavras que não estão no dicionário (4): ué, eita, nem pensar, pois é",
  "q": [{"prompt": "—O ônibus atrasou de novo. ¿Cómo le das la razón?", "answer": "Pois é…", "options": ["Pois é…", "Pois não!", "Nem pensar!"], "why": "*Pois é* le da la razón al otro; *pois não* es «¿qué desea?», y *nem pensar*, «ni loco»."}],
  "r": "Reacciones: *ué* (extrañeza), *eita* (sorpresa, susto), *nem pensar* y *de jeito nenhum* (negativa firme), *pois é* (dar la razón).",
  "ex": [["*Ué*, a loja está fechada?", "¿Eh? ¿La tienda está cerrada?"], ["*Eita*, que susto!", "¡Uy, qué susto!"], ["— Empresta o carro? — *Nem pensar!*", "—¿Me prestás el auto? —¡Ni loco!"], ["— O ônibus atrasou de novo. — *Pois é…*", "—El colectivo se atrasó otra vez. —Y sí…"], ["*De jeito nenhum* vou sair com essa chuva.", "De ninguna manera salgo con esta lluvia."]],
  "warn": "*pois é* no es «pues es»: es «y sí», «así es», para dar la razón o llenar una pausa.",
  "tip": "*Eita* nació en el Nordeste y hoy se oye en todo Brasil."},

 {"h": "Discordar sem brigar",
  "q": [{"prompt": ("Un colega dice que Río es la ciudad más cara de Brasil. No estás de acuerdo. Elegí lo "
     "más adecuado."),
    "answer": "Acho que não é bem assim: São Paulo é mais cara.",
    "options": ["Acho que não é bem assim: São Paulo é mais cara.", "Não. Você está errado.", "Nem pensar, você não sabe nada."],
    "why": ("*Acho que não é bem assim* discute la idea, no a la persona, y después trae un dato. Las"
     " otras atacan al colega.")}],
  "r": ("Para no estar de acuerdo sin ofender, discutí la idea y no a la persona: *acho que **não"
   " é bem assim***, me parece que no es tan así; ***entendo, mas** eu vejo de outro jeito*."),
  "ex": [["*Acho que não é bem assim.*", "Me parece que no es tan así."],
   ["*Entendo, mas* eu vejo de outro jeito.", "Te entiendo, pero yo lo veo de otra manera."],
   ["*Em parte*, você tem razão.", "En parte, tenés razón."],
   ["*Não sei, não…*", "Mmm, no sé…"]],
  "warn": "*Você está enganado* es correcto y suena fuerte."},

 {"h": "Sotaque da semana: Bahia",
  "q": [{"prompt": "En Salvador, ¿quién es mainha?", "answer": "la mamá", "options": ["la mamá", "la abuela", "la madrina"], "why": "En Bahía *mainha* es la mamá y *painho*, el papá."}],
  "r": "El baiano abre las vocales y alarga las frases; sus marcas: *oxe* (sorpresa, fastidio), *meu rei* (trato cariñoso), *painho* y *mainha* (papá y mamá).",
  "ex": [["*Oxe*, que foi isso?", "¡Epa! ¿Qué fue eso?"], ["Calma, *meu rei*!", "¡Tranquilo, querido!"], ["*Mainha* fez acarajé.", "Mamá hizo acarajé."]],
  "tip": "*Oxe* y *oxente* se oyen en todo el Nordeste. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

 {"h": "Qualquer, cada, outro, vários",
  "q": [{"prompt": "«Quiero otro café.»",
    "answer": "Quero outro café.",
    "options": ["Quero outro café.", "Quero outra café.", "Quero outros café."],
    "why": "*Café* es masculino singular: *outro café*, con *ou* donde el castellano pone «o»."},
   {"prompt": "«Cualquier día de estos.»",
    "answer": "Qualquer dia desses.",
    "options": ["Qualquer dia desses.", "Quaisquer dia desses.", "Quais dia desses."],
    "why": "En singular va *qualquer*, delante de cualquier género; *quaisquer* es el plural."}],
  "r": ("*Cada* y *qualquer* no cambian con el género: ***cada** um*, ***qualquer** pessoa*. "
    "*Outro* y *vários* sí: ***outra** vez*, ***várias** pessoas*. *Outro* suele ir sin "
    "«un», como en castellano: *outro café*. También vas a oír *um outro café*."),
  "table": {"head": ["Portugués", "Español", "Ejemplo"],
   "rows": [["qualquer / quaisquer", "cualquier, cualquiera", "*qualquer* pessoa; *quaisquer* dúvidas (escrito)"],
    ["cada (no cambia)", "cada", "*cada* dia, *cada* semana"],
    ["outro, outra", "otro, otra", "*outro* café, *outra* vez"],
    ["vários, várias", "varios, varias", "*várias* vezes"],
    ["ambos, ambas + os / as", "ambos, ambas", "*ambas as* mãos"]]},
  "ex": [["*Qualquer* lugar serve.", "Cualquier lugar sirve."],
   ["*Cada* um paga o seu.", "Cada uno paga lo suyo."],
   ["Me dá *outra* cerveja?", "¿Me das otra cerveza?"],
   ["Já fui *várias* vezes ao Nordeste.", "Ya fui varias veces al Nordeste."],
   ["Não está *em lugar nenhum*.", "No está en ningún lado («nenhum» detrás refuerza)."]]},

 {"h": "Meio cansada, meia hora",
  "q": [{"prompt": "«Ella está medio cansada.»",
    "answer": "Ela está meio cansada.",
    "options": ["Ela está meio cansada.", "Ela está meia cansada.", "Ela está média cansada."],
    "why": "*Meio*, «un poco», no cambia delante de un adjetivo. *Meia* es «media»: *meia hora*."},
   {"prompt": "«Esperé media hora.»",
    "stem": "Esperei ___ hora.",
    "answer": "meia",
    "options": ["meia", "meio", "média"],
    "why": "Delante de un sustantivo concuerda, *meia hora*; delante de un adjetivo no, *meio cansada*."}],
  "r": ("*Meio* es «medio», y con un adjetivo no cambia: *ela está **meio** cansada*. Con una "
   "cosa sí: ***meia** hora*, ***meio** quilo*. Es igual que «está medio cansada» y «media "
   "hora»."),
  "table": {"head": ["Palabra", "+ sustantivo: concuerda", "+ adjetivo o verbo: no cambia"],
   "rows": [["meio", "meia hora, meia garrafa", "ela está meio cansada"],
    ["bastante", "bastantes opções (escrito)", "elas falam bastante"],
    ["muito", "muitas pessoas", "elas são muito bonitas"]]},
  "ex": [["A Bia ficou *meio* chateada.", "Bia quedó medio molesta."],
   ["Esperei *meia* hora.", "Esperé media hora."],
   ["É meio-dia e *meia*.", "Son las doce y media."],
   ["Tem *bastantes* opções no cardápio.", "Hay bastantes opciones en la carta."]]},

]},

21: {
"intro": ("*Tenho trabalhado* parece «he trabajado», y no lo es. Quiere decir «vengo trabajando», "
   "algo que se repite. Esta semana aprendés a usarlo bien, y también *tinha saído*, «había "
   "salido», que sí coincide."),
"parts": [
 {"h": "La forma y los participios", "blocks": [0, 1]},
 {"h": "tenho feito ≠ he hecho", "blocks": [2, 3, 4, 6]},
 {"h": "tinha feito: el pasado del pasado", "blocks": [5]},
 {"h": "Llevar, traer, buscar: los verbos", "blocks": [7]},
],
"blocks": [
 {"h": "Tenho trabalhado, temos saído",
  "q": [{"prompt": "«Ellos vienen estudiando mucho.»",
    "stem": "Eles ___ estudado muito.",
    "answer": "têm",
    "options": ["têm", "tem", "temos"],
    "why": "*Eles* lleva *têm*, con circunflejo; *tem* es de *ele*, y *temos*, de *nós*."}],
  "r": ("Se arma con *ter* y el verbo en *-ado* o *-ido*: *tenho trabalh**ado***, *temos "
   "sa**ído***. Cambia solo *ter*; lo otro queda igual, aunque hable una mujer."),
  "table": {"head": ["", "trabalhar", "comer"],
   "rows": [["eu", "tenho trabalhado", "tenho comido"],
    ["você / ele / ela", "tem trabalhado", "tem comido"],
    ["nós", "temos trabalhado", "temos comido"],
    ["vocês / eles / elas", "têm trabalhado", "têm comido"]]},
  "ex": [["*Tenho trabalhado* muito.", "Vengo trabajando mucho."],
   ["Ela *tem saído* com o Rafa.", "Viene saliendo con Rafa."],
   ["Nós *temos ido* à praia todo fim de semana.", "Venimos yendo a la playa todos los fines de semana."]]},

 {"h": "Feito, dito, visto, escrito",
  "q": [{"prompt": "«¿Qué andás haciendo?»",
    "stem": "O que você tem ___?",
    "answer": "feito",
    "options": ["feito", "fazendo", "fazer"],
    "why": "Detrás de *ter* va el participio, y el de *fazer* es irregular: *feito*."}],
  "r": ("Casi todos son los mismos que en castellano: *feito* (hecho), *dito* (dicho), *visto*, "
    "*escrito*, *aberto* (abierto), *posto* (puesto). Uno cambia: «venido» es *vindo*, igual "
    "que «viniendo»."),
  "table": {"head": ["Infinitivo", "Participio", "Español"],
   "rows": [["fazer", "feito", "hecho"],
    ["dizer", "dito", "dicho"],
    ["ver", "visto", "visto"],
    ["vir", "vindo", "venido"],
    ["escrever", "escrito", "escrito"],
    ["abrir", "aberto", "abierto"],
    ["pôr", "posto", "puesto"]]},
  "ex": [["O que você *tem feito*?", "¿Qué andás haciendo?"],
   ["Não *tenho visto* a Bia.", "No vengo viendo a Bia. (hace tiempo que no la veo)"],
   ["Ele *tem escrito* muitas músicas.", "Viene escribiendo muchas canciones."]]},

 {"h": "Tenho dormido mal: vengo durmiendo mal",
  "q": [{"prompt": "«Vengo trabajando mucho.»",
    "stem": "___ muito.",
    "answer": "Tenho trabalhado",
    "options": ["Tenho trabalhado", "Trabalhei", "Hei trabalhado"],
    "why": "Lo que se repite hasta hoy va con *tenho* + participio; *trabalhei* ya terminó."}],
  "r": ("Se usa para algo que se viene repitiendo hasta hoy: ***tenho dormido** mal*, vengo "
   "durmiendo mal; ***tem chovido** muito*, viene lloviendo mucho."),
  "p": [("En las consignas se llama *perfeito composto*, por las dos piezas. El de una sola, "
    "*dormi*, es el *perfeito simples*.")],
  "ex": [["*Tenho dormido* mal.", "Vengo durmiendo mal."],
   ["*Tem chovido* muito no Rio.", "Viene lloviendo mucho en Río."],
   ["Ultimamente *temos comido* em casa.", "Últimamente venimos comiendo en casa."],
   ["Você *tem visto* o João?", "¿Lo venís viendo a João? (¿lo ves seguido?)"]],
  "warn": ("Se parece a «he dormido» y engaña. *Tenho visto esse filme* quiere decir que lo ves una "
   "y otra vez. Una vez sola es *vi esse filme*.")},

 {"h": "Ultimamente, nos últimos meses",
  "r": ("Con *ultimamente*, *nos últimos meses* o *cada vez mais*, va *tenho* y el verbo. Con "
   "*hoje*, *já*, *nunca* o *ainda não*, una sola palabra: *hoje **acordei** cedo*."),
  "table": {"head": ["Pista", "Tiempo", "Ejemplo"],
   "rows": [["ultimamente", "composto", "Tenho saído pouco."],
    ["nos últimos meses", "composto", "Tem feito calor."],
    ["hoje, esta semana", "perfeito", "Hoje comi feijoada."],
    ["já, nunca, ainda não", "perfeito", "Nunca fui a Manaus."]]},
  "ex": [["*Nos últimos meses* tenho corrido no Aterro.", "En los últimos meses vengo corriendo en el Aterro."],
   ["*Esta semana* fui duas vezes à academia.", "Esta semana fui dos veces al gimnasio."]]},

 {"h": "Já foi? Nunca comi. Ainda não almocei",
  "q": [{"prompt": "«Hoy he comido demasiado.»",
    "stem": "Hoje eu ___ demais.",
    "answer": "comi",
    "options": ["comi", "tenho comido", "hei comido"],
    "why": "Aunque sea hoy, lo que ya pasó va en una palabra, *comi*; *tenho comido* es «vengo comiendo»."}],
  "r": ("Lo que los libros de castellano dicen con «he comido», «has ido», en portugués va en una"
   " palabra: *hoje **comi** demais*; *você já **foi** a Salvador?* Es como hablamos en el "
   "Río de la Plata."),
  "ex": [["Hoje eu *acordei* cedo.", "Hoy me he despertado temprano."],
   ["Você *já foi* a Salvador?", "¿Ya has ido a Salvador?"],
   ["*Nunca comi* acarajé.", "Nunca he comido acarajé."],
   ["*Ainda não almocei*.", "Todavía no he almorzado."],
   ["*Acabei de* chegar.", "Acabo de llegar (recién llegué)."]]},

 {"h": "O jogo já tinha começado",
  "q": [{"prompt": "«Ya habíamos cenado.»",
    "stem": "Nós já ___ jantado.",
    "answer": "tínhamos",
    "options": ["tínhamos", "tinham", "temos"],
    "why": "«Habíamos» es *tínhamos*, con *nós*; *tinham* es de *eles*, y *temos*, presente."}],
  "r": ("Para lo que ya había pasado antes de otra cosa, *tinha* y el verbo: *quando cheguei, o "
   "jogo já **tinha começado***, ya había empezado. Funciona igual que «había»."),
  "table": {"head": ["", "sair"],
   "rows": [["eu", "tinha saído"],
    ["você / ele / ela", "tinha saído"],
    ["nós", "tínhamos saído"],
    ["vocês / eles / elas", "tinham saído"]]},
  "ex": [["Quando cheguei ao Maracanã, o jogo já *tinha começado*.", "Cuando llegué al Maracanã, el partido ya había empezado."],
   ["Ela *tinha saído* quando você ligou.", "Ella había salido cuando llamaste."],
   ["Eu nunca *tinha visto* o mar.", "Nunca había visto el mar."],
   ["O filme *havia terminado*. (escrito)", "La película había terminado."]],
  "tip": "Al escribir vas a ver también *havia começado*."},

 {"h": "Acabei de chegar: recién",
  "q": [{"prompt": "«Recién llegué.»",
    "stem": "___ de chegar.",
    "answer": "Acabei",
    "options": ["Acabei", "Terminei", "Recém"],
    "why": "«Recién llegué» es *acabei de chegar*; *terminei de* es terminar algo que llevó su tiempo."}],
  "r": "«Recién llegué» es ***acabei de** chegar*: con *acabar* en pasado y el otro verbo sin cambiar.",
  "ex": [["*Acabei de* chegar.", "Acabo de llegar. / Recién llegué."],
   ["A gente *acabou de* jantar.", "Recién terminamos de cenar."],
   ["O ônibus *acabou de* passar.", "El colectivo acaba de pasar."],
   ["*Faz* três anos que moro aqui. / Moro aqui *há* três anos.", "Hace tres años que vivo acá."]],
  "warn": "*Recém* no sirve solo. Va pegado a otra palabra: *recém-casados*.",
  "tip": "Para «hace tres años que vivo acá», *moro aqui **há** três anos*."},

 {"h": "Buscar, procurar, levar, trazer",
  "q": [{"prompt": "«Busco mis llaves, ¿las viste?»",
    "answer": "Estou procurando as chaves.",
    "options": ["Estou procurando as chaves.", "Vou buscar as chaves.", "Estou levando as chaves."],
    "why": "No aparecen: *procurar*. *Vou buscar* es que ya sabés dónde están."},
   {"prompt": "«Te paso a buscar a las ocho.»",
    "answer": "Vou te buscar às oito.",
    "options": ["Vou te buscar às oito.", "Vou te procurar às oito.", "Vou te trazer às oito."],
    "why": "Sabés dónde está: vas, y volvés con esa persona → *buscar*."}],
  "r": ("*Levar* y *trazer* son los nuestros. *Buscar* es ir a buscar algo que sabés dónde está: "
   "*vou te **buscar** às oito*. Si no lo encontrás, *procurar*: *estou **procurando** os "
   "óculos*."),
  "table": {"head": ["Portugués", "Castellano", "Ejemplo"],
   "rows": [["levar", "llevar", "Vou levar o guarda-chuva."],
    ["trazer", "traer", "Ele trouxe um bolo."],
    ["buscar", "ir o pasar a buscar", "Vou buscar a Bia às seis."],
    ["procurar", "buscar lo que no aparece", "Estou procurando as chaves."],
    ["levar + tempo", "llevar tiempo, tardar", "Levei uma hora."],
    ["há, faz … que", "llevar tiempo haciendo", "Faz um ano que estudo."]]},
  "ex": [["Você pode me *buscar* na rodoviária?", "¿Me podés ir a buscar a la terminal?"],
   ["Estou *procurando* os meus óculos.", "Estoy buscando mis anteojos."],
   ["A viagem *levou* três horas.", "El viaje llevó tres horas."],
   ["*Faz* dois anos *que* moro aqui.", "Llevo dos años viviendo acá."]],
  "warn": "«Llevo dos años viviendo acá» no va con *levar*. Es *moro aqui **há** dois anos*."},
]},

22: {
"intro": ("«La carta fue escrita», «el negocio está cerrado», «me lo entregaron»: son las formas "
   "que más vas a leer en diarios, carteles y trámites. En algunos verbos hay dos, *pagado* "
   "y *pago*, y aprendés cuál va con cuál."),
"parts": [
 {"h": "Participios irregulares y dobles", "blocks": [0, 1, 2]},
 {"h": "La voz pasiva con ser y estar", "blocks": [3, 4, 5]},
 {"h": "Ponerse, volverse, hacerse", "blocks": [6]},
 {"h": "Cambiar: los verbos", "blocks": [7]},
],
"blocks": [
 {"h": "Aberto, coberto, feito, escrito",
  "q": [{"prompt": "«El Cristo está cubierto de nubes.»",
    "stem": "O Cristo está ___ de nuvens.",
    "answer": "coberto",
    "options": ["coberto", "cobrindo", "coberta"],
    "why": "El participio de *cobrir* es irregular, *coberto*, como *aberto*, de *abrir*."}],
  "r": ("Son los que ya viste, usados para decir cómo está algo: *a loja está **aberta***, *a "
   "carta foi **escrita** em 1950*. Ahora sí cambian con la cosa."),
  "table": {"head": ["Infinitivo", "Participio", "Español"],
   "rows": [["fazer", "feito", "hecho"],
    ["dizer", "dito", "dicho"],
    ["ver", "visto", "visto"],
    ["vir", "vindo", "venido"],
    ["escrever", "escrito", "escrito"],
    ["abrir", "aberto", "abierto"],
    ["cobrir", "coberto", "cubierto"],
    ["pôr", "posto", "puesto"]]},
  "ex": [["A loja está *aberta*.", "El negocio está abierto."],
   ["O bolo foi *feito* pela minha avó.", "La torta la hizo mi abuela."],
   ["A carta foi *escrita* em 1950.", "La carta fue escrita en 1950."]]},

 {"h": "Pago, entregue, preso: los cortos",
  "r": ("Algunos verbos tienen dos formas, una larga y una corta. *Pagar* tiene *pagado* y "
   "***pago***; *entregar*, *entregado* y ***entregue***; *prender*, *prendido* y "
   "***preso***."),
  "table": {"head": ["Verbo", "Regular", "Corto"],
   "rows": [["pagar", "pagado", "pago"],
    ["aceitar", "aceitado", "aceito"],
    ["ganhar", "ganhado", "ganho"],
    ["gastar", "gastado", "gasto"],
    ["entregar", "entregado", "entregue"],
    ["limpar", "limpado", "limpo"],
    ["eleger", "elegido", "eleito"],
    ["imprimir", "imprimido", "impresso"],
    ["prender", "prendido", "preso"],
    ["morrer / matar", "morrido / matado", "morto"],
    ["acender", "acendido", "aceso"]]},
  "ex": [["O boleto está *pago*.", "La factura está paga."],
   ["A encomenda foi *entregue*.", "El paquete fue entregado."],
   ["O ladrão foi *preso*.", "El ladrón fue detenido."]]},

 {"h": "Tinha entregado, foi entregue",
  "q": [{"prompt": "«El paquete fue entregado ayer.»",
    "stem": "A encomenda foi ___ ontem.",
    "answer": "entregue",
    "options": ["entregue", "entregado", "entrego"],
    "why": "Con *ser* va el participio corto, *entregue*; *entregado* va con *ter*."}],
  "r": ("La larga va con *ter*: *o correio **tinha entregado** a carta*. La corta, con *ser* y "
   "*estar*: *a carta **foi entregue***, *está **pago***."),
  "p": ["En castellano pasa con «imprimir»: «había imprimido», «está impreso»."],
  "ex": [["Eu *tinha aceitado* o convite. / O convite *foi aceito*.", "Había aceptado la invitación. / La invitación fue aceptada."],
   ["O correio *tinha entregado* a carta. / A carta *foi entregue*.",
    "El correo había entregado la carta. / La carta fue entregada."],
   ["O prefeito *foi eleito* em outubro.", "El intendente fue elegido en octubre."],
   ["A luz *estava acesa*.", "La luz estaba encendida."]],
  "more": [("En Brasil, *pago*, *ganho* y *gasto* también van con *ter*: *tinha pago*, *tenho gasto*,"
    " *tinha ganho* son lo más común y la norma los acepta. *Tinha aceito*, *tinha entregue* "
    "y *tinha salvo* también se oyen mucho y varias gramáticas los admiten; lo seguro con "
    "*ter* es el regular. *chegar* tiene un solo participio: *chegado*. «tinha chego» se oye "
    "mucho, pero es incorrecto.")]},

 {"h": "A casa foi construída em 1920",
  "q": [{"prompt": "«Las playas fueron limpiadas por la municipalidad.»",
    "stem": "As praias foram limpas ___ prefeitura.",
    "answer": "pela",
    "options": ["pela", "pelo", "na"],
    "why": "El que hace la acción va con *por*, y *por + a* se funde: *pela prefeitura*."}],
  "r": ("«Fue construida» es *foi construída*, y cambia con la cosa. Quién lo hizo va con *por*, "
   "que se junta: *foram corrigidas **pela** professora*."),
  "ex": [["O Cristo Redentor *foi inaugurado* em 1931.", "El Cristo Redentor fue inaugurado en 1931."],
   ["A casa *foi construída* em 1920.", "La casa fue construida en 1920."],
   ["As provas *foram corrigidas pela* professora.", "Los exámenes fueron corregidos por la profesora."],
   ["O resultado *será divulgado* amanhã.", "El resultado será publicado mañana."]],
  "tip": "En los titulares va en presente: *Ladrão **é preso** em Copacabana*."},

 {"h": "Foi fechado, está fechado",
  "q": [{"prompt": "«La cuenta está paga.»",
    "stem": "A conta está ___.",
    "answer": "paga",
    "options": ["paga", "pago", "pagos"],
    "why": "*Pagar* tiene dos formas, *pagado* y *pago*. Con *estar* va la corta, *pago*, que acá cambia a *paga* porque habla de *a conta*."}],
  "r": ("Igual que en castellano. *O museu **foi** fechado em 2020* cuenta lo que pasó. *O museu "
   "**está** fechado hoje* cuenta cómo está."),
  "ex": [["O museu *foi fechado* em 2020.", "El museo fue cerrado en 2020. (acción)"],
   ["O museu *está fechado* hoje.", "El museo está cerrado hoy. (estado)"],
   ["O documento *está assinado*.", "El documento está firmado."],
   ["As passagens *já estão compradas*.", "Los pasajes ya están comprados."]]},

 {"h": "Construção, pagamento, felicidade",
  "q": [{"prompt": "¿Qué significa «a construção»?",
    "answer": "la construcción",
    "options": ["la construcción", "construir", "construido"],
    "why": "La terminación *-ção* es «-ción» y hace sustantivos; el participio es *construído*."}],
  "r": ("Muchas palabras largas se reconocen por el final: *-ção* es «-ción», *-mento*, "
   "«-miento», *-dade*, «-dad». Con eso entendés cientos de palabras sin buscarlas."),
  "table": {"head": ["Base", "Palabra"],
   "rows": [["construir", "a construção"],
    ["pagar", "o pagamento"],
    ["cidadão", "a cidadania"],
    ["feliz", "a felicidade"],
    ["belo", "a beleza"]]},
  "ex": [["A *construção* do Cristo durou nove anos.", "La construcción del Cristo duró nueve años."],
   ["O *pagamento* foi feito por Pix.", "El pago se hizo por Pix."],
   ["A *felicidade* não tem preço.", "La felicidad no tiene precio."],
   ["A *beleza* da baía é famosa.", "La belleza de la bahía es famosa."]]},

 {"h": "Ficou vermelho, virou médico, passei a comer menos",
  "q": [{"prompt": "«Me puse muy contento.»",
    "stem": "___ muito contente.",
    "answer": "Fiquei",
    "options": ["Fiquei", "Me pus", "Virei"],
    "why": "El cambio de ánimo es *ficar*; *virar* es convertirse en otra cosa: *virou médico*."}],
  "r": ("Nuestro «ponerse» y «volverse» se reparten. Si cambia cómo estás, *ficar*: ***ficou** "
   "vermelho*. Si pasás a ser otra cosa, *virar*: ***virou** médico*, ***virou** "
   "vegetariana*."),
  "p": ["Si empezás una costumbre, *passar a*: ***passei a** comer menos carne*."],
  "table": {"head": ["Español", "Portugués", "Ejemplo"],
   "rows": [["ponerse (nervioso, rojo)", "ficar", "Ficou vermelho."],
    ["quedarse (sin plata, ciego)", "ficar", "Ficou sem dinheiro."],
    ["quedarse + gerundio", "ficar + gerúndio", "Fiquei esperando."],
    ["hacerse, volverse + sustantivo", "virar (habla) / tornar-se", "Virou médico. / Tornou-se um clássico."],
    ["hacerse (amigos, famoso)", "ficar", "Ficamos amigos."],
    ["empezar a (y seguir)", "passar a + infinitivo", "Passei a correr."]]},
  "ex": [["Quando viu a conta, ele *ficou* vermelho.", "Cuando vio la cuenta, se puso rojo."],
   ["A Bia *virou* vegetariana.", "Bia se hizo vegetariana."],
   ["Com a chuva, a rua *virou* um rio.", "Con la lluvia, la calle se convirtió en un río."],
   ["Machado de Assis *se tornou* um clássico.", "Machado de Assis se convirtió en un clásico."],
   ["Depois da viagem, *passei a* comer menos carne.", "Después del viaje, empecé a comer menos carne."]],
  "tip": "*Ficar sabendo* es enterarse.",
  "more": [("*ficar com* tiene usos propios: en una tienda, *fico com esse* (me lo llevo); con una "
    "sensación, *fiquei com vergonha / medo* (me dio vergüenza, miedo); y entre jóvenes, "
    "*ficar com alguém* es salir o besarse con alguien sin compromiso, no «quedarse con».")]},

 {"h": "Mudei de ideia, troquei o pneu",
  "q": [{"prompt": "«Cambié de idea.»",
    "answer": "Mudei de ideia.",
    "options": ["Mudei de ideia.", "Troquei a ideia.", "Mudei a ideia."],
    "why": "La cabeza es la misma y ahora piensa distinto: *mudar*, y con *de*, como en castellano."},
   {"prompt": "Se quemó la lamparita.",
    "answer": "Preciso trocar a lâmpada.",
    "options": ["Preciso trocar a lâmpada.", "Preciso mudar a lâmpada.", "Preciso mudar de lâmpada."],
    "why": "Sacás una y ponés otra: *trocar*."}],
  "r": ("Si algo queda distinto, *mudar*: *a cidade **mudou** muito*, ***mudei** de ideia*. Si "
   "sacás uno y ponés otro, *trocar*: ***troquei** o pneu*, cambié la goma."),
  "table": {"head": ["Portugués", "Cuándo", "Ejemplo"],
   "rows": [["mudar", "queda distinto", "O tempo mudou."],
    ["mudar de", "de idea, de casa, de tema", "Mudei de ideia."],
    ["trocar", "ponés otro en su lugar", "Preciso trocar a lâmpada."],
    ["trocar por", "una cosa por otra", "Troquei a camisa por uma maior."],
    ["trocar dinheiro", "cambiar plata", "Onde posso trocar dinheiro?"],
    ["trocar de roupa", "cambiarse", "Vou trocar de roupa."]]},
  "ex": [["A cidade *mudou* muito.", "La ciudad cambió mucho."],
   ["Eles *mudaram* de casa em maio.", "Se mudaron en mayo."],
   ["*Troquei* o pneu na estrada.", "Cambié la goma en la ruta."],
   ["Posso *trocar* este casaco por outro?", "¿Puedo cambiar este saco por otro?"]]},
]},

23: {
"intro": ("«Espero que **vengas**», «ojalá **sea**», «tal vez **llueva**». En portugués esa forma "
   "se usa casi en los mismos lugares que en castellano. Lo que hay que aprender es cómo se "
   "arma, porque se parece pero no es igual."),
"parts": [
 {"h": "La forma", "blocks": [0, 1, 2]},
 {"h": "Deseo y recomendación", "blocks": [3, 4]},
 {"h": "Duda y opinión", "blocks": [5, 6]},
],
"blocks": [
 {"h": "Faço, faça; falo, fale",
  "q": [{"prompt": "Subjuntivo de «fazer» (eu):",
    "stem": "que eu ___",
    "answer": "faça",
    "options": ["faça", "faz", "faço"],
    "why": "Sale de *eu faço*: la *-o* cambia por *-a*, *que eu faça*; *faz* es presente común."}],
  "r": ("Tomá la forma de *eu*, sacale la *-o* y cruzá la vocal. Los verbos en *-ar* pasan a "
   "*-e*: *falo*, *que eu **fale***. Los demás, a *-a*: *faço*, ***faça***; *venho*, "
   "***venha***."),
  "p": [("Es el mismo cruce que en castellano, «hablo», «hable». Y es la misma forma de la orden "
    "que se escribe: *fale!*, *faça!*")],
  "table": {"head": ["", "falar", "comer", "fazer (faço)", "ter (tenho)"],
   "rows": [["eu / você / ele", "fale", "coma", "faça", "tenha"],
    ["tu", "fales", "comas", "faças", "tenhas"],
    ["nós", "falemos", "comamos", "façamos", "tenhamos"],
    ["vocês / eles", "falem", "comam", "façam", "tenham"]]},
  "ex": [["digo → *diga*, posso → *possa*", "diga, pueda"],
   ["venho → *venha*, vejo → *veja*", "venga, vea"],
   ["ouço → *ouça*, peço → *peça*", "oiga, pida"],
   ["durmo → *durma*, trago → *traga*", "duerma, traiga"]],
  "warn": ("Partí siempre de *eu* en portugués y no del castellano. Para «pueda», mirá *eu posso*: "
    "de ahí sale ***possa***.")},

 {"h": "Seja, esteja, vá, saiba",
  "q": [{"prompt": "«Ojalá sea un buen día.»",
    "stem": "Tomara que ___ um bom dia.",
    "answer": "seja",
    "options": ["seja", "é", "será"],
    "why": "*Tomara que* pide subjuntivo, y el de *ser* es irregular: *seja*."}],
  "r": ("Siete no salen de *eu* y se aprenden de memoria: *seja* (sea), *esteja* (esté), *vá* "
   "(vaya), *dê* (dé), *saiba* (sepa), *haja* (haya) y *queira* (quiera)."),
  "table": {"head": ["Verbo", "eu / você", "nós", "vocês / eles"],
   "rows": [["ser", "seja", "sejamos", "sejam"],
    ["estar", "esteja", "estejamos", "estejam"],
    ["ir", "vá", "vamos", "vão"],
    ["dar", "dê", "demos", "deem"],
    ["saber", "saiba", "saibamos", "saibam"],
    ["querer", "queira", "queiramos", "queiram"],
    ["haver", "haja", "—", "—"]]},
  "ex": [["Espero que você *esteja* bem.", "Espero que estés bien."],
   ["Tomara que *seja* verdade.", "Ojalá sea verdad."],
   ["É bom que eles *saibam*.", "Es bueno que lo sepan."]]},

 {"h": "Fique, chegue, comece",
  "r": ("Para que suene igual, a veces cambia una letra, como en «llegue» y «busque»: *ficar*, "
   "*fi**qu**e*; *chegar*, *che**gu**e*; *começar*, *come**c**e*."),
  "table": {"head": ["Terminación", "Cambio", "Ejemplo"],
   "rows": [["-car", "c → qu", "ficar → fique"],
    ["-gar", "g → gu", "chegar → chegue"],
    ["-çar", "ç → c", "começar → comece"],
    ["-ger / -gir", "g → j", "proteger → proteja"]]},
  "ex": [["Espero que você *fique* mais uns dias.", "Espero que te quedes unos días más."],
   ["Tomara que o ônibus *chegue* logo.", "Ojalá que el colectivo llegue pronto."],
   ["Quero que o show *comece* na hora.", "Quiero que el show empiece a horario."]]},

 {"h": "Quero que você vá, tomara que não chova",
  "q": [{"prompt": "«Ojalá que no llueva.»",
    "stem": "Tomara que não ___.",
    "answer": "chova",
    "options": ["chova", "chove", "choverá"],
    "why": "*Tomara que* pide subjuntivo, y los en *-er* cambian a *-a*: *chova*."}],
  "r": ("Después de *quero que*, *espero que* y *tomara que* (que es «ojalá»), el verbo cambia: "
    "*espero que você **goste** do Rio*, *tomara que não **chova***."),
  "p": [("Si el que quiere es el mismo que hace, no va *que*: *quero **ir***. Si son dos, *quero "
    "que você **venha***.")],
  "ex": [["Espero que você *goste* do Rio.", "Espero que te guste Río."],
   ["Tomara que não *chova* no domingo.", "Ojalá no llueva el domingo."],
   ["Quero que vocês *conheçam* a Bahia.", "Quiero que conozcan Bahía."],
   ["Ela quer que eu *faça* o jantar.", "Quiere que yo haga la cena."],
   ["*Que pena que* ela não *possa* vir.", "Qué lástima que no pueda venir (emoción)."]]},

 {"h": "É importante que você beba água",
  "r": ("Igual que en castellano, después de *é importante que*, *é melhor que*, *recomendo que*:"
   " *o médico recomenda que eu **descanse***. Si hablás en general, el verbo va sin "
   "cambiar: *é bom **dormir** oito horas*."),
  "ex": [["É importante que você *beba* muita água.", "Es importante que tomes mucha agua."],
   ["O médico recomenda que eu *descanse*.", "El médico me recomienda que descanse."],
   ["É melhor que vocês *vão* de metrô.", "Es mejor que vayan en subte."],
   ["É bom *dormir* oito horas.", "Es bueno dormir ocho horas."]]},

 {"h": "Talvez ele venha",
  "q": [{"prompt": "«Tal vez venga mañana.»",
    "stem": "Talvez ele ___ amanhã.",
    "answer": "venha",
    "options": ["venha", "vem", "virá"],
    "why": "*Talvez* delante del verbo pide subjuntivo: *talvez ele venha*."},
   {"prompt": "«Viene mañana, tal vez.»",
    "stem": "Ele ___ amanhã, talvez.",
    "answer": "vem",
    "options": ["vem", "venha", "venho"],
    "why": "Si *talvez* va detrás, el verbo queda en indicativo: *ele vem amanhã, talvez*."}],
  "r": ("Con *talvez* adelante, el verbo cambia siempre: ***talvez** ele **venha***. También con "
   "*duvido que*, *é possível que* y *pode ser que*."),
  "ex": [["*Talvez* eu *vá* ao bloco.", "Tal vez vaya a la comparsa (al bloco)."],
   ["*É possível que* chova à tarde.", "Es posible que llueva a la tarde."],
   ["*Duvido que* ele *saiba*.", "Dudo que sepa."],
   ["*Pode ser que* ela *esteja* no trabalho.", "Puede que esté en el trabajo."]],
  "warn": "Nosotros a veces decimos «tal vez **viene**». En portugués no: *talvez **venha***.",
  "more": [("Si *talvez* va **después** del verbo, el verbo queda como siempre: *ele vem, talvez* "
     "(viene, tal vez). Lo que manda es el lugar: *talvez ele venha* / *ele vem, talvez*.")]},

 {"h": "Acho que ele vem, não acho que venha",
  "q": [{"prompt": "«Creo que el bar está abierto.»",
    "stem": "Acho que o bar ___ aberto.",
    "answer": "está",
    "options": ["está", "esteja", "estar"],
    "why": "*Acho que* cuenta lo que uno cree y va con indicativo: *está*; *esteja* iría con *não acho que*."}],
  "r": ("Para opinar que sí, el verbo queda como siempre: *acho que ela **está** em casa*. Para "
   "opinar que no, cambia: *não acho que **seja** uma boa ideia*. Es igual que «creo que es»"
   " y «no creo que sea»."),
  "ex": [["*Acho que* ela *está* em casa.", "Creo que está en casa."],
   ["*Acredito que* vocês *vão* gostar.", "Creo que les va a gustar."],
   ["*Não acho que* seja uma boa ideia.", "No creo que sea una buena idea."]]},
]},

24: {
"intro": ("«Para que», «antes de que», «aunque», «en caso de que»: palabras que unen dos frases y "
   "cambian el verbo de la segunda. Con casi todas el castellano te ayuda. Con *embora*, que"
   " es «aunque», hay que tener cuidado."),
"parts": [
 {"h": "Finalidad y tiempo", "blocks": [0, 1]},
 {"h": "Concesión y condición", "blocks": [2, 3]},
 {"h": "Imperativo formal y los que no piden subjuntivo", "blocks": [4, 5]},
 {"h": "Dudar, desear e interrumpir", "blocks": [6, 7, 8]},
],
"blocks": [
 {"h": "Para que você entenda",
  "q": [{"prompt": "«Te lo digo para que lo sepas.»",
    "stem": "Te digo isso para que você ___.",
    "answer": "saiba",
    "options": ["saiba", "sabe", "saber"],
    "why": "Yo digo y vos sabés: con dos personas distintas va *para que* + subjuntivo, *saiba*."}],
  "r": ("Si son dos personas, *para que* y el verbo cambiado: *te explico **para que** você "
   "**entenda***. Si es la misma, *para* y el verbo sin cambiar: *vim **para conhecer** o "
   "Cristo*."),
  "ex": [["Vou te explicar *para que* você *entenda*.", "Te lo voy a explicar para que entiendas."],
   ["Fala mais alto *para que* todos *ouçam*.", "Hablá más fuerte para que todos oigan."],
   ["Vim ao Rio *para* conhecer o Cristo.", "Vine a Río para conocer el Cristo."],
   ["Deixei a chave *para que* ela *possa* entrar.", "Dejé la llave para que ella pueda entrar."]]},

 {"h": "Antes que chova, até que eu volte",
  "r": ("*Antes que*, *até que* (hasta que) y *sem que* (sin que) cambian el verbo, como en "
   "castellano: *vamos **antes que chova***; *espera **até que** eu **volte***."),
  "ex": [["Vamos embora *antes que* *chova*.", "Vámonos antes de que llueva."],
   ["Espera aqui *até que* eu *volte*.", "Esperá acá hasta que vuelva."],
   ["Ele sai *sem que* ninguém *perceba*.", "Sale sin que nadie se dé cuenta."],
   ["Saiu *sem* dizer nada.", "Se fue sin decir nada."]],
  "warn": "«Antes **de** que» pierde el «de»: *antes que*.",
  "more": [("*depois que* no pide subjuntivo presente: con pasado va en indicativo (*depois que "
    "cheguei*). Con futuro, *quando* y *depois que* usan el futuro do subjuntivo, que llega "
    "en la semana 27.")]},

 {"h": "Embora esteja chovendo: aunque",
  "q": [{"prompt": "«Aunque es caro, lo compro.»",
    "stem": "Embora ___ caro, eu compro.",
    "answer": "seja",
    "options": ["seja", "é", "era"],
    "why": "*Embora* pide siempre subjuntivo, aunque el hecho sea cierto: *embora seja caro*."}],
  "r": ("*Embora* es «aunque» y cambia el verbo siempre, aunque sea un hecho: ***embora esteja** "
   "chovendo, vamos ao jogo*, aunque **está** lloviendo."),
  "p": ["Para «aunque cueste caro», cuando no sabés, *mesmo que*: ***mesmo que custe** caro*.",
   "Los nombres de las consignas: *esteja* es *subjuntivo*, y *está*, *indicativo*."],
  "ex": [["*Embora* *esteja* chovendo, vamos ao jogo.", "Aunque está lloviendo, vamos al partido."],
   ["*Embora* ele *seja* paulista, torce pelo Flamengo.", "Aunque es paulista, es hincha de Flamengo."],
   ["*Mesmo que* *custe* caro, vale a pena.", "Aunque cueste caro, vale la pena."],
   ["*Apesar do* calor, foi ótimo.", "A pesar del calor, estuvo genial."]],
  "warn": ("Nosotros decimos «aunque **está**», y por eso sale *embora está*. Si dudás, armalo con "
   "*mas*: *está chovendo, **mas** vamos*."),
  "more": [("*Ir embora* es otra cosa: «irse». *Vou embora* es «me voy». El *embora* que quiere "
     "decir «aunque» es más bien formal y escrito. Al hablar se da vuelta la frase con *mas*: "
     "*tá chovendo, mas a gente vai*. "),
    (" *Ainda que* (aunque) y *por mais que* (por más que) también cambian siempre el verbo: "
     "*ainda que esteja cansada*, *por mais que eu tente*.")]},

 {"h": "Caso chova, desde que volte cedo",
  "q": [{"prompt": "«Si llueve (en caso de que llueva), me quedo.»",
    "stem": "Caso ___, eu fico.",
    "answer": "chova",
    "options": ["chova", "chove", "choverá"],
    "why": "*Caso* es «en caso de que» y pide subjuntivo presente: *caso chova*."}],
  "r": ("*Caso* es «en caso de que»: ***caso chova**, fico em casa*. *Desde que* es «siempre "
   "que», «con tal de que»: *pode ir, **desde que volte** cedo*."),
  "ex": [["*Caso* você *precise*, me liga.", "Si necesitás algo, llamame."],
   ["*Caso* *chova*, o show será no Circo Voador.", "Si llueve, el show será en el Circo Voador."],
   ["Pode ir, *desde que* *volte* cedo.", "Podés ir, siempre que vuelvas temprano."],
   ["*Contanto que* você *pague*, tudo bem.", "Con tal de que pagues, todo bien."],
   ["Vamos à praia, *a menos que* *chova*.", "Vamos a la playa, a menos que llueva."]],
  "warn": ("*Desde que* también se usa para el tiempo, como nuestro «desde que», y ahí el verbo no "
    "cambia: *desde que **cheguei**, chove*."),
  "more": [("Con *se* («si») el portugués usa otro tiempo que el español no tiene, el futuro do "
    "subjuntivo: *se chover*. Llega en la semana 27; por ahora, para la hipótesis futura, "
    "*caso* + subjuntivo presente.")]},

 {"h": "Não faça, seja bem-vindo",
  "q": [{"prompt": "«No se olvide del pasaporte.» (formal)",
    "stem": "Não ___ do passaporte.",
    "answer": "esqueça",
    "options": ["esqueça", "esquece", "esqueço"],
    "why": "La orden formal con *não* va en subjuntivo, *não esqueça*; *esquece* es la del habla."}],
  "r": ("La orden que se escribe es esta misma forma: ***seja** bem-vindo*, ***aperte** o cinto*,"
   " *não **faça** isso*. Está en carteles, mails y con desconocidos. Entre amigos, *não "
   "**faz** isso*."),
  "table": {"head": ["Verbo", "você", "você (no)", "vocês"],
   "rows": [["falar", "fale", "não fale", "falem"],
    ["fazer", "faça", "não faça", "façam"],
    ["ser", "seja", "não seja", "sejam"],
    ["ir", "vá", "não vá", "vão"],
    ["preocupar-se", "preocupe-se", "não se preocupe", "preocupem-se"]]},
  "ex": [["Não *faça* isso!", "¡No haga eso!"],
   ["*Seja* bem-vindo ao Rio!", "¡Bienvenido a Río!"],
   ["Não se *preocupe*.", "No se preocupe."],
   ["*Aperte* o cinto.", "Abróchese el cinturón. (cartel)"]]},

 {"h": "Já que você está aqui: con un hecho",
  "r": ("Si contás un motivo, es un hecho y el verbo no cambia: *porque **estava** cansado*; *já "
   "que você **está** aqui*, ya que estás acá; *como **chovia***, como llovía."),
  "p": ["Esa forma de siempre, *está*, *estava*, es la que en las consignas se llama *indicativo*."],
  "ex": [["Fui embora *porque* *estava* cansado.", "Me fui porque estaba cansado."],
   ["*Já que* você *vai* ao mercado, compra pão?", "Ya que vas al súper, ¿comprás pan?"],
   ["*Como* *chovia*, ficamos em casa.", "Como llovía, nos quedamos en casa."]],
  "more": [("También *visto que* (dado que), y *enquanto* y *assim que* cuando cuentan algo que está "
    "pasando o ya pasó: *enquanto você lava, eu seco*; *assim que ele chegou, começamos*.")]},

 {"h": "Palavras que não estão no dicionário (5): será que, vai que, sei lá, tomara",
  "q": [{"prompt": "¿Cómo se dice «ojalá salga todo bien»?", "answer": "Tomara que dê tudo certo!", "options": ["Tomara que dê tudo certo!", "Tomara que dá tudo certo!", "Vai que dê tudo certo!"], "why": "*Tomara que* es «ojalá» y pide subjuntivo, *dê*; *vai que* es «mirá si…»."}],
  "r": ("*Será que…?* es «me pregunto si…», para dudar en voz alta. *Vai que…* es «por si…», "
    "para algo que podría pasar. *Sei lá* es «qué sé yo». *Tomara que…* es «ojalá»."),
  "ex": [["*Será que* vai chover?", "¿Irá a llover?"], ["Leva o guarda-chuva, *vai que* chove.", "Llevá el paraguas, por si llueve."], ["— Onde ele está? — *Sei lá!*", "—¿Dónde está? —¡Qué sé yo!"], ["*Tomara que* dê tudo certo!", "¡Ojalá salga todo bien!"]],
  "warn": ("Después de *vai que* el verbo queda como siempre: *vai que chove*, por si llueve. "
    "Después de *tomara que* el verbo cambia, igual que con «ojalá»: *tomara que chova*, "
    "ojalá llueva.")},

 {"h": "Interromper e pedir um favor grande",
  "q": [{"prompt": "Necesitás que una vecina te cuide el gato un mes. Elegí el pedido más adecuado.",
    "answer": "Será que você poderia cuidar do meu gato em julho?",
    "options": ["Será que você poderia cuidar do meu gato em julho?", "Cuida do meu gato em julho.", "Você cuida do gato, né?"],
    "why": ("Favor grande, pedido con vueltas: *será que* + *poderia*. *Cuida* solo es una orden, y "
     "el *né?* la da por hecha.")}],
  "r": ("Para interrumpir, *desculpa interromper*. Un favor grande se prepara: *queria te pedir "
   "uma coisa*, y después, ***será que você poderia** me emprestar o carro?*"),
  "ex": [["*Desculpa interromper*, mas o táxi chegou.", "Perdón que interrumpa, pero llegó el taxi."],
   ["*Só um minutinho*: deixa eu terminar.", "Un minutito: dejame terminar."],
   ["*Queria te pedir uma coisa.*", "Te quería pedir algo."],
   ["*Será que você poderia* me emprestar o carro?", "¿Me podrías prestar el auto?"],
   ["*Você se importaria de* regar as plantas?", "¿Te molestaría regar las plantas?"]]},

 {"h": "Sotaque da semana: Pernambuco",
  "q": [{"prompt": "En Recife, «O show foi massa!» quiere decir…", "answer": "¡El recital estuvo bárbaro!", "options": ["¡El recital estuvo bárbaro!", "El recital fue masivo.", "El recital fue pesado."], "why": "En el Nordeste *massa* es «bárbaro»: no habla de gente ni de peso."}],
  "r": "En Recife se usa *tu* y se abren las vocales. Sus palabras: *oxente* (sorpresa), *massa* (bárbaro), *arretado* (bárbaro, o enojado).",
  "ex": [["*Oxente*, *tu* não sabia?", "¿Cómo? ¿No sabías?"], ["O show foi *massa*!", "¡El recital estuvo bárbaro!"], ["Esse frevo é *arretado*!", "¡Este frevo es bárbaro!"]],
  "tip": "El *frevo* es el ritmo del carnaval de Recife y Olinda. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

]},

25: {
"intro": ("«El libro **que** leí», «la chica **con la que** salí», «**lo que** dijiste». Con *que* "
   "resolvés la mayoría. Lo que hay que sacarse de encima son los artículos: donde nosotros "
   "decimos «la que», el portugués dice menos."),
"parts": [
 {"h": "que, quem, onde", "blocks": [0, 1, 2]},
 {"h": "o que y la preposición delante", "blocks": [3, 4]},
 {"h": "o qual y cujo", "blocks": [5, 6]},
 {"h": "Procuro alguém que fale", "blocks": [7]},
 {"h": "Probar: los verbos", "blocks": [8]},
],
"blocks": [
 {"h": "O livro que comprei: que",
  "q": [{"prompt": "«El amigo que conocí en Lapa.»",
    "stem": "O amigo ___ conheci na Lapa.",
    "answer": "que",
    "options": ["que", "ao que", "o que"],
    "why": "*Conhecer* no lleva preposición: alcanza con *que*, sin «al» ni artículo."}],
  "r": ("*Que* sirve para personas y para cosas, y no cambia: *a moça **que** trabalha aqui*, *o "
   "livro **que** comprei*."),
  "ex": [["A moça *que* trabalha no quiosque é baiana.", "La chica que trabaja en el quiosco es bahiana."],
   ["O açaí *que* comi ontem era ótimo.", "El açaí que comí ayer era buenísimo."],
   ["Conheci um cara *que* toca pandeiro.", "Conocí a un tipo que toca el pandeiro."],
   ["As fotos *que* você tirou ficaram lindas.", "Las fotos que sacaste quedaron hermosas."]],
  "warn": "«La chica **a la que** conocí» es *a moça **que** conheci*. El «a la» sobra."},

 {"h": "A pessoa com quem falei",
  "q": [{"prompt": "«La chica con la que salí.»",
    "stem": "A menina ___ saí.",
    "answer": "com quem",
    "options": ["com quem", "que", "com a que"],
    "why": "Se sale *com* alguien: la preposición sube, y para personas va *quem*, *com quem*."}],
  "r": ("Para una persona, detrás de *com*, *de* o *para* va *quem*: *o amigo **com quem** "
   "viajei*, el amigo con el que viajé."),
  "p": ["Solo, al principio, es «el que»: ***quem** chega primeiro guarda o lugar*."],
  "ex": [["A pessoa *de quem* te falei chegou.", "Llegó la persona de la que te hablé."],
   ["O amigo *com quem* viajei é gaúcho.", "El amigo con el que viajé es gaúcho."],
   ["*Quem* chega primeiro guarda o lugar.", "El que llega primero guarda el lugar."],
   ["*Quem* sabe, sabe.", "El que sabe, sabe."]]},

 {"h": "O bairro onde moro",
  "r": ("Para un lugar, *onde*: *o bairro **onde** moro*. Si vas hacia ahí, *aonde*: ***aonde** "
   "você vai?* Es como «donde» y «adonde»."),
  "ex": [["O bairro *onde* moro é tranquilo.", "El barrio donde vivo es tranquilo."],
   ["A praia *onde* a gente se conheceu.", "La playa donde nos conocimos."],
   ["*Aonde* vocês vão depois?", "¿Adónde van después?"],
   ["A cidade *de onde* venho é pequena.", "La ciudad de donde vengo es chica."]]},

 {"h": "O que ele disse: lo que",
  "q": [{"prompt": "«Eso es lo que quiero.»",
    "stem": "Isso é ___ eu quero.",
    "answer": "o que",
    "options": ["o que", "que", "quem"],
    "why": "«Lo que» es *o que*, dos palabras: *isso é o que eu quero*."}],
  "r": ("«Lo que» es *o que*: *não entendi **o que** ele disse*. «Todo lo que» es *tudo o que*. "
    "Nuestro «lo» de «lo importante» es *o*: *o importante*."),
  "ex": [["Não entendi *o que* ele disse.", "No entendí lo que dijo."],
   ["*Do que* eu mais gosto no Rio é da praia.", "Lo que más me gusta de Río es la playa."],
   ["Fiz *tudo o que* você pediu.", "Hice todo lo que pediste."],
   ["Ele chegou tarde, *o que* é normal.", "Llegó tarde, lo que es normal."]]},

 {"h": "O filme de que gostei, a casa em que moro",
  "q": [{"prompt": "«La playa que me gusta.» (escrito)",
    "stem": "A praia ___ eu gosto.",
    "answer": "de que",
    "options": ["de que", "que", "da que"],
    "why": "*Gostar* pide *de*, y al escribir el *de* sube delante de *que*: *a praia de que eu gosto*."}],
  "r": ("Si el verbo lleva una palabra pegada, *gostar **de***, *morar **em***, esa palabra pasa "
   "adelante de *que*: *o filme **de que** gostei*, *a casa **em que** moro*."),
  "p": ["Al hablar casi siempre se la comen, *o filme que eu gostei*. Al escribir, ponela."],
  "ex": [["O filme *de que* mais gostei foi *Cidade de Deus*.", "La película que más me gustó fue Ciudad de Dios."],
   ["A casa *em que* moro tem varanda.", "La casa en la que vivo tiene balcón."],
   ["O assunto *de que* falamos é sério.", "El tema del que hablamos es serio."],
   ["O ônibus *em que* eu estava quebrou.", "Se rompió el colectivo en el que estaba."]],
  "more": [("Al hablar la preposición se cae muchísimo: *o filme que eu mais gostei*, *a casa que eu "
    "moro*. Es normal en la charla, pero al escribir (y en el examen) poné la preposición: "
    "*de que gostei*, *em que moro*.")]},

 {"h": "O projeto sobre o qual falei",
  "r": ("Detrás de palabras más largas, como *sobre* o *durante*, va *o qual*, y cambia con la "
   "cosa: *o projeto **sobre o qual** falei*, *a rua **pela qual** passamos*. Es de la "
   "escritura."),
  "ex": [["O projeto *sobre o qual* falei.", "El proyecto sobre el que hablé."],
   ["A rua *pela qual* passamos.", "La calle por la que pasamos."],
   ["Os amigos, *os quais* moram em Niterói, vieram.", "Vinieron los amigos, los cuales viven en Niterói."],
   ["As ruas *pelas quais* passamos são antigas.", "Las calles por las que pasamos son antiguas."]]},

 {"h": "O escritor cujo livro li",
  "q": [{"prompt": "«La chica cuyo padre es médico.»",
    "stem": "A menina ___ pai é médico.",
    "answer": "cujo",
    "options": ["cujo", "cuja", "cujo o"],
    "why": "*Cujo* concuerda con lo que sigue, *pai*, y no con la chica; tampoco lleva artículo detrás."}],
  "r": ("*Cujo* es «cuyo» y funciona igual: mira la cosa, no al dueño, y va sin artículo detrás: "
   "*a cantora **cujas músicas** ouço*."),
  "ex": [["O escritor *cujo* livro li é carioca.", "El escritor cuyo libro leí es carioca."],
   ["A cantora *cujas* músicas ouço é da Bahia.", "La cantante cuyas canciones escucho es de Bahía."],
   ["O bairro *cuja* praia é a mais bonita.", "El barrio cuya playa es la más linda."],
   ["Os alunos *cujos* pais vieram ficaram felizes.", "Los alumnos cuyos padres vinieron quedaron contentos."]],
  "tip": "En una charla no lo vas a oír. Es de libros y exámenes."},

 {"h": "alguém que fale / alguém que fala",
  "q": [{"prompt": "«Busco a alguien que hable alemán.»",
    "stem": "Procuro alguém que ___ alemão.",
    "answer": "fale",
    "options": ["fale", "fala", "falar"],
    "why": "No sabés si esa persona existe, y entonces va subjuntivo: *alguém que fale*."},
   {"prompt": "«Tengo un amigo que vive en Recife.»",
    "stem": "Tenho um amigo que ___ em Recife.",
    "answer": "mora",
    "options": ["mora", "more", "viva"],
    "why": "Ese amigo existe y lo conocés, así que va indicativo: *mora*."}],
  "r": ("Si buscás a alguien que no sabés si existe, el verbo cambia: *procuro alguém que "
   "**fale** inglês*. Si lo conocés, no: *conheço uma moça que **fala** inglês*. Es igual "
   "que en castellano."),
  "ex": [["Procuro alguém que *fale* inglês.", "Busco a alguien que hable inglés (no sé quién)."],
   ["Conheço uma moça que *fala* inglês.", "Conozco a una chica que habla inglés (existe)."],
   ["Quero um apê que *tenha* varanda.", "Quiero un depto que tenga balcón."],
   ["Moro num apê que *tem* varanda.", "Vivo en un depto que tiene balcón."],
   ["Não há ninguém que *saiba* a senha.", "No hay nadie que sepa la contraseña."]],
  "more": [("Si lo buscado depende de una decisión futura, el portugués usa el futuro do subjuntivo "
    "(semana 27): *fico com o apê que você escolher*, *quem quiser pode vir*. Por ahora: lo "
    "que no sabés si existe, presente do subjuntivo.")]},

 {"h": "Experimentar, tentar, provar",
  "q": [{"prompt": "«Intenté dormir.»",
    "answer": "Tentei dormir.",
    "options": ["Tentei dormir.", "Tentei de dormir.", "Experimentei a dormir."],
    "why": "*Tentar* va pegado al verbo, sin «de» ni «a»."},
   {"prompt": "«¿Ya probaste el dulce?»",
    "answer": "Você já experimentou o doce?",
    "options": ["Você já experimentou o doce?", "Você já tentou o doce?", "Você já testou o doce?"],
    "why": "Querés ver qué tal es: *experimentar*. *Tentar* es hacer un intento."}],
  "r": ("Una comida o una ropa se *experimenta*: *já **experimentou** açaí?* También se usa "
    "*provar*. Hacer el intento es *tentar*, con el verbo pegado: ***tentei** dormir*. "
    "*Provar que* es demostrar."),
  "table": {"head": ["Portugués", "Cuándo", "Ejemplo"],
   "rows": [["experimentar", "ver qué tal", "Experimente o bolo!"],
    ["provar", "también para comida y ropa", "Posso provar esta saia?"],
    ["tentar + verbo", "intentar", "Tentei ligar para você."],
    ["provar que", "demostrar", "Ele provou que estava certo."]]},
  "ex": [["Você já *experimentou* açaí?", "¿Ya probaste el açaí?"],
   ["*Tentei* abrir a porta, mas não consegui.", "Intenté abrir la puerta, pero no pude."],
   ["Posso *experimentar* este vestido?", "¿Me puedo probar este vestido?"],
   ["Ninguém *provou* nada.", "Nadie demostró nada."]],
  "warn": "«Tratá **de** llamarlo» pierde el «de»: *tenta **ligar** para ele*."},
]},

26: {
"intro": ("Cierre de la segunda estación, sin teoría nueva. Repasás lo que más pesa en el examen: "
   "*era* o *foi*, *me*, *te* y *comigo*, *tenho feito*, y las formas como *seja* y *venha*."
   " Si algo no te suena, volvé a su semana."),
"parts": [
 {"h": "Pasado, pronombres, futuro", "blocks": [0, 1, 2]},
 {"h": "Composto, subjuntivo y lo demás", "blocks": [3, 4, 5, 6]},
],
"blocks": [
 {"h": "Era domingo, começou a chover",
  "q": [{"prompt": "«Cuando era chico, iba a la playa todos los días.»",
    "stem": "Quando eu era criança, ___ à praia todo dia.",
    "answer": "ia",
    "options": ["ia", "fui", "vou"],
    "why": "La costumbre va en imperfeito, *ia à praia*; *fui* sería una sola vez."}],
  "r": ("El fondo de la historia va con *era*, *tinha*, *morava*. Lo que pasa y la hace avanzar, "
   "con *foi*, *começou*, *ligou*. Es la misma elección que entre «era» y «fue»."),
  "ex": [["*Era* domingo e *fazia* sol; de repente, *começou* a chover.", "Era domingo y hacía sol; de golpe empezó a llover."],
   ["Quando eu *tinha* dez anos, *morava* em Olinda.", "Cuando tenía diez años, vivía en Olinda."],
   ["*Estava* dormindo quando você *ligou*.", "Estaba durmiendo cuando llamaste."]]},

 {"h": "Vi ele, vou comprá-la, o carro dele",
  "q": [{"prompt": "«Vení con nosotros.»",
    "stem": "Vem ___!",
    "answer": "conosco",
    "options": ["conosco", "com nós", "consigo"],
    "why": "*Com + nós* tiene forma propia, *conosco*, como *comigo*."}],
  "r": ("Una cosa es hablar y otra es escribir. Al hablar se dice *me dá*, dame, y *vi ele*, lo "
    "vi. Al escribir, «lo vi» es *eu o vi* y «comprarla» es *comprá-la*."),
  "p": [("«El auto de él» es *o carro **dele***: la palabra *dele* va detrás de la cosa. "
     "«Conmigo» es *comigo* y «con nosotros» es *conosco*, siempre en una sola palabra.")],
  "ex": [["O carro *dele* é azul.", "El auto de él es azul."],
   ["Eu *o* vi ontem. / Eu vi *ele* ontem. (habla)", "Lo vi ayer."],
   ["Vou *comprá-la* amanhã.", "La voy a comprar mañana. (escrito)"],
   ["Isso é *para mim*?", "¿Esto es para mí?"]],
  "warn": "*Seu* parece «su», pero casi siempre quiere decir «tu». Para decir «la casa de ella» va *a casa **dela***."},

 {"h": "Farei, faria, gostaria, queria",
  "q": [{"prompt": "«Diría que sí.»",
    "stem": "Eu ___ que sim.",
    "answer": "diria",
    "options": ["diria", "direi", "disse"],
    "why": "*Dizer* pierde *-ze-* en el condicional: *diria*; *direi* es «diré»."}],
  "r": ("Tres verbos se acortan, *farei*, *direi*, *trarei*, y también en *faria*, *diria*, "
   "*traria*. Para pedir, *gostaria* o *poderia* si es formal, y *queria* en una charla."),
  "ex": [["Eu *farei* tudo amanhã.", "Haré todo mañana."],
   ["*Teremos* sol no fim de semana.", "Tendremos sol el fin de semana."],
   ["*Poderia* me trazer a conta?", "¿Me podría traer la cuenta?"],
   ["Eu *queria* uma água de coco.", "Quería un agua de coco."]]},

 {"h": "Fui, tenho ido, tinha ido",
  "q": [{"prompt": "«¿Ya has estado en Bahía?»",
    "stem": "Você já ___ na Bahia?",
    "answer": "esteve",
    "options": ["esteve", "tem estado", "há estado"],
    "why": "«¿Alguna vez estuviste?» va en una palabra, *já esteve*; *tem estado* es «viene estando»."}],
  "r": ("Lo que pasó, una palabra, *hoje **fui***. Lo que se viene repitiendo, *tenho ido*. Lo "
   "que ya había pasado, *tinha ido*."),
  "ex": [["*Tenho ido* muito à academia.", "Vengo yendo mucho al gimnasio."],
   ["Hoje *fui* à academia.", "Hoy fui al gimnasio."],
   ["Quando cheguei, eles já *tinham saído*.", "Cuando llegué, ya se habían ido."]]},

 {"h": "Tomara que faça sol, acho que vem",
  "q": [{"prompt": "«Espero que te guste.»",
    "stem": "Espero que você ___.",
    "answer": "goste",
    "options": ["goste", "gosta", "gostar"],
    "why": "*Espero que* pide subjuntivo, y el que siente es *você*: *que você goste*."}],
  "r": ("El verbo cambia después de *espero que*, *tomara que*, *talvez*, *embora*, *para que* y "
   "*caso*. Queda como siempre después de *acho que*, *porque* y *já que*."),
  "ex": [["Tomara que *faça* sol amanhã.", "Ojalá haga sol mañana."],
   ["*Embora* *esteja* cansada, ela vai sair.", "Aunque está cansada, va a salir."],
   ["Acho que ele *vem*.", "Creo que viene."],
   ["Não *faça* barulho!", "¡No haga ruido!"]]},

 {"h": "Gosto do samba, maior, tudo, de que",
  "r": ("Son cuatro cosas para revisar. *Gostar* lleva siempre *de*: *gosto **de** samba*. «Más "
    "grande» se dice *maior*. «Todo», cuando va solo, es *tudo*: *comi tudo*, me comí todo."),
  "p": [("La cuarta es la palabra que pide el verbo. *Falar*, cuando es «hablar de algo», pide "
     "*de*. Por eso «el bar del que te hablé» es *o bar **de que** te falei*, con ese *de* "
     "adelante.")],
  "ex": [["Gosto *do* samba e *da* bossa nova.", "Me gustan el samba y la bossa nova."],
   ["O Rio é *maior* do que Niterói.", "Río es más grande que Niterói."],
   ["O bar *de que* te falei fica na Lapa.", "El bar del que te hablé queda en Lapa."],
   ["Comi *tudo*.", "Me comí todo."]],
  "warn": ("Estos son los errores que más se repiten. En lugar de «me gosta» va *gosto de*. En "
    "lugar de «mais grande» va *maior*. En lugar de «todo» solo va *tudo*. Y «lo que» es *o "
    "que*.")},

 {"h": "Lavável, taxista, padeiro, facilmente",
  "q": [{"prompt": "«Confiable»",
    "answer": "confiável",
    "options": ["confiável", "confiante", "confiança"],
    "why": "«-ble» es *-vel*, *confiável*; *confiante* es el que confía, y *confiança*, la confianza."},
   {"prompt": "«El panadero»",
    "answer": "o padeiro",
    "options": ["o padeiro", "a padaria", "o pandeiro"],
    "why": "El oficio va con *-eiro*, *padeiro*; *padaria* es el negocio, y *pandeiro*, el instrumento."},
   {"prompt": "«Fácilmente»",
    "answer": "facilmente",
    "options": ["facilmente", "facilidade", "fácil"],
    "why": "El adverbio suma *-mente* y pierde la tilde, *facilmente*; *facilidade* es el sustantivo."}],
  "r": ("Cuatro finales para reconocer y armar palabras. *-vel* es «-ble», *lavável*. *-ista* y "
   "*-eiro* son oficios, *taxista*, *padeiro*. *-mente* es igual, pero sin la tilde: "
   "*fácil*, *facilmente*."),
  "table": {"head": ["Español", "Portugués", "Ojo"],
   "rows": [["-ble: posible, confiable", "-vel: possível, confiável", "tilde antes de -vel; plural -veis"],
    ["-ista: taxista, dentista", "-ista: taxista, dentista", "igual en femenino: a taxista"],
    ["-ero / -era: panadero, cocinera", "-eiro / -eira: padeiro, cozinheira", "con i: -eiro"],
    ["-mente: rápidamente", "-mente: rapidamente", "sin la tilde de la base"]]},
  "ex": [["Esse tecido é *lavável*.", "Esta tela es lavable."],
   ["O *taxista* conhecia um atalho.", "El taxista conocía un atajo."],
   ["A *cozinheira* fez uma moqueca.", "La cocinera hizo una moqueca."],
   ["Ele resolveu tudo *facilmente*.", "Resolvió todo fácilmente."]]},
]},

}
