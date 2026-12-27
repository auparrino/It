# -*- coding: utf-8 -*-
"""Otras maneras de decirlo, que valen: tools/lib/alternativas/<idioma>.json

    { "sumar":  { "id del ejercicio": ["otra respuesta buena", …] },
      "quitar": { "id del ejercicio": ["pedazo de una respuesta que se aceptaba y no va", …] },
      "cambiar": { "id del ejercicio": {"prompt": …, "stem": …, "answer": …, "note": …} },
      "porque": { "id del ejercicio de elegir": {"opción mala": "por qué esa no va, en esa oración"} },
      "sacar":  { "id del ejercicio": ["la respuesta entera que no va", …] } }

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
    for clave in ("cambiar", "quitar", "sacar", "sumar", "porque"):
        faltan = [i for i in datos.get(clave, {}) if i not in por_id]
        if faltan:
            raise SystemExit("alternativas/%s.json: no existe %s" % (lang, ", ".join(faltan)))
    for i, c in datos.get("cambiar", {}).items():   # la consigna, la oración o la respuesta de siempre
        it = por_id[i]
        for k, v in c.items():
            if k == "answer" and v not in it["accept"]:
                it["accept"].insert(0, v)
            it[k] = v
    for i, trozos in datos.get("quitar", {}).items():
        it = por_id[i]
        it["accept"] = [a for a in it["accept"] if a == it["answer"] or not any(t in a for t in trozos)]
        if "alt" in it:
            it["alt"] = [a for a in it["alt"] if not any(t in a for t in trozos)]
    for i, pq in datos.get("porque", {}).items():
        it = por_id[i]
        sobran = [o for o in pq if o not in (it.get("options") or []) or o == it["answer"]]
        if sobran:
            raise SystemExit("alternativas/%s.json: %s no tiene la opción mala %s" % (lang, i, ", ".join(sobran)))
        it["pq"] = dict(pq)
    def pelada(s):
        return " ".join("".join(" " if c in ",.;:!?¿¡·" else c for c in s.lower()).split())
    for i, enteras in datos.get("sacar", {}).items():
        it, fuera = por_id[i], {pelada(a) for a in enteras}
        it["accept"] = [a for a in it["accept"] if a == it["answer"] or pelada(a) not in fuera]
        if "alt" in it:
            it["alt"] = [a for a in it["alt"] if pelada(a) not in fuera]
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
