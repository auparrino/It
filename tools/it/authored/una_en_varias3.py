# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá (3): los ejercicios de «quedar» y «volver»."""

ITEMS = [
    dict(id="lx-19-01", w=19, level="B1", topic="lección 19.5", type="choice", prompt="Elegí la forma correcta.", stem="A che ora ___ a casa stasera?", answer="torni", options=["torni", "diventi", "restituisci"], note="Regresás a un lugar → *tornare*."),
    dict(id="lx-19-02", w=19, level="B1", topic="lección 19.5", type="choice", prompt="Elegí la forma correcta.", stem="Suo fratello è ___ famoso con un video.", answer="diventato", options=["diventato", "tornato", "girato"], note="Pasó a ser algo que no era → *diventare*."),
    dict(id="lx-19-03", w=19, level="B1", topic="lección 19.5", type="cloze", prompt="Completá.", stem="Non ho capito, la ___ domani. (volver a leer)", answer="rileggo", note="«Volver **a**» leer: *ri-* pegado adelante → *rileggere*.", alt=["rileggerò"]),
    dict(id="lx-19-04", w=19, level="B1", topic="lección 19.5", type="cloze", prompt="Completá.", stem="Il cielo è ___ nero. (volverse)", answer="diventato", note="Cambió de color → *diventare*."),
    dict(id="lx-19-05", w=19, level="B1", topic="lección 19.5", type="translate", prompt="Traducí al italiano.", stem="Mañana te devuelvo el libro.", answer="Domani ti ridò il libro", note="Devolver es «dar otra vez»: *ridare*, o *restituire*.", alt=["Domani ti restituisco il libro", "Ti ridò il libro domani", "Ti restituisco il libro domani"]),
    dict(id="lx-19-06", w=19, level="B1", topic="lección 19.5", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Mio nonno torna sordo.", bad="torna", good="diventa", cat="calco", answer="Mio nonno diventa sordo.", note="«Se está volviendo sordo» no es regresar: *diventare*."),
    dict(id="lx-29-01", w=29, level="B2", topic="lección 29.6", type="choice", prompt="Elegí la forma correcta.", stem="Quel cappotto ti ___ benissimo!", answer="sta", options=["sta", "rimane", "resta"], note="La ropa te *sta* bene."),
    dict(id="lx-29-02", w=29, level="B2", topic="lección 29.6", type="choice", prompt="Elegí la forma correcta.", stem="Ieri sera sono ___ a casa.", answer="rimasto", options=["rimasto", "avanzato", "stato d'accordo"], note="Seguiste ahí → *rimanere*, sin «me»."),
    dict(id="lx-29-03", w=29, level="B2", topic="lección 29.6", type="cloze", prompt="Completá.", stem="È ___ un po' di torta. (sobrar)", answer="avanzato", note="Lo que sobra *avanza*, y va con *essere*.", alt=["avanzata", "rimasto", "rimasta"]),
    dict(id="lx-29-04", w=29, level="B2", topic="lección 29.6", type="cloze", prompt="Completá.", stem="Ci siamo messi ___ per le otto. (quedamos)", answer="d'accordo", note="Quedar con alguien: *mettersi d'accordo*."),
    dict(id="lx-29-05", w=29, level="B2", topic="lección 29.6", type="translate", prompt="Traducí al italiano.", stem="¿Dónde queda el hotel?", answer="Dove si trova l'albergo?", note="Para un lugar, *trovarsi* o *essere*.", alt=["Dov'è l'albergo?", "Dove si trova l'hotel?", "Dov'è l'hotel?"]),
    dict(id="lx-29-06", w=29, level="B2", topic="lección 29.6", type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.", stem="Questi pantaloni ti rimangono bene.", bad="rimangono", good="stanno", cat="calco", answer="Questi pantaloni ti stanno bene.", note="La ropa no se queda, te *sta bene*."),
]
