# -*- coding: utf-8 -*-
"""Semana 46 — palabras mellizas: las que suenan igual (mau / mal, sessão /
seção, conserto / concerto, viagem / viajem, traz / trás, assento / acento) y
las que cambian en una letra (comprimento / cumprimento, tráfego / tráfico,
descrição / discrição, ao encontro de / de encontro a, senão / se não)."""

ITEMS = []
CO, CE = "Completá.", "Elegí la forma correcta."
TR = "Traducí al portugués."
FX = "Encontrá el error: tocá la palabra que está mal y corregila."


def _add(typ, prompt, stem, answer, note, alt=(), **extra):
    d = dict(id="mz-46-%02d" % (len(ITEMS) + 1), w=46, part=0, level="C1", type=typ, topic="palabras mellizas",
             prompt=prompt, stem=stem, answer=answer, alt=list(alt), note=note)
    d.update(extra)
    ITEMS.append(d)


def ch(stem, answer, otras, note):
    _add("choice", CE, stem, answer, note, options=[answer] + list(otras))


def cl(stem, answer, note, alt=()):
    _add("cloze", CO, stem, answer, note, alt)


def tr(stem, answer, note, alt=()):
    _add("translate", TR, stem, answer, note, alt)


def fx(stem, bad, good, note):
    assert stem.count(bad) == 1, (stem, bad)
    _add("fixerr", FX, stem, stem.replace(bad, good, 1), note, bad=bad, good=good, cat="ortografia")


ch("Ele não é um ___ aluno, só anda distraído.", "mau", ["mal", "má"], "Lo contrario: *um **bom** aluno*. Con *bom* va *mau*.")
ch("Ela fala ___ de todo mundo.", "mal", ["mau", "má"], "Lo contrario: *fala **bem***. Con *bem* va *mal*.")
ch("O carteiro ___ as cartas às nove.", "traz", ["trás", "atrás"], "Es el verbo *trazer*, con *z*: trae.")
ch("Dê um passo para ___, por favor.", "trás", ["traz", "faz"], "Es un lugar, no una acción: *trás*, con *s*, como el final de «atrá**s**». Con *z* sería «trae».")
ch("Quero que vocês ___ com calma.", "viajem", ["viagem", "viajam"], "Es el verbo: «que viajen», con *j*, como *viajar*.")
ch("O elevador está em ___. Use a escada.", "conserto", ["concerto", "concelho"], "Lo están arreglando: *conserto*, con *s*.")
ch("Compramos ingressos para a ___ das oito.", "sessão", ["seção", "cessão"], "La función del cine es *a sessão*, con dos eses.")
ch("O ___ da Marginal está parado por causa da chuva.", "tráfego", ["tráfico", "comércio"], "Los autos son *tráfego*. *Tráfico* es lo ilegal.")
ch("Peço ___: ninguém pode saber disso.", "discrição", ["descrição", "distração"], "No contarlo: *discrição*, discreción. *Descrição* es contar cómo es.")
ch("A medida vem ___ que pedíamos: estamos muito contentes.", "ao encontro do", ["de encontro ao", "em encontro do"], "Están contentos: coincide → *ao encontro de*.")
ch("Anda logo, ___ vamos chegar atrasados!", "senão", ["se não", "sem não"], "«Si no, de lo contrario»: una sola palabra, *senão*.")
ch("___ quiser ir, não vá.", "Se não", ["Senão", "Sem não"], "«**Si no** querés ir»: sigue el verbo, van separadas.")
cl("O tempo está ___: melhor ficar em casa. (malo)", "mau", "*Um **bom** tempo*, *um **mau** tempo*. Con *bom* va *mau*.", ["ruim"])
cl("Não ouvi direito, a ligação está muito ___. (mala)", "ruim", "Para cosas que andan mal, hablando se dice *ruim*. *Má* también vale, y suena más escrito.", ["má"])
cl("O ___ da geladeira custou caro. (arreglo)", "conserto", "Vino el técnico, no la orquesta: *conserto*, con *s*. Con *c* es el concierto.")
cl("Este ___ está ocupado? (asiento)", "assento", "*Assento*, con dos eses: donde uno se **s**ienta. *Acento* es la tilde.")
cl("Fica na ___ de frutas, à direita. (sección)", "seção", "La **c** de «se**c**ción» está en la *ç*.")
cl("A mesa tem um metro e meio de ___. (largo)", "comprimento", "De *comprido*, largo. *Cumprimento* es el saludo.")
cl("Mande os meus ___ à sua mãe. (saludos)", "cumprimentos", "Se mandan saludos, no medidas: *cumprimento*, con *u*, como en «c**u**mplido».")
cl("___, eu não gostava dele; hoje somos amigos. (al principio)", "A princípio", "Hay un antes y un después, *hoje somos amigos*: es el comienzo, *a princípio*. *Em princípio* es «en teoría».")
cl("___ cheguei em casa, o telefone tocou. (apenas)", "Mal", "Delante del verbo, *mal* dice que las dos cosas pasaron casi juntas: «apenas llegué…».")
tr("¡Buen viaje!", "Boa viagem!", "*A viagem*: femenina y con *g*.")
tr("Apagá el fuego, si no se quema el arroz. (vos: «você»)", "Apague o fogo, senão o arroz queima.", "«Si no» = «de lo contrario»: *senão*, junto.",
   ["Apaga o fogo, senão o arroz queima.", "Desligue o fogo, senão o arroz queima.", "Desliga o fogo, senão o arroz queima.", "Apague o fogo, senão queima o arroz.", "Apague o fogo, senão o arroz vai queimar.", "Apaga o fogo, senão o arroz vai queimar.", "Desligue o fogo, senão o arroz vai queimar."])
tr("El auto se fue contra el árbol. (con «encontro»)", "O carro foi de encontro à árvore.", "Contra algo: *de encontro a*. Con *a árvore*, *à*.",
   ["O carro foi de encontro a uma árvore."])
tr("Si no llueve, vamos a la playa.", "Se não chover, vamos à praia.", "Sigue el verbo: *se não*, separado. Y es futuro: *chover*.",
   ["Se não chover, nós vamos à praia.", "Se não chover, a gente vai à praia.", "Vamos à praia se não chover.", "Se não chover, vamos para a praia."])
tr("Dormí mal y estoy de mal humor.", "Dormi mal e estou de mau humor.", "*Dormi **bem*** → *mal*; *de **bom** humor* → *mau*.",
   ["Eu dormi mal e estou de mau humor.", "Dormi mal e tô de mau humor."])
tr("El mozo trae la cuenta.", "O garçom traz a conta.", "*Traz*, con *z*, como *trazer*.")
fx("Ela está de mal humor desde ontem.", "mal", "mau", "*De **bom** humor* → *de **mau** humor*.")
fx("O pedreiro trabalha mau, a parede ficou torta.", "mau", "mal", "*Trabalha **bem*** → *trabalha **mal***.")
fx("A viajem durou doze horas.", "viajem", "viagem", "*A viagem* lleva *g*. *Viajem*, con *j*, es el verbo.")
fx("O relógio está no concerto desde segunda.", "concerto", "conserto", "El reloj no fue a escuchar música: *conserto*, arreglo.")
fx("Perdi o ônibus por causa do tráfico na avenida.", "tráfico", "tráfego", "Los autos son *tráfego*. *Tráfico* es lo ilegal.")
fx("Fale mais baixo, se não o bebê acorda.", "se não", "senão", "«De lo contrario»: *senão*, junto. No hay un «si» con su verbo.")
