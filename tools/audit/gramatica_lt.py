# -*- coding: utf-8 -*-
"""Pasa por LanguageTool (libre, corre en la máquina) todo lo que un curso da
por bueno: respuestas, frases con su hueco lleno, ejemplos, lecturas, examen.

    java -cp languagetool-server.jar org.languagetool.server.HTTPServer --port 8081
    python3 tools/audit/gramatica_lt.py de [desde-id | archivo.txt] [--todo]

Es una segunda opinión, no un juez: lista lo que marca, con la regla, para
leerlo.  Lo revisado y bueno va a tools/audit/lt_vistos/<código>.txt (una
línea por marca) y no vuelve a salir.  Ni el build ni el CI lo corren.
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
COD = {"de": "de-DE", "el": "el-GR", "pt": "pt-BR", "it": "it"}
# estilo o tipografía: acá no son errores
FUERA = re.compile(r"WHITESPACE|QUOT|DASH|APOS|ELLIPSIS|TYPOGRAPH|COMMA_PARENTHESIS|UNPAIRED|SENTENCE_START|UPPERCASE_SENT|DOPPELTE|REPEATED_BEG|WORD_REPEAT_BEG|STYLE|REDUNDAN|TOO_LONG|COLLOQ|ANGLIC|EXAMPLE|FINAL_|NO_SPACE|GERMAN_SPELLER_COMP|EMPFOHLEN|PASSAGE|PUNCTUATION_PARAGRAPH|PARAGRAPH|WIKI|MULTIPLICATION")


NOMBRES = set("Ana Martín Rosario Bariloche Mendoza Córdoba Lucía Sofía".split())


def lleno(it):
    """La frase entera que el alumno ve como buena, por cada respuesta."""
    stem = str(it.get("stem") or "")
    if "→" in stem:
        stem = stem.split("→")[-1]
    stem = re.sub(r"\([^)]*\)", " ", stem).replace("*", "")
    out = []
    for a in dict.fromkeys([it.get("answer")] + list(it.get("accept") or [])):
        a = str(a or "").replace("*", "")
        if "___" in stem and it["type"] in ("cloze", "choice", "typed", "listen"):
            k = iter(p.strip() for p in a.split("|"))
            a = re.sub(r"_{3,}", lambda m: next(k, ""), stem)
        out.append(re.sub(r"\s+", " ", a).strip())
    return out


def main():
    lang = sys.argv[1]
    arg = next((a for a in sys.argv[2:] if not a.startswith("--")), "")
    d = json.load(open(os.path.join(ROOT, "docs", "lang", lang, "data", "course.json"), encoding="utf-8"))
    frases = []
    if arg.endswith(".txt"):
        frases = [("txt:%d" % i, l.strip()) for i, l in enumerate(open(arg, encoding="utf-8"), 1) if len(l.split()) > 2]
    else:
        for it in d["items"]:
            if arg and not re.search(arg, it["id"]):
                continue
            if it["type"] in ("listen",) and " " not in str(it.get("stem")):
                continue
            for s in lleno(it) if "--todo" in sys.argv else lleno(it)[:1]:
                if len(s.split()) >= 3:
                    frases.append((it["id"], s))
    vistos_f = os.path.join(ROOT, "tools", "audit", "lt_vistos", lang + ".txt")
    vistos = set(open(vistos_f, encoding="utf-8").read().split("\n")) if os.path.exists(vistos_f) else set()

    # sin las respuestas en castellano (¿qué significa?)
    frases = [x for x in frases if not re.search(r"\b(?:que|como|una?|la|el|en|de|los|son|con|algo)\b", x[1], re.I) or lang != "de"]
    # sin las copias sin coma, que se aceptan a propósito; de a muchas por pedido
    llenas = {x.replace(",", "") for _, x in frases if "," in x}
    frases = [x for x in frases if not (x[1] in llenas and "," not in x[1])]

    def pide(lote):
        texto, ini = "", []
        for _, s in lote:
            ini.append(len(texto))
            texto += s + "\n\n"
        q = urllib.parse.urlencode({"language": COD[lang], "text": texto}).encode()
        r = json.load(urllib.request.urlopen("http://localhost:8081/v2/check", q, timeout=300))
        out = []
        for m in r["matches"]:
            if FUERA.search(m["rule"]["id"]):
                continue
            k = max(i for i, o in enumerate(ini) if o <= m["offset"])
            iid, s = lote[k]
            w = texto[m["offset"]:m["offset"] + m["length"]].strip()
            clave = "%s\t%s" % (m["rule"]["id"], w)
            if clave not in vistos and "%s\t%s" % (clave, s) not in vistos and w not in NOMBRES:
                out.append("%s\t%s\t[%s]\t%s\t→ %s" % (iid, clave, s, m["message"][:90], ", ".join(v["value"] for v in m["replacements"][:3])))
        return out
    lotes = [frases[i:i + 60] for i in range(0, len(frases), 60)]
    with ThreadPoolExecutor(4) as ex:
        n = 0
        for out in ex.map(pide, lotes):
            for o in out:
                n += 1
                print(o)
    print("%s: %d frases, %d marcas" % (lang, len(frases), n))


if __name__ == "__main__":
    main()
