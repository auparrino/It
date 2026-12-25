# -*- coding: utf-8 -*-
"""Respuestas tan buenas como la del ejercicio, por el castellano que se pide.

Lo que sale por regla (el orden, «é que», el sujeto, la persona…) lo arma
tools/pt/variantes.js; acá va lo que no: el sinónimo ya enseñado, la otra
construcción.  La clave es el castellano tal como está en el ejercicio, sin
lo que va entre paréntesis: si el mismo castellano está en dos ejercicios,
los dos aceptan lo mismo.  Donde se pide lo formal no se suma, salvo que la
clave traiga también el paréntesis.  build_course.py lo agrega a «accept».

_x("Vou ", ["à", "na"], " feira") arma todas las combinaciones.
"""
from itertools import product


def _x(*parts):
    return ["".join(c) for c in product(*[p if isinstance(p, list) else [p] for p in parts])]


EQUIV = {
    # --- semanas 1 a 13
    "¿Cuánto sale?": ["Quanto sai?", "Quanto está?", "Quanto tá?"],
    "¿Vamos a la playa?": ["A gente vai à praia?", "A gente vai pra praia?", "Vamos na praia?", "Partiu praia?", "Bora à praia?"],
    "No sé.": ["Sei não.", "Não sei não."],
    "¿Dónde vivís?": ["Onde você vive?", "Você vive onde?", "Onde tu vives?"],
    "¿Qué estás haciendo?": _x(["O que", "O que é que", "Que", "Que é que"], [" cê tá", " tu estás", " tu está", " tu tá", " você tá"], " fazendo?")
    + _x(["Você tá", "Cê tá", "Tu tá", "Tu está", "Tu estás"], " fazendo o quê?") + ["O que está fazendo?"],
    "¿Qué vas a hacer el sábado? (con «é que»)": _x(["O que", "Que"], " é que tu ", ["vais", "vai"], " fazer no sábado?"),
    "Vivo en Río.": ["Vivo no Rio.", "Eu vivo no Rio."],
    "Vivimos en Botafogo.": ["A gente vive em Botafogo.", "Nós vivemos em Botafogo.", "Vivemos em Botafogo."],
    "Vivimos en Brasil.": ["A gente vive no Brasil.", "Nós vivemos no Brasil.", "Vivemos no Brasil."],
    "Mi hermana vive en Niterói.": _x(["Minha", "A minha"], " irmã vive em Niterói."),
    "Mis padres viven en Rosario.": _x(["Meus", "Os meus"], " pais vivem em ", ["Rosario.", "Rosário."]),
    "El hermano de ella vive en Niterói.": ["O irmão dela vive em Niterói."],
    "Doblás a la derecha.": ["Você dobra à direita.", "Dobra à direita.", "Tu dobras à direita."],
    "Dentro de una hora llego a la playa.": _x(["Daqui a", "Dentro de"], " uma hora ", ["", "eu "], "vou ", ["chegar à", "chegar na", "estar na"], " praia"),
    "Vino en colectivo.": ["Você veio de ônibus."],
    "Llamame mañana.": ["Me telefona amanhã", "Amanhã me telefona"] + _x(["Liga", "Ligue"], [" pra", " para"], " mim amanhã") + _x("Amanhã ", ["liga", "ligue"], [" pra", " para"], " mim"),
    "Me duele la cabeza.": ["Estou com dor na cabeça.", "A cabeça está doendo."],
    "Me olvidé la llave.": _x(["Esqueci", "Eu esqueci"], [" a minha chave.", " minha chave."]),
    # --- 14 a 26
    "Pienso en vos.": _x(["Estou", "Eu estou", "Tô", "Eu tô"], " pensando em ", ["você", "ti"]),
    "Hacía calor y había mucha gente en la playa.": _x(["Estava calor", "Estava quente", "Estava muito calor", "Fazia muito calor"], " e ", ["tinha", "havia"], " muita gente na praia"),
    "Todos los domingos íbamos al Maracanã.": _x(["A gente ia", "Nós íamos", "Íamos"], " ao Maracanã ", ["todo domingo", "todos os domingos"]),
    "Le di el regalo a ella.": _x(["Dei ", "Eu dei "], ["pra ela", "para ela", "a ela"], " o presente"),
    "¿Me pasás la sal?": ["Passa o sal pra mim?", "Você passa o sal pra mim?", "Passa o sal para mim?"],
    "Me gustaría un café.": _x(["Eu gostaria", "Gostaria"], " de tomar um café"),
    "Dijo que vendría.": _x(["Ele", "Ela"], " disse que vinha") + ["Disse que vinha"],
    "Hoy hace más calor que ayer.": _x("Hoje está ", ["fazendo ", ""], "mais calor ", ["do que", "que"], " ontem"),
    "El hotel está muy cerca.": _x("O hotel ", ["é", "fica", "está"], " pertinho"),
    "Aun así, fui.": _x("Ainda assim", [",", ""], [" eu", ""], " fui"),
    "Prometo que volveré.": ["Prometo que volto", "Eu prometo que volto", "Prometo voltar", "Eu prometo voltar"],
    "Ni lo pienses.": ["De jeito nenhum", "Nem pense"],
    "¿Ya has estado en Brasil?": ["Você já foi para o Brasil?", "Você já foi pro Brasil?"],
    "Cuando llegué, ya se habían ido.": _x(["Quando cheguei", "Quando eu cheguei"], ", ", ["", "eles ", "elas "], "já haviam ", ["ido embora", "saído"]),
    "El ladrón fue detenido.": ["Prenderam o ladrão"],
    "La carta fue escrita a mano.": ["Escreveram a carta à mão"],
    "Esperá hasta que llegue.": _x(["Espera", "Espere"], [" ele", " ela"], " chegar"),
    "Aunque está cansada, va a salir.": ["Ela está cansada, mas vai sair", "Está cansada, mas vai sair"],
    "No se preocupe.": ["Não se preocupa"],
    "Salí sin decir nada.": _x(["Saí", "Eu saí", "Fui embora", "Eu fui embora"], " sem ", ["dizer", "falar"], " nada"),
    "Nunca diría eso.": _x(["Eu nunca", "Nunca"], " falaria isso"),
    "Tal vez vaya a la playa.": _x(["Pode ser que", "Quem sabe"], " eu vá à praia"),
    "Espero que te guste.": ["Tomara que você goste"],
    "El chico que vive en Leblon.": _x(["O menino", "O rapaz", "O cara", "O garoto"], " que vive no Leblon"),
    "Quiero que vengas.": ["Quero que venha", "Eu quero que venha"],
    "Es importante que descanses.": ["É importante que descanse", "É importante você descansar"],
    "Vengo trabajando mucho.": ["Venho trabalhando muito", "Eu venho trabalhando muito"],
    "Vengo durmiendo mal.": ["Venho dormindo mal", "Eu venho dormindo mal"],
    "No tengo ningún problema.": ["Não tenho problema algum", "Eu não tenho problema algum"],
    # --- 27 a 39
    "Si hubieran llegado temprano, habrían visto el Cristo.": ["Se vocês tivessem chegado cedo, vocês teriam visto o Cristo", "Se eles tivessem chegado cedo, eles teriam visto o Cristo"],
    "¿Qué harías si ganaras la lotería?": ["O que você faria se você ganhasse na loteria"],
    "Al llegar a Río, llamamos a mamá.": _x(["Ao chegarmos", "Ao chegar"], [" ao", " no"], " Rio, ligamos ", ["para a", "para", "pra"], " minha mãe"),
    "Cuando haya terminado, aviso.": _x("Quando ", ["eu ", ""], "terminar, ", ["aviso", "eu aviso", "te aviso", "eu te aviso"]),
    "Vinieron todos, incluso el administrador.": _x("Vieram todos, ", ["inclusive", "até", "até mesmo"], " o administrador"),
    "Paseamos por la costanera.": _x(["Passeamos", "A gente passeou", "Nós passeamos"], [" na", " pela"], " orla"),
    "Cuando veas a Rafa, dale un abrazo.": _x("Quando você encontrar ", ["o Rafa", "Rafa"], ", ", ["dá", "dê"], " um abraço nele"),
    "Antes de que salgan, cierren la ventana.": ["Antes que saiam, fechem a janela", "Antes de sair, fechem a janela"],
    "Es bueno que lleguen temprano.": ["É bom chegarem cedo", "É bom que cheguem cedo"] + _x("É bom ", ["elas chegarem", "que elas cheguem"], " cedo"),
    "Es importante que sepamos nuestros derechos.": _x("É importante ", ["conhecermos", "que a gente conheça", "a gente conhecer", "que a gente saiba", "a gente saber"], [" os nossos", " nossos"], " direitos"),
    "Si hubiera sabido, habría ido.": _x(["Se eu soubesse", "Se soubesse"], ", ", ["teria ido", "eu teria ido", "tinha ido", "eu tinha ido"])
    + _x(["Eu teria", "Teria", "Eu tinha", "Tinha"], " ido se ", ["eu soubesse", "soubesse", "eu tivesse sabido", "tivesse sabido"]),
    "Espero que les haya gustado el paseo.": _x(["Espero", "Eu espero"], " que ", ["vocês ", "", "eles "], "tenham curtido o passeio"),
    "Dijo que había visto el partido.": _x(["Ele", "Ela"], " disse que ", ["tinha assistido ao jogo", "havia assistido ao jogo", "tinha assistido o jogo"]),
    "Prometió que volvería.": _x(["Ele prometeu", "Ela prometeu", "Prometeu"], [" voltar", " que voltava"]),
    "Me pidió que fuera con ella.": _x(["Ela me pediu", "Ela pediu", "Me pediu"], [" para eu", " pra eu"], " ir junto com ela"),
    "Me preguntó si iba al bloco.": _x(["Ela me perguntou", "Ele me perguntou", "Me perguntou"], " se eu ", ["iria ao", "ia ir ao"], " bloco"),
    "La vecina comentó que el administrador se había ido.": _x("A vizinha ", ["comentou", "falou"], " que o síndico ", ["havia se mudado", "tinha ido embora", "foi embora"]),
    "Acá se habla español.": ["Fala-se espanhol", "Se fala espanhol aqui"],
    "Se necesitan mozos.": ["Precisamos de garçons", "Procura-se garçom", "Precisa-se de garçom"],
    "Dicen que va a llover.": ["Estão dizendo que vai chover", "Estão falando que vai chover", "O pessoal tá falando que vai chover"],
    "(Texto formal) ¿Quién te contó eso?": _x("Quem ", ["lhe contou", "te disse", "lhe disse"], " isso"),
    "Te voy a llamar mañana.": ["Te ligo amanhã", "Eu te ligo amanhã", "Amanhã te ligo", "Amanhã eu te ligo"],
    "Ya que estás acá, ayudame.": _x("Já que ", ["você está", "você tá", "está"], " aqui, me dá uma ", ["ajuda", "mão", "força"]),
    "Río es hermoso, pero es caro.": _x("O Rio é ", ["maravilhoso", "lindo", "belo"], ", mas ", ["é ", ""], "caro"),
    "Aunque llueve mucho, falta agua.": _x(["Embora", "Ainda que"], " chova muito, está faltando água") + ["Chove muito, mas falta água"],
    "Bia está de novia con Rafa.": _x(["A Bia", "Bia"], [" namora com o Rafa", " está namorando com o Rafa", " é namorada do Rafa"]),
    "Ponete cómodo.": ["Sinta-se à vontade", "Se sinta à vontade", "Fique à vontade"],
    "Odio el tránsito.": ["Detesto o trânsito", "Eu detesto o trânsito", "Detesto trânsito", "Eu detesto trânsito"],
    "Los científicos prevén lluvia.": ["Os cientistas estão prevendo chuva"],
    "Siempre pierdo las llaves.": _x(["Vivo perdendo", "Eu vivo perdendo", "Sempre perco", "Eu sempre perco"], [" as chaves", " minhas chaves", " as minhas chaves"]),
    "¿Dónde están las llaves?": _x("Cadê ", ["minhas chaves", "as minhas chaves"]),
    "No hay problema.": ["Não tem problema não", "Sem problemas"],
    "Hay un bar buenísimo en la esquina.": ["Tem um barzinho ótimo na esquina", "Tem um barzinho muito bom na esquina"],
    "Estoy cansado, ¿viste?": ["Tô cansado, sabe", "Estou cansado, sabe", "Tô cansado, viu", "Estou cansado, viu"],
    # --- 40 a 52
    "La reunión se realizó en el Palácio Tiradentes.": ["A reunião aconteceu no Palácio Tiradentes", "A reunião ocorreu no Palácio Tiradentes", "A reunião foi no Palácio Tiradentes"],
    "El aumento de los precios preocupa al gobierno.": ["A alta dos preços preocupa o governo", "A alta de preços preocupa o governo"],
    "¡Quién pudiera vivir en Lisboa!": _x(["Quem me dera", "Quem dera"], " poder ", ["morar", "viver"], " em Lisboa"),
    "Al llegar a casa, llamé a mi madre.": _x(["Quando cheguei em casa", "Quando cheguei a casa"], ", liguei para ", ["a minha mãe", "minha mãe"]),
    "Quisiera solicitar una prórroga del plazo.": _x(["Gostaria", "Eu gostaria"], " de ", ["pedir uma", "pedir a", "solicitar"], " prorrogação do prazo"),
    "Adjunto el certificado médico.": ["Anexo o atestado médico", "Estou anexando o atestado médico"],
    "Mia Couto es mozambiqueño y escribe en portugués.": ["Mia Couto é moçambicano e escreve em língua portuguesa"],
    "Adjunto los documentos solicitados.": ["Seguem em anexo os documentos pedidos", "Seguem anexos os documentos pedidos"],
    "El aprendizaje de un idioma lleva años.": ["Aprender uma língua leva anos", "Aprender um idioma leva anos"],
    "Voy a la oficina en metro.": _x(["Vou", "Eu vou"], " de metrô ", ["ao escritório", "para o escritório", "pro escritório"]),
    "Se me murió el celular.": ["Meu celular pifou", "O meu celular pifou", "Meu celular apagou", "O meu celular apagou"],
    "Es posible que la tarifa aumente.": _x(["É possível", "Pode ser"], " que a ", ["tarifa", "passagem"], " suba"),
    "Aunque la playa está sucia, está llena.": _x(["Embora a praia esteja suja, está", "A praia está suja, mas está"], " lotada"),
    "Además, el presupuesto se duplicó.": ["Além do mais, o orçamento dobrou"],
    "Hay que tener en cuenta el clima.": _x(["É preciso", "Tem que"], " ter em conta o clima") + ["A gente tem que levar em conta o clima"],
    "¡El show estuvo buenísimo!": ["O show foi superlegal", "O show foi muito legal", "O show foi massa", "O show foi bom demais"],
    "¿Me mandás el archivo?": ["Me envia o arquivo", "Você me envia o arquivo", "Pode me enviar o arquivo"],
    "Me dejó plantado.": ["Me deixou plantada", "Ele me deixou plantada", "Ela me deixou plantada", "Ele me deu o bolo"],
    "Después de las inundaciones, el gobierno tomó medidas.": _x("Depois das inundações, o governo tomou ", ["providências", "medidas"]),
    "Hechas las cuentas, sobró poco dinero.": ["Feitas as contas, sobrou pouca grana", "Feitas as contas, restou pouco dinheiro"],
    "Terminada la reunión, fuimos a la playa.": ["Terminada a reunião, a gente foi à praia", "Terminada a reunião, nós fomos à praia"],
}
