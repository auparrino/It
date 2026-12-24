# -*- coding: utf-8 -*-
"""Otras maneras de decirlo, que valen: tools/lib/alternativas/<idioma>.json

    { "sumar":  { "id del ejercicio": ["otra respuesta buena", …] },
      "quitar": { "id del ejercicio": ["pedazo de una respuesta que se aceptaba y no va", …] } }

Lo que un alumno escribe bien y el ejercicio no había previsto (medido en
auditorias/2026-12-correccion.md: se rechazaba una de cada cuatro).  Los cuatro
build_course.py llaman a sumar() antes de escribir course.json.  Un id que ya
no existe hace fallar el build: la lista no puede quedar vieja sin que se note.
"""
import json
import os

AQUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "alternativas")


def sumar(course, lang):
    ruta = os.path.join(AQUI, lang + ".json")
    if not os.path.exists(ruta):
        return 0
    with open(ruta, encoding="utf-8") as fh:
        datos = json.load(fh)
    por_id = {it["id"]: it for it in course["items"]}
    n = 0
    for clave in ("quitar", "sumar"):
        faltan = [i for i in datos.get(clave, {}) if i not in por_id]
        if faltan:
            raise SystemExit("alternativas/%s.json: no existe %s" % (lang, ", ".join(faltan)))
    for i, trozos in datos.get("quitar", {}).items():
        it = por_id[i]
        it["accept"] = [a for a in it["accept"] if a == it["answer"] or not any(t in a for t in trozos)]
        if "alt" in it:
            it["alt"] = [a for a in it["alt"] if not any(t in a for t in trozos)]
    for i, otras in datos.get("sumar", {}).items():
        it = por_id[i]
        ya = set(it["accept"])
        for a in otras:
            for x in (a, a.replace(",", "")):
                if x not in ya:
                    ya.add(x)
                    it["accept"].append(x)
                    n += x == a
    print("alternativas: %d respuestas buenas más en %d ejercicios" % (n, len(datos.get("sumar", {}))))
    return n
