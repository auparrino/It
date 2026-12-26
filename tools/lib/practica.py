# -*- coding: utf-8 -*-
"""La práctica escrita en renglones: tools/<código>/practica/wNN.txt.

Los ejercicios que se suman a los de cada semana (tools/<código>/semanas/),
uno por renglón, para poder escribirlos y releerlos de corrido.  Cada uno dice
de qué bloque de la lección es, y su porqué es de esa oración.

    # 3                     el bloque de la lección (desde 0) de lo que sigue
    T | castellano | respuesta ~ otra que vale | nota          traducir
    U | dass | Ich denke. Er ist krank. | Ich denke, dass … | nota   unir con esa palabra
    > | Wenn | frase | la misma empezando por ahí | nota       decirla de nuevo
    H | frase con ___ (pista) | respuesta ~ otra | nota        hueco
    E | frase con ___ | buena / mala / mala | nota             elegir
    O | (lo que se quiere decir) | buena / mala / mala | nota  elegir el orden o la frase
    X | frase con {mal=bien} dentro | nota                     encontrar el error
    D | oración | nota                                         dictado
    Q | consigna | frase | respuesta ~ otra | nota             escribir, con consigna propia
    P | consigna | frase | buena / mala / mala | nota          elegir, con consigna propia

Dos huecos: «würde || reisen».  En los T y los H, «~» separa respuestas; en los de elegir, « / » separa
opciones y la primera es la buena (la app las mezcla).  leer(código, semana,
lección) da los ejercicios con la forma de base.py.
"""
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LENGUA = {"de": "alemán", "el": "griego", "pt": "portugués", "it": "italiano"}
# lo que se escribe de dos maneras y vale igual
GEMELAS = {"pt": [], "it": [], "de": [("zu Hause", "zuhause"), ("nach Hause", "nachhause"), ("gern", "gerne")]}
CAMPOS = {"T": 3, "U": 4, ">": 4, "H": 3, "E": 3, "O": 3, "X": 2, "D": 2, "Q": 4, "P": 4}


def _resp(s):
    return [a.strip() for a in s.split("~") if a.strip()]


def leer(lang, week, lesson, ya=()):
    f = os.path.join(ROOT, "tools", lang, "practica", "w%02d.txt" % week)
    if not os.path.exists(f):
        return []
    parte = {}
    # una lección sin partes (el italiano avanzado) es una sola
    for k, p in enumerate(lesson.get("parts") or [{"blocks": range(len(lesson["blocks"]))}]):
        for b in p["blocks"]:
            parte[b] = k
    out, bloque, vistos = [], None, {(i["type"], i["stem"], i["answer"]) for i in ya if i}
    for n, linea in enumerate(open(f, encoding="utf-8"), 1):
        linea = linea.strip()
        if not linea or linea.startswith("//"):
            continue
        donde = "%s:%d" % (os.path.relpath(f, ROOT), n)
        if linea.startswith("#"):
            bloque = int(linea[1:].split()[0])
            if bloque not in parte:
                raise SystemExit("%s: no hay bloque %d" % (donde, bloque))
            continue
        c = [x.strip().replace("||", "|") for x in linea.split(" | ")]
        t, c = c[0], c[1:]
        if t not in CAMPOS or len(c) != CAMPOS[t] or bloque is None or not all(c):
            raise SystemExit("%s: renglón mal armado: %s" % (donde, linea))
        nota = c[-1]
        if len(nota) < 15:
            raise SystemExit("%s: nota muy corta" % donde)
        it = {"part": parte[bloque], "bloque": bloque, "note": nota}
        if t == "T":
            r = _resp(c[1])
            it.update(type="translate", prompt="Traducí al %s." % LENGUA[lang], stem=c[0], answer=r[0], accept=r)
        elif t in "U>":
            r = _resp(c[2])
            it.update(type="typed", stem=c[1], answer=r[0], accept=r,
                      prompt=("Uní las dos oraciones con «%s»." if t == "U" else "Decí lo mismo empezando por «%s…».") % c[0])
        elif t == "H":
            r = _resp(c[1])
            it.update(type="cloze", prompt="Completá con lo que falta.", stem=c[0], answer=r[0], accept=r)
        elif t == "Q":
            r = _resp(c[2])
            it.update(type="cloze" if "___" in c[1] else "typed", prompt=c[0], stem=c[1], answer=r[0], accept=r)
        elif t in "EOP":
            ops = [x.strip() for x in c[-2].split(" / ")]
            if len(ops) < 2 or len(set(ops)) != len(ops):
                raise SystemExit("%s: opciones" % donde)
            it.update(type="choice", stem=c[-3], answer=ops[0], options=ops,
                      prompt=c[0] if t == "P" else "Elegí lo que va." if t == "E" else "Elegí cómo se dice.")
        elif t == "X":
            m = re.search(r"\{([^=}]*)=([^}]*)\}", c[0])
            if not m or c[0].count("{") != 1:
                raise SystemExit("%s: va un solo {mal=bien}" % donde)
            mal, bien = m.group(1), m.group(2)
            stem = c[0].replace(m.group(0), mal)
            ans = re.sub(r"\s+", " ", c[0].replace(m.group(0), bien)).replace(" .", ".").replace(" ,", ",").strip()
            it.update(type="fixerr", prompt="Encontrá el error: tocá la palabra que está mal y corregila.",
                      stem=stem, answer=ans, accept=[ans], bad=mal, good=bien or None, cat="orden" if sorted(mal.split()) == sorted(bien.split()) else "gramatica")
        elif t == "D":
            it.update(type="dictation", prompt="Dictado: escuchá y escribí lo que oís.", stem=c[0], answer=c[0], accept=[c[0]])
        if "accept" in it and t != "X":
            for una, otra in GEMELAS.get(lang, []):
                it["accept"] = it["accept"] + [y for y in (re.sub(r"\b%s\b" % una, otra, a) for a in it["accept"]) if y not in it["accept"]]
        firma = (it["type"], it["stem"], it["answer"])
        if firma in vistos:
            print("  ya estaba: %s: %s" % (donde, linea[:80]))
            continue
        vistos.add(firma)
        out.append(it)
    return out
