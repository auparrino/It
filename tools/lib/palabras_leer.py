# -*- coding: utf-8 -*-
"""«Palabras para leer»: el tercer juego de palabras de la semana (week.leer).

    tools/lib/palabras_leer/<idioma>.py    PALABRAS = {semana: [[palabra, castellano, ejemplo, nota], …]}

Las que hacen falta para leer a nivel avanzado y no entran en lo obligatorio
de la semana: opcionales, para reconocer, de a ocho.  Ninguna puede estar ya en
las palabras de una semana ni en «Más palabras», y el ejemplo usa solo gramática
ya vista (semana_de lo dice, con el sílabo de cada idioma)."""
import importlib.util
import os

AQUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "palabras_leer")


def poner(weeks, lang, semana_de):
    ruta = os.path.join(AQUI, lang + ".py")
    if not os.path.exists(ruta):
        return 0
    spec = importlib.util.spec_from_file_location("palabras_leer_" + lang, ruta)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    dadas = {v[0].lower(): w["week"] for w in weeks for v in w.get("vocab", []) + w.get("mas", [])}
    n = 0
    for w in weeks:
        for v in mod.PALABRAS.get(w["week"], []):
            if len(v) != 4 or not v[0] or not v[1] or not v[2]:
                raise SystemExit("palabras_leer/%s.py, semana %d: mal armada: %s" % (lang, w["week"], v))
            if v[0].lower() in dadas:
                raise SystemExit("palabras_leer/%s.py, semana %d: «%s» ya está en la %d" % (lang, w["week"], v[0], dadas[v[0].lower()]))
            tarde = semana_de(v[2], w["week"])
            if tarde > w["week"]:
                raise SystemExit("palabras_leer/%s.py, semana %d: el ejemplo de «%s» usa gramática de la %d: %s" % (lang, w["week"], v[0], tarde, v[2]))
            dadas[v[0].lower()] = w["week"]
            w.setdefault("leer", []).append(list(v))
            n += 1
    print("palabras para leer: %d" % n)
    return n
