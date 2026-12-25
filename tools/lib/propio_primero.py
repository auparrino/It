"""La razón de este error, antes que la regla general.

Algunas notas son una frase general, igual en varios ejercicios, y después lo
que pasó en ESTE. En el celular lo del final no se ve: en los ejercicios de la
lista (leídos uno por uno: lo propio se entiende solo) va primero lo propio.
En los demás la frase general es la razón, y se queda donde estaba.
"""

IDS = set("""
gr1-16-02 gr1-17-01 gr1-18-01 gr1-18-02 gr1-18-03 gr1-41-01 gr1-47-03
gr3-21-01 gr3-21-02 gr3-21-03 gr3-22-02 gr3-24-01
gr3-28-01 gr3-28-02 gr3-28-03 gr3-31-01 gr3-31-02 gr3-39-01 gr3-39-02 gr3-39-03
gr3-25-01 gr3-25-02 gr3-25-03 gr3-25-04 gr3-26-03 gr3-28-09 gr3-29-05 gr3-33-02 gr3-33-03
gr1-30-01 gr1-30-02 gr1-31-01 gr1-32-01 gr1-33-06 gr1-51-03
gr1-35-03 gr1-35-04 gr1-44-02
gr3-28-08 gr3-29-04 gr3-30-01 gr3-39-04
gr3-49-03 gr3-49-04 gr3-51-06 gr3-52-01
gr3-49-06 gr3-49-07 gr3-51-09 gr3-52-04
gr3-28-05 gr3-28-06 gr3-28-07 gr3-31-03 gr3-33-01
gr3-51-03 gr3-51-04 gr3-49-01 gr3-49-02 gr3-51-05
gr1-48-01 gr1-48-02 gr1-48-04 gr1-50-01 gr1-50-02
gr1-33-03 gr1-33-04 gr1-35-01 gr1-35-02 gr1-38-01 gr1-38-02 gr1-47-02
gr1-29-01 gr1-33-01 gr1-42-01 gr1-43-03 gr1-47-05 gr1-50-03
gr0-22-03 cx-a-22-03 cx-a-25-02 cx-b-22-05 cx-b-48-01
gr3-26-01 gr3-24-02 gr3-24-03 gr3-24-04
gr3-34-01 gr3-34-02 gr3-34-05 gr3-38-06 gr3-38-07 gr3-38-08
t4pt27-36-01 t4pt27-36-02 t4pt27-36-03 t4pt27-36-05
""".split())


def ordenar(items):
    grupos = {}
    for it in items:
        n = it.get("note") or ""
        if len(n) >= 100:
            grupos.setdefault(n[:70], []).append(it)
    hechas = 0
    for g in grupos.values():
        if len(g) < 3:
            continue
        com = g[0]["note"]
        for it in g:
            j = 0
            while j < min(len(com), len(it["note"])) and com[j] == it["note"][j]:
                j += 1
            com = com[:j]
        if not any(it["note"] == com for it in g):
            com = com[:com.rfind(". ") + 2]
        com = com.strip()
        if len(com) < 60:
            continue
        for it in g:
            resto = it["note"][len(com):].strip()
            if it["id"] in IDS and len(resto) > 15:
                it["note"] = resto + " " + com
                hechas += 1
    return hechas
