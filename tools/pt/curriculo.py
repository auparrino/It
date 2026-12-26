# -*- coding: utf-8 -*-
"""El programa del año: portugués de Brasil hasta C1 para hispanohablantes.

Es la fuente única del temario.  La leen build_course.py, los tests y quien
escribe contenido (lecciones, ítems, lecturas, frases): cada pieza de
contenido de la semana N solo puede usar la gramática de las semanas 1..N.

Variedad: portugués brasileño (norma urbana culta, con lo coloquial marcado
como tal).  Las diferencias con el portugués europeo se señalan donde
importan (semana 46 y notas sueltas).

Orden: sigue la secuencia de los manuales para hispanohablantes (Bem-Vindo!,
Novo Avenida Brasil, Terra Brasil, Brasil Intercultural, Vamos nessa?) y los
«pontos críticos» de la bibliografía de Português para Falantes de Espanhol
(Almeida Filho 1995; Grannier 2002; Akerberg 2004; Ferreira 1995; Durão
1999): las formas que el español no tiene (futuro do subjuntivo, infinitivo
pessoal, crase, contracciones) y las que se parecen demasiado (pretérito
perfeito composto, gostar de, muito/muy, heterosemánticos) llegan con su
propia semana.  El imperfeito y el perfeito llegan en el primer trimestre;
el subjuntivo presente, en el segundo.
"""

SEASONS = [
    dict(n=1, name="Primeiros Passos", weeks=[1, 13], level="A1 → A2",
         blurb="Sonidos, género, artículos y contracciones, el presente completo y el pretérito perfeito."),
    dict(n=2, name="Pé na Estrada", weeks=[14, 26], level="A2 → B1",
         blurb="Imperfeito, pronombres, futuro, condicional, el perfeito composto y el subjuntivo presente."),
    dict(n=3, name="Mar Aberto", weeks=[27, 39], level="B1 → B2",
         blurb="Futuro do subjuntivo, infinitivo pessoal, condicionales, regencia, crase y el portugués hablado."),
    dict(n=4, name="O Cume", weeks=[40, 52], level="B2 → C1",
         blurb="Registro formal, formas reducidas, formación de palabras, variación y el examen final."),
]

