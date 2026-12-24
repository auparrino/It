# -*- coding: utf-8 -*-
"""Nada se pide antes de explicarse, en lo que no es del curso: los casos,
las cadenas, «La misma frase», los calcos y el oído.

    python3 tools/lib/test_norma43.py [it|pt|de|el]

Vocabulario: cada palabra de un papel, de una cadena o de un par de «La misma
frase» está en la lección o en las palabras de su semana o de una anterior, o
tiene su glosa (gloss), o se lee sola desde el castellano (EVIDENTES: la lista
se mira a mano; agregar acá una palabra es decir que se entiende sin ayuda).
En el oído, la palabra que decide se muestra al lado de cada opción (son).
En los calcos está el castellano a la vista: la oración se entiende.

Gramática: con el sílabo de cada idioma (sillabo.py), ninguna oración usa un
tiempo o una estructura que su semana todavía no explicó, salvo en la glosa.
"""
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True
import vocab_norma as V  # noqa: E402

# Se entienden desde el castellano, tal como están escritas.
EVIDENTES = {"it": "", "pt": "", "de": "", "el": ""}
for lang in EVIDENTES:
    p = os.path.join(HERE, "evidentes", lang + ".txt")
    EVIDENTES[lang] = {V.plain(w) for w in re.sub(r"#.*", " ", open(p, encoding="utf-8").read()).split()} if os.path.exists(p) else set()

JS = """
var pack=require(%s),out={};
pack.ALL.forEach(function(c){var x=pack(c);out[c]={casos:x.EXPEDIENTE_DATA||[],enigmas:x.ENIGMAS_DATA||[],enredos:(x.ENREDOS_DATA||{lista:[]}).lista,contrastes:(x.CONTRASTES_DATA||[]).map(function(e){return{id:e.id,items:e.items,leer:e.leer||[]}}),oido:x.OIDO_DATA||[],calcos:x.CALCOS_DATA||[],cadenas:x.CADENA_DATA||[],sentido:x.SENTIDO_DATA||[]};});
console.log(JSON.stringify(out));""" % json.dumps(os.path.join(HERE, "pack.js"))
DATA = json.loads(subprocess.run(["node", "-e", JS], capture_output=True, text=True, check=True).stdout)
only = sys.argv[1] if len(sys.argv) > 1 else None
bad, checks = [], 0


