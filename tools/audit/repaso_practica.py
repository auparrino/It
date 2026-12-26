# -*- coding: utf-8 -*-
"""Los ejercicios nuevos (tools/<código>/practica/), ya armados, en texto plano,
para pasarlos por los controles de afuera:  python3 tools/audit/repaso_practica.py de [18 21 …]
da «id<TAB>frase entera» de cada respuesta aceptada."""
import json
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gramatica_lt as g  # noqa: E402

L, sem = sys.argv[1], {int(x) for x in sys.argv[2:]}
base = {}
d = json.load(open(os.path.join(g.ROOT, "docs", "lang", L, "data", "course.json"), encoding="utf-8"))
for f in sorted(os.listdir(os.path.join(g.ROOT, "tools", L, "practica"))):
    base[int(f[1:3])] = sum(1 for l in open(os.path.join(g.ROOT, "tools", L, "practica", f), encoding="utf-8") if " | " in l and not l.startswith("//"))
por = {}
for it in d["items"]:
    if it["id"][2:4].isdigit() and it["topic"] != "esame":
        por.setdefault(int(it["id"][2:4]), []).append(it)
for w, n in base.items():
    if sem and w not in sem:
        continue
    for it in por[w][-n:]:
        if it["type"] == "choice" and "___" not in it["stem"] and "¿" in it["stem"] + it["prompt"] and it["answer"][:1] not in "…":
            pass
        for s in g.lleno(it):
            print("%s\t%s" % (it["id"], s))