# Qué se aprende a hacer cada semana y su campo léxico (una unidad
# comunicativa por semana, como en los manuales).
SAI_FARE = {
    1: ("Saludar, presentarte y deletrear tu nombre", "Saludos, tu / você, alfabeto"),
    2: ("Nombrar cosas y decir qué hay (tem / há)", "Casa, aula y objetos cotidianos"),
    3: ("Decir dónde están las cosas y la gente", "La ciudad, el barrio; contracciones"),
    4: ("Describir personas: nacionalidad, carácter y aspecto", "Países, colores, adjetivos"),
    5: ("Contar tu rutina y hablar de tu trabajo", "Profesiones, la semana, el día"),
    6: ("Hacer planes simples: ir, venir, poder, querer", "Tiempo libre, invitaciones"),
    7: ("Decir la hora, las fechas y los precios", "Números, días de la semana, meses"),
    8: ("Preguntar, contar lo que estás haciendo y lo que vas a hacer", "Planes del fin de semana"),
    9: ("Moverte por la ciudad y usar el transporte", "Direcciones, medios de transporte"),
    10: ("Hablar de tu familia y tus cosas", "Familia, la casa, objetos personales"),
    11: ("Contar lo que hiciste", "Ontem, o fim de semana, viajes"),
    12: ("Dar instrucciones y consejos; tu rutina diaria", "Cuerpo, salud, farmacia, recetas"),
    13: ("Manejarte en las situaciones cotidianas de A1 y A2", "Repaso de la primera estación"),
    14: ("Hablar de gustos, preferencias y necesidades", "Comida brasileña, música, deporte"),
    15: ("Describir cómo eran las cosas y contar recuerdos", "Infancia, escuela, ciudades antes"),
    16: ("Referirte a personas y cosas sin repetirlas", "Compras, regalos, favores"),
    17: ("Hablar del futuro y hacer previsiones", "Trabajo, estudios, el clima"),
    18: ("Pedir con cortesía, sugerir e imaginar", "Restaurante, hotel, servicios"),
    19: ("Comparar y elegir", "Ropa, precios, ciudades de Brasil"),
    20: ("Cuantificar, negar y reaccionar", "Conversación cotidiana"),
    21: ("Contar lo que viene pasando y lo que ya había pasado", "Novedades, cambios recientes"),
    22: ("Describir procesos y resultados", "Noticias breves, trámites"),
    23: ("Expresar deseos, dudas y recomendaciones", "Salud, relaciones, consejos"),
    24: ("Decir para qué, en qué caso y a pesar de qué", "Proyectos, viajes, planes"),
    25: ("Definir y describir con precisión", "Personas, lugares, objetos"),
    26: ("Contar, opinar y planificar con soltura", "Repaso de la segunda estación"),
    27: ("Hablar de condiciones y momentos futuros", "Planes de vida, mudanzas"),
    28: ("Imaginar, poner condiciones y lamentar", "Sueños, decisiones"),
    29: ("Decir para qué hacés algo y quién lo hace", "Estudio, trabajo, derechos"),
    30: ("Hablar de lo que pudo haber sido", "Arrepentimientos, historia personal"),
    31: ("Relatar lo que dijeron otros", "Prensa, entrevistas, chismes"),
    32: ("Hablar de normas, avisos y costumbres impersonales", "Carteles, anuncios, reglas"),
    33: ("Leer textos formales y reconocer dónde ponen «me», «te», «lo»", "Literatura, prensa escrita"),
    34: ("Argumentar y conectar ideas", "Debates, medio ambiente, sociedad"),
    35: ("Usar los verbos con su preposición", "Trámites, trabajo, vínculos"),
    36: ("Escribir sin errores de crase", "Horarios, direcciones, textos formales"),
    37: ("Manejar los verbos irregulares menos frecuentes", "Ciencia, trámites, tecnología"),
    38: ("Entender y usar el portugués hablado de Brasil", "Charlas, redes, series"),
    39: ("Argumentar, relatar y matizar", "Repaso de la tercera estación"),
    40: ("Escribir de manera formal, nombrando las cosas en vez de contarlas", "Informes, textos académicos"),
    41: ("Leer narrativa literaria", "Machado de Assis, Clarice Lispector"),
    42: ("Decir en una sola frase lo que antes decías en dos", "Crónica, noticias"),
    43: ("Escribir mails y cartas formales", "Trabajo, universidad, instituciones"),
    44: ("Sacar palabras nuevas de las que ya sabés", "Formación de palabras, diminutivos"),
    45: ("Evitar las palabras que parecen nuestras y dicen otra cosa", "Léxico traicionero"),
    46: ("No confundir las palabras que suenan igual", "Regiones de Brasil, Portugal, África"),
    47: ("Matizar opiniones y sostener una tesis", "Debate público"),
    48: ("Resumir y reformular textos ajenos", "Periodismo, divulgación"),
    49: ("Pasar de lo coloquial a lo culto y viceversa", "Registro culto y coloquial"),
    50: ("Usar colocaciones y expresiones idiomáticas", "Refranes, expresiones fijas"),
    51: ("Repasar B2-C1 con soltura", "Repaso general"),
    52: ("Certificar tu C1", "Celpe-Bras (Avançado Superior) / C1"),
}

