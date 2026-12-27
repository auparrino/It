# -*- coding: utf-8 -*-
"""Estação 1 — Primeiros Passos (semanas 1-13, A1 → A2)."""

LESSONS = {

1: {
"intro": ("Leído, el portugués parece castellano. Oído, no tanto: hay vocales que salen por la "
   "nariz y letras que suenan distinto. Esta semana aprendés a reconocer esos sonidos, a "
   "saludar y a decir quién sos y de dónde."),
"parts": [
 {"h": "Oi, tudo bem? Saludar y deletrear", "blocks": [0, 1, 2]},
 {"h": "Los sonidos que el español no tiene", "blocks": [3, 4, 5, 6, 8]},
 {"h": "Tus primeros verbos: ser, estar y ter", "blocks": [7]},
],
"blocks": [
 {"h": "Oi, tudo bem?",
  "q": [{"prompt": "Te presentan a alguien en un boteco de Botafogo. ¿Qué decís?",
    "answer": "Muito prazer!",
    "options": ["Muito prazer!", "Muita prazer!", "Muitos prazer!"],
    "why": "*Muito* sirve para «muy» y para «mucho», y *prazer* es masculino singular: *muito prazer*."}],
  "r": ("«Hola» es *oi*. Casi siempre viene seguido de *tudo bem?*, que es «¿todo bien?». Se "
    "contesta con las mismas palabras, *tudo bem*, o con *tudo ótimo*, que es «todo bárbaro»."),
  "p": [("Para decir tu nombre tenés dos maneras. *Eu me chamo Ana* es «me llamo Ana» y *meu nome "
     "é Ana*, «mi nombre es Ana». Cuando te presentan a alguien se dice *muito prazer*, mucho "
     "gusto."),
    ("El otro saludo cambia con la hora. A la mañana se dice *bom dia*, a la tarde, *boa "
     "tarde*, y a la noche, *boa noite*. Para irte alcanza con *tchau*, que se dice como "
     "nuestro «chau».")],
  "ex": [["*Oi*, tudo bem? — Tudo, e você?", "Hola, ¿todo bien? — Todo bien, ¿y vos?"],
   ["*Bom dia! Boa tarde! Boa noite!*", "¡Buen día! ¡Buenas tardes! ¡Buenas noches!"],
   ["*Eu me chamo* Martín. *Muito prazer!*", "Me llamo Martín. ¡Mucho gusto!"],
   ["Sou de Rosario. E *você*?", "Soy de Rosario. ¿Y vos?"],
   ["*Tchau*, até logo!", "¡Chau, hasta luego!"]],
  "warn": "*Dia* es masculino, como en castellano, y por eso es *bom dia* y no *boa dia*.",
  "tip": ("En Río vas a escuchar *e aí?* (¿qué onda?) y *beleza?* (¿todo joya?). Se contesta "
   "*beleza!* o *tranquilo!*.")},

 {"h": "Você: cómo se dice «vos»",
  "r": ("En casi todo Brasil, «vos» se dice *você*. Lleva el verbo de «él» o «ella»: *você é "
   "argentino?*, ¿sos argentino? Es como si dijeras «usted es», pero sin la distancia."),
  "p": ["*Vocês* es «ustedes»: *vocês são de onde?*, ¿de dónde son?",
   ("Para una persona mayor, o en una situación formal, va *o senhor* o *a senhora*, también "
    "con el verbo de «él».")],
  "table": {"head": ["Pronombre", "Se usa", "ser"],
   "rows": [["você", "trato normal (todo Brasil)", "você é"],
    ["tu", "Sur, Norte y Nordeste; en Río, coloquial", "tu és (en el habla: tu é)"],
    ["o senhor / a senhora", "respeto, gente mayor, trabajo", "o senhor é"],
    ["vocês", "ustedes, siempre", "vocês são"]]},
  "ex": [["*Você* é argentino?", "¿Vos sos argentino?"],
   ["*O senhor* é o professor?", "¿Usted es el profesor?"],
   ["*Vocês* são de onde?", "¿Ustedes de dónde son?"],
   ["*Tu* é carioca? (habla de Río)", "¿Vos sos carioca?"]],
  "warn": "*Você és* mezcla dos cosas. *És* va solo con *tu*, y con *você* siempre es *é*.",
  "more": [("El *tu* conjugado (*tu és, tu tens*) se oye sobre todo en el Sur y en partes del Norte y"
    " del Nordeste. En Río aparece mucho el *tu* con el verbo de *você* (*tu vai?*): es "
    "coloquial. En este curso practicás con *você*, que sirve en todas partes.")]},

 {"h": "El alfabeto: deletrear tu nombre",
  "q": [{"prompt": "¿Cómo se llama la letra H en portugués?",
    "answer": "agá",
    "options": ["agá", "jota", "cá"],
    "why": "La H se llama *agá*; *jota* es la J y *cá*, la K."}],
  "r": ("Las letras son casi las nuestras. Falta la *ñ*, que se escribe *nh*, y para el sonido de"
   " la vieja «ll» hay otra pareja, *lh*."),
  "p": [("Al deletrear cuidado con cuatro nombres: la *e* se dice *é*, la *g* se dice *gê*, la *h*"
    " es *agá* y la *x*, *xis*."),
   "Si no entendés un nombre, preguntá *como se escreve?*, ¿cómo se escribe?"],
  "table": {"head": ["Letra", "Nombre", "Letra", "Nombre"],
   "rows": [["A", "a", "N", "ene"],
    ["B", "bê", "O", "ó"],
    ["C", "cê", "P", "pê"],
    ["D", "dê", "Q", "quê"],
    ["E", "é", "R", "erre"],
    ["F", "efe", "S", "esse"],
    ["G", "gê", "T", "tê"],
    ["H", "agá", "U", "u"],
    ["I", "i", "V", "vê"],
    ["J", "jota", "W", "dáblio"],
    ["K", "cá", "X", "xis"],
    ["L", "ele", "Y", "ípsilon"],
    ["M", "eme", "Z", "zê"]]},
  "ex": [["Como se escreve? — *Erre, a, efe, a*.", "¿Cómo se escribe? — R, A, F, A."],
   ["*Sofía*: i com *acento agudo*", "Sofía: i con tilde (acento agudo)"],
   ["*Ç*: cê-cedilha", "la c con cedilla (cabeça)"]]},

 {"h": "Avó, avô: la e y la o de dos maneras",
  "r": ("La *e* y la *o* se pueden decir con la boca más abierta o más cerrada, y a veces eso "
   "cambia la palabra: *avó*, abierta, es la abuela; *avô*, cerrada, el abuelo."),
  "p": [("Cuando llevan tilde, la tilde te lo dice. La de siempre, *é* y *ó*, abre la boca; el "
    "sombrerito, *ê* y *ô*, la cierra."),
   ("Al final de una palabra y sin fuerza, se achican: la *e* suena casi «i» y la *o*, casi "
    "«u». *Leite* se oye «léichi».")],
  "table": {"head": ["Abierta", "Cerrada", "Diferencia"],
   "rows": [["avó (abuela)", "avô (abuelo)", "ó / ô"],
    ["pé, café", "você, português", "é / ê"],
    ["nó, pó", "ovo, bolo", "ó / ô"]]},
  "ex": [["a *avó* / o *avô*", "la abuela / el abuelo"],
   ["Ela *é* de Recife *e* ele *é* de Belém.", "Ella es de Recife y él es de Belém."],
   ["*café*, *pé*", "é abierta, como en «perro»"],
   ["*você*, *três*", "ê cerrada, casi una «e» corta"]],
  "warn": ("*É* con tilde es «es», y *e* sin tilde es «y». La primera se dice bien abierta; la "
   "segunda suena «i»."),
  "more": [("El acento agudo (´) marca vocal abierta; el circunflejo (^), cerrada: *avó / avô*, *pé /"
    " você*. Las *e* y *o* finales sin acento se reducen en Brasil: *leite* suena casi "
    "«léichi», *carro* casi «cáhu».")]},

 {"h": "Pão, bom: por la nariz",
  "q": [{"prompt": "¿Cómo se escribe «pan» en portugués?",
    "answer": "pão",
    "options": ["pão", "pau", "pães"],
    "why": "«Pan» es *pão*, con *ão* por la nariz; *pau*, sin nasal, es un palo."},
   {"prompt": "¿Cómo se escribe «madre» en portugués?",
    "answer": "mãe",
    "options": ["mãe", "mão", "má"],
    "why": "*Mãe*, con *ãe* por la nariz, es madre; *mão* es la mano, y *má*, mala."},
   {"prompt": "¿Cuál tiene una vocal nasal?",
    "answer": "bom",
    "options": ["bom", "bola", "boa"],
    "why": "La *m* final no se pronuncia: hace que la *o* de *bom* salga por la nariz."}],
  "r": ("Algunas vocales salen por la nariz. Pasa cuando llevan esta tilde, *ã* y *õ*, como en "
   "*pão* (pan), y cuando después viene *m* o *n*, como en *bom* (bueno)."),
  "p": [("Para que te salga, empezá a decir «pan» y no llegues a apoyar la lengua en la *n*. "
    "Quedate en la vocal: ese es el sonido."),
   "Una *-m* al final no se pronuncia como *m*. Solo avisa que la vocal de antes va por la nariz."],
  "ex": [["*mão*, *pão*, *não*", "mano, pan, no: «ão» por la nariz"],
   ["*bom*, *sim*, *um*", "bueno, sí, un: la m final no suena como m"],
   ["*mãe*", "madre: «ãe» nasal"],
   ["*lições*, *põe*", "«õe» nasal"],
   ["*tem*, *também*", "suena «téin», «tambéin»"]],
  "warn": "En *sim* y en *bom* los labios quedan abiertos. Si los cerrás, estás diciendo una *m* que no va."},

 {"h": "nh, lh, ç: tres letras nuevas",
  "q": [{"prompt": "¿Cómo se escribe «España» en portugués?",
    "answer": "Espanha",
    "options": ["Espanha", "España", "Espania"],
    "why": "El sonido de la ñ se escribe *nh*: *Espanha*."}],
  "r": ("*Nh* es nuestra «ñ»: *vinho* se dice «viño». *Ç* suena como una «s»: *cabeça*, «cabesa»."
   " *Lh* es parecida a «li» dicha de un golpe: *filho* suena casi «filio»."),
  "p": ["Muchas palabras nuestras en «-ción» terminan acá en *-ção*: *canção*, canción; *nação*, nación."],
  "ex": [["*vinho*, *amanhã*", "vino, mañana: nh = ñ"],
   ["*trabalho*, *mulher*", "trabajo, mujer: lh"],
   ["*cabeça*, *açaí*", "cabeza, asaí: ç = s"],
   ["*nação*, *canção*", "nación, canción: -ción → -ção"]],
  "warn": "*Lh* no suena como nuestra «ll» rioplatense. *Trabalho* no es «trabasho»."},

 {"h": "Tia, dia, Brasil, Rio: cómo suenan",
  "r": ("Tres letras suenan muy distinto de lo que se ve. *Ti* se dice «chi»: *tia* suena «chía»."
   " *Di* suena parecido a «yi»: *dia*. Y la *l* al final suena «u»: *Brasil* es «brasiu»."),
  "p": [("La *r* al principio de la palabra, y la *rr*, suenan como una «j» suave: *Rio* es casi "
    "«jíu», y *carro*, «cájo»."),
   "La *s* entre dos vocales zumba como una abeja: *casa*, *mesa*."],
  "table": {"head": ["Se escribe", "Suena", "Ejemplo"],
   "rows": [["ti, te final", "chi", "tia, leite"],
    ["di, de final", "yi (dj)", "dia, cidade"],
    ["-l final", "u", "Brasil («brasiu»), sal"],
    ["r inicial, rr", "j suave aspirada", "Rio, carro"],
    ["s entre vocales", "z", "casa, mesa"],
    ["v", "v (labio y dientes)", "você, vinho"]]},
  "ex": [["*tia*, *noite*", "«chia», «nóichi»"],
   ["*dia*, *tarde*", "«yía», «tárdji»"],
   ["*Brasil*, *legal*", "«brasiu», «legau»"],
   ["*Rio*, *carro*", "«jío», «cáju»"]],
  "warn": ("La *v* y la *b* son dos sonidos distintos. Para la *v*, apoyá los dientes de arriba en "
   "el labio: *vinho*, *você*."),
  "more": [("El carioca, además, dice la *s* final como «sh»: *mais* suena «maish», *os meninos* «ush"
    " menínush». Es el famoso chiado de Río. En São Paulo la *s* final es como la tuya; las "
    "dos formas son correctas.")]},

 {"h": "Sou, estou, tenho",
  "q": [{"prompt": "«Tengo hambre.»",
    "answer": "Estou com fome.",
    "options": ["Estou com fome.", "Sou fome.", "Sou com fome."],
    "why": "El hambre, la sed o el frío se «está con»: *estou com fome*; *sou* es para lo que uno es."},
   {"prompt": "«¿Vos sos de Córdoba?»",
    "answer": "Você é de Córdoba?",
    "options": ["Você é de Córdoba?", "Você és de Córdoba?", "Você está de Córdoba?"],
    "why": "*Você* lleva el verbo de *ele*, *você é*, y el origen va con *ser*, no con *estar*."},
   {"prompt": "«¿Dónde queda el hotel?»",
    "answer": "Onde fica o hotel?",
    "options": ["Onde fica o hotel?", "Onde queda o hotel?", "Onde tem o hotel?"],
    "why": "Un lugar fijo se ubica con *ficar*: *onde fica o hotel?*; *queda* en portugués es una caída."}],
  "r": ("«Soy» y «estoy» se reparten casi igual que en castellano: *sou argentina* es «soy "
    "argentina» y *estou cansada*, «estoy cansada». «Tengo» se dice *tenho*: *tenho um "
    "irmão*, tengo un hermano. Los tres verbos son *ser*, *estar* y *ter*."),
  "p": [("Para decir dónde queda un lugar se usa otro verbo, *ficar*: *onde fica o hotel?*, "
     "¿dónde queda el hotel? Para decir dónde está una persona va *estar*: *a Bia está em "
     "casa*, Bia está en casa."),
    "Para decir que no, poné *não* antes del verbo: *não sou carioca*, no soy de Río."],
  "table": {"head": ["Persona", "ser", "estar", "ter"],
   "rows": [["eu (yo)", "sou", "estou", "tenho"],
    ["tu (vos, tú)", "és", "estás", "tens"],
    ["ele / ela / você (él / ella / vos)", "é", "está", "tem"],
    ["nós (nosotros)", "somos", "estamos", "temos"],
    ["eles / elas / vocês (ellos / ellas / ustedes)", "são", "estão", "têm"]]},
  "ex": [["*Sou* argentina, de Mendoza.", "Soy argentina, de Mendoza."],
   ["*Tenho* um irmão. Eles *têm* filhos.", "Tengo un hermano. Ellos tienen hijos."],
   ["*Estou com* fome e *com* sede.", "Tengo hambre y sed."],
   ["O apartamento *fica* em Botafogo; eu *estou* em Copacabana.", "El departamento queda en Botafogo; yo estoy en Copacabana."],
   ["*Não* sou carioca: sou argentino.",
    "No soy carioca: soy argentino (la negación, não, va antes del verbo)."]],
  "warn": ("Nosotros «tenemos» hambre, sed o frío. En portugués uno «está con» hambre, sed o frío: "
    "*estou com fome*, tengo hambre; *estou com frio*, tengo frío."),
  "more": [("Con *estar com* van también *sede* (sed), *calor*, *sono* (sueño), *pressa* (apuro), "
    "*medo* (miedo) y *saudade*, que es extrañar. La edad va con *ter*, como en castellano: "
    "*tenho vinte anos*."),
   ("Al escribir, *ele tem* va sin tilde y *eles têm*, con sombrerito. Suenan casi igual. Y "
    "una fiesta o una reunión van con *ser*: *a festa é em Botafogo*.")]},

 {"h": "Mismas letras, otro acento",
  "q": [{"prompt": "«Estoy aquí.»",
    "answer": "Estou aqui.",
    "options": ["Estou aqui.", "Estou aquí.", "Estou ali."],
    "why": "*Aqui* va sin tilde: las palabras terminadas en *i* ya cargan la voz al final."},
   {"prompt": "«La policía» en portugués:",
    "answer": "a polícia",
    "options": ["a polícia", "a policía", "a policia"],
    "why": "La voz carga en la *í*, po-LÍ-cia, y la tilde va ahí; el castellano dice po-li-CÍ-a."},
   {"prompt": "¿Dónde cae el acento en «academia»?",
    "answer": "a-ca-de-MI-a",
    "options": ["a-ca-de-MI-a", "a-ca-DE-mia", "A-ca-de-mia"],
    "why": "Termina en *-ia* sin tilde, y entonces la voz carga en la *i*: a-ca-de-MI-a."}],
  "r": ("Hay palabras que se escriben igual que en castellano, pero la fuerza cae en otra sílaba."
   " «Alergia» es *aler**gi**a*, con la fuerza en la *i*; «policía», al revés, es "
   "*po**lí**cia*."),
  "p": ["Importa más de lo que parece: con la fuerza corrida, a veces no te entienden.",
   ("Leé la tilde como en castellano, marca dónde va la fuerza. Las palabras en *-ia* sin "
    "tilde la llevan en la *i*: *academia* suena como «María».")],
  "table": {"head": ["Portugués", "Suena", "Español"],
   "rows": [["academia, alergia, anemia", "a-ca-de-MI-a, a-ler-GI-a, a-ne-MI-a", "a-ca-DE-mia, a-LER-gia, a-NE-mia"],
    ["polícia", "po-LÍ-cia", "po-li-CÍ-a"],
    ["nível", "NÍ-vel", "ni-VEL"],
    ["cérebro", "CÉ-re-bro", "ce-RE-bro"],
    ["limite", "li-MI-te", "LÍ-mi-te"],
    ["oxigênio", "o-xi-GÊ-nio", "o-XÍ-ge-no"]]},
  "ex": [["Vou à *academia* (= gimnasio).", "a-ca-de-MI-a, como «María»"],
   ["Tenho *alergia* a camarão.", "a-ler-GI-a"],
   ["A *polícia* está aqui.", "po-LÍ-cia: la tilde marca dónde cae"],
   ["O *nível* é alto.", "NÍ-vel, no «ni-VEL»"]],
  "warn": ("Cuando la fuerza va en una *-i* o una *-u* del final, casi nunca hace falta tilde: "
    "*aqui*, *Peru*. Sí la lleva cuando esa *i* o esa *u* suena separada de la vocal de "
    "antes: *açaí*, *baú*.")},
]},

2: {
"intro": ("El plural se hace con *-s*, como en castellano, y casi siempre sale solo. Esta semana "
   "ves los pocos finales que cambian, como *pão*, *pães*, y las palabras que tienen otro "
   "género: la leche es *o leite*."),
"parts": [
 {"h": "Plurales: -s, -ns, -ões, -is", "blocks": [0, 1, 2]},
 {"h": "Género: las trampas", "blocks": [3, 4, 5]},
 {"h": "Decir qué hay: tem y há", "blocks": [6]},
],
"blocks": [
 {"h": "El plural básico: -s y -ns",
  "q": [{"prompt": "Plural de «o homem»",
    "answer": "os homens",
    "options": ["os homens", "os homem", "as homens"],
    "why": "La *-m* final pasa a *-ns*, *homem → homens*, y el artículo también va en plural."},
   {"prompt": "Plural de «a viagem»",
    "answer": "as viagens",
    "options": ["as viagens", "as viagem", "os viagens"],
    "why": "La *-m* final pasa a *-ns*, *viagem → viagens*, y el artículo también va en plural."},
   {"prompt": "Plural de «o livro»",
    "answer": "os livros",
    "options": ["os livros", "os livro", "as livros"],
    "why": "Terminada en vocal, suma *-s*, y el artículo también va en plural: *os livros*."}],
  "r": ("Si la palabra termina en vocal, agregá una *-s*, como en castellano: *livro*, *livros*; "
   "*praia*, *praias*."),
  "p": [("Si termina en *-m*, la *m* se cambia por *n* antes de la *s*: *homem*, *homens* "
    "(hombres); *viagem*, *viagens* (viajes).")],
  "ex": [["o livr*o* → os livr*os*", "el libro → los libros"],
   ["a praia → as praia*s*", "la playa → las playas"],
   ["o home*m* → os home*ns*", "el hombre → los hombres"],
   ["a viage*m* → as viage*ns*", "el viaje → los viajes"],
   ["o bo*m* → os bo*ns*", "el bueno → los buenos"]],
  "warn": "El cambio es solo al escribir. *Homem* y *homens* llevan la misma vocal por la nariz.",
  "more": [("Al contar, *um* y *dois* tienen femenino: *um quarto, uma sala*; *dois irmãos, duas "
    "irmãs*; *dois quartos, duas cadeiras*. Del tres al veinte no cambian: *três janelas*, "
    "*quatro livros*. Los números completos llegan en la semana 7.")]},

 {"h": "Los plurales de -ão",
  "q": [{"prompt": "¿Cuál hace el plural en -ões?",
    "answer": "a estação",
    "options": ["a estação", "o pão", "o irmão"],
    "why": ("Pista: «estaciones» termina en *-ones*, y entonces va *-ões*. *Pão* hace *pães* y "
     "*irmão*, *irmãos*.")},
   {"prompt": "Plural de «o pão»:",
    "answer": "os pães",
    "options": ["os pães", "os pões", "os pais"],
    "why": "Pista: «panes» termina en *-anes*, y entonces va *-ães*: *pães*."}],
  "r": ("Las palabras en *-ão* tienen tres plurales posibles, y el castellano casi siempre te "
    "dice cuál. «Estaciones» termina en «-ones»: *estação*, *estações*."),
  "p": ["«Panes» termina en «-anes»: *pão*, *pães*. «Manos» termina en «-anos»: *mão*, *mãos*.",
   "Si no hay una palabra castellana que te ayude, probá con *-ões*, que es la más común."],
  "table": {"head": ["Plural", "Ejemplos", "Pista del español"],
   "rows": [["-ões (la mayoría)", "limão → limões, estação → estações", "-ones: limones, estaciones"],
    ["-ães", "pão → pães, alemão → alemães, cão → cães", "-anes: panes, alemanes, canes"],
    ["-ãos", "mão → mãos, irmão → irmãos, cidadão → cidadãos", "-anos: manos, hermanos, ciudadanos"]]},
  "ex": [["a estaç*ão* → as estaç*ões*", "la estación → las estaciones"],
   ["o p*ão* → os p*ães*", "el pan → los panes"],
   ["a m*ão* → as m*ãos*", "la mano → las manos"],
   ["o irm*ão* → os irm*ãos*", "el hermano → los hermanos"]]},

 {"h": "Animais, flores: plurales en -l, -r, -z",
  "r": ("Las que terminan en *-l* pierden la *l* y ponen *-is*: *animal*, *animais*; *jornal*, "
    "*jornais* (diarios). Las que terminan en *-r* o en *-z* agregan *-es*, como en "
    "castellano: *flor*, *flores*; *mar*, *mares*; *luz*, *luzes*."),
  "p": [("Con *-el* y con *-ol*, si la fuerza cae ahí, aparece además una tilde: *papel*, "
     "*papéis*; *lençol*, *lençóis* (sábanas). Con *-il*, si la fuerza cae ahí, alcanza con "
     "cambiar la *l* por una *s*: *barril*, *barris*."),
    ("Con *-s*, fijate dónde cae la fuerza. Si cae al final, hacen lo mismo que *flor*: "
     "*mês*, *meses*. Si cae antes, no cambia nada: *o ônibus*, *os ônibus* (colectivos).")],
  "table": {"head": ["Termina en", "Plural", "Ejemplo"],
   "rows": [["-al, -ul", "-ais, -uis", "jornal → jornais, azul → azuis"],
    ["-el, -ol, con la fuerza ahí", "-éis, -óis", "papel → papéis, lençol → lençóis (sin la fuerza: nível → níveis)"],
    ["-il, con la fuerza ahí", "-is", "barril → barris"],
    ["-r, -z", "-es", "mulher → mulheres, luz → luzes"],
    ["-s, con la fuerza ahí", "-es", "mês → meses, país → países"],
    ["-s, sin la fuerza", "no cambia", "o lápis → os lápis, o ônibus → os ônibus"]]},
  "ex": [["o anima*l* → os anima*is*", "el animal → los animales"],
   ["o pape*l* → os pap*éis*", "el papel → los papeles"],
   ["a flo*r* → as flo*res*", "la flor → las flores"],
   ["o ônibu*s* → os ônibu*s*", "el colectivo → los colectivos"]],
  "warn": ("*Animales* y *papeles* te van a salir solos, porque así son en castellano. En portugués "
   "esa *l* no sobrevive en el plural.")},

 {"h": "Masculino y femenino: lo general",
  "q": [{"prompt": "¿Cuál está bien? «la ciudad»",
    "answer": "a cidade",
    "options": ["a cidade", "o cidade", "as cidade"],
    "why": "Las que terminan en *-dade* son femeninas, como las de «-dad»: *a cidade*."},
   {"prompt": "¿Cuál está bien? «el problema»",
    "answer": "o problema",
    "options": ["o problema", "a problema", "os problema"],
    "why": "*Problema* es masculino aunque termine en *-a*, igual que en castellano."},
   {"prompt": "¿Cuál está bien? «la foto»",
    "answer": "a foto",
    "options": ["a foto", "o foto", "as foto"],
    "why": "*Foto* es la forma corta de *fotografia*, femenina: *a foto*."}],
  "r": ("Las palabras en *-o* suelen ser masculinas y las que terminan en *-a*, femeninas, como "
   "en castellano. Las nuestras en «-dad» son *-dade* y también son femeninas: *a cidade*."),
  "p": ["Las excepciones conocidas también coinciden: *o dia*, *o mapa*, *o problema*, *a foto*."],
  "ex": [["*o* amigo / *a* amiga", "el amigo / la amiga"],
   ["*a* cidade, *a* verdade", "la ciudad, la verdad"],
   ["*o* dia, *o* mapa, *o* problema", "masculinos en -a, como en español"],
   ["*a* tribo, *a* foto", "femeninos en -o"]],
  "tip": ("Aprendé cada palabra con su artículo, *o leite*, *a viagem*. En la pantalla que sigue "
   "vas a ver por qué.")},

 {"h": "Géneros que no coinciden",
  "q": [{"prompt": "¿Cuál está bien? «la leche»",
    "answer": "o leite",
    "options": ["o leite", "a leite", "os leite"],
    "why": "*Leite* es masculino en portugués: *o leite*, al revés que «la leche»."},
   {"prompt": "¿Cuál está bien? «el árbol»",
    "answer": "a árvore",
    "options": ["a árvore", "o árvore", "as árvore"],
    "why": "*Árvore* es femenina en portugués: *a árvore*, al revés que «el árbol»."}],
  "r": ("Varias palabras de todos los días tienen el género al revés que en castellano. La leche "
   "es *o leite*, el árbol es *a árvore*, el color es *a cor*."),
  "p": [("No hay una regla que lo avise. Son pocas y muy usadas, así que conviene aprenderlas de "
    "memoria con el artículo. Si no, son las que más puntos te hacen perder.")],
  "table": {"head": ["Portugués", "Español"],
   "rows": [["o leite, o sangue, o sal, o mel", "la leche, la sangre, la sal, la miel"],
    ["o nariz, o paradoxo", "la nariz, la paradoja"],
    ["o costume, o legume, o cume", "la costumbre, la legumbre, la cumbre"],
    ["a árvore, a ponte, a dor, a cor", "el árbol, el puente, el dolor, el color"],
    ["a origem, a viagem, a garagem", "el origen, el viaje, el garaje"]]},
  "ex": [["*o* leite gelado", "la leche fría"],
   ["*o* sangue", "la sangre"],
   ["*a* ponte Rio-Niterói", "el puente Río-Niterói"],
   ["*uma* dor forte", "un dolor fuerte"],
   ["*a* cor verde", "el color verde"]],
  "warn": ("También cambia lo que las acompaña: *o leite está frio*, la leche está fría; *uma dor "
   "forte*, un dolor fuerte.")},

 {"h": "A viagem: las palabras en -agem",
  "r": ("Nuestras palabras en «-aje» terminan en *-agem*, y ahí son femeninas: el viaje es *a "
   "viagem*; el mensaje, *a mensagem*; el paisaje, *a paisagem*."),
  "p": ["Es una regla que casi no falla, así que podés aplicarla a palabras nuevas."],
  "ex": [["*a* viag*em*", "el viaje"],
   ["*a* mensag*em*", "el mensaje"],
   ["*uma* paisag*em* linda", "un paisaje lindo"],
   ["*as* viag*ens*", "los viajes: plural en -ns"]],
  "warn": ("*O viagem* es uno de los errores que más se nos escuchan en Brasil, porque «el viaje» "
   "sale sin pensar.")},

 {"h": "Tem: decir qué hay",
  "q": [{"prompt": "«Hay un boteco ahí» (como se dice en Brasil):",
    "answer": "Tem um boteco ali.",
    "options": ["Tem um boteco ali.", "Têm um boteco ali.", "Está um boteco ali."],
    "why": "«Hay», en Brasil, es *tem*, siempre en singular; *têm* es «ellos tienen»."}],
  "r": ("«Hay» se dice *tem*, que es también «tiene»: *tem um bar ali*, hay un bar ahí. No cambia"
   " aunque sean muchas cosas: *tem dois hotéis*."),
  "p": ["Al escribir algo más formal se usa *há*, que tampoco cambia: *há hotéis bons aqui*."],
  "ex": [["*Tem* um boteco ali.", "Hay un bar ahí."],
   ["*Tem* açaí?", "¿Hay asaí?"],
   ["*Há* hotéis bons aqui.", "Hay hoteles buenos acá (escrito)."],
   ["Não *tem* problema.", "No hay problema."]],
  "warn": "*Têm*, con sombrerito, es «ellos tienen». Para decir que hay, *tem* sin nada."},
]},

3: {
"intro": ("«El», «la», «los», «las» son *o, a, os, as*. Son tan cortas que se pegan a la palabra de"
   " adelante: *em* y *a* dan *na*, «en la». Pasa en casi todas las frases, así que conviene"
   " acostumbrarse ahora."),
"parts": [
 {"h": "Artículos: o, a, um, uma", "blocks": [0, 1]},
 {"h": "Contracciones: no, do, ao, pelo", "blocks": [2, 3, 4]},
 {"h": "Artículo con nombres y dónde está cada cosa", "blocks": [5, 6]},
],
"blocks": [
 {"h": "O, a, os, as: el, la, los, las",
  "q": [{"prompt": "«las playas de Río»",
    "answer": "as praias do Rio",
    "options": ["as praias do Rio", "a praias do Rio", "os praias do Rio"],
    "why": "*Praias* es femenino plural, y su artículo es *as*; *os* es para los masculinos."}],
  "r": "«El» es *o* y «la» es *a*: *o hotel*, *a praia*. En plural, *os* y *as*: *os amigos*, *as ruas*.",
  "p": ["Son una sola letra y se oyen poco, pero van en los mismos lugares que en castellano."],
  "ex": [["*o* calçadão", "la rambla de la playa"],
   ["*a* praia de Ipanema", "la playa de Ipanema"],
   ["*os* cariocas", "los cariocas"],
   ["*as* ruas da Lapa", "las calles de Lapa"]],
  "warn": ("No confundas esa *a* con nuestra «a» de «veo **a** Bia». En *conheço a Bia* es el "
   "artículo, «la Bia». Con un varón se ve claro: *conheço o João*."),
  "more": [("Por eso *Conheço a Bia* no lleva la «a» que ponemos en «conozco a Bia»: esa *a* es "
     "«la», el artículo de *Bia*. Con un varón se ve claro: *conheço o João*, nunca «conheço "
     "ao João». "),
    (" Casi todos los países llevan artículo: *o Brasil*, *a Argentina*, *os Estados Unidos* "
     "(*do Brasil*, *na Argentina*). Sin artículo: *Portugal*, *Angola*, *Cuba*. También "
     "algunos estados (*a Bahia*, *o Ceará*) y ciudades (*o Rio*, *o Porto*). La mayoría de "
     "las ciudades no lo lleva: *São Paulo*, *Lisboa*.")]},

 {"h": "Um, uma: un, una",
  "r": ("«Un» es *um* y «una» es *uma*: *um hotel*, *uma praia*. «Unos» y «unas» son *uns* y "
   "*umas*: *uns amigos*."),
  "p": ["*Um* se dice por la nariz, sin cerrar los labios."],
  "ex": [["*um* mate de galão", "un mate de bidón (el de la playa)"],
   ["*uma* água de coco", "un agua de coco"],
   ["*uns* amigos de Niterói", "unos amigos de Niterói"],
   ["*umas* fotos do Cristo", "unas fotos del Cristo"]]},

 {"h": "No, na: en el, en la",
  "q": [{"prompt": "«Estoy en la playa.»",
    "answer": "Estou na praia.",
    "options": ["Estou na praia.", "Estou no praia.", "Estou da praia."],
    "why": "*Em + a* se funde siempre: *na praia*; *no* es para los masculinos."}],
  "r": ("«En» es *em*, pero nunca queda sola delante de «el» o «la»: se juntan en una palabra. "
   "*Em* y *o* dan *no*, en el; *em* y *a* dan *na*, en la. *Estou na praia*, estoy en la "
   "playa."),
  "p": [("Es lo que hacemos nosotros con «del» y «al», pero en portugués pasa mucho más. En "
    "plural, *nos* y *nas*."),
   ("Con «un» y «una» también se puede: *num bar*, *numa praia*. Ahí no es obligatorio, *em "
    "um bar* está bien.")],
  "table": {"head": ["", "Forma", "Significa", "Ejemplo"],
   "rows": [["em + o", "no", "en el", "Estou *no* hotel."],
    ["em + a", "na", "en la", "Ela está *na* praia."],
    ["em + os", "nos", "en los", "*nos* bares da Lapa"],
    ["em + as", "nas", "en las", "*nas* ruas do Centro"],
    ["em + um", "num", "en un", "*num* prédio antigo"],
    ["em + uma", "numa", "en una", "*numa* praia linda"],
    ["em + uns / umas", "nuns, numas", "en unos, en unas", "*nuns* dias; *numas* fotos"]]},
  "ex": [["Estou *no* Rio.", "Estoy en Río."],
   ["Ela está *na* praia.", "Ella está en la playa."],
   ["*Nos* fins de semana tem feira.", "Los fines de semana hay feria."],
   ["Tem um bar *num* prédio antigo.", "Hay un bar en un edificio viejo."]],
  "warn": ("*No* parece la negación y no lo es. *Estou no hotel* quiere decir que sí estás: «estoy "
   "en el hotel». Para negar va *não*."),
  "more": [("*No* o *num*: *no hotel* es uno que ya se sabe cuál es, o el único (*no centro*); *num "
    "hotel* es uno cualquiera, o uno que se nombra por primera vez. Lo mismo que «en el» y "
    "«en un».")]},

 {"h": "Do, da: del, de la",
  "q": [{"prompt": "Elegí la que va",
    "stem": "a praia ___ Leblon",
    "answer": "do",
    "options": ["do", "da", "dos"],
    "why": "*Leblon* lleva artículo masculino, y *de + o* se funde: *do Leblon*."},
   {"prompt": "Elegí la que va",
    "stem": "a casa ___ Bia",
    "answer": "da",
    "options": ["da", "do", "das"],
    "why": "*Bia* es mujer y lleva artículo: *de + a = da*."},
   {"prompt": "Elegí la que va",
    "stem": "Sou ___ Salvador.",
    "answer": "de",
    "options": ["de", "do", "da"],
    "why": "*Salvador*, como casi todas las ciudades, va sin artículo: *sou de Salvador*."}],
  "r": ("*De* también se junta con el artículo. *De* y *o* dan *do*, del; *de* y *a* dan *da*, de"
   " la: *a casa da Bia*, la casa de Bia."),
  "p": [("Si la palabra no lleva artículo, *de* queda sola: *sou de Rosario*, *suco de limão* "
    "(jugo de limón).")],
  "table": {"head": ["", "Forma", "Significa", "Ejemplo"],
   "rows": [["de + o", "do", "del", "o Cristo *do* Corcovado"],
    ["de + a", "da", "de la", "a casa *da* Bia"],
    ["de + os", "dos", "de los", "a praia *dos* cariocas"],
    ["de + as", "das", "de las", "a rua *das* flores"]]},
  "ex": [["o Cristo *do* Corcovado", "el Cristo del Corcovado"],
   ["a praia *da* Urca", "la playa de la Urca"],
   ["o bondinho *do* Pão de Açúcar", "el teleférico del Pan de Azúcar"],
   ["Sou *de* Salvador.", "Soy de Salvador (ciudad sin artículo)."]],
  "warn": "*Da* no tiene nada que ver con «dar». Es «de la»."},

 {"h": "Ao, à, pelo, pela",
  "q": [{"prompt": "Elegí la que va",
    "stem": "um passeio ___ praia",
    "answer": "à",
    "options": ["à", "ao", "às"],
    "why": "*A* + *a praia*: las dos *a* se juntan en *à*, con acento grave; *ao* es para los masculinos."},
   {"prompt": "Elegí la que va",
    "stem": "uma visita ___ Cristo",
    "answer": "ao",
    "options": ["ao", "à", "aos"],
    "why": "*Cristo* es masculino: *a + o* se funde en *ao*."},
   {"prompt": "«un paseo por las calles de Lapa»",
    "stem": "um passeio ___ ruas da Lapa",
    "answer": "pelas",
    "options": ["pelas", "pela", "pelos"],
    "why": "*Ruas* es femenino plural: *por + as* se funde en *pelas*."}],
  "r": ("«Al» es *ao* y «a la» es *à*, con una tilde para el otro lado: *um passeio à praia*. Esa"
   " tilde avisa que ahí hay dos *a* juntas, la de «a» y la de «la»."),
  "p": [("*Por* también se junta: «por el» es *pelo* y «por la», *pela*. *Um passeio pelas ruas*, "
    "un paseo por las calles.")],
  "table": {"head": ["", "Forma", "Significa", "Ejemplo"],
   "rows": [["a + o", "ao", "al", "uma visita *ao* Cristo"],
    ["a + a", "à", "a la", "um passeio *à* praia"],
    ["a + os", "aos", "a los", "uma visita *aos* amigos"],
    ["a + as", "às", "a las", "uma viagem *às* praias do Sul"],
    ["por + o", "pelo", "por el", "*pelo* calçadão"],
    ["por + a", "pela", "por la", "*pela* manhã"],
    ["por + os", "pelos", "por los", "*pelos* bairros"],
    ["por + as", "pelas", "por las", "*pelas* ruas da Lapa"]]},
  "ex": [["uma visita *ao* Maracanã", "una visita al Maracaná"],
   ["um passeio *à* praia", "un paseo a la playa (a + a = à)"],
   ["um passeio *pelo* calçadão", "un paseo por la rambla"],
   ["*pela* manhã", "por la mañana"]],
  "warn": ("*Por o* y *por a* no existen, ni al hablar ni al escribir. Y la tilde de *à* va para el "
   "otro lado que la de siempre, la de *já* (ya) o *lá* (allá)."),
  "more": [("El acento grave de *à* se llama *crase* y marca la fusión de la preposición *a* con el "
    "artículo *a*. Vas a verla a fondo en la semana 36; por ahora alcanza con *vou à praia*, "
    "*às duas* y *à noite*.")]},

 {"h": "A Bia, a minha casa, o carro dele",
  "q": [{"prompt": "«Juan está en casa.» (como se dice en Río)",
    "answer": "O João está em casa.",
    "options": ["O João está em casa.", "O João está na casa.", "O João é em casa."],
    "why": "En Río el nombre lleva artículo, *o João*, y «en casa», la propia, va sin él: *em casa*."}],
  "r": ("En buena parte de Brasil se dice el artículo delante del nombre: *a Bia*, *o João*. No "
   "suena vulgar, es lo normal. También puede ir delante de «mi»: *a minha casa* o *minha "
   "casa*, las dos están bien."),
  "p": [("Para «de él» y «de ella» se usa *dele* y *dela*, detrás de la cosa: *o carro dele*, el "
    "auto de él; *a casa dela*, la casa de ella.")],
  "table": {"head": ["Significa", "m. sg.", "f. sg.", "m. pl.", "f. pl.", "Ejemplo"],
   "rows": [["mi", "(o) meu", "(a) minha", "(os) meus", "(as) minhas", "*a minha* amiga"],
    ["tu (de você); su (de o senhor)", "(o) seu", "(a) sua", "(os) seus", "(as) suas", "*o seu* nome"],
    ["nuestro", "(o) nosso", "(a) nossa", "(os) nossos", "(as) nossas", "*a nossa* casa"],
    ["de él (va detrás, no cambia)", "o carro dele", "a casa dele", "os livros dele", "as chaves dele", "O carro *dele* está aqui."],
    ["de ella (va detrás, no cambia)", "o carro dela", "a casa dela", "os livros dela", "as chaves dela", "A casa *dela* é em Botafogo."]]},
  "ex": [["*O* Rafa está em casa.", "Rafa está en casa."],
   ["*A* Bia é de Niterói.", "Bia es de Niterói."],
   ["É *a minha* amiga.", "Es mi amiga."],
   ["Estou *na* casa *da* Ana.", "Estoy en la casa de Ana."]],
  "warn": ("*Seu* engaña: parece «su», pero al hablar quiere decir «tu», de *você*. *O seu nome* es "
   "«tu nombre»."),
  "tip": "«En casa», la propia, va sin artículo: *estou em casa*. La de otro lo lleva: *na casa da Ana*.",
  "more": [("El artículo ante nombres propios es opcional y varía por región: en Río, São Paulo y el "
    "Sur es lo normal (*o Pedro*); en partes del Nordeste y en textos formales se omite. Con "
    "posesivos (semana 10) también es opcional en Brasil: *minha casa* y *a minha casa* valen"
    " los dos.")]},

 {"h": "Perto da praia, ao lado do banco",
  "r": ("Las frases para ubicar algo son como las nuestras y terminan en *de*, que se junta con "
   "lo que sigue: *perto **da** praia*, cerca de la playa; *ao lado **do** banco*, al lado "
   "del banco."),
  "p": ["Una sola se aparta: enfrente es *em frente **a***, y se junta como *a*: *em frente ao metrô*."],
  "table": {"head": ["Portugués", "Español", "Ejemplo"],
   "rows": [["perto de / longe de", "cerca de / lejos de", "*perto da* praia, *longe do* Centro"],
    ["ao lado de", "al lado de", "*ao lado do* banco"],
    ["em frente a / de", "enfrente de", "*em frente ao* metrô"],
    ["em cima de / embaixo de", "arriba de / abajo de", "*em cima da* mesa, *embaixo da* cama"],
    ["atrás de / dentro de", "detrás de / dentro de", "*atrás do* hotel, *dentro da* bolsa"]]},
  "ex": [["O hotel está *perto da* praia.", "El hotel está cerca de la playa."],
   ["A padaria é *ao lado do* banco.", "La panadería está al lado del banco."],
   ["O bar está *em frente ao* metrô.", "El bar está enfrente del subte."],
   ["A chave está *em cima da* mesa.", "La llave está arriba de la mesa."],
   ["A escola é *atrás do* hotel.", "La escuela queda detrás del hotel."]],
  "tip": "Al escribir, *em cima* (arriba) va en dos palabras y *embaixo* (abajo), en una."},
]},

4: {
"intro": ("Con esta semana ya podés describir a alguien: de dónde es, cómo es y cómo está hoy. Los "
   "adjetivos funcionan casi como los nuestros. Lo más nuevo es *muito*, que sirve para "
   "«muy» y también para «mucho»."),
"parts": [
 {"h": "Concordancia y plurales del adjetivo", "blocks": [0, 1, 7]},
 {"h": "Nacionalidades y colores", "blocks": [2, 3]},
 {"h": "muito, comparar y describir a alguien", "blocks": [4, 5, 8, 6]},
],
"blocks": [
 {"h": "Alto, alta; alegre, feliz",
  "r": ("Los adjetivos en *-o* cambian como los nuestros: *alto, alta, altos, altas*. Los que "
   "terminan en *-e* o en consonante tienen una sola forma para los dos géneros: *alegre*, "
   "*feliz*."),
  "p": [("Van detrás de lo que describen, igual que en castellano: *um bairro tranquilo*, un "
    "barrio tranquilo."),
   ("Unos pocos en consonante sí hacen femenino, y son los mismos que en castellano: "
    "*espanhol, espanhola*; *trabalhador, trabalhadora*.")],
  "table": {"head": ["", "masc. sing.", "fem. sing.", "masc. pl.", "fem. pl."],
   "rows": [["-o", "alto", "alta", "altos", "altas"],
    ["-e", "alegre", "alegre", "alegres", "alegres"],
    ["consonante", "feliz", "feliz", "felizes", "felizes"]]},
  "ex": [["O Pedro é *alto*; a Bia é *alta*.", "Pedro es alto; Bia es alta."],
   ["As praias são *lindas*.", "Las playas son lindas."],
   ["uma cidade *alegre*", "una ciudad alegre"],
   ["Eles são *felizes*.", "Ellos son felices."]],
  "more": [("Al hacer el plural en consonante se agrega *-es*: *felizes*. *Melhor*, *maior* y *menor*"
    " no cambian entre masculino y femenino.")]},

 {"h": "Azuis, fáceis: el plural de los que terminan en -l",
  "q": [{"prompt": "Plural de «azul»:",
    "answer": "azuis",
    "options": ["azuis", "azulados", "azulões"],
    "why": "La *-l* final pasa a *-is*: *azul → azuis*, como *fácil → fáceis*."}],
  "r": ("Hacen lo mismo que las palabras de la semana 2: pierden la *l* y ponen *-is*. *Azul* da "
   "*azuis*; *legal*, *legais*; *espanhol*, *espanhóis*."),
  "p": ["Los que terminan en *-il* sin fuerza hacen *-eis*: *fácil*, *fáceis*; *difícil*, *difíceis*."],
  "table": {"head": ["Singular", "Plural", "Regla"],
   "rows": [["fácil, difícil", "fáceis, difíceis", "-il sin la fuerza → -eis"],
    ["gentil", "gentis", "-il con la fuerza → -is"],
    ["azul, legal", "azuis, legais", "-ul, -al → -uis, -ais"],
    ["espanhol", "espanhóis", "-ol → -óis"],
    ["alemão", "alemães", "-ão → -ães"]]},
  "ex": [["olhos *azuis*", "ojos azules"],
   ["exercícios *fáceis*", "ejercicios fáciles"],
   ["uns caras *legais*", "unos chabones copados"],
   ["turistas *espanhóis*", "turistas españoles"]]},

 {"h": "Nacionalidades",
  "q": [{"prompt": "«Ella es portuguesa.»",
    "answer": "Ela é portuguesa.",
    "options": ["Ela é portuguesa.", "Ela é português.", "Ela é portuguesas."],
    "why": "El femenino suma *-a* y pierde el circunflejo: *português → portuguesa*."}],
  "r": ("Las que terminan en *-o* cambian a *-a*: *brasileiro, brasileira*. Las que terminan en "
   "*-ês* pierden el sombrerito y agregan *-a*: *português, portuguesa*."),
  "p": [("*Alemão* hace *alemã*. Y las que terminan en *-a* o en *-ense* son iguales para todos: "
    "*carioca*, *canadense*."),
   "Van con *ser* y con minúscula, como en castellano: *ela é uruguaia*."],
  "table": {"head": ["Masculino", "Femenino", "Plural masc."],
   "rows": [["argentino", "argentina", "argentinos"],
    ["brasileiro", "brasileira", "brasileiros"],
    ["português", "portuguesa", "portugueses"],
    ["inglês", "inglesa", "ingleses"],
    ["alemão", "alemã", "alemães"],
    ["espanhol", "espanhola", "espanhóis"],
    ["canadense", "canadense", "canadenses"],
    ["carioca", "carioca", "cariocas"]]},
  "ex": [["Ele é *brasileiro*, ela é *argentina*.", "Él es brasileño, ella es argentina."],
   ["Sou *uruguaia*.", "Soy uruguaya."],
   ["A Lena é *alemã*.", "Lena es alemana."],
   ["Eles são *cariocas*, do Rio.", "Ellos son cariocas, de Río."]],
  "tip": ("Gentilicios de Brasil: *carioca* (ciudad de Río), *fluminense* (estado de Río), "
   "*paulistano* (ciudad de São Paulo), *paulista* (estado), *gaúcho* (Rio Grande do Sul), "
   "*baiano*, *mineiro*.")},

 {"h": "Los colores",
  "r": ("Los colores cambian como cualquier adjetivo: *vermelho, vermelha* (rojo), *preto, preta*"
   " (negro), *amarelo*, *branco*. *Azul* y *verde* sirven para los dos géneros."),
  "p": [("*Rosa*, *laranja* (naranja) y *cinza* (gris) no cambian nunca, porque son nombres de "
    "cosas: *uns tênis cinza*, unas zapatillas grises.")],
  "table": {"head": ["Portugués", "Español"],
   "rows": [["vermelho / vermelha", "rojo / roja"],
    ["amarelo, branco, preto", "amarillo, blanco, negro"],
    ["azul, verde", "azul, verde (dos formas)"],
    ["roxo", "violeta, morado"],
    ["cinza, rosa, laranja", "gris, rosa, naranja (invariables)"],
    ["marrom", "marrón"]]},
  "ex": [["a camisa *vermelha* do Flamengo", "la camiseta roja del Flamengo"],
   ["um biquíni *roxo*", "una bikini violeta"],
   ["os carros *pretos*", "los autos negros"],
   ["uns tênis *cinza*", "unas zapatillas grises"]],
  "warn": "*Roxo* no es rojo, es violeta. Rojo es *vermelho*."},

 {"h": "Muito: «muy» y «mucho»",
  "q": [{"prompt": "«La playa es muy linda.»",
    "answer": "A praia é muito linda.",
    "options": ["A praia é muito linda.", "A praia é muita linda.", "A praia é mais linda."],
    "why": "Delante de un adjetivo *muito* no cambia: *muito linda*, aunque la playa sea femenina."},
   {"prompt": "«Tengo muchos amigos en Río.»",
    "answer": "Tenho muitos amigos no Rio.",
    "options": ["Tenho muitos amigos no Rio.", "Tenho muito amigos no Rio.", "Tenho muita amigos no Rio."],
    "why": "Delante de un sustantivo *muito* concuerda: *muitos amigos*, *muitas amigas*."}],
  "r": ("*Muito* es «muy» y también «mucho». Cuando es «muy», no cambia nunca: *ela é muito "
   "simpática*. Cuando es «mucho», cambia: *muitos amigos*, *muita gente*."),
  "p": [("Para no dudar, traducí. Si en castellano decís «muy», dejalo en *muito*. Si decís "
    "«mucha» o «muchos», cambialo.")],
  "ex": [["Ela é *muito* simpática.", "Ella es muy simpática."],
   ["Faz *muito* calor.", "Hace mucho calor (en el habla, «tá muito calor»)."],
   ["Tenho *muitas* amigas.", "Tengo muchas amigas."],
   ["Tem *muita* gente na praia.", "Hay mucha gente en la playa."],
   ["Obrigado! — *Muito* obrigado!", "¡Gracias! — ¡Muchas gracias!"]]},

 {"h": "Describir a alguien: ser, estar, ter",
  "r": ("Cómo es alguien va con *ser*: *ela é alta*. Cómo está hoy, con *estar*: *ela está "
   "cansada*. Lo que tiene, con *ter*: *tem olhos verdes*, tiene ojos verdes."),
  "p": ["Es el mismo reparto que en castellano, así que podés confiar en lo que te sale."],
  "ex": [["Ela *é* alta e *tem* cabelo castanho.", "Es alta y tiene el pelo castaño."],
   ["O Lucas *tem* olhos azuis.", "Lucas tiene ojos azules."],
   ["O Rafa *é* muito engraçado.", "Rafa es muy gracioso."],
   ["Hoje ela *está* cansada.", "Hoy ella está cansada."],
   ["Ele é *chato*.", "Es un pesado (no «chato»)."]],
  "warn": "Tres palabras engañan: *esquisito* es raro, *chato* es pesado o aburrido y *bravo* es enojado.",
  "tip": "*obrigado* es «agradecido»: concuerda con quien habla. Ella dice *obrigada*; él, *obrigado*.",
  "more": [("Para el pelo: *cabelo liso* (lacio), *cacheado* o *crespo* (rulos), *loiro* (rubio), "
     "*ruivo* (pelirrojo), *careca* (pelado). En portugués, *pelado* se entiende sobre todo "
     "como «desnudo», así que para un calvo usá *careca*.")]},

 {"h": "Sotaque da semana: Rio de Janeiro",
  "q": [{"prompt": "En Río, «Que maneiro!» quiere decir…", "answer": "¡Qué copado!", "options": ["¡Qué copado!", "¡Qué manera!", "¡Qué maniático!"], "why": "*Maneiro* es «copado» en la jerga de Río: no tiene que ver con «manera»."}],
  "r": "El carioca *chia*: la *s* final suena como «sh» (*mais* ≈ «maish») y la *r* es aspirada. Tres palabras de la calle: *maneiro*, *mermão*, *partiu*.",
  "ex": [["Que *maneiro*!", "¡Qué copado!"], ["Ô, *mermão*, tudo bem?", "Eh, hermano, ¿todo bien?"], ["*Partiu* praia!", "¡A la playa!"], ["Vamos à *Lapa* mais tarde?", "¿Vamos a Lapa más tarde? (la s de «mais» suena «sh»)"]],
  "tip": "Cada cuatro semanas, un acento: Brasil tiene muchos y todos son portugués. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

 {"h": "Ovo, ovos: la o que se abre",
  "q": [{"prompt": "En «os olhos», la o de «olh-» suena…",
    "answer": "abierta, como en avó",
    "options": ["abierta, como en avó", "cerrada, como en avô", "como una u"],
    "why": "En el plural la *o* se abre: *olho*, cerrada, pero *olhos*, abierta, como en *avó*."},
   {"prompt": "¿Cuál NO abre la o en el plural?",
    "answer": "bolo → bolos",
    "options": ["bolo → bolos", "ovo → ovos", "jogo → jogos"],
    "why": "*Bolo* tiene la o cerrada en singular y en plural; *ovos* y *jogos* la abren."}],
  "r": ("En algunas palabras la *o* se dice cerrada en singular y abierta en plural: *ovo*, "
   "*ovos* (huevo); *olho*, *olhos* (ojo). Al escribir no se nota."),
  "p": ["Con algunos adjetivos pasa también en femenino: *novo* cerrada, *nova* abierta.",
   "No hace falta que lo estudies. Alcanza con saber que existe, así no te sorprende al escucharlo."],
  "table": {"head": ["Singular [ô]", "Plural o femenino [ó]"],
   "rows": [["ovo, olho", "ovos, olhos"],
    ["porto, corpo, jogo, povo", "portos, corpos, jogos, povos"],
    ["novo, grosso", "nova, novos, grossa, grossos"],
    ["sin cambio: bolo, gosto, almoço", "bolos, gostos, almoços [ô]"]]},
  "ex": [["um *ovo* [ô], dois *ovos* [ó]", "un huevo, dos huevos"],
   ["o *olho* [ô], os *olhos* [ó] verdes", "el ojo, los ojos verdes"],
   ["um carro *novo* [ô], uma casa *nova* [ó]", "un auto nuevo, una casa nueva"],
   ["o *bolo* [ô], os *bolos* [ô]", "la torta, las tortas: no cambia"]]},

 {"h": "Mais alto do que: comparar",
  "q": [{"prompt": "«Río es más grande que Niterói.»",
    "answer": "O Rio é maior do que Niterói.",
    "options": ["O Rio é maior do que Niterói.", "O Rio é grande do que Niterói.", "O Rio é maior de Niterói."],
    "why": "«Más grande» es una sola palabra, *maior*, y la comparación sigue con *do que*."}],
  "r": ("«Más… que» es *mais… do que*: *ela é mais alta do que eu*, ella es más alta que yo. "
   "También se puede decir solo *que*."),
  "p": [("Cuatro tienen una palabra propia: *melhor* (mejor), *pior* (peor), *maior* (más grande) "
    "y *menor* (más chico).")],
  "ex": [["O Lucas é *mais alto do que* o Rafa.", "Lucas es más alto que Rafa."],
   ["São Paulo é *maior que* o Rio.", "San Pablo es más grande que Río."],
   ["O açaí daqui é *melhor*.", "El asaí de acá es mejor."],
   ["Ela é *mais velha do que* eu.", "Ella es mayor que yo (de edad)."]],
  "warn": ("Nosotros decimos «más grande», y por eso sale *mais grande*. En Brasil suena mal: es "
   "*maior*. *São Paulo é maior do que o Rio*."),
  "tip": "Para la edad se dice *mais velho*, mayor, y *mais novo*, menor."},

]},

5: {
"intro": ("Con los verbos regulares ya podés contar cómo es tu día. Se arman igual que en "
   "castellano. Lo que cambia es la persona: «vos» es *você* y «nosotros», al hablar, *a "
   "gente*, y los dos van con el verbo de «él»."),
"parts": [
 {"h": "Las tres conjugaciones", "blocks": [0, 1, 2]},
 {"h": "Pronombres y grafía", "blocks": [3, 4]},
 {"h": "Tu rutina y tu trabajo", "blocks": [5, 6, 7]},
],
"blocks": [
 {"h": "Falo, como, abro: el presente",
  "q": [{"prompt": "«Nosotros vivimos en Botafogo.»",
    "answer": "Nós moramos em Botafogo.",
    "options": ["Nós moramos em Botafogo.", "Nós moremos em Botafogo.", "Nós moram em Botafogo."],
    "why": ("*Nós*, en los verbos en *-ar*, termina en *-amos*: *moramos*; *moram* es de *eles*, y "
     "*moremos*, «vivamos».")}],
  "r": ("Sacá *-ar*, *-er* o *-ir* y poné el final de la persona: *falar* da *falo* (hablo), "
   "*fala* (habla), *falamos*, *falam*. Son casi los nuestros."),
  "p": [("La diferencia está en «ellos»: donde el castellano pone «-an» y «-en», el portugués "
    "escribe *-am* y *-em*: *eles falam*, *eles comem*.")],
  "table": {"head": ["", "falar", "comer", "abrir"],
   "rows": [["eu", "falo", "como", "abro"],
    ["tu", "falas", "comes", "abres"],
    ["ele / ela / você", "fala", "come", "abre"],
    ["nós", "falamos", "comemos", "abrimos"],
    ["eles / elas / vocês", "falam", "comem", "abrem"]]},
  "ex": [["Eu *moro* em Copacabana.", "Vivo en Copacabana."],
   ["Ela *trabalha* num banco.", "Ella trabaja en un banco."],
   ["Nós *bebemos* mate na praia.", "Tomamos mate en la playa."],
   ["Eles *abrem* a loja cedo.", "Abren el negocio temprano."]],
  "warn": "Esa *-m* final no se pronuncia: la vocal sale por la nariz. *Falam* suena casi «fálaun».",
  "more": [("Un verbo regular que vas a oír a cada rato es *gostar de*. Es como «gustar», pero dado "
     "vuelta: la persona manda el verbo y lo que gusta va después de *de*. *Eu gosto de "
     "samba* es «me gusta el samba» y *ela gosta do Rio* (de + o) es «le gusta Río». Lo "
     "practicás en la semana 6 y a fondo en la 14.")]},

 {"h": "Você fala, vocês falam",
  "r": ("*Você* va con el verbo de «él» y *vocês*, con el de «ellos»: *você fala português?*, "
   "¿hablás portugués?; *vocês moram aqui?*, ¿viven acá?"),
  "p": [("En la práctica es más fácil que en castellano. Con cuatro formas te arreglás para todo: "
    "*falo, fala, falamos, falam*.")],
  "ex": [["*Você fala* português?", "¿Hablás portugués?"],
   ["*Vocês moram* no Rio?", "¿Ustedes viven en Río?"],
   ["*Você trabalha* aqui?", "¿Trabajás acá?"],
   ["*Tu falas* espanhol? (norma)", "¿Hablás español?"]],
  "warn": "*Você falas* sale porque pensamos en «vos hablás», con *-s*. Con *você* no hay *-s*.",
  "tip": "Para contestar que sí, repetí el verbo: *você mora aqui? Moro.* Un *sim* solo suena cortante."},

 {"h": "A gente: «nosotros» al hablar",
  "q": [{"prompt": "«Nosotros comemos en el boteco.» (habla)",
    "answer": "A gente come no boteco.",
    "options": ["A gente come no boteco.", "A gente comemos no boteco.", "A gente comem no boteco."],
    "why": "*A gente* quiere decir «nosotros», pero lleva el verbo de *ele*: *a gente come*."}],
  "r": ("Al hablar, «nosotros» se dice *a gente*, y lleva el verbo de «él»: *a gente mora aqui*, "
   "vivimos acá. *Nós moramos* también está bien, y es lo que se escribe."),
  "p": [("Aunque sean varios, el verbo va en singular porque *gente* es una palabra en singular. "
    "En castellano pasa con «la gente dice».")],
  "ex": [["*A gente mora* perto da praia.", "Vivimos cerca de la playa."],
   ["*A gente come* muito açaí.", "Comemos mucho asaí."],
   ["*Nós moramos* em Niterói. (más formal)", "Vivimos en Niterói."],
   ["*A gente trabalha* no Centro.", "Trabajamos en el Centro."],
   ["*Eu e a Bia moramos* no Centro.", "Bia y yo vivimos en el Centro."]],
  "warn": "*A gente vamos* se oye en la calle, pero está mal visto. Es *a gente vai*.",
  "tip": "Para nuestro «la gente», usá *as pessoas*. *Muita gente* sí quiere decir «mucha gente»."},

 {"h": "Eu trabalho: decir quién",
  "r": ("En Brasil se dice casi siempre quién hace la acción: *eu trabalho*, *você mora aqui?* En"
   " castellano sonaría repetido; en portugués es lo natural."),
  "p": [("Tiene su razón: *fala* puede ser él, ella, *você* o *a gente*. Sin la palabra de "
    "adelante no se sabe.")],
  "ex": [["*Eu* trabalho e *eu* estudo.", "Trabajo y estudio."],
   ["*Você* mora aqui?", "¿Vivís acá?"],
   ["*Ele* chega tarde.", "Llega tarde (él)."],
   ["Trabalho de manhã.", "También es correcto sin «eu»."]]},

 {"h": "Conheço, dirijo: que suene igual",
  "q": [{"prompt": "«Conozco Ipanema.»",
    "answer": "Eu conheço Ipanema.",
    "options": ["Eu conheço Ipanema.", "Eu conhece Ipanema.", "Eu conheça Ipanema."],
    "why": "En *eu*, la *c* pasa a *ç* para seguir sonando s: *conheço*; *conhece* es de *ele*."}],
  "r": ("La consonante del verbo suena igual en todas las personas, y para lograrlo a veces "
    "cambia una letra. *Conhecer* da *conheço*, conozco, con *ç*. *Dirigir* (manejar) da "
    "*dirijo*, con *j*."),
  "p": [("Pasa solo con *eu*, porque ahí el final es *-o*. Con las demás queda la letra del "
    "infinitivo: *conhece*, *dirige*.")],
  "table": {"head": ["Infinitivo", "eu", "ele", "Cambio"],
   "rows": [["conhecer", "conheço", "conhece", "c → ç"],
    ["esquecer", "esqueço", "esquece", "c → ç"],
    ["dirigir", "dirijo", "dirige", "g → j"],
    ["corrigir", "corrijo", "corrige", "g → j"],
    ["ficar, pegar", "fico, pego", "fica, pega", "sin cambio"]]},
  "ex": [["Eu *conheço* o Rio.", "Conozco Río."],
   ["Eu *dirijo* um táxi.", "Manejo un taxi."],
   ["Eu *fico* em casa.", "Me quedo en casa."]]},

 {"h": "Sou professor: tu trabajo",
  "q": [{"prompt": "«Soy médica.»",
    "answer": "Sou médica.",
    "options": ["Sou médica.", "Sou uma médica.", "Estou médica."],
    "why": "La profesión va con *ser*, no con *estar*, y sin artículo: *sou médica*."}],
  "r": "El oficio va con *ser* y sin «un», como en castellano: *sou engenheira*, soy ingeniera.",
  "p": [("Dónde trabajás va con *em*: *trabalho num banco*, trabajo en un banco. De qué, con "
    "*como*: *trabalha como garçom*, trabaja de mozo.")],
  "ex": [["*Sou* engenheira.", "Soy ingeniera."],
   ["Trabalho *num* escritório no Centro.", "Trabajo en una oficina en el Centro."],
   ["Ele trabalha *como* garçom na Lapa.", "Trabaja de mozo en Lapa."],
   ["A Bia é *advogada*.", "Bia es abogada."]],
  "warn": "*Oficina* es un taller mecánico. Nuestra oficina es *escritório*."},

 {"h": "De manhã, à tarde, à noite: tu día",
  "r": ("Las partes del día son *de manhã* (a la mañana), *à tarde* y *à noite*. Cada cuánto: "
   "*todo dia* (todos los días), *sempre*, *às vezes* (a veces), *nunca*."),
  "p": [("Para las comidas hay un verbo para cada una: *almoçar* (almorzar) y *jantar* (cenar). El"
    " desayuno es *o café da manhã*.")],
  "ex": [["*Acordo* cedo *todo dia*.", "Me despierto temprano todos los días."],
   ["*De manhã* eu corro no calçadão.", "A la mañana corro por la rambla."],
   ["*Almoço* ao meio-dia.", "Almuerzo al mediodía."],
   ["*À noite* a gente *janta* em casa.", "A la noche cenamos en casa."],
   ["*Às vezes* eu trabalho no sábado.", "A veces trabajo el sábado."]],
  "warn": "*Acordar* es despertarse, y va sin «me»: *acordo às sete*, me despierto a las siete.",
  "more": [("En Brasil se *almoça* entre las 12 y las 14, como en Argentina, y se *janta* entre las "
    "19 y las 21: bastante más temprano. El *café da manhã* es el desayuno; *lanche* es la "
    "merienda o un tentempié."),
   ("Para lo que se repite un día fijo: *aos domingos* (a + os), *às sextas* (a + as) = los "
    "domingos, los viernes. Para decir cuánto hace: *moro aqui há um ano* o *faz um ano* "
    "(hace un año); nunca «desde um ano»: *desde* va con una fecha, *desde 2020*.")]},

 {"h": "Tu falas: vas a oírlo",
  "q": [{"prompt": "En Belém, con «tu» y su propio verbo, como pide la norma: «¿vos hablás portugués?»",
    "answer": "Tu falas português?",
    "options": ["Tu falas português?", "Tu fala português?", "Tu falam português?"],
    "why": ("Con *tu* y su propio verbo, la forma termina en *-s*: *tu falas*; *tu fala* se oye en "
     "Río y en el Sur, pero no es la norma.")}],
  "r": ("En algunas zonas de Brasil se usa *tu* en lugar de *você*. Con su verbo propio termina "
   "en *-s*: *tu falas*, *tu és*. Al hablar, mucha gente le pone el verbo de *você*: *tu "
   "fala*."),
  "p": ["Vos quedate con *você*, que sirve en todo el país. De *tu* alcanza con que lo entiendas."],
  "table": {"head": ["você", "tu (norma)", "tu (habla)"],
   "rows": [["você fala", "tu falas", "tu fala"],
    ["você come", "tu comes", "tu come"],
    ["você é", "tu és", "tu é"],
    ["você tem", "tu tens", "tu tem"]]},
  "ex": [["*Tu és* de Belém?", "¿Sos de Belém? (Pará: tu con su verbo)"],
   ["*Tu falas* muito bem!", "¡Hablás muy bien!"],
   ["*Tu vai* hoje? — Vou.", "¿Vas hoy? —Voy. (Sur, habla: tu + verbo de você)"]]},

]},

6: {
"intro": ("Los verbos que más se usan son irregulares: ir, hacer, poder, querer. Con ellos ya armás"
   " planes e invitaciones. Y hay una ventaja: donde nosotros decimos «puedo» y «duermo», el"
   " portugués no parte la vocal."),
"parts": [
 {"h": "ir, vir, fazer, dizer, trazer", "blocks": [0, 1]},
 {"h": "poder, querer, saber, ver, dar, pôr, sair…", "blocks": [2, 3, 4]},
 {"h": "Sin diptongos, gustos e invitaciones", "blocks": [5, 7, 6]},
],
"blocks": [
 {"h": "Vou, venho: ir y venir",
  "q": [{"prompt": "«Ellos van a la playa.»",
    "answer": "Eles vão à praia.",
    "options": ["Eles vão à praia.", "Eles vai à praia.", "Eles vamos à praia."],
    "why": "*Eles* lleva *vão*; *vai* es de *ele* y *vamos*, de *nós*."}],
  "r": ("*Ir* da *vou*, *vai*, *vamos*, *vão*: *vou à praia*, voy a la playa. *Vir* es venir, y "
   "da *venho*, *vem*, *vimos*, *vêm*: *você vem à festa?*, ¿venís a la fiesta?"),
  "p": ["Se reparten como en castellano: *vir* es hacia donde está el que habla, *ir* es hacia otro lado.",
   "Para invitar, *vamos*, igual que nosotros: *vamos à praia!*"],
  "table": {"head": ["", "ir", "vir"],
   "rows": [["eu", "vou", "venho"],
    ["tu", "vais", "vens"],
    ["ele / você", "vai", "vem"],
    ["nós", "vamos", "vimos"],
    ["eles / vocês", "vão", "vêm"]]},
  "ex": [["*Vou* ao Maracanã.", "Voy al Maracaná."],
   ["Você *vem* à festa?", "¿Venís a la fiesta?"],
   ["*Vamos* à praia!", "¡Vamos a la playa!"],
   ["Eles *vêm* de São Paulo.", "Vienen de San Pablo."]],
  "warn": "*Vem* es él y *vêm*, con sombrerito, son ellos. Suenan casi igual."},

 {"h": "Faço, digo, trago",
  "r": ("*Fazer* (hacer), *dizer* (decir) y *trazer* (traer) se parecen entre sí. Con *eu* "
   "cambian: *faço*, *digo*, *trago*. Con «él» y *você* quedan cortos y terminan en *z*: "
   "*faz*, *diz*, *traz*."),
  "p": ["En las demás personas son regulares: *fazemos*, *fazem*."],
  "table": {"head": ["", "fazer", "dizer", "trazer"],
   "rows": [["eu", "faço", "digo", "trago"],
    ["tu", "fazes", "dizes", "trazes"],
    ["ele / você", "faz", "diz", "traz"],
    ["nós", "fazemos", "dizemos", "trazemos"],
    ["eles / vocês", "fazem", "dizem", "trazem"]]},
  "ex": [["O que você *faz* no sábado?", "¿Qué hacés el sábado?"],
   ["Eu *faço* ioga no Arpoador.", "Hago yoga en el Arpoador."],
   ["Ele *diz* que sim.", "Dice que sí."],
   ["Eu *trago* o violão.", "Yo traigo la guitarra."]]},

 {"h": "Posso, quero, sei",
  "q": [{"prompt": "«¿Podés venir hoy?»",
    "answer": "Você pode vir hoje?",
    "options": ["Você pode vir hoje?", "Você podes vir hoje?", "Você podem vir hoje?"],
    "why": "*Você* lleva la forma de *ele*, *pode*, sin el «ue» del castellano; *podes* es de *tu*."}],
  "r": ("Con *eu* hay que aprenderlos: *posso* (puedo), *quero* (quiero), *sei* (sé). Con *você*:"
   " *pode*, *quer*, *sabe*."),
  "p": [("La vocal no se parte nunca. No busques un «ue» ni un «ie»: *posso*, *pode*; *quero*, "
    "*quer*. El resto de las personas es regular: *podemos*, *querem*.")],
  "table": {"head": ["", "poder", "querer", "saber"],
   "rows": [["eu", "posso", "quero", "sei"],
    ["tu", "podes", "queres", "sabes"],
    ["ele / você", "pode", "quer", "sabe"],
    ["nós", "podemos", "queremos", "sabemos"],
    ["eles / vocês", "podem", "querem", "sabem"]]},
  "ex": [["*Posso* entrar?", "¿Puedo pasar?"],
   ["Você *quer* um mate?", "¿Querés un mate?"],
   ["Não *sei*.", "No sé."],
   ["Ela *pode* vir amanhã.", "Ella puede venir mañana."]],
  "warn": ("*Saber* es para un dato. Una persona o un lugar se «conoce»: *conheço o Rio*, igual que "
   "en castellano.")},

 {"h": "Vejo, leio, dou, ponho",
  "r": ("Cuatro verbos cortos con un *eu* que hay que aprender: *vejo* (veo), *leio* (leo), *dou*"
   " (doy), *ponho* (pongo)."),
  "p": ["Con *você*: *vê*, *lê*, *dá*, *põe*."],
  "table": {"head": ["", "ver", "ler", "dar", "pôr"],
   "rows": [["eu", "vejo", "leio", "dou", "ponho"],
    ["tu", "vês", "lês", "dás", "pões"],
    ["ele / você", "vê", "lê", "dá", "põe"],
    ["nós", "vemos", "lemos", "damos", "pomos"],
    ["eles / vocês", "veem", "leem", "dão", "põem"]]},
  "ex": [["*Vejo* o Cristo da janela.", "Veo el Cristo desde la ventana."],
   ["Ela *lê* o jornal no café.", "Lee el diario en el café."],
   ["Eu *dou* aula de espanhol.", "Doy clases de español."],
   ["Onde eu *ponho* a mala?", "¿Dónde pongo la valija?"]],
  "tip": ("Para «poner», al hablar se usa mucho más *colocar* o *botar*, que son regulares: *coloco"
   " a mala aqui*, pongo la valija acá.")},

 {"h": "Saio, ouço, peço",
  "r": ("*Sair* (salir), *ouvir* (escuchar) y *pedir* son raros solo con *eu*: *saio*, *ouço*, "
   "*peço*. Con *você* vuelven a lo esperable: *sai*, *ouve*, *pede*."),
  "table": {"head": ["", "sair", "ouvir", "pedir"],
   "rows": [["eu", "saio", "ouço", "peço"],
    ["tu", "sais", "ouves", "pedes"],
    ["ele / você", "sai", "ouve", "pede"],
    ["nós", "saímos", "ouvimos", "pedimos"],
    ["eles / vocês", "saem", "ouvem", "pedem"]]},
  "ex": [["*Saio* de casa cedo.", "Salgo de casa temprano."],
   ["*Ouço* samba no carro.", "Escucho samba en el auto."],
   ["Ela *pede* um chope.", "Pide un chopp."],
   ["A gente *sai* hoje?", "¿Salimos hoy?"]],
  "warn": "En *pede* no hay «i», aunque digamos «pide»: *ela pede um café*."},

 {"h": "Durmo, prefiro: la vocal cambia solo con eu",
  "q": [{"prompt": "«Ella duerme poco.»",
    "answer": "Ela dorme pouco.",
    "options": ["Ela dorme pouco.", "Ela durmo pouco.", "Ela dormem pouco."],
    "why": "En *ela* queda la *o*, *dorme*, sin el «ue» del castellano; la *u* es solo de *eu durmo*."},
   {"prompt": "«Siento frío.» (sentir)",
    "answer": "Eu sinto frio.",
    "options": ["Eu sinto frio.", "Eu sento frio.", "Eu sente frio."],
    "why": "De *sentir*, *eu sinto*; *sento* es de *sentar*, y *sente*, de *ele*."}],
  "r": ("En castellano decimos «duermo, duerme». En portugués la vocal no se parte, pero cambia "
   "con *eu*: *durmo*, y las demás vuelven a la del infinitivo, *dorme*. Lo mismo *prefiro* "
   "y *prefere*."),
  "p": [("La *o* pasa a *u* y la *e* pasa a *i*, y siempre es solo con *eu*: *sirvo*, *serve*; "
    "*consigo*, *consegue*.")],
  "table": {"head": ["Infinitivo", "eu", "ele", "eles"],
   "rows": [["dormir", "durmo", "dorme", "dormem"],
    ["preferir", "prefiro", "prefere", "preferem"],
    ["sentir", "sinto", "sente", "sentem"],
    ["vestir", "visto", "veste", "vestem"],
    ["conseguir", "consigo", "consegue", "conseguem"],
    ["seguir", "sigo", "segue", "seguem"],
    ["servir", "sirvo", "serve", "servem"],
    ["repetir", "repito", "repete", "repetem"],
    ["subir", "subo", "sobe", "sobem"]]},
  "ex": [["Eu *durmo* cedo, mas ele *dorme* tarde.", "Yo duermo temprano, pero él tarde."],
   ["*Prefiro* praia.", "Prefiero playa."],
   ["Não *consigo* dormir. — Ela *consegue*.", "No puedo dormir. — Ella sí puede."],
   ["Eu *sigo* a Bia; ela *segue* o Rafa.", "Yo la sigo a Bia; ella lo sigue a Rafa."],
   ["O bondinho *sobe* o morro.", "El teleférico sube el cerro."]],
  "warn": "*Subir* lo hace al revés: *subo*, y después *sobe*, *sobem*.",
  "tip": "*Conseguir* se usa para lo que intentás y no te sale: *não consigo dormir*, no puedo dormir."},

 {"h": "Invitar, aceptar, decir que no",
  "r": ("Para invitar, *vamos?* o *você quer?*: *você quer ir à praia?* Para aceptar, *bora!* o "
   "*topo!*, que son «¡dale!» y «¡me prendo!»."),
  "p": [("Para decir que no, contá por qué: *não posso, tenho que trabalhar*. *Ter que* es «tener "
    "que», palabra por palabra.")],
  "ex": [["*Vamos* ao show na Lapa?", "¿Vamos al show en Lapa?"],
   ["Você *quer* ir à praia?", "¿Querés ir a la playa?"],
   ["*Bora!* / *Topo!*", "¡Dale! / ¡Me prendo!"],
   ["Não *posso*, *tenho que* trabalhar.", "No puedo, tengo que trabajar."],
   ["Fica para a próxima!", "¡Queda para la próxima!"]],
  "warn": ("Un *não* solo suena brusco. Lo habitual es lamentarse y dejar la puerta abierta: *que "
   "pena! Fica pra próxima*, queda para la próxima."),
  "more": [("Del más seco al más brasileño: *Não posso.* (cortante) → *Poxa, hoje não dá…* (mejor; "
    "*poxa* = uh, qué lástima) → *Ah, que pena! Hoje não dá, mas fica pra próxima, tá?* (lo "
    "que espera un carioca). Y si aceptás a medias, el diminutivo ablanda: *topo, mas fico só"
    " um pouquinho* (dale, pero me quedo un ratito).")]},

 {"h": "Você gosta de samba? — Gosto!",
  "q": [{"prompt": "«Me gusta la playa.»",
    "answer": "Eu gosto da praia.",
    "options": ["Eu gosto da praia.", "Me gosta a praia.", "Eu gosto a praia."],
    "why": "El que siente el gusto es el sujeto, *eu gosto*, y lo que gusta va con *de*: *de + a = da*."}],
  "r": ("«Me gusta» se arma al revés que en castellano. El que gusta de algo sos vos, y la cosa "
   "va con *de*: *eu gosto de samba*, como decir «yo gusto de samba»."),
  "p": [("Ese *de* se junta con el artículo: *gosto **da** praia*, me gusta la playa; *gosto "
    "**do** Rio*, me gusta Río."),
   "El verbo sigue a la persona, no a la cosa: *a Bia gosta*, *eles gostam*."],
  "ex": [["Você *gosta de* samba? — *Gosto!*", "¿Te gusta el samba? — ¡Sí!"],
   ["*Não gosto muito*.", "No me gusta mucho."],
   ["Eu *gosto da* praia; a Bia *gosta do* Rio.", "Me gusta la playa; a Bia le gusta Río."],
   ["A gente *gosta de* pão de queijo.", "Nos gusta el pan de queso."],
   ["Eles *gostam do* João.", "Les cae bien João."]],
  "warn": "*Me gosta* no existe. Y para contestar que sí, repetí el verbo: *Gosto!*"},
]},

7: {
"intro": ("Esta semana juntás números, días y horas para arreglar un encuentro o pagar algo. La "
   "sorpresa está en los días: de lunes a viernes se cuentan, y el lunes es *segunda-feira*,"
   " el segundo."),
"parts": [
 {"h": "Los números", "blocks": [0, 1, 2, 6]},
 {"h": "Días, meses y fechas", "blocks": [3, 7]},
 {"h": "La hora, los precios y el teléfono", "blocks": [4, 5]},
],
"blocks": [
 {"h": "Del 0 al 20",
  "r": ("Se parecen mucho a los nuestros. Los que hay que mirar son del 16 al 19: *dezesseis*, "
   "*dezessete*, *dezoito*, *dezenove*. Son «diez y seis», «diez y siete», dichos de "
   "corrido."),
  "table": {"head": ["", "", "", ""],
   "rows": [["0 zero", "6 seis", "11 onze", "16 dezesseis"],
    ["1 um / uma", "7 sete", "12 doze", "17 dezessete"],
    ["2 dois / duas", "8 oito", "13 treze", "18 dezoito"],
    ["3 três", "9 nove", "14 catorze (quatorze)", "19 dezenove"],
    ["4 quatro, 5 cinco", "10 dez", "15 quinze", "20 vinte"]]},
  "ex": [["*dezesseis* anos", "dieciséis años"],
   ["*dezoito* reais", "dieciocho reales"],
   ["*três* biscoitos Globo", "tres bizcochitos Globo"]],
  "warn": "Al escribirlos, *dezesseis* y *dezessete* llevan doble *s*."},

 {"h": "Cento e vinte: los números grandes",
  "q": [{"prompt": "¿Cómo se dice 500?",
    "answer": "quinhentos",
    "options": ["quinhentos", "cinquenta", "cinco mil"],
    "why": "500 tiene su propia forma, *quinhentos*; *cinquenta* es 50."}],
  "r": ("En portugués se dice *e*, «y», después de los cientos y después de las decenas, también "
    "donde nosotros no la ponemos. Ciento veinte es *cento **e** vinte*, como «ciento y "
    "veinte». Trescientos cuarenta y cinco es *trezentos **e** quarenta **e** cinco*."),
  "p": [("Cien justo es *cem*. Si después viene algo más, es *cento*: *cento e dez*, ciento diez. "
     "Nosotros hacemos lo mismo con «cien» y «ciento»."),
    ("Hay tres cientos que no se adivinan y conviene aprender de memoria: *duzentos* (200), "
     "*trezentos* (300) y *quinhentos* (500)."),
    ("Después de *mil* va *e* cuando lo que sigue es menor que cien, *mil e vinte* (1020), o "
     "es un número redondo de cientos, *mil e duzentos* (1200). En los demás no va: *mil "
     "duzentos e vinte* (1220).")],
  "table": {"head": ["Decenas", "Centenas", "Centenas"],
   "rows": [["30 trinta", "100 cem / cento", "600 seiscentos"],
    ["40 quarenta", "200 duzentos", "700 setecentos"],
    ["50 cinquenta", "300 trezentos", "800 oitocentos"],
    ["60 sessenta, 70 setenta", "400 quatrocentos", "900 novecentos"],
    ["80 oitenta, 90 noventa", "500 quinhentos", "1000 mil"]]},
  "ex": [["*cem* reais", "cien reales (100 justo)"],
   ["*cento e* cinquenta", "ciento cincuenta"],
   ["trezentos *e* quarenta *e* cinco", "trescientos cuarenta y cinco"],
   ["dois *mil e* vinte e seis", "dos mil veintiséis"]]},

 {"h": "Duas cervejas: números que cambian",
  "r": ("El uno y el dos cambian según lo que contás: *um café*, *uma cerveja*; *dois cafés*, "
   "*duas cervejas*. En castellano «dos» sirve para todo."),
  "p": ["Las centenas también, como en castellano: *duzentos reais*, *duzentas pessoas*."],
  "ex": [["*uma* cerveja, *duas* cervejas", "una cerveza, dos cervezas"],
   ["*dois* chopes", "dos chopps"],
   ["vinte e *uma* pessoas", "veintiuna personas"],
   ["*duzentas* pessoas", "doscientas personas"],
   ["*trezentos* reais", "trescientos reales"]],
  "warn": "El que se olvida siempre es *duas*. *Dois cervejas* se entiende, pero está mal."},

 {"h": "Segunda, terça, quarta: los días",
  "q": [{"prompt": "¿Qué día es «quarta-feira»?",
    "answer": "miércoles",
    "options": ["miércoles", "cuarto día del mes", "jueves"],
    "why": "La cuenta arranca el domingo: *segunda* es lunes, *terça*, martes, y *quarta*, miércoles."},
   {"prompt": "«El lunes voy al centro.»",
    "answer": "Na segunda vou ao Centro.",
    "options": ["Na segunda vou ao Centro.", "No segunda vou ao Centro.", "Em segunda vou ao Centro."],
    "why": "«El lunes» lleva *em + a*, porque *segunda* (*feira*) es femenina: *na segunda*."}],
  "r": ("De lunes a viernes los días se cuentan, y la cuenta empieza el domingo. Por eso el lunes"
   " es *segunda-feira*, el segundo día; el martes, *terça-feira*; el miércoles, *quarta-"
   "feira*. El sábado y el domingo son como los nuestros."),
  "p": [("Al hablar casi nadie dice *feira*: alcanza con la primera parte. *Na segunda eu "
     "trabalho* es «el lunes trabajo»."),
    ("Donde nosotros decimos «el lunes», en portugués se dice «en el lunes», con *em* pegado "
     "al artículo. *Segunda-feira* es femenina, y por eso es *na segunda*. *Sábado* es "
     "masculino, y por eso es *no sábado*.")],
  "table": {"head": ["Portugués", "Español"],
   "rows": [["segunda-feira", "lunes"],
    ["terça-feira", "martes"],
    ["quarta-feira", "miércoles"],
    ["quinta-feira", "jueves"],
    ["sexta-feira", "viernes"],
    ["sábado, domingo", "sábado, domingo"]]},
  "ex": [["*Na segunda* eu trabalho.", "El lunes trabajo."],
   ["*No sábado* tem feira.", "El sábado hay feria."],
   ["Hoje é *dia 15 de março*.", "Hoy es 15 de marzo."],
   ["*primeiro* de janeiro", "1.º de enero (el 1 es ordinal)"],
   ["O carnaval é *em fevereiro*.", "El carnaval es en febrero."]],
  "tip": ("Si dudás, contá con los dedos desde el domingo. El domingo es el uno y el lunes es el "
    "dos, *segunda*. El martes es el tres, *terça*. El jueves es el cinco, *quinta*."),
  "more": [("Los meses van con minúscula: *janeiro, fevereiro, março, abril, maio, junho, julho, "
     "agosto, setembro, outubro, novembro, dezembro*. El día 1 se dice *primeiro* (*1º de "
     "maio*). Los demás días van con el número común: *dois de maio*. En la charla se "
     "abrevia: *na segunda, na terça, na sexta*. "),
    (" Cumplir años se dice *fazer anos*: *a Bia faz trinta anos na quarta* (Bia cumple "
     "treinta el miércoles). El cumpleaños es *o aniversário*. Para saludar, *parabéns!* o "
     "*feliz aniversário!*")]},

 {"h": "¿Qué hora es?",
  "q": [{"prompt": "«A las tres.»",
    "answer": "Às três.",
    "options": ["Às três.", "As três.", "Há três."],
    "why": "«A las» junta la preposición *a* con el artículo *as*, y esa unión lleva acento grave: *às*."}],
  "r": ("Se pregunta *que horas são?* y casi siempre se contesta en plural: *são três horas*. "
    "Van en singular la una, el mediodía y la medianoche: *é uma hora*, *é meio-dia*, *é "
    "meia-noite*. Y media se dice *e meia*: *são três e meia*."),
  "p": ["«A las» es *às*, con la tilde de las dos *a*: *a festa começa às dez*.",
   "Para «menos cuarto» se dicen los minutos que faltan: *quinze para as oito*, quince para las ocho."],
  "ex": [["*É* uma hora. *São* três e meia.", "Es la una. Son las tres y media."],
   ["*É* meio-dia. *É* meia-noite.", "Es mediodía. Es medianoche."],
   ["A festa começa *às* dez.", "La fiesta empieza a las diez."],
   ["*Quinze para as* oito.", "Las ocho menos cuarto."],
   ["O museu abre *ao* meio-dia.", "El museo abre al mediodía."]],
  "more": [("Para aclarar la parte del día, *da manhã*, *da tarde*, *da noite* (de + a): *às sete da "
    "manhã*, *às duas da tarde*, *às onze da noite*. Y «menos» se dice con *para*: *dez para "
    "as dez* (las diez menos diez), *quinze para as oito*.")]},

 {"h": "Precios y teléfonos",
  "r": ("Para preguntar el precio, *quanto custa?* o *quanto é?* La moneda es el *real*, y en "
   "plural, *reais*. Los centavos se agregan con *e*: *doze reais e cinquenta*."),
  "p": [("Al decir un número de teléfono, el seis se dice *meia*, para que no se confunda con "
    "*três*. Viene de *meia dúzia*, media docena.")],
  "ex": [["*Quanto custa* o açaí?", "¿Cuánto sale el asaí?"],
   ["R$ 12,50: *doze reais e cinquenta*", "doce reales con cincuenta"],
   ["Um mate *é* oito *reais*.", "Un mate es ocho reales."],
   ["Meu número é nove, *meia*, dois…", "Mi número es 9-6-2…"],
   ["Aceita cartão ou *Pix*?", "¿Aceptás tarjeta o Pix?"]],
  "tip": ("El *Pix* es la transferencia instantánea que usa todo Brasil, del vendedor de mate en la"
   " playa a la farmacia.")},

 {"h": "Primeiro, segundo; a metade",
  "q": [{"prompt": "«Vivo en el tercer piso.»",
    "answer": "Moro no terceiro andar.",
    "options": ["Moro no terceiro andar.", "Moro no terço andar.", "Moro no três andar."],
    "why": "El piso va con ordinal, y entero: *terceiro andar*; *terço* es la tercera parte."},
   {"prompt": "«La mitad de la torta»",
    "answer": "a metade do bolo",
    "options": ["a metade do bolo", "a meia do bolo", "o meio do bolo"],
    "why": "«La mitad» es *a metade*; *o meio* es el centro, y *meia* es «media», como en *meia hora*."}],
  "r": ("Los primeros son *primeiro, segundo, terceiro, quarto, quinto*, y cambian con la "
   "palabra: *a primeira vez*, la primera vez; *o terceiro andar*, el tercer piso."),
  "p": ["La mitad es *a metade*. *Meio* y *meia* son «medio» y «media»: *meio quilo*, *meia hora*."],
  "table": {"head": ["Número", "Ordinal", "Fracción"],
   "rows": [["2", "segundo", "meio, a metade"],
    ["3", "terceiro (nunca «tercer»)", "um terço"],
    ["4", "quarto", "um quarto"],
    ["5 / 10", "quinto / décimo", "um quinto / um décimo"]]},
  "ex": [["Moro no *terceiro* andar.", "Vivo en el tercer piso."],
   ["É a *primeira* vez que estou no Rio.", "Es la primera vez que estoy en Río."],
   ["*A metade* do bolo é sua.", "La mitad de la torta es tuya."],
   ["*meio* quilo de queijo", "medio kilo de queso"],
   ["*um milhão de* pessoas", "un millón de personas: con «de», como en español"]],
  "warn": "No se acortan. Nuestro «primer día» es *o primeiro dia*, y «tercer piso», *o terceiro andar*."},

 {"h": "Em março, no verão: cuándo",
  "q": [{"prompt": "«En marzo empiezan las clases.»",
    "answer": "Em março começam as aulas.",
    "options": ["Em março começam as aulas.", "No março começam as aulas.", "Na março começam as aulas."],
    "why": "Los meses van con *em* y sin artículo: *em março*."},
   {"prompt": "«En verano»",
    "answer": "no verão",
    "options": ["no verão", "em verão", "na verão"],
    "why": "Las estaciones llevan artículo, y *em + o* se funde: *no verão*."},
   {"prompt": "«Vuelvo dentro de dos días.»",
    "answer": "Volto daqui a dois dias.",
    "options": ["Volto daqui a dois dias.", "Volto há dois dias.", "Volto desde dois dias."],
    "why": "Contando desde ahora, «dentro de» es *daqui a*; *há dois dias* mira hacia atrás."}],
  "r": ("Los meses y los años van con *em* solo: *em março*, *em 2020*. Los días de la semana y "
    "las estaciones llevan también el artículo: *na segunda*, *no verão*. Con la fecha es "
    "*no dia 15*, pero *em 15 de março*."),
  "p": ["Lo que se repite va con *a*: *aos domingos*, los domingos, todos."],
  "table": {"head": ["Español", "Portugués"],
   "rows": [["el lunes, el sábado", "na segunda, no sábado"],
    ["los sábados (siempre)", "aos sábados / nos sábados"],
    ["en marzo, en 2020", "em março, em 2020"],
    ["el 15, el 15 de marzo", "no dia 15, em 15 de março"],
    ["en verano, en invierno", "no verão, no inverno"],
    ["a la mañana, a la tarde, a la noche", "de manhã, à tarde, à noite"],
    ["a las tres", "às três"],
    ["dentro de una hora", "daqui a uma hora"]]},
  "ex": [["O carnaval é *em* fevereiro.", "El carnaval es en febrero (mes: em)."],
   ["O show é *no dia* 20.", "El show es el 20 (no «o 20»)."],
   ["*No verão* o Rio está cheio.", "En verano Río está lleno."],
   ["*Aos domingos* tem feira.", "Los domingos hay feria (cada domingo)."],
   ["O ônibus sai *daqui a* dez minutos.", "El colectivo sale dentro de diez minutos."]],
  "warn": ("«Dentro de una hora» es *daqui a uma hora*, como «de acá a una hora». *Há uma hora* es "
   "lo contrario: hace una hora.")},
]},

8: {
"intro": ("Con lo que ves esta semana podés armar un fin de semana entero: preguntar qué va a hacer"
   " el otro, contar qué estás haciendo ahora y decir qué vas a hacer después."),
"parts": [
 {"h": "Preguntas y el porquê", "blocks": [0, 8, 1]},
 {"h": "ir + infinitivo: los planes", "blocks": [2, 3]},
 {"h": "estar + gerúndio", "blocks": [4, 5]},
 {"h": "Palavras que não estão no dicionário", "blocks": [6, 7]},
],
"blocks": [
 {"h": "Las palabras para preguntar",
  "q": [{"prompt": "«¿Qué hacés?»",
    "answer": "O que você faz?",
    "options": ["O que você faz?", "Quem você faz?", "Qual você faz?"],
    "why": "«Qué», delante del verbo, es *o que*: *o que você faz?*; *quem* es «quién»."},
   {"prompt": "«¿Cuál es tu nombre?»",
    "answer": "Qual é o seu nome?",
    "options": ["Qual é o seu nome?", "O que é o seu nome?", "Quem é o seu nome?"],
    "why": "Un dato (nombre, teléfono, dirección) se pregunta con *qual*, igual que en castellano."}],
  "r": ("Son casi las nuestras y no llevan tilde: *quem* (quién), *qual* (cuál), *quanto*, "
   "*como*, *onde* (dónde), *quando*. «Qué» delante del verbo es *o que*: *o que você faz?*,"
   " ¿qué hacés?"),
  "p": ["Delante de una palabra alcanza con *que*: *que horas são?*, ¿qué hora es?",
   "Para un dato, *qual*, igual que en castellano: *qual é o seu nome?*, ¿cuál es tu nombre?"],
  "table": {"head": ["Portugués", "Español", "Ejemplo"],
   "rows": [["o que?", "¿qué?", "*O que* você quer?"],
    ["quem?", "¿quién? ¿quiénes?", "*Quem* são eles?"],
    ["qual? / quais?", "¿cuál? / ¿cuáles?", "*Quais* são os seus planos?"],
    ["quanto? quanta? quantos? quantas?", "¿cuánto/a/os/as?", "*Quanto* custa? *Quantas* pessoas?"],
    ["como? onde? quando?", "¿cómo? ¿dónde? ¿cuándo?", "*Como* vai? *Onde* você mora? *Quando* você chega?"],
    ["aonde? / de onde?", "¿adónde? / ¿de dónde?", "*Aonde* você vai? *De onde* você é?"]]},
  "ex": [["*O que* você faz?", "¿Qué hacés? / ¿De qué trabajás?"],
   ["*Quem* é ele?", "¿Quién es él?"],
   ["*Qual* é o seu telefone?", "¿Cuál es tu teléfono?"],
   ["*Quantos* anos você tem?", "¿Cuántos años tenés?"],
   ["*De onde* você é?", "¿De dónde sos?"]],
  "warn": "*Quem* sirve para uno y para varios: *quem são eles?*, ¿quiénes son?"},

 {"h": "Por que? Porque",
  "r": ("Para preguntar se escribe separado: *por que você está aqui?*, ¿por qué estás acá? Para "
    "contestar se escribe junto: *porque moro aqui*, porque vivo acá. Es igual que en "
    "castellano, pero la pregunta va sin tilde."),
  "warn": ("*Pero* no existe en portugués: se dice *mas*. *Moro no Rio, mas trabalho em Niterói* es "
    "«vivo en Río, pero trabajo en Niterói»."),
  "p": [("Hay dos casos con sombrerito, *ê*. Uno es cuando la pregunta termina ahí: *você não "
     "vem? Por quê?*, ¿no venís? ¿Por qué? El otro es cuando hablás del motivo, «el porqué», "
     "que se escribe junto: *o porquê*.")],
  "table": {"head": ["Forma", "Uso", "Ejemplo"],
   "rows": [["por que", "pregunta (¿por qué?)", "Por que você está aqui?"],
    ["porque", "respuesta (porque)", "Porque eu moro aqui."],
    ["por quê", "al final, antes del signo", "Você está aqui por quê?"],
    ["o porquê", "sustantivo (el motivo)", "Não sei o porquê."]]},
  "ex": [["*Por que* você está no Rio?", "¿Por qué estás en Río?"],
   ["*Porque* tenho férias.", "Porque tengo vacaciones."],
   ["Você não vem? *Por quê*?", "¿No venís? ¿Por qué?"],
   ["Não sei *o porquê* da demora.", "No sé el porqué de la demora."]],
  "tip": ("Para unir dos ideas tenés también *e* (y), *ou* (o), *então* (entonces) y *por isso* "
    "(por eso). *É tarde, então vou dormir* es «es tarde, entonces me voy a dormir».")},

 {"h": "Vou viajar: lo que vas a hacer",
  "q": [{"prompt": "«Voy a viajar mañana.»",
    "answer": "Vou viajar amanhã.",
    "options": ["Vou viajar amanhã.", "Vou a viajar amanhã.", "Vou viajo amanhã."],
    "why": "Entre *ir* y el infinitivo no va nada: *vou viajar*, sin la «a» del castellano."}],
  "r": ("Para decir lo que vas a hacer, *vou* y el verbo, sin nada en el medio: *vou viajar "
   "amanhã*, voy a viajar mañana. Es como habla todo el mundo."),
  "p": [("Con las demás personas cambia solo la primera parte: *você vai sair?*, *a gente vai "
    "comer*, *eles vão ver o jogo*.")],
  "ex": [["*Vou viajar* amanhã.", "Voy a viajar mañana."],
   ["A gente *vai comer* na feira.", "Vamos a comer en la feria."],
   ["Você *vai sair* hoje?", "¿Vas a salir hoy?"],
   ["Eles *vão ver* o jogo no Maracanã.", "Van a ver el partido en el Maracaná."]],
  "warn": "La «a» de «voy **a** viajar» no pasa al portugués. *Vou a viajar* es el error más común."},

 {"h": "Planes del fin de semana",
  "r": ("Para preguntar por un plan, *o que você vai fazer no fim de semana?* Para contar el "
   "tuyo, *vou ficar em casa*, me voy a quedar en casa; *vou dar uma volta*, voy a dar una "
   "vuelta."),
  "p": ["*Ficar* es «quedarse», y va sin «me»."],
  "ex": [["*O que você vai fazer* no fim de semana?", "¿Qué vas a hacer el fin de semana?"],
   ["*Vou ficar* em casa e descansar.", "Me voy a quedar en casa a descansar."],
   ["No sábado *vou dar uma volta* em Santa Teresa.", "El sábado voy a dar una vuelta por Santa Teresa."],
   ["No domingo *vai ter* churrasco.", "El domingo va a haber asado."]],
  "warn": ("«Va a haber» es *vai ter*, con el mismo *ter* de *tem*: *no domingo vai ter churrasco*, "
   "el domingo va a haber asado.")},

 {"h": "Falando, comendo, abrindo",
  "q": [{"prompt": "Gerundio de «ler»:",
    "answer": "lendo",
    "options": ["lendo", "lido", "leio"],
    "why": "El gerundio cambia *-er* por *-endo*: *ler → lendo*, sin la «y» de «leyendo»."}],
  "r": ("Para decir «hablando» o «comiendo» cambiás el final del verbo. El final *-ar* pasa a "
    "*-ando*: *falando* es «hablando». El final *-er* pasa a *-endo*: *comendo* es "
    "«comiendo». Y el final *-ir* pasa a *-indo*: *abrindo* es «abriendo»."),
  "p": [("Los que en castellano son raros acá son normales: *lendo* es «leyendo», *indo* es "
     "«yendo» y *dormindo*, «durmiendo». El único que se sale de la regla es *pôr* (poner), "
     "que hace *pondo*.")],
  "table": {"head": ["Infinitivo", "Gerúndio", "Español"],
   "rows": [["falar", "falando", "hablando"],
    ["comer", "comendo", "comiendo"],
    ["abrir", "abrindo", "abriendo"],
    ["ir", "indo", "yendo"],
    ["pôr, ler, dizer", "pondo, lendo, dizendo", "poniendo, leyendo, diciendo"],
    ["ver, vir", "vendo, vindo", "viendo, viniendo"]]},
  "ex": [["*comendo*", "comiendo: -endo, sin «i»"],
   ["*dizendo*, *fazendo*", "diciendo, haciendo: raíz del infinitivo"],
   ["*dormindo*, *pedindo*", "durmiendo, pidiendo: sin cambio de vocal"]],
  "warn": ("No cambies la vocal como en castellano. Decimos «d**i**ciendo», pero es *dizendo*; "
   "«p**i**diendo», pero *pedindo*.")},

 {"h": "Estou comendo: lo que pasa ahora",
  "r": ("Va con *estar*, como en castellano: *estou comendo*, estoy comiendo; *ela está "
   "trabalhando*, está trabajando."),
  "p": [("Al hablar, *estou* se acorta en *tô* y *está*, en *tá*: *tô chegando!*, ¡estoy llegando!"
    " Lo vas a oír todo el tiempo.")],
  "ex": [["*Estou comendo* uma tapioca.", "Estoy comiendo una tapioca."],
   ["Ela *está trabalhando* agora.", "Está trabajando ahora."],
   ["O que vocês *estão fazendo*?", "¿Qué están haciendo?"],
   ["*Tá chovendo* em Botafogo.", "Está lloviendo en Botafogo (habla)."]],
  "more": [("*estou comendo* y *estou a comer* son el mismo tiempo: el primero es la forma brasileña "
    "y el segundo, la europea. En Brasil el gerundio también aparece en frases como *vou "
    "levando* (voy tirando), muy de la charla.")]},

 {"h": "Palavras que não estão no dicionário (1): né, então, olha, tá bom",
  "q": [{"prompt": "—Te ligo amanhã. ¿Cómo aceptás, bien brasileño?", "answer": "Tá bom!", "options": ["Tá bom!", "É bom!", "Né?"], "why": "Para aceptar se dice *tá bom!*; *é bom* opina que algo es bueno, y *né?* pide acuerdo."}],
  "r": "Las muletillas ordenan la charla: *né?* pide acuerdo, *então* arranca o concluye, *olha* llama la atención y *tá bom* acepta.",
  "table": {"head": ["Português", "Español"], "rows": [["né?", "¿no?, ¿viste?"], ["então", "entonces, bueno"], ["olha", "mirá"], ["tá bom", "dale, bueno"]]},
  "ex": [["Tá calor hoje, *né*?", "Hace calor hoy, ¿no?"], ["*Então*, vamos?", "Bueno, ¿vamos?"], ["*Olha*, eu acho que vai chover.", "Mirá, me parece que va a llover."], ["— Te ligo amanhã. — *Tá bom*!", "—Te llamo mañana. —¡Dale!"]],
  "warn": ("*né* es *não é* achicado y *tá* es *está*: son del habla, no de un texto formal. Para "
    "contestar, *tá bom* es «dale». Dicho de una comida o de una cosa, sí es «está bueno»: "
    "*o bolo tá bom*."),
  "tip": "Son de las palabras más frecuentes del portugués hablado: prestales atención en las escuchas. La síntesis, en la semana 38."},

 {"h": "Sotaque da semana: São Paulo",
  "q": [{"prompt": "En São Paulo, ¿qué es o farol?", "answer": "el semáforo", "options": ["el semáforo", "el faro", "la farola"], "why": "En San Pablo, *o farol* es el semáforo; en Río se dice *o sinal*. El de la costa también se llama *farol*."}],
  "r": "El paulistano no chia: la *s* final es *s*, como la tuya. En el interior, la *r* «caipira» se enrosca hacia atrás, como la r inglesa: *porta*.",
  "ex": [["*Meu*, que trânsito!", "¡Che, qué tránsito! (meu = che, en São Paulo)"], ["Vamos tomar um *café* na padaria?", "¿Vamos a tomar un café a la panadería?"], ["*No farol*, vira à direita.", "En el semáforo, doblá a la derecha (farol = semáforo, en SP)"]],
  "tip": "En Río el semáforo es *sinal*; en São Paulo, *farol*. La voz de la app es la estándar: el acento no se oye, las palabras sí."},

 {"h": "Você vem amanhã? Cómo suena una pregunta",
  "q": [{"prompt": "«¿Venís mañana?»",
    "answer": "Você vem amanhã?",
    "options": ["Você vem amanhã?", "Vem você amanhã?", "É que você vem amanhã?"],
    "why": ("El orden no cambia: sujeto, verbo y la voz que sube. «Vem você» es el orden del "
     "castellano, no de la pregunta en Brasil.")},
   {"prompt": "Te dicen «Vou vender o carro». Sorprendido, preguntás…",
    "answer": "Você vai vender o quê?",
    "options": ["Você vai vender o quê?", "Você vai vender o que?", "O quê você vai vender?"],
    "why": "Al final de la frase *o quê* lleva circunflejo, porque ahí carga la voz."}],
  "r": ("Para preguntar sí o no, decís la frase en el mismo orden y subís la voz al final: *você "
   "vem amanhã?*, ¿venís mañana? *Você* se queda adelante."),
  "p": [("Muy a menudo se agrega *é que* después de la palabra que pregunta: *onde é que você "
    "mora?*, ¿dónde vivís? No cambia el sentido."),
   "Para que te confirmen algo, *né?* al final, que es nuestro «¿no?»."],
  "table": {"head": ["Recurso", "Ejemplo", "Para qué"],
   "rows": [["solo el tono", "Você vem amanhã?", "sí o no"],
    ["palabra + é que", "O que é que você quer? Onde é que fica o metrô?", "la pregunta típica del habla"],
    ["palabra al final", "Você vai vender o quê? Você vai morar onde?", "sorpresa, o que te repitan"],
    ["…, né? / …, não é?", "Você é argentino, né?", "que te confirmen"]]},
  "ex": [["*O que é que* você quer?", "¿Qué es lo que querés? / ¿Qué querés?"],
   ["*Onde é que* fica o metrô?", "¿Dónde queda el subte?"],
   ["Você vai vender *o quê*?!", "¿¡Vas a vender qué!?"],
   ["Você é de Rosário, *né*?", "Sos de Rosario, ¿no?"]],
  "warn": "Si la pregunta termina en «qué», lleva sombrerito: *você vai vender o quê?*, ¿vas a vender qué?"},

]},

9: {
"intro": ("Vas a aprender a moverte por la ciudad: dónde estás, adónde vas y cómo llegás. Las "
   "palabras «en», «a», «por» y «de» se parecen a las nuestras, pero no siempre van donde "
   "las pondrías."),
"parts": [
 {"h": "Estar en, ir a, llegar a", "blocks": [0, 1, 2]},
 {"h": "Medios de transporte y el camino", "blocks": [3, 4]},
 {"h": "Desde, hasta y cómo llegar", "blocks": [5, 6, 7]},
],
"blocks": [
 {"h": "Moro no Rio, em Botafogo: dónde",
  "q": [{"prompt": "«Vivo en Río.»",
    "answer": "Moro no Rio.",
    "options": ["Moro no Rio.", "Moro em Rio.", "Moro a Rio."],
    "why": "*Rio* lleva artículo, *o Rio*, y *em + o* se funde: *moro no Rio*; *a* es para ir hacia ahí."}],
  "r": ("Dónde estás o vivís va con *em*. Si el lugar lleva artículo, se juntan: *o Brasil*, *no "
   "Brasil*; *a Lapa*, *na Lapa*. Si no lleva, queda *em*: *em São Paulo*, *em Copacabana*."),
  "p": [("Casi todos los países llevan artículo, y casi ninguna ciudad. *O Rio* es la excepción "
    "que más vas a usar: *moro no Rio*."),
   "Con los barrios no hay regla. Aprendelos con lo que llevan adelante: *na Tijuca*, *em Ipanema*."],
  "table": {"head": ["Con artículo", "Sin artículo"],
   "rows": [["no Brasil, na Argentina", "em Portugal, em Cuba"],
    ["no Rio, na Bahia", "em São Paulo, em Salvador"],
    ["no Leblon, na Lapa, na Tijuca", "em Copacabana, em Ipanema, em Botafogo"],
    ["no Flamengo, no Centro, na Urca", "em Santa Teresa, em Laranjeiras"]]},
  "ex": [["Moro *no* Rio, *em* Botafogo.", "Vivo en Río, en Botafogo."],
   ["Ela trabalha *na* Tijuca.", "Trabaja en Tijuca."],
   ["Estou *em* Buenos Aires.", "Estoy en Buenos Aires."],
   ["Eles moram *no* Brasil.", "Viven en Brasil."]]},

 {"h": "Vou à praia, vou para Salvador",
  "r": ("«Ir a» se dice con *a* o con *para*. Con *a* vas y volvés: *vou à praia*. Con *para* se "
   "entiende que te quedás más tiempo: *vou para Salvador no verão*."),
  "p": [("Al hablar, *para* se vuelve *pra*, y es la que más se usa para todo: *vou pra casa*, "
    "*vou pra praia*. En un texto se escribe entera.")],
  "ex": [["*Vou à* praia.", "Voy a la playa (un rato)."],
   ["*Vou ao* Maracanã.", "Voy al Maracaná."],
   ["*Vou para* Salvador no verão.", "Me voy a Salvador en verano."],
   ["*Vou pra* casa.", "Me voy a casa (pra = para, habla)."],
   ["*Vou no* mercado. (habla)", "Voy al súper."]],
  "warn": "*A* y *a praia* dan *à praia*, con tilde. *Ir a* y *o Maracanã*, *ao Maracanã*."},

 {"h": "Chego ao Rio, chego no Rio",
  "q": [{"prompt": "«Llegamos a Río a las ocho.» (norma escrita)",
    "answer": "Chegamos ao Rio às oito.",
    "options": ["Chegamos ao Rio às oito.", "Chegamos no Rio às oito.", "Chegamos para Rio às oito."],
    "why": "La norma pide *chegar a*, y *a + o Rio* se funde: *ao Rio*; *no Rio* es del habla."}],
  "r": ("«Llegar a» se escribe *chegar a*: *chego ao aeroporto às dez*. Al hablar, casi todo el "
   "mundo dice *chegar em*: *chego no aeroporto*."),
  "p": [("Usá la primera en un mail o un examen y la segunda en una charla. En los ejercicios la "
    "consigna te dice cuál.")],
  "ex": [["*Chego ao* aeroporto às dez.", "Llego al aeropuerto a las diez (norma)."],
   ["*Chego no* aeroporto às dez.", "Íd. (habla)"],
   ["Quando você *chega em* casa?", "¿Cuándo llegás a casa?"],
   ["O ônibus *chega à* rodoviária.", "El micro llega a la terminal."]]},

 {"h": "De ônibus, de metrô, a pé",
  "r": ("En qué viajás va con *de*, sin artículo: *vou de ônibus*, voy en colectivo; *de metrô*, "
   "en subte; *de carro*, en auto. Caminando es *a pé*."),
  "p": ["«Tomar» el colectivo es *pegar*: *pego o ônibus às oito*."],
  "ex": [["Vou *de metrô* até Botafogo.", "Voy en subte hasta Botafogo."],
   ["Ela vai *de ônibus* para o trabalho.", "Va al trabajo en colectivo."],
   ["A gente vai *a pé*.", "Vamos a pie / caminando."],
   ["Eu *pego* o BRT na Barra.", "Tomo el BRT en Barra."],
   ["Vou *de Uber*.", "Voy en Uber."]],
  "warn": "*De pé* es «parado», no «a pie». *Fui de pé* quiere decir que viajaste sin sentarte."},

 {"h": "Pela praia: por dónde",
  "q": [{"prompt": "«Paso por la plaza.»",
    "answer": "Passo pela praça.",
    "options": ["Passo pela praça.", "Passo à praça.", "Passo pelo praça."],
    "why": "*Por + a* se funde siempre: *pela praça*; *pelo* es para los masculinos."}],
  "r": ("Por dónde pasás va con *por*, junto con el artículo: *passo pela praça*, paso por la "
   "plaza; *um passeio pelo centro*. Sin artículo queda sola: *por aqui*, *por Copacabana*."),
  "ex": [["O ônibus passa *pela* praia.", "El colectivo pasa por la playa."],
   ["Um passeio *pelo* centro histórico.", "Un paseo por el centro histórico."],
   ["Você mora *por aqui*?", "¿Vivís por acá?"],
   ["O metrô passa *por* Copacabana.", "El subte pasa por Copacabana."]],
  "more": [("Se funden solo *em, de, a* y *por*. *Com, para, sem, sobre, contra* y *entre* van "
    "siempre aparte: *com a família*, *sem a chave*, *para o Centro*. *Pra* y *pro* se dicen,"
    " pero en un texto no se escriben.")]},

 {"h": "Do Leme até o Leblon",
  "q": [{"prompt": "«Voy caminando hasta la playa.»",
    "answer": "Vou a pé até a praia.",
    "options": ["Vou a pé até a praia.", "Vou de pé até a praia.", "Vou a pé desde a praia."],
    "why": "«Caminando» es *a pé* y «hasta» es *até*; *de pé* es parado, y *desde*, el punto de partida."}],
  "r": ("Para decir de dónde salís va *de*: *saio de casa*, salgo de casa. Para decir hasta "
    "dónde llegás va *até*: *vou até a praia*, voy hasta la playa."),
  "p": ["Para decir de qué día a qué día, se usan *de* y *a*: *de segunda a sexta*, de lunes a viernes."],
  "ex": [["*Venho do* trabalho.", "Vengo del trabajo."],
   ["*Saio de* casa às sete.", "Salgo de casa a las siete."],
   ["Vou a pé *até a* praia.", "Voy caminando hasta la playa."],
   ["*Do* Leme *ao* Leblon tem muita praia.", "Del Leme al Leblon hay mucha playa."],
   ["*Até* amanhã!", "¡Hasta mañana!"]],
  "warn": ("*Desde* se usa sobre todo para el tiempo: *desde ontem* es «desde ayer». Para un lugar "
    "alcanza con *de*: «desde el hotel» es *do hotel*.")},

 {"h": "Cómo llegar",
  "q": [{"prompt": "«Seguís derecho y doblás a la izquierda.»",
    "answer": "Você segue em frente e vira à esquerda.",
    "options": ["Você segue em frente e vira à esquerda.", "Você segue direito e vira à esquerda.", "Você segue à direita e vira à esquerda."],
    "why": "«Derecho», para adelante, es *em frente* o *reto*; *à direita* es a la derecha."}],
  "r": ("Para preguntar cómo llegar se dice *como eu chego ao metrô?*, ¿cómo llego al subte? En "
    "la respuesta vas a oír dos cosas. *Segue em frente*, o *siga em frente*, es «seguí "
    "derecho». *Vira à direita* es «doblá a la derecha»."),
  "p": [("«A la derecha» es *à direita* y «a la izquierda», *à esquerda*. Llevan esa tilde porque "
     "ahí se juntan dos *a*: la de «a» y la de «la».")],
  "ex": [["Com licença, *como eu chego* ao Arpoador?", "Disculpá, ¿cómo llego al Arpoador?"],
   ["Você *segue em frente* e *vira à esquerda*.", "Seguís derecho y doblás a la izquierda."],
   ["É a *segunda* rua *à direita*.", "Es la segunda calle a la derecha."],
   ["Fica *perto* da estação.", "Queda cerca de la estación."],
   ["É *longe*? — Não, é *pertinho*.", "¿Es lejos? — No, es acá nomás."]],
  "warn": ("*Direito* se parece a «derecho», pero no sirve para decir «seguí derecho». Para eso se "
    "dice *em frente* o *reto*."),
  "tip": "Para parar a alguien en la calle se dice *com licença*. Para pedir perdón se dice *desculpa*."},

 {"h": "Obrigado pela ajuda: por y para",
  "q": [{"prompt": "«¡Gracias por la invitación!»",
    "answer": "Obrigado pelo convite!",
    "options": ["Obrigado pelo convite!", "Obrigado pela convite!", "Obrigado para o convite!"],
    "why": "Se agradece *por* algo, y *por + o* se funde: *pelo convite*."},
   {"prompt": "«Llego a eso de las ocho.»",
    "answer": "Chego por volta das oito.",
    "options": ["Chego por volta das oito.", "Chego a isso das oito.", "Chego para as oito."],
    "why": "«A eso de» es *por volta de*, y con la hora se funde: *por volta das oito*."}],
  "r": ("*Por* y *para* se usan casi igual que en castellano. Cambia la forma, porque *por* se "
   "junta con el artículo: gracias por la ayuda es *obrigado **pela** ajuda*."),
  "p": [("Hay dos frases hechas que conviene aprender enteras: *por volta das oito*, a eso de las "
    "ocho, y *pelo menos*, por lo menos."),
   "Con las personas, *para* funciona como en castellano: *para você*, para vos; *para mim*, para mí."],
  "table": {"head": ["Español", "Portugués"],
   "rows": [["gracias por la ayuda / por el regalo", "obrigado pela ajuda / pelo presente"],
    ["a eso de las ocho", "por volta das oito"],
    ["al menos, por lo menos", "pelo menos"],
    ["por teléfono", "por telefone / pelo telefone"],
    ["para el centro (hablado)", "pro Centro (= para o)"]]},
  "ex": [["Obrigada *pela* ajuda!", "¡Gracias por la ayuda! (por + a = pela)"],
   ["A festa começa *por volta das* nove.", "La fiesta empieza a eso de las nueve."],
   ["Custa *pelo menos* cem reais.", "Sale por lo menos cien reales."],
   ["Falo com ela *pelo telefone*.", "Hablo con ella por teléfono."]],
  "more": [("Además del destino, el plazo y para quién es algo, *para* va en *olhar para* alguien "
    "(mirar), *ligar para* alguien (llamar por teléfono), *dar para* (dar a: *a janela dá "
    "para a praça*) y *falta uma hora para*. *Por*, en *apaixonado por* (enamorado de), *por "
    "enquanto* (por ahora) y *por acaso* (por casualidad)."),
   ("Con personas: *trabalho por ela* = en su lugar, la reemplazo; *trabalho para ela* = es "
    "quien me da el trabajo.")]},
]},

10: {
"intro": ("Esta semana hablás de lo tuyo y de lo de los demás: mi casa, tu hermano, el auto de él. "
   "Y también de lo que está cerca o lejos: este, ese, aquel. Se arman como en castellano, "
   "con una trampa: *seu* parece «su», pero casi siempre es «tu»."),
"parts": [
 {"h": "Posesivos y el problema de seu", "blocks": [0, 1, 2]},
 {"h": "Demostrativos y sus contracciones", "blocks": [3, 4, 5]},
 {"h": "La familia", "blocks": [6]},
],
"blocks": [
 {"h": "Meu, minha, seu, nosso",
  "q": [{"prompt": "«mis amigas»",
    "answer": "minhas amigas",
    "options": ["minhas amigas", "minha amigas", "meus amigas"],
    "why": "El posesivo concuerda con lo que se tiene: *amigas* es femenino plural, *minhas*."}],
  "r": ("«Mi» es *meu* o *minha*, según la cosa: *meu pai*, *minha casa*. En plural, *meus "
   "amigos*, *minhas amigas*. «Nuestro» es *nosso, nossa, nossos, nossas*."),
  "p": [("En castellano «mi» no cambia con el género, y por eso cuesta acordarse. Mirá la cosa, no"
    " a la persona: Pedro también dice *minha casa*."),
   "Sirven igual para «mío» y «mía»: *essa mala é minha*, esa valija es mía."],
  "table": {"head": ["Significa", "masc. sing.", "fem. sing.", "masc. pl.", "fem. pl.", "Ejemplo"],
   "rows": [["mi, mío (eu)", "meu", "minha", "meus", "minhas", "*meu* pai, *minhas* amigas"],
    ["tu, tuyo (tu: Sur, Nordeste)", "teu", "tua", "teus", "tuas", "*teu* irmão, *tuas* coisas"],
    ["tu, tuyo (você); su, suyo (o senhor)", "seu", "sua", "seus", "suas", "*sua* casa, *seus* amigos"],
    ["nuestro (nós, a gente)", "nosso", "nossa", "nossos", "nossas", "*nosso* bairro, *nossas* férias"],
    ["de ustedes (vocês)", "o … de vocês", "a … de vocês", "os … de vocês", "as … de vocês", "a casa *de vocês*"]]},
  "ex": [["*minha* mãe e *meu* pai", "mi madre y mi padre"],
   ["*meus* amigos cariocas", "mis amigos cariocas"],
   ["a *nossa* casa em Santa Teresa", "nuestra casa en Santa Teresa"],
   ["Essa mala é *minha*.", "Esa valija es mía."]],
  "more": [("¿Y «su» de él o de ellos? La norma escrita admite *seu* (*o autor e seu livro*), pero al"
    " hablar *seu* se entiende «de *você*». Para terceros se usa *dele, dela, deles, delas*: "
    "lo ves en el bloque de *seu, dele, dela*.")]},

 {"h": "Minha casa o a minha casa",
  "r": ("Delante de «mi» podés poner el artículo o no ponerlo, y significa lo mismo: *minha irmã "
   "mora aqui*, *a minha irmã mora aqui*."),
  "p": [("Si antes viene *em* o *de*, lo más común es ponerlo, y entonces se juntan: *na minha "
    "casa*, *o carro do meu pai*.")],
  "ex": [["*A minha* irmã mora em Niterói.", "Mi hermana vive en Niterói."],
   ["*Minha* irmã mora em Niterói.", "Lo mismo, sin artículo"],
   ["Estou *na minha* casa.", "Estoy en mi casa."],
   ["O carro *do meu* pai é branco.", "El auto de mi papá es blanco."]]},

 {"h": "Seu es «tu»; «de él» es dele",
  "q": [{"prompt": "«El auto de él es negro.» (sin ambigüedad)",
    "answer": "O carro dele é preto.",
    "options": ["O carro dele é preto.", "O seu carro é preto.", "O carro dela é preto."],
    "why": "*Seu* se entiende como «tuyo»; «de él» es *dele*, junto y detrás de la cosa."}],
  "r": ("Cuando hablás con alguien, *seu* se entiende como «tu»: *qual é o seu telefone?*, ¿cuál "
   "es tu teléfono? Para «su» de él, se dice *dele*, y de ella, *dela*."),
  "p": [("Van siempre detrás de la cosa: *o carro dele*, el auto de él; *a mãe dela*, la madre de "
    "ella. Si son varios, *deles* y *delas*.")],
  "table": {"head": ["Quiero decir", "Portugués"],
   "rows": [["tu casa (de você)", "a sua casa"],
    ["la casa de él", "a casa dele"],
    ["la casa de ella", "a casa dela"],
    ["la casa de ellos / de ellas", "a casa deles / delas"],
    ["la casa de ustedes", "a casa de vocês"]]},
  "ex": [["Qual é o *seu* telefone?", "¿Cuál es tu teléfono?"],
   ["O Rafa e a namorada *dele*.", "Rafa y su novia."],
   ["A mãe *dela* é baiana.", "La madre de ella es bahiana."],
   ["O apartamento *deles* fica no Leblon.", "El departamento de ellos queda en Leblon."]],
  "warn": "Con *o senhor* y *a senhora* también va *seu*, y ahí es nuestro «su»: *a sua mala, senhora?*"},

 {"h": "este, esse, aquele",
  "r": ("Son tres, como en castellano: *este* para lo que está cerca de mí, *esse* para lo que "
   "está cerca de vos, *aquele* para lo que está lejos. Cambian igual: *esta praia*, *esses "
   "livros*."),
  "p": [("Al hablar, casi todo el mundo usa *esse* también para lo que tiene en la mano. Vas a oír"
    " *esse aqui*, «este de acá».")],
  "table": {"head": ["Significa", "masc.", "fem.", "masc. pl.", "fem. pl."],
   "rows": [["este (acá, cerca de mí)", "este", "esta", "estes", "estas"],
    ["ese (ahí, cerca de vos)", "esse", "essa", "esses", "essas"],
    ["aquel (allá, lejos de los dos)", "aquele", "aquela", "aqueles", "aquelas"]]},
  "ex": [["*Esta* praia é linda.", "Esta playa es linda."],
   ["*Essa* camisa é sua?", "¿Esa camisa es tuya?"],
   ["*Aquele* morro é o Dois Irmãos.", "Aquel cerro es el Dos Hermanos."],
   ["*Esse* aqui é meu irmão.", "Este de acá es mi hermano (habla)."]]},

 {"h": "isto, isso, aquilo",
  "q": [{"prompt": "«¿Qué es eso?»",
    "answer": "O que é isso?",
    "options": ["O que é isso?", "O que é esse?", "O que é essa?"],
    "why": "Para algo sin nombre va el neutro, *isso*; *esse* y *essa* acompañan a un sustantivo."}],
  "r": ("Cuando no nombrás la cosa, van *isto* (esto), *isso* (eso) y *aquilo* (aquello): *o que "
   "é isso?*, ¿qué es eso? No cambian nunca."),
  "p": [("Si después viene el nombre de la cosa, ya no sirven: *esse livro*, y no *isso livro*. En"
    " castellano pasa igual con «eso» y «ese libro».")],
  "ex": [["O que é *isso*?", "¿Qué es eso?"],
   ["*Isso* mesmo!", "¡Eso mismo! / ¡Exacto!"],
   ["*Isto* é um biscoito Globo.", "Esto es un bizcocho Globo."],
   ["*Aquilo* ali é o Cristo?", "¿Aquello de allá es el Cristo?"]],
  "tip": "*Isso!* solo es «¡eso!», «¡así es!». Lo vas a oír cada vez que digas algo bien."},

 {"h": "Neste, desse, naquele",
  "q": [{"prompt": "«Vivo en este edificio.» (norma)",
    "stem": "Moro ___ prédio.",
    "answer": "neste",
    "options": ["neste", "nesse", "deste"],
    "why": ("*Em + este* se funde en *neste*; *nesse* es «en ese» (al hablar vale también por «en "
     "este»), y *deste*, «de este».")},
   {"prompt": "«Bia está en esa playa.»",
    "stem": "A Bia está ___ praia.",
    "answer": "nessa",
    "options": ["nessa", "nesta", "dessa"],
    "why": "*Em + essa* se funde en *nessa*; *nesta* es «en esta», y *dessa*, «de esa»."},
   {"prompt": "«la casa de aquella señora»",
    "stem": "a casa ___ senhora",
    "answer": "daquela",
    "options": ["daquela", "naquela", "dessa"],
    "why": "*De + aquela* se funde en *daquela*; *naquela* sería «en aquella»."}],
  "r": ("*Em* y *de* también se juntan con estas palabras. «En este» es *neste*; «de ese», "
   "*desse*; «en aquella», *naquela*: *moro neste prédio*, vivo en este edificio."),
  "p": ["Se arman todas de la misma manera: *em* deja una *n* adelante y *de* deja una *d*. Lo demás no cambia. ",
    " De todas estas palabras, *a* solo se junta con *aquele* y su familia: *vou àquele bar*, voy a aquel bar."],
  "table": {"head": ["", "Significa", "Formas", "Ejemplo"],
   "rows": [["em + este / isto", "en este, en esto", "neste, nesta, nestes, nestas, nisto", "*neste* prédio"],
    ["em + esse / isso", "en ese, en eso", "nesse, nessa, nesses, nessas, nisso", "*nessa* praia"],
    ["em + aquele / aquilo", "en aquel, en aquello", "naquele, naquela, naqueles, naquelas, naquilo", "*naquele* dia"],
    ["de + este / isto", "de este, de esto", "deste, desta, destes, destas, disto", "o dono *deste* bar"],
    ["de + esse / isso", "de ese, de eso", "desse, dessa, desses, dessas, disso", "nada *disso*"],
    ["de + aquele / aquilo", "de aquel, de aquello", "daquele, daquela, daqueles, daquelas, daquilo", "a casa *daquela* senhora"],
    ["a + aquele / aquilo", "a aquel, a aquello", "àquele, àquela, àqueles, àquelas, àquilo", "Vou *àquele* bar."]]},
  "ex": [["Moro *neste* prédio.", "Vivo en este edificio."],
   ["A praia *desse* bairro é linda.", "La playa de ese barrio es linda."],
   ["*Naquela* rua tem um boteco.", "En aquella calle hay un bar."],
   ["Não sei nada *disso*.", "No sé nada de eso."],
   ["Vamos *àquele* restaurante?", "¿Vamos a aquel restaurante?"]]},

 {"h": "La familia",
  "q": [{"prompt": "«Mis padres viven en Rosario.»",
    "answer": "Meus pais moram em Rosario.",
    "options": ["Meus pais moram em Rosario.", "Meus parentes moram em Rosario.", "Meus padres moram em Rosario."],
    "why": "*Pais* son los padres; *parentes*, los parientes, y *padres*, los curas."}],
  "r": ("*Os pais* son papá y mamá, y *os irmãos*, los hermanos. *Avô* es el abuelo y *avó*, la "
   "abuela: los distingue solo la última vocal."),
  "p": [("Para la edad entre hermanos se dice *mais velho* (mayor) y *mais novo* (menor): *meu "
    "irmão mais velho*.")],
  "table": {"head": ["Portugués", "Español"],
   "rows": [["o pai / a mãe", "el padre / la madre"],
    ["os pais", "los padres"],
    ["o irmão / a irmã", "el hermano / la hermana"],
    ["o avô / a avó", "el abuelo / la abuela"],
    ["o filho / a filha", "el hijo / la hija"],
    ["o sogro / a sogra", "el suegro / la suegra"],
    ["o marido / a mulher (a esposa)", "el marido / la mujer"],
    ["os parentes", "los parientes"]]},
  "ex": [["Meus *pais* moram em Rosario.", "Mis padres viven en Rosario."],
   ["Tenho dois *irmãos* e uma *irmã*.", "Tengo dos hermanos y una hermana."],
   ["A minha *avó* é mineira.", "Mi abuela es de Minas."],
   ["Ele é o *namorado* da minha prima.", "Es el novio de mi prima."]],
  "warn": ("*Parentes* son todos los parientes, no tus padres. *Namorado* es novio, y *noivo* es el "
   "que ya se va a casar."),
  "more": [("Mayor y menor, dicho de hermanos o de edad: *mais velho* y *mais novo*: *meu irmão mais "
    "velho* (mi hermano mayor), *a irmã mais nova* (la hermana menor). El más chico de todos "
    "es *o caçula* o *a caçula*.")]},
]},

11: {
"intro": ("Llegó el momento de contar lo que pasó. El portugués tiene una sola forma para «comí» y "
   "para «he comido», así que hay menos que elegir. Lo que lleva trabajo son los "
   "irregulares, que son los verbos que más se usan."),
"parts": [
 {"h": "Los regulares y su grafía", "blocks": [0, 1]},
 {"h": "Los irregulares", "blocks": [2, 3, 4]},
 {"h": "Comi = comí y he comido; contar un viaje", "blocks": [5, 6]},
],
"blocks": [
 {"h": "Falei, comi, abri: lo que pasó",
  "q": [{"prompt": "«Ella habló con Juan.»",
    "answer": "Ela falou com o João.",
    "options": ["Ela falou com o João.", "Ela falei com o João.", "Ela fala com o João."],
    "why": "Con *ela*, los verbos en *-ar* terminan en *-ou*: *falou*; *falei* es de *eu*."}],
  "r": ("Los verbos en *-ar* hacen *falei* (hablé) y *falou* (habló). Los que terminan en *-er*, "
   "*comi* y *comeu*. Los que terminan en *-ir*, *abri* y *abriu*."),
  "p": [("Con «él», «ella» y *você* escuchá la *u* del final: *falou*, *comeu*, *abriu*. Es la "
    "marca de esa persona."),
   "*Nós falamos* sirve para hoy y para ayer, igual que nuestro «hablamos»."],
  "table": {"head": ["", "falar", "comer", "abrir"],
   "rows": [["eu", "falei", "comi", "abri"],
    ["tu", "falaste", "comeste", "abriste"],
    ["ele / você", "falou", "comeu", "abriu"],
    ["nós", "falamos", "comemos", "abrimos"],
    ["eles / vocês", "falaram", "comeram", "abriram"]]},
  "ex": [["Ontem eu *trabalhei* muito.", "Ayer trabajé mucho."],
   ["Ela *comeu* uma feijoada.", "Comió una feijoada."],
   ["Eles *abriram* a loja cedo.", "Abrieron el negocio temprano."],
   ["A gente *dançou* na Lapa.", "Bailamos en Lapa."]],
  "warn": "«Hablaron» es *falaram*, con *-am*. El *-aron* del castellano sale solo y hay que frenarlo.",
  "tip": "*nós falamos* sirve para «hablamos» de hoy y de ayer: el contexto (*ontem*) decide."},

 {"h": "Cheguei, paguei, fiquei",
  "r": ("Con *eu*, algunos verbos cambian una letra para sonar igual que en el infinitivo: "
   "*chegar*, *cheguei*; *ficar*, *fiquei*. Es lo que hacemos con «llegué» y «toqué»."),
  "p": [("Los que tienen *ç* la pierden, porque delante de *e* la *c* ya suena como «s»: "
    "*começar*, *comecei*.")],
  "table": {"head": ["Infinitivo", "eu", "ele"],
   "rows": [["ficar", "fiquei", "ficou"],
    ["tocar", "toquei", "tocou"],
    ["chegar", "cheguei", "chegou"],
    ["pagar", "paguei", "pagou"],
    ["começar", "comecei", "começou"],
    ["almoçar", "almocei", "almoçou"]]},
  "ex": [["*Cheguei* ao Rio no sábado.", "Llegué a Río el sábado."],
   ["*Fiquei* numa pousada em Paraty.", "Me quedé en una posada en Paraty."],
   ["*Paguei* com Pix.", "Pagué con Pix."],
   ["*Comecei* o curso ontem.", "Empecé el curso ayer."]]},

 {"h": "Fui, tive, estive, fiz",
  "q": [{"prompt": "«Ayer fui a la playa.»",
    "answer": "Ontem fui à praia.",
    "options": ["Ontem fui à praia.", "Ontem foi à praia.", "Ontem vou à praia."],
    "why": "*Fui* es «yo fui»; *foi* es de él o de ella, aunque al oído parezca al revés."},
   {"prompt": "«Tuvimos suerte.»",
    "answer": "Tivemos sorte.",
    "options": ["Tivemos sorte.", "Tiveram sorte.", "Temos tido sorte."],
    "why": "*Ter* hace *eu tive, nós tivemos, eles tiveram*, con *i* donde el castellano pone «u»."}],
  "r": ("*Ser* e *ir* tienen el mismo pasado, igual que en castellano: *fui* puede ser «fui a la "
   "playa» o «fui profesor». *Ter* hace *tive*, tuve; *estar*, *estive*, estuve; *fazer*, "
   "*fiz*, hice."),
  "p": [("Con «él» y *você* cambia la vocal: *foi*, *teve*, *esteve*, *fez*. Aprendelos de a "
    "pares, *tive* y *teve*, *fiz* y *fez*.")],
  "table": {"head": ["", "ser / ir", "ter", "estar", "fazer"],
   "rows": [["eu", "fui", "tive", "estive", "fiz"],
    ["tu", "foste", "tiveste", "estiveste", "fizeste"],
    ["ele / você", "foi", "teve", "esteve", "fez"],
    ["nós", "fomos", "tivemos", "estivemos", "fizemos"],
    ["eles / vocês", "foram", "tiveram", "estiveram", "fizeram"]]},
  "ex": [["*Fui* ao Pão de Açúcar.", "Fui al Pan de Azúcar."],
   ["O show *foi* incrível.", "El show fue increíble."],
   ["*Tive* um problema no hotel.", "Tuve un problema en el hotel."],
   ["Você já *esteve* em Salvador?", "¿Ya estuviste en Salvador?"],
   ["O que vocês *fizeram* ontem?", "¿Qué hicieron ayer?"]],
  "warn": "*Fui* es yo y *foi* es él. Se confunden mucho porque suenan parecido a «fue» y «fui» cambiados."},

 {"h": "Pude, quis, disse, trouxe",
  "r": ("Son los mismos irregulares que en castellano, y se parecen: *pude* (pude), *quis* "
   "(quise), *disse* (dije), *soube* (supe), *trouxe* (traje), *pus* (puse)."),
  "p": [("Cuatro son iguales para *eu* y para *você*: *quis, disse, soube, trouxe*. Por eso en "
    "ellos conviene decir quién: *ela disse*, *eu disse*.")],
  "table": {"head": ["", "eu", "ele / você", "eles"],
   "rows": [["poder", "pude", "pôde", "puderam"],
    ["querer", "quis", "quis", "quiseram"],
    ["dizer", "disse", "disse", "disseram"],
    ["saber", "soube", "soube", "souberam"],
    ["trazer", "trouxe", "trouxe", "trouxeram"],
    ["pôr", "pus", "pôs", "puseram"]]},
  "ex": [["Não *pude* ir ao jogo.", "No pude ir al partido."],
   ["Ela *disse* que sim.", "Dijo que sí."],
   ["Ele não *quis* sair.", "No quiso salir."],
   ["*Soube* da festa ontem.", "Me enteré de la fiesta ayer."],
   ["Quem *trouxe* o violão?", "¿Quién trajo la guitarra?"]],
  "warn": "La *x* de *trouxe* suena como «s»: «tróusi».",
  "tip": "*Soube* es también «me enteré»: *soube da festa ontem*, me enteré de la fiesta ayer."},

 {"h": "Vi, vim, dei: ver, venir, dar",
  "q": [{"prompt": "«Él vino a la fiesta.»",
    "answer": "Ele veio à festa.",
    "options": ["Ele veio à festa.", "Ele viu à festa.", "Ele vim à festa."],
    "why": "«Vino», de *vir*, es *veio*; *viu* es «vio», de *ver*, y *vim* es «vine»."}],
  "r": ("*Ver* hace *vi* (vi) y *viu* (vio). *Vir* hace *vim* (vine) y *veio* (vino). *Dar*, "
   "*dei* (di) y *deu* (dio)."),
  "p": [("Los dos primeros se confunden. *Vim* con *m* es de venir, y sale por la nariz. *Veio* es"
    " «vino», y no se parece a nada: hay que aprenderlo.")],
  "table": {"head": ["", "ver", "vir", "dar"],
   "rows": [["eu", "vi", "vim", "dei"],
    ["tu", "viste", "vieste", "deste"],
    ["ele / você", "viu", "veio", "deu"],
    ["nós", "vimos", "viemos", "demos"],
    ["eles / vocês", "viram", "vieram", "deram"]]},
  "ex": [["*Vi* o pôr do sol no Arpoador.", "Vi la puesta de sol en el Arpoador."],
   ["Ela *veio* de Recife.", "Vino de Recife."],
   ["*Vim* de ônibus.", "Vine en micro."],
   ["Ele *deu* um presente para a Bia.", "Le dio un regalo a Bia."]],
  "warn": "Decir *ele viu à festa* por «vino a la fiesta» es el cruce más común. Es *ele veio à festa*."},

 {"h": "Comi: «comí» y también «he comido»",
  "q": [{"prompt": "«Hoy he comido mucho.»",
    "answer": "Hoje eu comi muito.",
    "options": ["Hoje eu comi muito.", "Hoje eu tenho comido muito.", "Hoje eu hei comido muito."],
    "why": "Lo que hiciste hoy también va en una sola palabra, *comi*: «he comido» no pasa al portugués."}],
  "r": ("Para todo lo que ya pasó hay una sola forma. *Hoje eu acordei cedo*, hoy me desperté "
   "temprano. *Você já foi a Paraty?*, ¿alguna vez fuiste a Paraty?"),
  "p": ["Es como hablamos nosotros: decimos «hoy comí mucho» y no «hoy he comido».",
   "«Todavía no» es *ainda não*: *ainda não almocei*, todavía no almorcé. «Ya» es *já*."],
  "ex": [["Hoje eu *acordei* cedo.", "Hoy me desperté / me he despertado temprano."],
   ["Você já *foi* a Paraty?", "¿Ya fuiste / has ido a Paraty?"],
   ["Ainda não *almocei*.", "Todavía no almorcé."],
   ["Nunca *comi* acarajé.", "Nunca comí acarajé."]],
  "warn": ("*Tenho comido* existe, pero es otra cosa: «vengo comiendo», algo que se repite "
   "últimamente. Lo ves en la semana 21.")},

 {"h": "Contar un viaje",
  "r": ("Para que se siga lo que contás, ordenalo: *primeiro* (primero), *depois* (después), *no "
   "fim* (al final). Al hablar se usa muchísimo *aí*, «ahí»: *aí começou a chover*, y ahí "
   "empezó a llover."),
  "p": ["Para decir cuándo: *ontem* (ayer), *anteontem* (anteayer), *semana passada* (la semana pasada)."],
  "ex": [["*Ontem* a gente foi a Niterói.", "Ayer fuimos a Niterói."],
   ["*Primeiro* pegamos a barca.", "Primero tomamos el barco."],
   ["*Depois* almoçamos no MAC.", "Después almorzamos en el MAC."],
   ["*Aí* começou a chover.", "Ahí empezó a llover."],
   ["*No fim*, voltamos de Uber.", "Al final, volvimos en Uber."]],
  "more": [("«Hace dos semanas» se dice *há duas semanas* o *faz duas semanas*, y las dos van bien: "
    "*cheguei há duas semanas*; *faz três dias que voltei*, hace tres días que volví.")]},
]},

12: {
"intro": ("Esta semana aprendés a pedirle algo a alguien, a contar tu rutina y a arreglarte en una "
   "farmacia. Para dar una orden hay dos maneras: una se escribe y la otra se dice, y las "
   "dos las vas a ver todos los días en Brasil."),
"parts": [
 {"h": "El imperativo: escrito y hablado", "blocks": [0, 1, 11, 2]},
 {"h": "Reflexivos y la rutina", "blocks": [3, 4, 5]},
 {"h": "En la farmacia y en la cocina", "blocks": [6]},
 {"h": "Pedir perdón, reclamar y las respuestas cortas", "blocks": [7, 8, 10, 9]},
],
"blocks": [
 {"h": "Fale, coma, abra: la orden que se escribe",
  "q": [{"prompt": "«Hable más despacio, por favor.» (a você)",
    "answer": "Fale mais devagar, por favor.",
    "options": ["Fale mais devagar, por favor.", "Falem mais devagar, por favor.", "Falo mais devagar, por favor."],
    "why": "La orden a *você* en *-ar* cambia la *a* por *e*: *fale*; *falem* es para varios."}],
  "r": ("Esta orden aparece en carteles y recetas, y se usa con desconocidos. Funciona como "
    "nuestro «hable», «coma», «abra». Los verbos en *-ar* terminan en *-e*, *fale*, y los "
    "demás terminan en *-a*: *coma*, *abra*."),
  "p": [("Si el verbo es raro con *eu*, la orden sale de ahí. De *faço* sale *faça* (haga), de "
     "*digo* sale *diga* y de *venho* sale *venha* (venga)."),
    "Si les hablás a varios, agregá una *-m*: *falem* (hablen), *comam* (coman)."],
  "table": {"head": ["Infinitivo", "eu (presente)", "você", "vocês"],
   "rows": [["falar", "falo", "fale", "falem"],
    ["comer", "como", "coma", "comam"],
    ["abrir", "abro", "abra", "abram"],
    ["fazer", "faço", "faça", "façam"],
    ["dizer", "digo", "diga", "digam"],
    ["vir", "venho", "venha", "venham"]]},
  "ex": [["*Fale* devagar, por favor.", "Hable despacio, por favor."],
   ["*Abra* a janela.", "Abra la ventana."],
   ["*Faça* o favor de esperar.", "Haga el favor de esperar."],
   ["*Tomem* cuidado!", "¡Tengan cuidado!"],
   ["*Seja* paciente e *vá* devagar.", "Sea paciente y vaya despacio."]],
  "warn": ("Hay unos pocos que no salen de ningún lado, se usan mucho y se aprenden de memoria: "
    "*seja* (sea), *vá* (vaya), *esteja* (esté) y *dê* (dé)."),
  "more": [("Los seis irregulares, en uso: *seja bem-vindo* (sea bienvenido), *esteja aqui cedo* "
    "(esté acá temprano), *vá pela praia* (vaya por la playa), *dê uma olhada* (eche un "
    "vistazo), *saiba mais* (sepa más, en anuncios), *queira sentar* (tome asiento, muy "
    "formal).")]},

 {"h": "Fala, olha, vem cá: la orden que se dice",
  "q": [{"prompt": "«Pasame la sal.» (con amigos)",
    "answer": "Me passa o sal.",
    "options": ["Me passa o sal.", "Passa-me o sal.", "Me passo o sal."],
    "why": "Entre amigos el pronombre va adelante: *me passa*; *passa-me* suena a Portugal."},
   {"prompt": "«Mirá esto.» (con amigos)",
    "answer": "Olha isso.",
    "options": ["Olha isso.", "Olhas isso.", "Mira isso."],
    "why": "La orden del habla es igual a la forma de *ele*: *olha*; *mirar* en portugués es apuntar."}],
  "r": ("Entre amigos casi nadie dice *fale*. Se usa la misma forma que con «él». *Ele olha* es "
    "«él mira», y *olha!* es «¡mirá!». Pasa lo mismo con *fala!*, ¡hablá!, y con *come!*, "
    "¡comé!"),
  "p": [("El *me* va adelante del verbo, y es lo que más extraña a un argentino. «Pasame la sal» "
     "es *me passa o sal* y «llamame mañana» es *me liga amanhã*."),
    "Hay tres órdenes que vas a oír a cada rato: *vem cá* es «vení», *vai* es «andá» y *senta aí* es «sentate»."],
  "table": {"head": ["Infinitivo", "Habla", "Escrito / formal"],
   "rows": [["olhar", "olha!", "olhe!"],
    ["vir", "vem!", "venha!"],
    ["ir", "vai!", "vá!"],
    ["fazer", "faz!", "faça!"],
    ["dizer", "diz! / fala!", "diga!"]]},
  "ex": [["*Olha* o Cristo ali!", "¡Mirá el Cristo ahí!"],
   ["*Vem* cá!", "¡Vení para acá!"],
   ["*Fala* sério!", "¡No te puedo creer! / ¡Hablá en serio!"],
   ["*Senta* aí.", "Sentate ahí."],
   ["*Me passa* o sal? *Me liga* amanhã.", "¿Me pasás la sal? Llamame mañana."]],
  "tip": "Con un amigo se dice *fala*. Con un cliente o con una persona mayor se dice *fale*."},

 {"h": "Não fale, não faça",
  "q": [{"prompt": "«¡No hagas eso!» (formal, escrito)",
    "answer": "Não faça isso!",
    "options": ["Não faça isso!", "Não fez isso!", "Não fazes isso!"],
    "why": "En lo formal, la orden de *fazer* es *faça*, con *não* o sin él; *fazes* es «hacés»."}],
  "r": ("Para decir que no, agregá *não* a la forma escrita: *não fale alto*, *não se preocupe*. "
   "Al hablar también se oye con la otra: *não faz isso!*, ¡no hagas eso!"),
  "ex": [["*Não fale* alto.", "No hable fuerte."],
   ["*Não esqueça* o protetor solar.", "No te olvides del protector."],
   ["*Não faz* isso! (habla)", "¡No hagas eso!"],
   ["*Não se preocupe*.", "No se preocupe."]],
  "warn": "*Não fales*, con *-s*, sale por «no hables». Con *você* no hay *-s*."},

 {"h": "Eu me levanto, você se chama",
  "q": [{"prompt": "«Me levanto a las siete.» (como se dice en Brasil)",
    "answer": "Eu me levanto às sete.",
    "options": ["Eu me levanto às sete.", "Eu levanto-me às sete.", "Eu se levanto às sete."],
    "why": "En Brasil el pronombre va delante, y con *eu* es *me*: *eu me levanto*."}],
  "r": ("Van como en castellano, con la palabrita delante del verbo: *eu me levanto*, me levanto;"
   " *ela se veste*, se viste."),
  "p": [("Con *você* y con *a gente* va *se*, porque llevan el verbo de «él»: *como você se "
    "chama?*, ¿cómo te llamás?; *a gente se vê amanhã*, nos vemos mañana.")],
  "table": {"head": ["", "levantar-se", "chamar-se"],
   "rows": [["eu", "me levanto", "me chamo"],
    ["tu", "te levantas", "te chamas"],
    ["ele / você", "se levanta", "se chama"],
    ["nós", "nos levantamos", "nos chamamos"],
    ["eles / vocês", "se levantam", "se chamam"]]},
  "ex": [["Eu *me levanto* às seis.", "Me levanto a las seis."],
   ["Como você *se chama*?", "¿Cómo te llamás?"],
   ["A gente *se vê* amanhã.", "Nos vemos mañana."],
   ["Ela *se veste* rápido.", "Se viste rápido."]],
  "warn": "*Você te chama* sale por «vos te llamás». La que va con *você* es *se*.",
  "more": [("La norma escrita tradicional no empieza la frase con pronombre (*Chamo-me Ana*), pero en"
    " Brasil, al hablar y en lo escrito informal, se dice *Me chamo Ana*. Con imperativo "
    "formal va detrás: *sente-se*, *levante-se*. Lo verás completo en la semana 16.")]},

 {"h": "Acordo, lembro, sento: sin «me»",
  "r": ("Varios verbos que en castellano llevan «me» en Brasil van solos: *acordo às sete*, me "
   "despierto a las siete; *esqueci a chave*, me olvidé la llave; *eles casaram*, se "
   "casaron."),
  "p": ["No hay regla: se aprenden de a uno. Si dudás, probá sin *me*, que es lo más frecuente al hablar."],
  "ex": [["Eu *acordo* às sete.", "Me despierto a las siete."],
   ["Você *lembra* do João?", "¿Te acordás de João?"],
   ["Eles *casaram* em Búzios.", "Se casaron en Búzios."],
   ["*Senta* aqui!", "¡Sentate acá!"],
   ["*Esqueci* a chave.", "Me olvidé la llave."]],
  "warn": "*Acordar* es despertarse. «Acordarse» es *lembrar*: *você lembra do João?*, ¿te acordás de João?"},

 {"h": "La rutina: tomar banho, escovar os dentes",
  "r": ("Así se cuenta una mañana: *acordar* (despertarse), *tomar banho* (ducharse), *escovar "
    "os dentes* (cepillarse los dientes), *se vestir* (vestirse), *tomar café* (desayunar) y "
    "*sair* (salir). A la noche se usan *voltar* (volver) y *deitar* (acostarse)."),
  "p": [("Cuando nombrás una parte del cuerpo, no se dice «me». *Escovo os dentes* es «me cepillo "
     "los dientes» y *lavo as mãos*, «me lavo las manos». Ya se entiende que son tus dientes "
     "y tus manos.")],
  "ex": [["*Tomo banho* de manhã.", "Me ducho a la mañana."],
   ["Ela *escova os dentes*.", "Se cepilla los dientes."],
   ["A gente *toma café* às oito.", "Desayunamos a las ocho."],
   ["*Me deito* à meia-noite.", "Me acuesto a medianoche."]],
  "warn": "*Banho* es la ducha o el baño que te das. El cuarto es *o banheiro*."},

 {"h": "Farmacia, cuerpo y recetas",
  "q": [{"prompt": "«Me duele la espalda.»",
    "answer": "Estou com dor nas costas.",
    "options": ["Estou com dor nas costas.", "Estou com dor na costa.", "Estou com dor nos ombros."],
    "why": "«La espalda» es *as costas*, siempre en plural; *a costa* es la del mar."}],
  "r": ("«Me duele la cabeza» se dice *estou com dor de cabeça*, «estoy con dolor de cabeza». "
   "También *dói*, «duele»: *dói o joelho*, me duele la rodilla."),
  "p": [("En la farmacia y en las recetas vas a leer las órdenes que se escriben: *tome este "
    "remédio*, *corte a cebola*, *misture tudo*, mezcle todo.")],
  "table": {"head": ["Parte", "Português"],
   "rows": [["cabeza / garganta", "a cabeça / a garganta"],
    ["espalda", "as costas"],
    ["panza / estómago", "a barriga / o estômago"],
    ["rodilla / hombro", "o joelho / o ombro"],
    ["cuello", "o pescoço"]]},
  "ex": [["*Estou com dor de* cabeça.", "Me duele la cabeza."],
   ["*Dói* o joelho.", "Me duele la rodilla."],
   ["*Tome* este remédio de oito em oito horas.", "Tome este remedio cada ocho horas."],
   ["*Beba* muita água e *descanse*.", "Tome mucha agua y descanse."],
   ["*Corte* a cebola e *misture* tudo.", "Corte la cebolla y mezcle todo."]],
  "warn": "La espalda es *as costas*, siempre en plural: *estou com dor nas costas*."},

 {"h": "Palavras que não estão no dicionário (2): imagina, pode deixar, poxa, nossa",
  "q": [{"prompt": "—Obrigada pela ajuda! ¿Qué respondés?", "answer": "Imagina!", "options": ["Imagina!", "Poxa!", "Nossa!"], "why": "*Imagina!* contesta un gracias, como «¡de nada!»; *poxa* lamenta y *nossa* se asombra."}],
  "r": "Respuestas cortas bien brasileñas: *imagina!* (de nada), *pode deixar!* (yo me ocupo), *poxa* (lástima, fastidio), *nossa!* (sorpresa).",
  "ex": [["— Obrigada pela ajuda! — *Imagina!*", "—¡Gracias por la ayuda! —¡De nada!"], ["— Leva o lixo? — *Pode deixar!*", "—¿Sacás la basura? —¡Dejá, yo me ocupo!"], ["*Poxa*, que pena!", "¡Uh, qué lástima!"], ["*Nossa*, que calor!", "¡Uy, qué calor!"]],
  "warn": "*imagina* después de un «gracias» no es «imaginá»: es «de nada, no es nada».",
  "tip": "*Nossa* viene de *Nossa Senhora*; *poxa* es la versión suave de una mala palabra."},

 {"h": "Pedir desculpas e reclamar",
  "q": [{"prompt": "Llegaste tarde a encontrarte con un amigo. Elegí lo más natural.",
    "answer": "Foi mal, me atrasei!",
    "options": ["Foi mal, me atrasei!", "Com licença, me atrasei!", "De nada, me atrasei!"],
    "why": ("*Foi mal* es el «perdón» entre amigos; *com licença* pide permiso y *de nada* contesta "
     "un gracias.")}],
  "r": ("Para pedir perdón, *desculpa* sirve casi siempre. Con amigos también se dice *foi mal*, "
    "que es como «uh, perdón». Para algo serio, como una muerte, se dice *sinto muito*, lo "
    "siento mucho."),
  "p": [("Si querés reclamar sin pelear, empezá suave. *Olha, acho que teve um engano* es «mire, "
     "creo que hubo un error».")],
  "ex": [["*Desculpa* o atraso!", "¡Perdón por la demora!"],
   ["*Foi mal*, esqueci!", "¡Uh, perdón, me olvidé!"],
   ["*Sinto muito* pela sua avó.", "Lo siento mucho por tu abuela."],
   ["*Olha, acho que teve um engano*: pedi sem cebola.", "Mire, creo que hubo un error: pedí sin cebolla."],
   ["*Com licença*, posso passar?", "Permiso, ¿puedo pasar?"]],
  "warn": "*Com licença* es «permiso», para pasar o interrumpir. No sirve para disculparte."},

 {"h": "Sotaque da semana: Minas Gerais",
  "q": [{"prompt": "En Minas, «Me passa esse trem» quiere decir…", "answer": "Pasame esa cosa.", "options": ["Pasame esa cosa.", "Pasame ese tren.", "Pasame ese trago."], "why": "En Minas, *trem* es cualquier cosa: «pasame eso». El tren también es *trem*, pero nadie lo pasa por la mesa."}],
  "r": "El mineiro «se come» sílabas (*pó pô* = *pode pôr*) y tiene su muletilla: *uai*, sorpresa o evidencia. *Trem* es «cosa», cualquier cosa.",
  "ex": [["*Uai*, cê não vem?", "¿Eh? ¿No venís? (uai: sorpresa)"], ["Me passa esse *trem* aí.", "Pasame esa cosa (trem = cosa, en Minas)"], ["Ô, *sô*, vem cá!", "¡Eh, señor, vení! (sô = senhor)"]],
  "tip": "La voz de la app es la estándar: el acento no se oye, las palabras sí."},

 {"h": "Cafezinho, minutinho",
  "q": [{"prompt": "«¿Un cafecito?»",
    "answer": "Um cafezinho?",
    "options": ["Um cafezinho?", "Um cafezal?", "Um cafezão?"],
    "why": "*Café* termina en vocal fuerte y suma *-zinho*: *cafezinho*; *cafezal* es la plantación."}],
  "r": ("Nuestro «-ito» es *-inho*: *casa*, *casinha*; *minuto*, *minutinho*. Si la palabra "
   "termina con fuerza en la última vocal, o por la nariz, va *-zinho*: *café*, *cafezinho*;"
   " *pão*, *pãozinho*."),
  "p": [("Se usa tanto como en Argentina, y para lo mismo: no habla de tamaño, sino de cariño o de"
    " pedir con suavidad.")],
  "ex": [["Vamos tomar um *cafezinho*?", "¿Vamos a tomar un cafecito?"],
   ["Só um *minutinho*!", "¡Un minutito!"],
   ["Volto *rapidinho*.", "Vuelvo enseguida."],
   ["Fica *pertinho* da praia.", "Queda cerquita de la playa."],
   ["Fala *devagarinho*, por favor.", "Hablá despacito, por favor."]]},

 {"h": "Me liga, te ligo",
  "q": [{"prompt": "«Eu te ligo amanhã.» ¿Quién llama a quién?",
    "answer": "Yo te llamo a vos.",
    "options": ["Yo te llamo a vos.", "Vos me llamás a mí.", "Yo me llamo así."],
    "why": ("*Eu* es el que llama y *te*, el llamado. Al revés sería *você me liga*. Y llamarse es "
     "*eu me chamo*.")}],
  "r": ("*Me* y *te* también marcan a quién le llega la acción. *Te vejo lá* es «te veo allá» y "
    "*me dá uma ajuda?* es «¿me das una mano?». Van delante del verbo."),
  "p": [("Mirá el final del verbo para saber quién hace la acción. *Te ligo* termina en *-o*: "
    "llamo yo. *Me liga* no: llamás vos.")],
  "ex": [["*Me liga* amanhã.", "Llamame mañana."],
   ["*Te vejo* lá!", "¡Te veo allá!"],
   ["*Me dá* uma ajuda?", "¿Me das una mano?"],
   ["Eu *te ligo* à noite.", "Te llamo a la noche."],
   ["*Te amo*.", "Te amo."]]},

]},

13: {
"intro": ("Esta semana no hay teoría nueva. Es el repaso de la primera estación, para entrar al "
   "examen con las cosas claras. Si algo no te suena, volvé a la semana donde lo aprendiste."),
"parts": [
 {"h": "Repaso: palabras, artículos y contracciones", "blocks": [0, 1, 2]},
 {"h": "Repaso: el presente y el perfeito", "blocks": [3, 4, 5]},
 {"h": "Repaso: posesivos, lugares y las trampas", "blocks": [6, 7]},
],
"blocks": [
 {"h": "Limões, animais, homens: plurales y géneros",
  "q": [{"prompt": "Plural de «a estação»:",
    "answer": "as estações",
    "options": ["as estações", "os estações", "as estação"],
    "why": ("Pista: «estaciones» termina en *-ones*, y entonces va *-ões*: *estações*. Y sigue siendo"
     " femenina: *as*.")}],
  "r": ("Las palabras en *-ão* casi siempre hacen *-ões*, las que terminan en *-l*, *-is*, y las "
   "que terminan en *-m*, *-ns*. Y acordate de las que tienen el género cambiado: *o leite*,"
   " *a viagem*, *a árvore*."),
  "ex": [["limão → *limões*, pão → *pães*, mão → *mãos*", "los tres plurales de -ão"],
   ["animal → *animais*, papel → *papéis*", "-l → -is"],
   ["homem → *homens*", "-m → -ns"],
   ["*o* leite, *o* sangue, *a* ponte, *a* viagem", "géneros al revés"]]},

 {"h": "Na praia, do Rio, neste prédio",
  "r": ("*Em*, *de*, *a* y *por* se juntan con el artículo, y no es opcional: *na*, *do*, *ao*, "
   "*pela*. *Em* y *de* se juntan también con «este» y con «él»: *neste*, *dele*."),
  "table": {"head": ["", "o", "a", "este", "aquele", "ele"],
   "rows": [["em (en)", "no", "na", "neste", "naquele", "nele (semana 14)"],
    ["de (de)", "do", "da", "deste", "daquele", "dele"],
    ["a (a)", "ao", "à", "a este (separado)", "àquele", "a ele (separado)"],
    ["por (por)", "pelo", "pela", "por este (separado)", "por aquele (separado)", "por ele (separado)"]]},
  "ex": [["Estou *na* praia *do* Leblon.", "Estoy en la playa de Leblon."],
   ["Vou *ao* Maracanã e depois *à* Lapa.", "Voy al Maracaná y después a Lapa."],
   ["Passo *pelo* calçadão.", "Paso por la rambla."],
   ["Moro *neste* prédio; o carro *dele* está na rua.", "Vivo en este edificio; el auto de él está en la calle."],
   ["Vamos *àquele* bar *da* esquina?", "¿Vamos a aquel bar de la esquina?"]]},

 {"h": "Adjetivos, números y muito",
  "r": ("*Muito* no cambia cuando es «muy» y cambia cuando es «mucho»: *muito bonitas*, *muitas "
   "amigas*. Y el uno, el dos y las centenas cambian con lo que contás: *duas cervejas*, "
   "*duzentas pessoas*."),
  "ex": [["*muito* bonitas / *muitas* amigas", "muy lindas / muchas amigas"],
   ["*duas* cervejas, vinte e *uma* pessoas", "números con género"],
   ["olhos *azuis*, exercícios *fáceis*", "plurales en -l"],
   ["Ela é *portuguesa*; ele é *alemão*.", "nacionalidades"]]},

 {"h": "Eu faço, você faz, a gente vai",
  "r": ("*Você* y *a gente* llevan el verbo de «él». Los irregulares cambian casi todos solo con "
   "*eu*: *faço*, *posso*, *sei*, *vejo*, *saio*, *durmo*."),
  "table": {"head": ["", "falar", "ir", "fazer", "poder"],
   "rows": [["eu", "falo", "vou", "faço", "posso"],
    ["ele / você / a gente", "fala", "vai", "faz", "pode"],
    ["nós", "falamos", "vamos", "fazemos", "podemos"],
    ["eles / vocês", "falam", "vão", "fazem", "podem"]]},
  "ex": [["*A gente vai* à praia?", "¿Vamos a la playa?"],
   ["*Você quer* um mate?", "¿Querés un mate?"],
   ["Ela *dorme* pouco.", "Duerme poco: en portugués no hay «ue»."]]},

 {"h": "Vou viajar, estou comendo",
  "r": ("Lo que vas a hacer, *vou viajar*, sin la «a» del castellano. Lo que está pasando ahora, "
   "*estou comendo*."),
  "ex": [["*Vou viajar* amanhã.", "Voy a viajar mañana."],
   ["*Estou comendo* um pastel.", "Estoy comiendo una empanada."],
   ["O que você *está fazendo*?", "¿Qué estás haciendo?"]]},

 {"h": "Fui, vi, vim, trouxe: lo que pasó",
  "q": [{"prompt": "«Anoche vinieron a casa.»",
    "answer": "Ontem à noite eles vieram aqui em casa.",
    "options": ["Ontem à noite eles vieram aqui em casa.", "Ontem à noite eles viram aqui em casa.", "Ontem à noite eles vêm aqui em casa."],
    "why": "«Vinieron», de *vir*, es *vieram*; *viram* es «vieron», de *ver*, y *vêm*, «vienen»."}],
  "r": ("Para contar lo que pasó alcanza con una sola palabra. *Falei* es «hablé» y también «he "
    "hablado». Lo mismo pasa con *comi*, comí, y con *abri*, abrí."),
  "p": [("Los irregulares que más vas a usar son *fui* (fui), *tive* (tuve), *fiz* (hice), "
     "*disse* (dije), *vi* (vi), *vim* (vine) y *trouxe* (traje).")],
  "ex": [["*Fui* ao Rio e *vi* o Cristo.", "Fui a Río y vi el Cristo."],
   ["Ela *veio* e *trouxe* um bolo.", "Vino y trajo una torta."],
   ["Hoje eu *comi* muito.", "Hoy comí / he comido mucho."]],
  "warn": ("Hay tres pares que se cruzan siempre. *Fui* es «yo fui» y *foi* es «él fue». *Vi* es de "
    "*ver*, y *vim*, «vine», es de *vir*. *Viu* es «vio» y *veio* es «vino».")},

 {"h": "O carro dele, no Rio, vira à direita",
  "r": ("*Seu* es «tu», y para «de él», *dele* detrás. Dónde estás, con *em*; en qué viajás, con "
   "*de*. Para dar una orden, *vira!* al hablar y *vire* al escribir."),
  "ex": [["O carro *dele* é vermelho.", "El auto de él es rojo."],
   ["Moro *no* Rio e vou *de* metrô.", "Vivo en Río y voy en subte."],
   ["*Vire* à direita. / *Vira* à direita!", "Doble a la derecha (escrito / habla)."]]},

 {"h": "Los seis errores que más nos salen",
  "q": [{"prompt": "¿Cuál está bien?",
    "answer": "Conheci o Pedro na praia.",
    "options": ["Conheci o Pedro na praia.", "Conheci ao Pedro na praia.", "Conheci a Pedro na praia."],
    "why": "El portugués no pone «a» delante de personas: *conheci o Pedro*, y esa *o* es el artículo."}],
  "r": "Seis cosas que el castellano nos empuja a decir mal. Leelas despacio y fijate cuál es la tuya.",
  "ex": [["*Estou na* praia.", "1. Contracción obligatoria."],
   ["*muito* bonita", "2. Nunca «muy»."],
   ["*a gente fala*", "3. *a gente* lleva el verbo de «él»."],
   ["*Vou viajar.*", "4. ir + infinitivo sin «a»."],
   ["Vi *o* João.", "5. Sin «a» personal."]],
  "warn": ("La sexta son las palabras que engañan: *acordar* es despertarse, *esquisito* es raro, "
   "*roxo* es violeta y *escritório*, oficina.")},
]},

}
