# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: los ejercicios de «probar», «tocar», «cambiar»
y los verbos con via, su, giù, fuori."""

ITEMS = [
    dict(id="lx-22-01", w=22, level="B1", topic="lección 22.7", type="choice", prompt="Elegí la forma correcta.", stem="A lâmpada da cozinha queimou. Você pode ___?", answer="trocar", options=["trocar", "mudar", "virar"], note="Sacás una y ponés otra → *trocar*.", part=3),
    dict(id="lx-22-02", w=22, level="B1", topic="lección 22.7", type="choice", prompt="Elegí la forma correcta.", stem="Eu ia viajar, mas ___ de ideia.", answer="mudei", options=["mudei", "troquei", "virei"], note="Vos pensás distinto → *mudar de ideia*.", part=3),
    dict(id="lx-22-03", w=22, level="B1", topic="lección 22.7", type="cloze", prompt="Completá.", stem="Quero ___ esta blusa por outra menor.", answer="trocar", note="Una **por** otra → *trocar*.", part=3),
    dict(id="lx-22-04", w=22, level="B1", topic="lección 22.7", type="cloze", prompt="Completá.", stem="O bairro ___ muito nos últimos anos. (cambió)", answer="mudou", note="Es el mismo barrio, distinto → *mudar*.", part=3),
    dict(id="lx-22-05", w=22, level="B1", topic="lección 22.7", type="translate", prompt="Traducí al portugués.", stem="Cambié de idea.", answer="Mudei de ideia", note="*Mudar de ideia*: la cabeza es la misma.", part=3),
    dict(id="lx-22-06", w=22, level="B1", topic="lección 22.7", type="translate", prompt="Traducí al portugués.", stem="¿Dónde puedo cambiar plata?", answer="Onde posso trocar dinheiro?", note="Una plata por otra → *trocar*.", alt=["Onde eu posso trocar dinheiro?"], part=3),
    dict(id="lx-22-07", w=22, level="B1", topic="lección 22.7", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Furou o pneu e o Pedro mudou em dez minutos.", bad="mudou", good="trocou", cat="calco", answer="Furou o pneu e o Pedro trocou em dez minutos.", note="Sacó una goma y puso otra → *trocar*.", part=3),
    dict(id="lx-25-01", w=25, level="B1", topic="lección 25.8", type="choice", prompt="Elegí la forma correcta.", stem="Você já ___ o doce de leite daqui?", answer="experimentou", options=["experimentou", "tentou", "procurou"], note="A ver qué tal es → *experimentar*.", part=4),
    dict(id="lx-25-02", w=25, level="B1", topic="lección 25.8", type="choice", prompt="Elegí la forma correcta.", stem="___ ligar para você, mas estava ocupado.", answer="Tentei", options=["Tentei", "Experimentei", "Provei"], note="Hiciste el intento → *tentar*.", part=4),
    dict(id="lx-25-03", w=25, level="B1", topic="lección 25.8", type="cloze", prompt="Completá.", stem="Posso ___ este vestido? (probarme)", answer="experimentar", note="Ropa: *experimentar*, y también *provar*.", alt=["provar"], part=4),
    dict(id="lx-25-04", w=25, level="B1", topic="lección 25.8", type="cloze", prompt="Completá.", stem="O advogado ___ que ele estava em casa naquela noite. (demostró)", answer="provou", note="*Provar que* = mostrar que es verdad: así lo hace un abogado.", part=4),
    dict(id="lx-25-05", w=25, level="B1", topic="lección 25.8", type="translate", prompt="Traducí al portugués.", stem="Intenté dormir.", answer="Tentei dormir", note="*Tentar* va pegado al verbo, sin nada en el medio.", part=4),
    dict(id="lx-25-06", w=25, level="B1", topic="lección 25.8", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Tentei de abrir a porta, mas não consegui.", bad="Tentei de", good="Tentei", cat="regência", answer="Tentei abrir a porta, mas não consegui.", note="«Traté **de** abrir»: en portugués sobra el «de».", part=4),
]
