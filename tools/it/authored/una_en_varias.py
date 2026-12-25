# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: los ejercicios de «probar», «tocar», «cambiar»
y los verbos con via, su, giù, fuori."""

ITEMS = [
    dict(id="lx-23-01", w=23, level="B1", topic="lección 23.6", type="choice", prompt="Elegí la forma correcta.", stem="Vuoi ___ il sugo? Forse manca il sale.", answer="assaggiare", options=["assaggiare", "toccare", "suonare"], note="Es comida, para la boca → *assaggiare*."),
    dict(id="lx-23-02", w=23, level="B1", topic="lección 23.6", type="choice", prompt="Elegí la forma correcta.", stem="Queste scarpe mi piacciono. Posso ___?", answer="provarle", options=["provarle", "assaggiarle", "suonarle"], note="Ropa y zapatos se *provano*."),
    dict(id="lx-23-03", w=23, level="B1", topic="lección 23.6", type="cloze", prompt="Completá.", stem="Mio fratello ___ la batteria. (tocar)", answer="suona", note="Hay música → *suonare*, no *toccare*."),
    dict(id="lx-23-04", w=23, level="B1", topic="lección 23.6", type="cloze", prompt="Completá.", stem="Adesso ___ a te! (tocar)", answer="tocca", note="Es tu turno → *tocca a te*."),
    dict(id="lx-23-05", w=23, level="B1", topic="lección 23.6", type="translate", prompt="Traducí al italiano.", stem="¿Querés probar mi helado?", answer="Vuoi assaggiare il mio gelato?", note="La comida se *assaggia*; hablando se oye también *provare*.", alt=["Vuoi provare il mio gelato?", "Vuoi assaggiare un po' del mio gelato?"]),
    dict(id="lx-23-06", w=23, level="B1", topic="lección 23.6", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Anna tocca il pianoforte benissimo.", bad="tocca", good="suona", cat="calco", answer="Anna suona il pianoforte benissimo.", note="Hay música: *suonare*. *Toccare* sería ponerle la mano encima."),
    dict(id="lx-23-07", w=23, level="B1", topic="lección 23.6", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Prova chiamarlo più tardi.", bad="Prova", good="Prova a", cat="preposizione", answer="Prova a chiamarlo più tardi.", note="«Probá **a** llamarlo»: *provare **a*** + infinitivo."),
    dict(id="lx-42-01", w=42, level="C1", topic="lección 42.10", type="choice", prompt="Elegí la forma correcta.", stem="Queste scarpe sono rotte: buttale ___!", answer="via", options=["via", "su", "fuori"], note="Van a la basura, lejos → *via*."),
    dict(id="lx-42-02", w=42, level="C1", topic="lección 42.10", type="choice", prompt="Elegí la forma correcta.", stem="Hanno messo ___ un bar in centro.", answer="su", options=["su", "via", "giù"], note="Armar algo desde cero → *mettere su*."),
    dict(id="lx-42-03", w=42, level="C1", topic="lección 42.10", type="cloze", prompt="Completá.", stem="Metti ___ il telefono, stiamo mangiando. (guardá)", answer="via", note="Que desaparezca de la mesa → *mettere via*."),
    dict(id="lx-42-04", w=42, level="C1", topic="lección 42.10", type="cloze", prompt="Completá.", stem="Tira ___ le chiavi, siamo arrivati. (sacá)", answer="fuori", note="Del bolsillo hacia afuera → *tirare fuori*."),
    dict(id="lx-42-05", w=42, level="C1", topic="lección 42.10", type="cloze", prompt="Completá.", stem="Alla fine è venuta ___ la verità.", answer="fuori", note="Salió a la luz → *venire fuori*."),
    dict(id="lx-42-06", w=42, level="C1", topic="lección 42.10", type="translate", prompt="Traducí al italiano.", stem="Me tengo que ir.", answer="Devo andare via", note="*Andare via*: irse, alejarse de acá.", alt=["Devo andar via", "Me ne devo andare", "Devo andarmene"]),
    dict(id="lx-42-07", w=42, level="C1", topic="lección 42.10", type="translate", prompt="Traducí al italiano.", stem="¡No lo tires! (a la basura)", answer="Non buttarlo via!", note="El *lo* se queda con el verbo y *via* cierra: *buttarlo via*."),
    dict(id="lx-42-08", w=42, level="C1", topic="lección 42.10", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Non mi serve più: butto vialo.", bad="butto vialo", good="lo butto via", cat="posizione", answer="Non mi serve più: lo butto via.", note="El pronombre va con el verbo, no con la palabrita."),
]