def load(lang, name):
    d = os.path.join(ROOT, "tools", lang)
    if d not in sys.path:
        sys.path.insert(0, d)
    spec = importlib.util.spec_from_file_location("%s_%s" % (lang, name), os.path.join(d, name + ".py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


for lang in ("it", "pt", "de", "el"):
    if only and lang != only:
        continue
    course = json.load(open(os.path.join(ROOT, "docs", "lang", lang, "data", "course.json"), encoding="utf-8"))
    if lang == "it":                       # its names, in its own folder (sillabo, lessico: other languages have theirs)
        for m in ("sillabo", "lessico", "curriculo"):
            sys.modules.pop(m, None)
    sys.path[:] = [p for p in sys.path if not re.search(r"/tools/(it|pt|de|el)$", p)]
    for m in ("sillabo", "lessico", "curriculo"):
        sys.modules.pop(m, None)
    S = load(lang, "sillabo")
    if lang == "it":
        L = load("it", "lessico")
        seen = L.lesson_words(course)
        for w in course["weeks"]:
            for e in w.get("vocab") or []:
                for t in L.words_of(". " + str(e[0])):
                    lm = L.lemma_of(t)
                    k = lm[0] if lm else t
                    seen[k] = min(seen.get(k, 99), w["week"])

        def semana(t):
            return L.word_week(t, seen)[0]

        def palabras(text):
            return L.words_of(text)

        def feats(text, wk):
            return S.analyze(text)
    else:
        lex = V.lexicon(course["weeks"], lang)
        for name in course.get("names", []):
            lex["first"].setdefault(V.plain(name), 1)

        def semana(t):
            return V.word_week(t, lex, set(), [])

        def palabras(text):
            out = []
            for m in V.WORD.finditer(text):
                prev = text[:m.start()].rstrip()
                if m.group(0)[0].isupper() and lang != "de" and prev and prev[-1] not in ".!?:;–—-«\"(…":
                    continue                       # un nombre propio
                out.append(m.group(0))
            return out

        def feats(text, wk):
            return S.tense_weeks(text) if lang == "pt" else S.features(text, wk)

    def mira(src, cid, wk, text, gloss=(), known=""):
        """known: lo que está en castellano a la vista (los nombres de la introducción)."""
        global checks
        gl = set()
        for g in gloss:
            for t in V.words(g):
                gl |= {V.plain(t), V.plain(t).split("'")[-1] or V.plain(t)} | ({V.stem(t, lang)} if lang != "it" else set())   # «all'asciutto» glosa también «asciutto»
        nombres = {V.plain(t) for t in V.words(known) if t[0].isupper()}
        for t in palabras(text):
            checks += 1
            p = V.plain(t)
            st = V.stem(t, lang) if lang != "it" else p
            if p in gl or st in gl or p in nombres or p.rstrip("s") in nombres or p in EVIDENTES[lang] or st in EVIDENTES[lang]:
                continue
            if any(p.endswith("'" + g) or p.startswith(g + "'") for g in gl):
                continue
            w = semana(t)
            if w > wk:
                bad.append("%s %s %s (semana %d): «%s» %s y no tiene glosa" % (lang, src, cid, wk, t, "no se enseña" if w == 99 else "se enseña en la %d" % w))
        limpio = text
        for g in gloss:
            limpio = re.sub(r"(?<!\w)" + re.escape(g) + r"(?!\w)", " ", limpio, flags=re.I)
        for f, w in feats(limpio, wk).items():
            checks += 1
            if w and w > wk:
                bad.append("%s %s %s (semana %d): usa «%s», que se explica en la %d: «%s»" % (lang, src, cid, wk, f, w, text[:90]))

    D = DATA[lang]
    for c in D["casos"]:
        for k, d in enumerate(c["docs"]):
            mira("caso", "%s papel %d" % (c["id"], k + 1), c["week"], d["text"], d.get("gloss") or {}, " ".join([c["intro"], d["tipo"], c["q"]] + c["o"] + d["o"]))
    # los enigmas (enigmas.js): todos sus textos en el idioma
    for c in D["enigmas"]:
        cast = " ".join([c["intro"], c["q"], c.get("resumen", "")] + [p["n"] for p in c.get("piezas", [])] + [f["dice"] for f in c.get("frases", [])])
        ts = [(d["tipo"], d) for d in c.get("docs", [])] + [("frase %d" % (k + 1), f) for k, f in enumerate(c.get("frases", []))]
        if c.get("papel"):
            ts.append(("el papel", c["papel"]))
        for x in c.get("cruces", []):
            ts.append((x["t"], x))
            for o in x["o"]:
                ts += [(o["t"], o)] + ([(o["t"] + " (después)", o["dos"])] if o.get("dos") else [])
        for t, d in ts:
            mira("enigma", "%s «%s»" % (c["id"], t), c["week"], d["text"] if d["text"] != d["text"].upper() else d["text"].lower(), dict(d.get("gloss") or {}), cast)
    for c in D["cadenas"]:
        mira("cadena", c["id"], c["week"], re.sub(r"\([^)]*\)|\*", " ", c["text"]), c.get("gloss") or {}, c["es"])
    for s in D["sentido"]:
        mira("la misma frase", s["id"], s["week"], s["a"] + " " + s["b"], s.get("gloss") or {}, " ".join(q[0] for q in s["q"]))
    # los enredos (enredos.js): el castellano está en la consigna; el tiempo, no antes de su semana
    # y los contrastes (contrastes.js), también las oraciones que se leen
    for e in D["enredos"] + [dict(x, items=x["items"] + x.get("leer", [])) for x in D["contrastes"]]:
        for i in e["items"]:
            checks += 1
            for f, w in feats((i[1].replace("___", i[2]) if "___" in i[1] else i[1]), i[0]).items():
                if w and w > i[0]:
                    bad.append("%s enredo %s (semana %d): usa «%s», que se explica en la %d: «%s»" % (lang, e["id"], i[0], f, w, (i[1].replace("___", i[2]) if "___" in i[1] else i[1])))
    for c in D["calcos"]:
        checks += 1
        for f, w in feats(c["s"] if c["ok"] else c["otras"][c["a"]], c["week"]).items():
            if w and w > c["week"]:
                bad.append("%s calco %s (semana %d): usa «%s», que se explica en la %d" % (lang, c["id"], c["week"], f, w))
    for o in D["oido"]:
        par = o["son"].split(" / ")
        ab = [V.plain(o["a"]), V.plain(o["b"])]
        checks += 1
        if len(par) != 2 or any(V.plain(p).lstrip("-") not in t for p, t in zip(par, ab)):
            bad.append("%s oído %s: son tiene que ser «palabra de a / palabra de b»: «%s»" % (lang, o["id"], o["son"]))
        for t in (o["a"], o["b"]):
            for f, w in feats(t, o["week"]).items():
                if w and w > o["week"]:
                    bad.append("%s oído %s (semana %d): usa «%s», que se explica en la %d: «%s»" % (lang, o["id"], o["week"], f, w, t))

for b in bad[:120]:
    print("  ✗ " + b)
print("los casos, las cadenas y lo demás: nada antes de explicarse   controles: %d   errores: %d" % (checks, len(bad)))
sys.exit(1 if bad else 0)