# Los tiempos del conjugador (docs/lang/pt/conjugator.js) y la semana en que se
# enseñan.  Antes de esa semana ningún ejercicio puede pedirlos ni usarlos
# como distractor.
TENSE_WEEK = {
    "presente": 5,              # ser, estar y ter desde la semana 1
    "gerundio": 8,              # estar + gerúndio
    "perfeito": 11,
    "imperativo": 12,
    "imperfeito": 15,
    "futuro": 17,
    "condicional": 18,          # futuro do pretérito
    "perfeitoComposto": 21,     # tenho falado: repetición hasta hoy
    "maisQuePerfeitoComposto": 21,  # tinha falado
    "participio": 22,           # pasiva y participios dobles
    "subjPresente": 23,
    "subjFuturo": 27,
    "subjImperfeito": 28,
    "infPessoal": 29,
    "subjPerfeito": 30,
    "subjMaisQuePerfeito": 30,
    "subjFuturoComposto": 30,
    "futuroComposto": 30,
    "condicionalComposto": 30,
    "maisQuePerfeito": 41,      # fizera: literario, se reconoce
}

WEEKS = [
    # ---------------- Estação 1: Primeiros Passos (A1 -> A2) ----------------
    dict(w=1, title="Sons, alfabeto, ser e estar", level="A1",
         v=["ser", "estar", "ter"], tenses=["presente"]),
    dict(w=2, title="Substantivos: gênero e número", level="A1",
         v=["ser", "estar", "ter"], tenses=["presente"]),
    dict(w=3, title="Artigos e contrações", level="A1",
         v=["ser", "estar", "ter"], tenses=["presente"]),
    dict(w=4, title="Adjetivos, cores e nacionalidades", level="A1",
         v=["ser", "estar", "ter"], tenses=["presente"]),
    dict(w=5, title="Presente: verbos regulares", level="A1",
         v=["falar", "morar", "trabalhar", "comer", "beber", "abrir", "partir", "estudar"],
         tenses=["presente"]),
    dict(w=6, title="Presente: verbos irregulares", level="A1",
         v=["ir", "fazer", "poder", "querer", "saber", "ver", "vir", "dizer", "dar", "sair", "pedir", "dormir"],
         tenses=["presente"]),
    dict(w=7, title="Números, horas e datas", level="A1",
         v=["ser", "ter", "estar"], tenses=["presente"]),
    dict(w=8, title="Perguntas, ir + infinitivo e estar + gerúndio", level="A1",
         v=["ir", "estar", "fazer", "falar", "comer"], tenses=["presente", "gerundio"]),
    dict(w=9, title="Preposições de lugar e movimento", level="A2",
         v=["ir", "vir", "chegar", "sair", "voltar"], tenses=["presente"]),
    dict(w=10, title="Possessivos e demonstrativos", level="A2",
         v=["ser", "ter", "estar"], tenses=["presente"]),
    dict(w=11, title="Pretérito perfeito", level="A2",
         v=["falar", "comer", "abrir", "ser", "ir", "fazer", "ter", "estar", "poder", "dizer", "ver", "vir"],
         tenses=["perfeito"]),
    dict(w=12, title="Imperativo, reflexivos e rotina", level="A2",
         v=["levantar-se", "chamar-se", "sentar-se", "deitar-se", "vestir-se", "lavar-se"],
         tenses=["presente", "imperativo"]),
    dict(w=13, title="CHEFÃO — Nível A2", level="A2", boss=True,
         v=["ser", "estar", "ter", "ir", "fazer", "poder", "querer"],
         tenses=["presente", "perfeito"]),

    # ---------------- Estação 2: Pé na Estrada (A2 -> B1) ----------------
    dict(w=14, title="Gostar de e verbos com preposição", level="A2",
         v=["gostar", "precisar", "lembrar", "pensar", "achar"],
         tenses=["presente", "perfeito"]),
    dict(w=15, title="Pretérito imperfeito", level="A2",
         v=["falar", "comer", "abrir", "ser", "ter", "vir", "pôr", "estar"],
         tenses=["imperfeito", "perfeito"]),
    dict(w=16, title="Pronomes objeto", level="A2",
         v=["ver", "dar", "dizer", "conhecer", "encontrar"],
         tenses=["presente", "perfeito"]),
    dict(w=17, title="Futuro do presente", level="B1",
         v=["falar", "fazer", "dizer", "trazer", "ser", "ir"],
         tenses=["futuro", "presente"]),
    dict(w=18, title="Futuro do pretérito e cortesia", level="B1",
         v=["gostar", "poder", "fazer", "dizer", "ser", "ter"],
         tenses=["condicional", "imperfeito"]),
    dict(w=19, title="Comparativos e superlativos", level="B1",
         v=["ser", "estar", "custar"], tenses=["presente", "perfeito"]),
    dict(w=20, title="Indefinidos, negação e quantidade", level="B1",
         v=["ter", "saber", "ver", "haver"], tenses=["presente", "perfeito"]),
    dict(w=21, title="Pretérito perfeito composto e mais-que-perfeito", level="B1",
         v=["trabalhar", "estudar", "fazer", "ver", "dizer"],
         tenses=["perfeitoComposto", "maisQuePerfeitoComposto"]),
    dict(w=22, title="Particípios e voz passiva", level="B1",
         v=["fazer", "escrever", "abrir", "pagar", "aceitar", "ganhar"],
         tenses=["participio", "perfeito"]),
    dict(w=23, title="Presente do subjuntivo", level="B1",
         v=["falar", "fazer", "ter", "ser", "estar", "ir", "saber", "querer"],
         tenses=["subjPresente"]),
    dict(w=24, title="Subjuntivo: conjunções", level="B1",
         v=["ser", "estar", "ter", "poder", "chover"],
         tenses=["subjPresente", "imperativo"]),
    dict(w=25, title="Pronomes relativos", level="B1",
         v=["morar", "falar", "conhecer", "gostar"],
         tenses=["presente", "perfeito", "imperfeito"]),
    dict(w=26, title="CHEFÃO — Nível B1", level="B1", boss=True,
         v=["ser", "estar", "ter", "fazer", "ir", "poder"],
         tenses=["perfeito", "imperfeito", "futuro", "condicional", "subjPresente"]),

    # ---------------- Estação 3: Mar Aberto (B1 -> B2) ----------------
    dict(w=27, title="Futuro do subjuntivo", level="B1",
         v=["ser", "ir", "fazer", "ter", "estar", "poder", "querer", "vir", "ver", "saber"],
         tenses=["subjFuturo", "futuro"]),
    dict(w=28, title="Imperfeito do subjuntivo e condicionais", level="B2",
         v=["ser", "ter", "fazer", "poder", "saber", "vir", "dizer", "querer"],
         tenses=["subjImperfeito", "condicional"]),
    dict(w=29, title="Infinitivo pessoal", level="B2",
         v=["falar", "ser", "ter", "fazer", "ir", "saber", "sair"],
         tenses=["infPessoal", "subjPresente"]),
    dict(w=30, title="Tempos compostos e hipótese no passado", level="B2",
         v=["fazer", "ver", "ir", "saber", "chegar"],
         tenses=["subjMaisQuePerfeito", "condicionalComposto", "subjPerfeito", "subjFuturoComposto", "futuroComposto"]),
    dict(w=31, title="Discurso indireto e correlação de tempos", level="B2",
         v=["dizer", "pedir", "perguntar", "contar", "afirmar"],
         tenses=["imperfeito", "subjImperfeito", "condicional", "maisQuePerfeitoComposto"]),
    dict(w=32, title="Voz passiva sintética e sujeito indeterminado", level="B2",
         v=["vender", "alugar", "precisar", "dizer", "falar"],
         tenses=["presente", "perfeito"]),
    dict(w=33, title="Colocação pronominal na escrita", level="B2",
         v=["dizer", "dar", "fazer", "ver"],
         tenses=["presente", "perfeito", "futuro", "condicional"]),
    dict(w=34, title="Conectores e coesão", level="B2",
         v=["ser", "ter", "haver"], tenses=["presente", "perfeito", "subjPresente"]),
    dict(w=35, title="Regência verbal", level="B2",
         v=["assistir", "obedecer", "preferir", "namorar", "casar", "chegar"],
         tenses=["presente", "perfeito"]),
    dict(w=36, title="Crase", level="B2",
         v=["ir", "chegar", "entregar", "referir-se"], tenses=["presente", "perfeito"]),
    dict(w=37, title="Verbos irregulares e derivados", level="B2",
         v=["manter", "obter", "intervir", "propor", "prever", "passear", "odiar", "caber", "valer", "perder"],
         tenses=["presente", "perfeito", "subjPresente"]),
    dict(w=38, title="Português falado do Brasil", level="B2",
         v=["estar", "ter", "ir", "ser"], tenses=["presente", "perfeito"]),
    dict(w=39, title="CHEFÃO — Nível B2", level="B2", boss=True,
         v=["ser", "ter", "fazer", "ir", "poder", "saber"],
         tenses=["subjFuturo", "subjImperfeito", "infPessoal", "condicionalComposto"]),

    # ---------------- Estação 4: O Cume (B2 -> C1) ----------------
    dict(w=40, title="Registro formal e nominalização", level="B2",
         v=["haver", "realizar", "analisar", "decidir"],
         tenses=["presente", "perfeito", "subjPresente"]),
    dict(w=41, title="Pretérito mais-que-perfeito simples e narrativa", level="C1",
         v=["fazer", "dizer", "ser", "ter", "ver"],
         tenses=["maisQuePerfeito", "maisQuePerfeitoComposto"]),
    dict(w=42, title="Orações reduzidas", level="C1",
         v=["chegar", "terminar", "fazer", "ver"],
         tenses=["gerundio", "participio", "infPessoal"]),
    dict(w=43, title="Correspondência formal", level="C1",
         v=["solicitar", "agradecer", "informar", "enviar"],
         tenses=["presente", "condicional", "subjPresente"]),
    dict(w=44, title="Formação de palavras", level="C1",
         v=["ser", "estar", "ter"], tenses=["presente", "perfeito"]),
    dict(w=45, title="Falsos amigos e heterossemânticos", level="C1",
         v=["ser", "ter", "achar"], tenses=["presente", "perfeito"]),
    dict(w=46, title="Palavras gêmeas", level="C1",
         v=["estar", "ter", "fazer"], tenses=["presente", "perfeito", "imperfeito"]),
    dict(w=47, title="Argumentação e modalização", level="C1",
         v=["ser", "parecer", "indicar"], tenses=["subjPresente", "subjImperfeito", "condicional"]),
    dict(w=48, title="Resumo e reformulação", level="C1",
         v=["afirmar", "defender", "ressaltar", "sustentar"],
         tenses=["presente", "perfeito", "subjPresente"]),
    dict(w=49, title="Registro culto e coloquial", level="C1",
         v=["haver", "estar", "ir", "ver"],
         tenses=["presente", "perfeito", "futuro"]),
    dict(w=50, title="Colocações e expressões idiomáticas", level="C1",
         v=["dar", "fazer", "levar", "tomar"], tenses=["presente", "perfeito"]),
    dict(w=51, title="Revisão B2-C1", level="C1",
         v=["ser", "ter", "fazer", "ir", "poder", "vir"],
         tenses=["subjFuturo", "subjImperfeito", "infPessoal", "perfeitoComposto"]),
    dict(w=52, title="Exame final C1", level="C1", boss=True,
         v=["ser", "ter", "fazer", "ir", "poder", "saber"],
         tenses=["subjFuturo", "subjImperfeito", "infPessoal", "condicionalComposto"]),
]

REVIEW_WEEKS = (49, 50, 51)


def season_of(week: int) -> int:
    return next(s["n"] for s in SEASONS if s["weeks"][0] <= week <= s["weeks"][1])


def known_tenses(week: int) -> list:
    """Los tiempos que un ejercicio de esa semana puede usar."""
    return [t for t, w in sorted(TENSE_WEEK.items(), key=lambda x: x[1]) if w <= week]


assert [w["w"] for w in WEEKS] == list(range(1, 53))
assert set(SAI_FARE) == set(range(1, 53))
