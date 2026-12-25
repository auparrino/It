# -*- coding: utf-8 -*-
"""Lo regional se lee, no se pregunta.

El alumno: «que sean de aprender portugués, no de diferencias regionales».
Los recuadros «Sotaque da semana» y, de la semana 46, los bloques de Brasil,
Portugal y África quedan para leer: el bloque lleva `leer` y no trae
chequeos (docs/js/lezione.js).  Los ejercicios que solo preguntan de dónde es
una frase, cómo se dice en otro país o qué palabra usa una región no entran
al curso.  Se sacan por id, después de numerar: los demás conservan el suyo.
"""
import re

LEER = re.compile(r"^Sotaque da semana")
SEMANAS = {46}
PREGUNTAN = {0, 1, 2}        # de la 46, la ortografía y las palabras mellizas se preguntan (mellizas.py)


def _ids(pre, ns, ancho=2):
    return {"%s%0*d" % (pre, ancho, n) for n in ns}


FUERA = (_ids("s4-46-", [1, 3, 4, 6, 7, 8, 9, 10, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26, 27, 29, 33,
                         37, 38, 39, 40, 41, 42, 43, 44])
         | _ids("pc1-46-", [5, 6, 7, 8]) | _ids("t4pt40-46-", [1, 2, 3, 4, 5, 6, 7, 10])
         | {"col-46-1", "col-46-2", "cx-a-46-01"})


def aplicar(authored, lessons):
    ids = {i["id"] for i in authored}
    faltan = sorted(FUERA - ids)
    if faltan:
        raise SystemExit("regional.py: no existen " + ", ".join(faltan))
    for w, l in lessons.items():
        for k, b in enumerate(l["blocks"]):
            if w in SEMANAS and k not in PREGUNTAN or LEER.match(b.get("h", "")):
                b["leer"] = True
                b.pop("q", None)
                b.pop("qq", None)
    for i in authored:           # las partes de la lección cambiaron: lo viejo va con la ortografía
        if i["w"] in SEMANAS and not i["id"].startswith("mz-"):
            i["part"] = 1
    print("regional: %d ejercicios afuera, %d bloques solo para leer" % (
        len(FUERA), sum(1 for l in lessons.values() for b in l["blocks"] if b.get("leer"))))
    return [i for i in authored if i["id"] not in FUERA]
