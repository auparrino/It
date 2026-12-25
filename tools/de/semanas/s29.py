# -*- coding: utf-8 -*-
"""Semana 29 — Entweder … oder (B1): conectores dobles para elegir, sumar, conceder y comparar."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def _mix(*slots):
    """Todas las combinaciones (una frase de cada lista), también sin comas y con punto en vez de «!»."""
    import itertools
    out = []
    for combo in itertools.product(*slots):
        s = " ".join(combo)
        for y in (s, s.replace(",", ""), s.replace("!", "."), s.replace(",", "").replace("!", ".")):
            if y not in out:
                out.append(y)
    return out

WEEK = {
    "week": 29,
    "title": "Entweder … oder",
    "level": "B1",
    "focus": "Los conectores de dos piezas: elegir, descartar, sumar, conceder y decir «cuanto más…, más…».",
    "fare": "Hablar de estudios y del sistema educativo, comparar opciones y justificar una elección.",
    "tema": "entweder…oder, weder…noch, sowohl…als auch, nicht nur…sondern auch, zwar…aber, je…desto; educación, estudios, elegir",
    "keys": [
        "*entweder … oder* = o … o: *Entweder studiere ich, oder ich arbeite*.",
        "*weder … noch* = ni … ni, **sin** *nicht* ni *kein*.",
        "*sowohl … als auch* = tanto … como.",
        "*nicht nur … sondern auch* = no solo … sino también.",
        "*zwar … aber* = es cierto que … pero.",
        "*Je mehr du lernst, desto besser verstehst du*: verbo al final, después *desto* + verbo.",
    ],
    "lesson": {
        "intro": "Elegir una carrera, comparar universidades, discutir si conviene estudiar o trabajar: para todo eso el alemán tiene conectores de dos piezas que van en pareja, como nuestro «o… o», «ni… ni» o «cuanto más…, más…». Cada pareja tiene su lugar fijo en la oración; esta semana los ordenás.",
        "parts": [
            {"h": "Elegir y descartar", "blocks": [0, 1]},
            {"h": "Sumar y conceder", "blocks": [2, 3, 4]},
            {"h": "Je mehr, desto besser", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "entweder … oder: o … o",
                "r": "*entweder … oder* = «o … o»: hay dos opciones y vale **una sola**. *oder* va siempre en el casillero 0 (no cambia el orden). *entweder* puede ir en el casillero 1 (con el verbo detrás), afuera de la oración o entre dos partes de la oración.",
                "table": {"head": ["Dónde va *entweder*", "Ejemplo"], "rows": [
                    ["casillero 1 (verbo después)", "Entweder studiere ich Medizin, oder ich mache eine Ausbildung."],
                    ["afuera (casillero 0)", "Entweder ich studiere Medizin, oder ich mache eine Ausbildung."],
                    ["entre partes de la oración", "Ich studiere entweder Medizin oder Jura."],
                ]},
                "ex": [
                    ["*Entweder* gehen wir ins Kino, *oder* wir bleiben zu Hause.", "O vamos al cine o nos quedamos en casa."],
                    ["Du kannst *entweder* in Wien *oder* in Graz studieren.", "Podés estudiar en Viena o en Graz."],
                    ["*Entweder* du lernst jetzt, *oder* du fällst durch.", "O estudiás ahora o desaprobás."],
                ],
                "warn": "*oder* no da vuelta el orden, igual que *und* y *aber*: *…, oder ich mache eine Ausbildung*, no *…, oder mache ich eine Ausbildung*.",
                "tip": "*Entweder … oder* suena más tajante que un *oder* solo: es «una de dos, elegí».",
                "q": [
                    q("Completá: *Ich studiere entweder Physik ___ Chemie.*", "oder", ["oder", "noch", "und"],
                      why="*entweder* se completa siempre con *oder*. *noch* es el compañero de *weder*."),
                    q("¿Qué oración es correcta?", "Entweder bleibe ich hier, oder ich gehe nach Berlin.", ["Entweder bleibe ich hier, oder ich gehe nach Berlin.", "Entweder bleibe ich hier, oder gehe ich nach Berlin.", "Entweder ich bleibe hier, oder gehe ich nach Berlin."],
                      why="*oder* no ocupa lugar: detrás va el sujeto y después el verbo, *ich gehe*."),
                ],
            },
            {
                "h": "weder … noch: ni … ni",
                "r": "*weder … noch* = «ni … ni». Niega las dos cosas a la vez, así que **no lleva** *nicht* ni *kein*.",
                "ex": [
                    ["Ich habe *weder* Zeit *noch* Geld.", "No tengo ni tiempo ni plata."],
                    ["Sie spricht *weder* Englisch *noch* Französisch.", "No habla ni inglés ni francés."],
                    ["*Weder* meine Mutter *noch* mein Vater hat studiert.", "Ni mi mamá ni mi papá fueron a la universidad."],
                ],
                "warn": "En castellano duplicamos la negación: «**no** tengo **ni** tiempo **ni** plata». En alemán, no: *Ich habe weder Zeit noch Geld*. *Ich habe nicht weder…* o *weder keine Zeit…* están mal.",
                "more": ["Con dos oraciones enteras, *weder* y *noch* ocupan el casillero 1 y el verbo va detrás: *Weder hat er gelernt, noch hat er geschlafen.*"],
                "tip": "Es el opuesto de *sowohl … als auch*: *sowohl A als auch B* = A y B; *weder A noch B* = ni A ni B.",
                "q": [
                    q("Completá: *Er hat weder ein Auto ___ ein Fahrrad.*", "noch", ["noch", "oder", "nicht"],
                      why="*weder* pide siempre *noch*: ni … ni. *oder* va con *entweder*."),
                    q("«No tengo ni hambre ni sed.»", "Ich habe weder Hunger noch Durst.", ["Ich habe weder Hunger noch Durst.", "Ich habe nicht weder Hunger noch Durst.", "Ich habe weder keinen Hunger noch Durst."],
                      why="*weder* ya niega las dos cosas: no se le suma ni *nicht* ni *kein*."),
                ],
            },
            {
                "h": "sowohl … als auch: tanto … como",
                "r": "*sowohl … als auch* = «tanto … como», «… y también …». Suma dos cosas con énfasis. Une **partes** de la oración (dos sustantivos, dos adjetivos, dos verbos), no dos oraciones enteras.",
                "ex": [
                    ["Sie spricht *sowohl* Deutsch *als auch* Englisch.", "Habla tanto alemán como inglés."],
                    ["Das Stipendium bezahlt *sowohl* die Miete *als auch* die Bücher.", "La beca paga tanto el alquiler como los libros."],
                    ["*Sowohl* Anna *als auch* Paul studieren in Köln.", "Tanto Anna como Paul estudian en Colonia."],
                ],
                "warn": "Es *als auch*, no *und auch*. Y ese *als* no compara nada: no lo confundas con el *als* de *größer als*.",
                "tip": "Si las dos cosas son el sujeto, el verbo suele ir en plural: *Sowohl Anna als auch Paul studieren*.",
                "q": [
                    q("Completá: *Ich brauche sowohl ein Zeugnis ___ einen Lebenslauf.*", "als auch", ["als auch", "sondern auch", "und auch"],
                      why="*sowohl* se completa con *als auch*. *sondern auch* es el compañero de *nicht nur*."),
                ],
            },
            {
                "h": "nicht nur … sondern auch: no solo … sino también",
                "r": "*nicht nur … sondern auch* suma algo y **subraya la segunda parte**. *sondern* aparece siempre después de una negación: completa o corrige lo negado.",
                "ex": [
                    ["Das Studium ist *nicht nur* teuer, *sondern auch* lang.", "La carrera no solo es cara, sino también larga."],
                    ["Sie hat *nicht nur* das Abitur, *sondern auch* eine Ausbildung.", "No solo tiene el Abitur, sino también una formación profesional."],
                    ["Er studiert *nicht nur*, *sondern* er arbeitet *auch*.", "No solo estudia, sino que también trabaja."],
                ],
                "warn": "*sondern* no es *aber*. Para corregir algo negado va *sondern*: *nicht Medizin, sondern Jura*. *aber* es «pero» sin corrección: *klein, aber gut*. Es la misma diferencia que entre «sino» y «pero».",
                "tip": "Con dos oraciones completas, *sondern* va en el casillero 0 y *auch* se mete adentro: *…, sondern er arbeitet auch*.",
                "more": ["El lugar de *nicht* cambia todo: *Er arbeitet **nicht nur** montags* = no solo los lunes, también otros días; *Er arbeitet **nur** montags **nicht*** = trabaja todos los días menos el lunes."],
                "q": [
                    q("Completá: *Er studiert nicht Medizin, ___ Jura.*", "sondern", ["sondern", "aber", "oder"],
                      why="Niega una carrera y pone la otra en su lugar: *nicht … sondern*. *aber* no reemplaza."),
                    q("Completá: *Die Uni ist nicht nur gut, sondern ___ günstig.*", "auch", ["auch", "noch", "als"],
                      why="*nicht nur* se completa con *sondern auch*: «sino también»."),
                ],
            },
            {
                "h": "zwar … aber: sí …, pero",
                "r": "*zwar … aber* = «es cierto que … pero», «sí … pero». Concedés algo y después ponés el contrapeso. *zwar* va en la primera oración (en el casillero 1 o en el medio); *aber*, en el casillero 0 de la segunda.",
                "ex": [
                    ["Das Studium ist *zwar* teuer, *aber* es lohnt sich.", "La carrera es cara, sí, pero vale la pena."],
                    ["*Zwar* habe ich viel gelernt, *aber* ich bin durchgefallen.", "Es cierto que estudié mucho, pero desaprobé."],
                    ["Er hat die Prüfung *zwar* knapp, *aber* bestanden.", "Aprobó el examen por poco, pero aprobó."],
                ],
                "warn": "Si *zwar* abre la oración, el verbo va justo después: *Zwar **ist** die Uni teuer, aber…*, no *Zwar die Uni ist teuer*.",
                "tip": "Es una forma elegante de discutir: primero le das un poco de razón al otro y después vas con tu argumento.",
                "q": [
                    q("¿Qué oración es correcta?", "Zwar ist die Uni teuer, aber sie ist gut.", ["Zwar ist die Uni teuer, aber sie ist gut.", "Zwar die Uni ist teuer, aber sie ist gut.", "Zwar ist die Uni teuer, aber ist sie gut."],
                      why="*zwar* ocupa el primer lugar y trae el verbo detrás; *aber* no cuenta, y sigue el orden normal, *sie ist*."),
                ],
            },
            {
                "h": "je … desto: cuanto más …, más …",
                "r": "*je* + comparativo …, *desto* + comparativo … = «cuanto más …, más …». La parte con *je* es una **subordinada** (verbo al final); la parte con *desto* arranca con *desto* + comparativo y sigue con el **verbo** y el sujeto.",
                "table": {"head": ["je + comparativo … verbo al final", "desto + comparativo + verbo + sujeto"], "rows": [
                    ["Je mehr du lernst,", "desto besser verstehst du."],
                    ["Je älter man wird,", "desto weniger schläft man."],
                    ["Je länger ich in Berlin wohne,", "desto besser gefällt mir die Stadt."],
                ]},
                "ex": [
                    ["*Je* öfter du *übst*, *desto* sicherer *wirst* du.", "Cuanto más practicás, más seguro te sentís."],
                    ["*Je* früher wir *anfangen*, *desto* früher *sind* wir fertig.", "Cuanto antes empecemos, antes terminamos."],
                ],
                "warn": "Cada parte lleva su comparativo, igual que en castellano, pero ojo con el orden de la segunda: *desto mehr **weiß ich***, no *desto mehr ich weiß*.",
                "q": [
                    q("Completá: *Je mehr ich lese, desto ___.*", "mehr weiß ich", ["mehr weiß ich", "mehr ich weiß", "weiß ich mehr"],
                      why="Después de *desto* + comparativo va enseguida el verbo, y recién ahí el sujeto: *desto mehr weiß ich*."),
                    q("¿Qué orden es correcto?", "Je älter man wird, desto weniger schläft man.", ["Je älter man wird, desto weniger schläft man.", "Je älter man wird, desto weniger man schläft.", "Je älter wird man, desto weniger schläft man."],
                      why="Con *je*, el verbo va al final (*wird*); con *desto* + comparativo, enseguida (*schläft*)."),
                ],
            },
            {
                "h": "Los comparativos de je … desto",
                "r": "En *je … desto* van **comparativos** (semana 16): *mehr, weniger, besser, lieber, öfter, früher, länger*… En lugar de *desto* podés decir ***umso***, igual de correcto.",
                "table": {"head": ["Base", "Comparativo"], "rows": [
                    ["viel", "mehr"],
                    ["wenig", "weniger"],
                    ["gut", "besser"],
                    ["gern", "lieber"],
                    ["oft", "öfter"],
                    ["teuer", "teurer"],
                ]},
                "ex": [
                    ["Je teurer die Uni ist, *umso* weniger Leute können dort studieren.", "Cuanto más cara es la universidad, menos gente puede estudiar ahí."],
                    ["*Je eher, desto besser.*", "Cuanto antes, mejor."],
                ],
                "warn": "*teuer* pierde una *e*: *teurer*, no *teuerer*. Y los irregulares de siempre: *gut → besser*, *viel → mehr*, *gern → lieber*.",
                "tip": "*Je eher, desto besser* es una frase hecha que te va a servir en todos lados, sin verbo ni nada.",
                "q": [
                    q("Completá: *Je ___ das Wetter ist, desto lieber gehe ich raus.* (gut)", "besser", ["besser", "guter", "am besten"],
                      why="*je* y *desto* piden comparativo, y el de *gut* es irregular: *besser*. *guter* es «bueno» con terminación."),
                    q("¿Qué podés usar en lugar de *desto*?", "umso", ["umso", "als", "dann"],
                      why="*umso* hace lo mismo que *desto*: *je mehr, umso besser*. *als* va detrás de un comparativo, no delante."),
                ],
            },
            {
                "h": "Estudiar en Alemania: elegir el camino",
                "r": "Después de la **Grundschule** (la primaria, en general cuatro años), los chicos pasan al **Gymnasium** o a otro tipo de secundaria. Con el **Abitur** podés entrar a la universidad; si no, muchos hacen una **Ausbildung**: formación profesional que combina escuela y trabajo en una empresa.",
                "table": {"head": ["Etapa", "Alemán", "Más o menos…"], "rows": [
                    ["6 a 10 años", "die Grundschule", "la primaria"],
                    ["10 a 18 años", "das Gymnasium, die Realschule…", "la secundaria"],
                    ["al final del Gymnasium", "das Abitur", "el título secundario que habilita a la universidad"],
                    ["después", "das Studium / die Ausbildung", "la carrera / la formación profesional"],
                ]},
                "ex": [
                    ["Nach dem Abitur kann man *entweder* studieren *oder* eine Ausbildung machen.", "Después del Abitur podés estudiar o hacer una formación profesional."],
                    ["Das Studium ist *zwar* meistens kostenlos, *aber* das Leben in den Unistädten ist teuer.", "La carrera es casi siempre gratuita, sí, pero vivir en las ciudades universitarias es caro."],
                    ["Eine Ausbildung bietet *sowohl* Theorie *als auch* Praxis.", "Una formación profesional ofrece tanto teoría como práctica."],
                ],
                "warn": "*das Gymnasium* es una escuela, **no** un gimnasio: el gimnasio es *das Fitnessstudio*, y el de la escuela, *die Turnhalle*.",
                "tip": "Las universidades públicas alemanas casi nunca cobran *Studiengebühren*, pero sí una contribución por semestre (*der Semesterbeitrag*).",
                "q": [
                    q("¿Qué es *das Gymnasium*?", "una escuela secundaria", ["una escuela secundaria", "un gimnasio", "una universidad"],
                      why="Falso amigo: es el secundario que prepara para la universidad. El gimnasio con pesas es *das Fitnessstudio*."),
                    q("Completá: *Nach dem Abitur kann man entweder studieren ___ eine Ausbildung machen.*", "oder", ["oder", "noch", "aber"],
                      why="*entweder* anuncia dos opciones, y la segunda viene con *oder*. *noch* es la pareja de *weder*."),
                ],
            },
            {
             "h": "Pedir: bitten, bestellen, verlangen",
             "r": "«Pedir» cambia según qué pedís. ***bitten um***: un favor, ayuda (*Ich bitte dich um Hilfe*); si pedís que alguien haga algo, *bitten … zu*. ***bestellen***: en el bar o por internet. ***verlangen***: exigir, o cobrar. Y si querés **saber** algo, no pedís, preguntás: ***fragen***.",
             "table": {
              "head": [
               "Verbo",
               "Cuándo",
               "Ejemplo"
              ],
              "rows": [
               [
                "bitten um",
                "un favor, ayuda",
                "Sie bittet ihn um Hilfe."
               ],
               [
                "bitten … zu",
                "que alguien haga algo",
                "Ich bitte Sie, leise zu sein."
               ],
               [
                "bestellen",
                "en el bar, por internet",
                "Wir haben zwei Bier bestellt."
               ],
               [
                "verlangen",
                "exigir; cobrar",
                "Er verlangt sein Geld zurück."
               ],
               [
                "fragen",
                "querer saber",
                "Er fragt, wie spät es ist."
               ]
              ]
             },
             "ex": [
              [
               "Darf ich Sie um einen Gefallen *bitten*?",
               "¿Le puedo pedir un favor?"
              ],
              [
               "Er hat mich *gebeten*, früher zu kommen.",
               "Me pidió que viniera más temprano."
              ],
              [
               "Möchten Sie schon *bestellen*?",
               "¿Ya quieren pedir?"
              ],
              [
               "Der Kunde *verlangt* eine Entschuldigung.",
               "El cliente exige una disculpa."
              ]
             ],
             "warn": "La persona va en acusativo: *Er hat **mich** gebeten*, aunque acá digamos «**me** pidió» como «me dio». Y «que viniera» se vuelve *zu* + infinitivo: *zu kommen*.",
             "tip": "*bitte*, «por favor», sale de *bitten*: si a tu pedido le podés sumar un «por favor», va ése.",
             "q": [
              {
               "prompt": "«Me pidió ayuda.»",
               "answer": "Er hat mich um Hilfe gebeten.",
               "options": [
                "Er hat mich um Hilfe gebeten.",
                "Er hat mich um Hilfe bestellt.",
                "Er hat mich nach Hilfe gefragt."
               ],
               "why": "Un favor, con su «por favor»: *bitten um*."
              },
              {
               "prompt": "«Pedimos dos cafés.» (en el bar)",
               "answer": "Wir haben zwei Kaffee bestellt.",
               "options": [
                "Wir haben zwei Kaffee bestellt.",
                "Wir haben zwei Kaffee gebeten.",
                "Wir haben zwei Kaffee verlangt."
               ],
               "why": "Al mozo: *bestellen*. *Verlangt* sería golpeando la mesa."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["das Gymnasium", "la escuela secundaria que prepara para la universidad", "Nach der Grundschule ging sie aufs Gymnasium."],
        ["die Grundschule", "la escuela primaria", "In Deutschland dauert die Grundschule meistens vier Jahre."],
        ["das Abitur", "el título secundario que habilita a la universidad", "Mit dem Abitur kann man an einer Uni studieren."],
        ["der Studiengang", "la carrera (universitaria)", "Er sucht einen Studiengang, der zu ihm passt."],
        ["das Stipendium", "la beca", "Sie bekommt sowohl ein Stipendium als auch Geld von ihren Eltern."],
        ["die Studiengebühr", "el arancel universitario", "In manchen Ländern sind die Studiengebühren sehr hoch."],
        ["bestehen", "aprobar (un examen)", "Er hat die Prüfung zwar knapp, aber bestanden."],
        ["durchfallen", "desaprobar, reprobar", "Sie ist bei der Prüfung durchgefallen."],
        ["die Note", "la nota, la calificación", "Je mehr du lernst, desto besser wird deine Note."],
        ["das Zeugnis", "el boletín, el certificado", "Am Ende des Schuljahres bekommen die Kinder ihr Zeugnis."],
        ["der Abschluss", "el título, la graduación", "Nach dem Abschluss möchte sie im Ausland arbeiten."],
        ["sich einschreiben", "inscribirse (en la universidad)", "Ich habe mich an der Uni Wien eingeschrieben."],
        ["das Fernstudium", "la carrera a distancia", "Ein Fernstudium ist zwar flexibel, aber man braucht viel Disziplin."],
        ["das Hauptfach", "la materia principal de una carrera", "Mein Hauptfach ist Geschichte."],
        ["abbrechen", "dejar, abandonar (los estudios)", "Er hat das Studium nach zwei Semestern abgebrochen."],
    ],
    "items": [
        # parte 0 — entweder … oder, weder … noch
        ch(0, "Elegí el conector.", "Ich studiere ___ Medizin oder Jura.", "entweder", ["entweder", "weder", "sowohl"], "Dos opciones, una sola vale: *entweder … oder*."),
        ch(0, "Elegí el conector.", "Er hat weder Zeit ___ Geld.", "noch", ["noch", "oder", "nicht"], "*weder* va con *noch*."),
        ch(0, "¿Qué significa?", "Ich habe weder Hunger noch Durst.", "No tengo ni hambre ni sed.", ["No tengo ni hambre ni sed.", "Tengo hambre, pero no sed.", "O tengo hambre o tengo sed."], "*weder … noch* = ni … ni."),
        ch(0, "¿Qué oración es correcta?", "(No tengo ni auto ni bici.)", "Ich habe weder ein Auto noch ein Fahrrad.", ["Ich habe weder ein Auto noch ein Fahrrad.", "Ich habe nicht weder ein Auto noch ein Fahrrad.", "Ich habe weder kein Auto noch kein Fahrrad."], "*weder … noch* ya niega: sin *nicht* ni *kein*."),
        ch(0, "¿Qué oración es correcta?", "(O vamos al cine o nos quedamos en casa.)", "Entweder gehen wir ins Kino, oder wir bleiben zu Hause.", ["Entweder gehen wir ins Kino, oder wir bleiben zu Hause.", "Entweder gehen wir ins Kino, oder bleiben wir zu Hause.", "Entweder wir gehen ins Kino, oder bleiben wir zu Hause."], "*oder* no cambia el orden: *oder wir bleiben*."),
        ch(0, "Elegí la palabra que falta.", "Weder meine Mutter ___ mein Vater hat studiert.", "noch", ["noch", "oder", "nicht"], "*weder … noch* también con sujetos."),
        cz(0, "Escribí el conector que falta.", "___ du lernst jetzt, oder du fällst durch.", "Entweder", note="*Entweder* afuera de la oración: después va el sujeto."),
        cz(0, "Escribí el conector que falta.", "Sie spricht weder Englisch ___ Französisch.", "noch", note="*weder … noch*."),
        cz(0, "Escribí el conector que falta.", "Ich mache entweder ein Fernstudium ___ eine Ausbildung.", "oder", note="*entweder … oder*."),
        cz(0, "Escribí el conector que falta.", "Das Kind kann ___ lesen noch schreiben.", "weder", note="«ni leer ni escribir»: *weder … noch*."),
        cz(0, "Escribí el participio de *bestehen*.", "Er hat die Prüfung weder beim ersten noch beim zweiten Mal ___.", "bestanden", note="Irregular: *bestehen* → *bestanden*."),
        tr(0, "O estudio medicina o hago una formación profesional.", "Entweder studiere ich Medizin, oder ich mache eine Ausbildung.", ["Entweder studiere ich Medizin, oder ich mache eine Ausbildung.", "Entweder studiere ich Medizin oder ich mache eine Ausbildung.", "Entweder ich studiere Medizin, oder ich mache eine Ausbildung.", "Entweder ich studiere Medizin oder ich mache eine Ausbildung.", "Ich studiere entweder Medizin, oder ich mache eine Ausbildung.", "Ich studiere entweder Medizin oder mache eine Ausbildung.", "Entweder studiere ich Medizin oder mache eine Ausbildung.", "Entweder ich studiere Medizin oder mache eine Ausbildung."], "*entweder* + verbo (o sujeto); *oder* sin cambiar el orden."),
        tr(0, "No tengo ni tiempo ni plata.", "Ich habe weder Zeit noch Geld.", note="Sin *nicht*: *weder … noch* ya niega."),
        ty(0, "Uní las dos oraciones con *weder … noch*.", "Er hat kein Abitur. Er hat keine Ausbildung.", "Er hat weder Abitur noch eine Ausbildung.", ["Er hat weder Abitur noch eine Ausbildung.", "Er hat weder Abitur noch Ausbildung.", "Er hat weder das Abitur noch eine Ausbildung.", "Er hat weder ein Abitur noch eine Ausbildung."], "*kein* desaparece: *weder … noch* ya niega."),
        li(0, "durchgefallen", ["durchgefallen", "durchgefahren", "gefallen"], "*durchgefallen* = desaprobado, de *durchfallen*."),
        # parte 1 — sowohl … als auch, nicht nur … sondern auch, zwar … aber
        ch(1, "Elegí el conector.", "Sie spricht sowohl Deutsch ___ Englisch.", "als auch", ["als auch", "sondern auch", "oder"], "*sowohl … als auch*."),
        ch(1, "Elegí el conector.", "Das Studium ist nicht nur teuer, ___ auch lang.", "sondern", ["sondern", "aber", "als"], "*nicht nur … sondern auch*."),
        ch(1, "Elegí el conector.", "Die Uni ist zwar klein, ___ sie ist sehr gut.", "aber", ["aber", "sondern", "oder"], "*zwar … aber*."),
        ch(1, "¿Qué significa?", "Ich habe nicht nur ein Stipendium, sondern auch einen Job.", "No solo tengo una beca, sino también un trabajo.", ["No solo tengo una beca, sino también un trabajo.", "No tengo ni una beca ni tampoco un trabajo.", "Tengo una beca, pero todavía no un trabajo."], "*nicht nur … sondern auch* suma y subraya lo segundo."),
        ch(1, "¿Qué oración es correcta?", "(La universidad es cara, sí, pero es buena.)", "Zwar ist die Uni teuer, aber sie ist gut.", ["Zwar ist die Uni teuer, aber sie ist gut.", "Zwar die Uni ist teuer, aber sie ist gut.", "Zwar ist die Uni teuer, aber ist sie gut."], "*Zwar* en el casillero 1 → verbo; *aber* no cambia el orden."),
        ch(1, "¿*aber* o *sondern*?", "Er studiert nicht Medizin, ___ Jura.", "sondern", ["sondern", "aber", "als auch"], "Corrige algo negado: *sondern* (= sino)."),
        cz(1, "Escribí lo que falta.", "Wir brauchen sowohl ein Zeugnis ___ auch einen Lebenslauf.", "als", note="*sowohl … als auch*."),
        cz(1, "Escribí lo que falta.", "Das Fernstudium ist nicht ___ flexibel, sondern auch günstig.", "nur", note="*nicht nur … sondern auch*."),
        cz(1, "Escribí lo que falta.", "Die Note ist ___ nicht perfekt, aber ich habe bestanden.", "zwar", note="*zwar … aber*: concedo, pero…"),
        cz(1, "Escribí lo que falta.", "Sie hat nicht nur das Abitur gemacht, ___ auch eine Ausbildung.", "sondern", note="Después de *nicht nur*, siempre *sondern*."),
        cz(1, "Escribí lo que falta.", "In Deutschland gibt es sowohl staatliche ___ auch private Hochschulen.", "als", note="*sowohl staatliche als auch private*: tanto públicas como privadas."),
        tr(1, "Él habla tanto inglés como francés.", "Er spricht sowohl Englisch als auch Französisch.", ["Er spricht sowohl Englisch als auch Französisch.", "Er spricht sowohl Englisch wie auch Französisch."], note="«tanto … como» = *sowohl … als auch*."),
        tr(1, "La carrera no solo es interesante, sino también útil (*nützlich*).","Das Studium ist nicht nur interessant, sondern auch nützlich.", ["Das Studium ist nicht nur interessant, sondern auch nützlich.", "Der Studiengang ist nicht nur interessant, sondern auch nützlich.", "Das Studium ist nicht nur interessant, sondern auch praktisch.", "Der Studiengang ist nicht nur interessant, sondern auch praktisch."], "*nicht nur … sondern auch*; «útil» = *nützlich*."),
        ty(1, "Uní las dos oraciones con *zwar … aber*.", "Das Stipendium ist klein. Es reicht.", "Das Stipendium ist zwar klein, aber es reicht.", ["Das Stipendium ist zwar klein, aber es reicht.", "Zwar ist das Stipendium klein, aber es reicht."], "*zwar* en la primera oración, *aber* abre la segunda."),
        li(1, "Zeugnis", ["Zeugnis", "Zeichnung", "Zeugen"], "*das Zeugnis* = el boletín, el certificado."),
        # parte 1 — repaso: aber o sondern
        ch(1, "Encontrá el error.", "¿Qué oración tiene un error?", "Ich will nicht Medizin studieren, aber Jura.", ["Ich will nicht Medizin studieren, aber Jura.", "Ich will nicht Medizin studieren, sondern Jura.", "Ich will Medizin studieren, aber es ist sehr schwer."], "«no Medicina, sino Derecho»: corregís lo negado → *sondern*. *aber* es «pero» (agrega un contraste)."),
        cz(1, "Escribí *aber* o *sondern*.", "Das Studium ist nicht kostenlos, ___ die Qualität ist sehr gut.", "aber", note="No corrige lo negado, agrega otra cosa: «no es gratis, pero la calidad es muy buena» → *aber*. *sondern* reemplaza: *nicht kostenlos, sondern günstig*."),
        tr(1, "No estudio en Berlín, sino en Leipzig.", "Ich studiere nicht in Berlin, sondern in Leipzig.", note="«sino» después de *nicht* = *sondern*."),
        # parte 2 — je … desto y el sistema educativo
        ch(2, "Elegí la palabra.", "Je mehr du lernst, ___ besser wird deine Note.", "desto", ["desto", "als", "dann"], "*je … desto*."),
        ch(2, "¿Qué orden es correcto?", "(Cuanto más viejo uno es, menos duerme.)", "Je älter man wird, desto weniger schläft man.", ["Je älter man wird, desto weniger schläft man.", "Je älter man wird, desto weniger man schläft.", "Je älter wird man, desto weniger schläft man."], "*je*: verbo al final; *desto* + comparativo + verbo + sujeto."),
        ch(2, "Elegí la forma.", "Je ___ du übst, desto sicherer wirst du.", "öfter", ["öfter", "oft", "am öftesten"], "Hace falta un comparativo: *öfter*."),
        ch(2, "Elegí el final.", "Je früher wir anfangen, …", "desto früher sind wir fertig.", ["desto früher sind wir fertig.", "desto früher wir sind fertig.", "desto früher wir fertig sind."], "Después de *desto* + comparativo, el verbo."),
        ch(2, "¿Qué es *das Abitur*?", "Nach dem Abitur möchte sie studieren.", "el título secundario que habilita a la universidad", ["el título secundario que habilita a la universidad", "un curso de formación profesional de tres años", "el título que dan al terminar la universidad"], "El *Abitur* cierra el *Gymnasium*."),
        cz(2, "Escribí el comparativo de *gut*.", "Je mehr ich lese, desto ___ verstehe ich die Texte.", "besser", note="*gut* → *besser*."),
        cz(2, "Escribí el comparativo de *viel*.", "Je ___ Studenten es gibt, desto voller sind die Hörsäle.", "mehr", note="*viel* → *mehr*."),
        cz(2, "Escribí lo que falta.", "___ länger ich in Berlin wohne, desto besser gefällt mir die Stadt.", "Je", note="*Je* + comparativo, verbo al final."),
        cz(2, "Escribí la forma de *werden*.", "Je mehr man übt, desto leichter ___ es.", "wird", note="*desto leichter wird es*: verbo enseguida."),
        cz(2, "Escribí lo que falta.", "Je teurer das Studium ist, ___ weniger Leute können es bezahlen.", "desto", ["desto", "umso"], "*desto* o *umso*."),
        tr(2, "Cuanto más estudio, más sé.", "Je mehr ich lerne, desto mehr weiß ich.", ["Je mehr ich lerne, desto mehr weiß ich.", "Je mehr ich lerne, umso mehr weiß ich.", "Je mehr ich studiere, desto mehr weiß ich.", "Je mehr ich studiere, umso mehr weiß ich."], "*desto mehr weiß ich*: verbo antes del sujeto."),
        tr(2, "Cuanto antes, mejor.", "Je früher, desto besser.", ["Je früher, desto besser.", "Je eher, desto besser.", "Je früher, umso besser.", "Je eher, umso besser."], "Frase hecha, sin verbo."),
        tr(2, "Ella no solo aprobó, sino que también sacó una buena nota.", "Sie hat nicht nur bestanden, sondern auch eine gute Note bekommen.", ["Sie hat nicht nur bestanden, sondern auch eine gute Note bekommen.", "Sie hat nicht nur bestanden, sondern sie hat auch eine gute Note bekommen.", "Sie hat nicht nur bestanden, sondern auch eine gute Note gekriegt.", "Sie hat die Prüfung nicht nur bestanden, sondern auch eine gute Note bekommen.", "Sie hat nicht nur bestanden, sondern hat auch eine gute Note bekommen."], "Un solo *hat* para los dos participios, o repetido después de *sondern*."),
        ty(2, "Uní con *je … desto*.", "Du schläfst mehr. Du bist fitter.", "Je mehr du schläfst, desto fitter bist du.", ["Je mehr du schläfst, desto fitter bist du.", "Je mehr du schläfst, umso fitter bist du."], "*je*: verbo al final; *desto fitter bist du*."),
        ty(2, "Escribí en alemán, con artículo.", "«la beca»", "das Stipendium", note="*das Stipendium*, plural *die Stipendien*. " + MAY),
        # parte 0 — repaso: acusativo o dativo después de la preposición (semana 20)
        ch(0, "Elegí preposición y caso.", "Entweder fahre ich ___ Freundin in den Urlaub, oder ich bleibe zu Hause. (con mi novia)", "mit meiner", ["mit meiner", "mit meine", "für meine"], "Compañía: *mit* + dativo femenino → *meiner*."),
        cz(0, "Escribí el posesivo.", "Das war sowohl für ___ Eltern als auch für mich schwer. (mis)", "meine", note="*für* + acusativo plural: *meine Eltern*. Con *mit* sería *meinen Eltern*."),
        cz(0, "Escribí el posesivo.", "Weder mit ___ Bruder noch mit meiner Schwester kann ich darüber reden. (mi)", "meinem", note="*mit* + dativo masculino: *meinem Bruder*."),
        # encontrá el error, dictado y repaso (semanas 12 a 26)
        fx(0, "Ich habe weder Zeit noch kein Geld.", "kein Geld", "Geld", "negación", "*weder … noch* ya niega las dos cosas: no se suma *kein*. En castellano decimos «no tengo ni tiempo ni plata», con doble negación; en alemán alcanza con una."),
        fx(1, "Er spricht nicht nur Deutsch, aber auch Englisch.", "aber", "sondern", "conector", "Es *nicht nur … sondern auch*: después de una negación que se corrige va *sondern* («sino»). *aber* es «pero» y acá no sirve."),
        fx(2, "Je mehr ich lerne, desto ich weiß mehr.", "desto ich weiß mehr", "desto mehr weiß ich", "orden", "Después de *desto* va pegado el comparativo y enseguida el verbo: *desto mehr weiß ich*. En la parte con *je*, el verbo va al final."),
        di(0, "Entweder nehmen wir den Bus oder wir gehen zu Fuß.", ["Entweder nehmen wir den Bus, oder wir gehen zu Fuß."], "*den Bus*: masculino en acusativo, con -en. Acá *entweder* lleva el verbo enseguida: *nehmen wir*."),
        di(1, "Ich habe sowohl einen Bruder als auch eine Schwester.", note="*einen Bruder*, con -en (masculino en acusativo), y *eine Schwester*: dos terminaciones que casi no se oyen."),
        ty(0, "Escribí dos oraciones sobre tus planes: una con *entweder … oder* y otra con *nicht nur … sondern auch*.", "(estudiar en Alemania o trabajar · aprender no solo alemán sino también inglés)", "Entweder studiere ich in Deutschland oder ich arbeite. Ich lerne nicht nur Deutsch, sondern auch Englisch.", _mix(["Entweder studiere ich in Deutschland oder ich arbeite.", "Entweder ich studiere in Deutschland oder ich arbeite.", "Entweder studiere ich in Deutschland oder ich gehe arbeiten.", "Entweder ich studiere in Deutschland oder ich gehe arbeiten."], ["Ich lerne nicht nur Deutsch, sondern auch Englisch.", "Ich lerne nicht nur Deutsch, sondern auch noch Englisch."]), "*entweder* puede llevar el verbo enseguida o dejar el orden normal; *oder* no cuenta. *nicht nur … sondern auch*: «sino» es *sondern*, no *aber*."),
        cz(2, "Escribí el auxiliar del Perfekt.", "Er ___ in der Prüfung durchgefallen.", "ist", note="Repaso de la semana 12: *durchfallen* (desaprobar) es un cambio de estado → *sein*: *er ist durchgefallen*."),
        cz(2, "Escribí el relativo.", "Das ist der Studiengang, ___ ich gewählt habe.", "den", note="Repaso de la semana 24: en la relativa *der Studiengang* es lo que elegí, el objeto → acusativo masculino: *den*."),
        tr(2, "No pudo venir por la lluvia. (él)", "Wegen des Regens konnte er nicht kommen.", ["Wegen des Regens konnte er nicht kommen.", "Er konnte wegen des Regens nicht kommen.", "Er hat wegen des Regens nicht kommen können."], "Repaso de la semana 26: «por» + causa = *wegen* + genitivo: *des Regens*, con -s. Y el modal en pasado: *konnte*."),
        cz(2, "Escribí la preposición.", "Ich warte noch ___ eine Antwort der Universität.", "auf", note="Repaso de la semana 22: *warten auf* + acusativo. En castellano «espero una respuesta» va sin preposición; en alemán no se puede sacar."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Er hat mich um Hilfe ___.", "gebeten", ["gebeten", "gefragt", "bestellt"], "Un favor, con *um* → *bitten*, *gebeten*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Guten Abend! Möchten Sie schon ___?", "bestellen", ["bestellen", "bitten", "verlangen"], "Lo dice el mozo → *bestellen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Der Kunde war wütend und ___ sein Geld zurück.", "verlangte", ["verlangte", "bestellte", "fragte"], "Lo exige → *verlangen*.")),
        bl(8, cz(2, "Completá.", "Darf ich Sie ___ einen Gefallen bitten?", "um", note="*Bitten **um*** + acusativo.")),
        bl(8, cz(2, "Completá.", "Sie hat ___ gebeten, leise zu sein. (a mí)", "mich", note="La persona va en acusativo: *mich*, nunca *mir*.")),
        bl(8, tr(2, "Pedimos dos cafés. (en el bar)", "Wir haben zwei Kaffee bestellt", note="Al mozo → *bestellen*.")),
        bl(8, fx(2, "Er hat mir gebeten, früher zu kommen.", "mir", "mich", "adjetivo", "*Bitten* lleva a la persona en acusativo: *mich*.")),
    ],
}
