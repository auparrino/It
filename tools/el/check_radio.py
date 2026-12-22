#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Controla la radio (tools/el/radio/wNN.json) y el dictogloss
(docs/lang/el/dictogloss_data.js) del griego contra el curso.

    python3 tools/el/check_radio.py            todo (solo lo que falla)
    python3 tools/el/check_radio.py 14 -v      una semana, con detalle

Nada antes de su teoría: en el guion de la semana N (y, desde la 14, en las
preguntas en griego) la gramática no pasa de la semana N (sillabo.py) y cada
palabra está enseñada hasta la N (vocab_norma.py), es transparente
(TRANSPARENTES), es un nombre propio (NOMBRES) o tiene glosa: ninguna
desconocida.  vocab_norma empareja también por parecido; con -v se ven esas
palabras («por parecido»), para mirarlas a mano.

Además: el largo (120 palabras en la 6 a 300 en la 25, ±12 %), los turnos que
se alternan, las respuestas entre las opciones, los pedazos literales del
dictogloss, las glosas que están en el texto, nada repetido y la escritura
griega (acentos, sigma final, «;», la ν final: check_semana.py).
"""
import glob
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
ARGS = sys.argv[1:]
sys.argv = sys.argv[:1]                       # check_semana lee sys.argv al importarse
sys.path[:0] = [HERE, os.path.join(ROOT, "tools", "lib")]
import check_semana  # noqa: E402
import sillabo  # noqa: E402
import vocab_norma as vn  # noqa: E402

JEFE = {13, 26, 39, 52}
WEEKS = [w for w in range(6, 26) if w not in JEFE]
TOL = 0.12

# palabras que un hispanohablante reconoce cuando ya lee el alfabeto
TRANSPARENTES = set("""ράδιο ράδιου μουσική μουσικής θέατρο θεάτρου σινεμά ταξί μετρό τηλέφωνο τηλέφωνα
κιθάρα κιλά σούπα κρουαζιέρα πιλότος""".split())
# formas de una palabra enseñada tan cortas que vocab_norma no les saca la terminación
FORMAS = {"νέους": 8, "ζώα": 20}
# palabras que sin acento son otra (vocab_norma no mira los acentos): «που» no es «πού»
ACENTO = {"που": 24, "πως": 24}
NOMBRES = set()                               # se completa con serie.json: "nombres"


def target(w):
    return 120 + (w - 6) * 180 / 19


def flat(s):
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", s.lower())).strip()


def nwords(s):
    return sum(1 for x in s.split() if re.search(r"[A-Za-zÀ-ÿͰ-Ͽ]", x))


def dictogloss():
    js = ("var d=require(%s);process.stdout.write(JSON.stringify(d.TESTI||d));"
          % json.dumps(os.path.join(ROOT, "docs/lang/el/dictogloss_data.js")))
    r = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=60)
    if r.returncode:
        raise SystemExit("dictogloss_data.js no carga: " + r.stderr[-300:])
    return json.loads(r.stdout)


def vocab(text, week, gloss, lex):
    """(desconocidas, por parecido): lo que no está enseñado hasta esa semana."""
    gl = set()
    for g in gloss:
        gl |= {vn.plain(t) for t in vn.words(g)}
    unknown, approx = {}, {}
    for t in vn.words(text):
        p = vn.plain(t)
        if ACENTO.get(t.lower(), 0) > week and t.lower() not in {g.lower() for g in gloss}:
            unknown[t] = ACENTO[t.lower()]
        if FORMAS.get(t.lower(), 99) <= week:
            continue
        if p in gl or p in NOMBRES or p in {vn.plain(x) for x in TRANSPARENTES}:
            continue
        exact = min(lex["first"].get(p, 99), lex["first"].get(vn.stem(t, "el"), 99))
        if exact <= week or len(p) <= 1:
            continue
        wk = vn.word_week(t, lex, set(), [])
        (unknown if wk > week else approx)[t] = wk
    return unknown, approx


def escritura(texts):
    out = []
    for s in texts:
        out += check_semana.greek_problems(s)
        out += ["falta la ν final: " + x for x in check_semana.sin_nu_mal(s)]
        if re.search(r"[?]", s) and re.search(r"[Ͱ-Ͽ]", s):
            out.append("«?» en griego: %r" % s[:50])
    return out


def check_ep(ep, serie, course, lex, verbose):
    bad, w = [], ep["week"]
    cw = course["weeks"][w - 1]
    script = "\n".join(t[1] for t in ep["turns"])
    n, tg = nwords(script), target(w)
    if w not in WEEKS:
        bad.append("semana que no va")
    if ep["level"] != cw["level"]:
        bad.append("nivel %s, el curso dice %s" % (ep["level"], cw["level"]))
    if not tg * (1 - TOL) <= n <= tg * (1 + TOL):
        bad.append("%d palabras (van %d-%d)" % (n, round(tg * (1 - TOL)), round(tg * (1 + TOL))))
    if not 9 <= len(ep["turns"]) <= 14:
        bad.append("%d turnos" % len(ep["turns"]))
    who = [t[0] for t in ep["turns"]]
    if any(a == b for a, b in zip(who, who[1:])) or set(who) != {"A", "B"}:
        bad.append("los turnos no se alternan")
    if len(ep["speakers"]) != 2 or len(ep["sexes"]) != 2 or not set(ep["speakers"]) <= set(serie["personaggi"]):
        bad.append("personajes: %s" % ep["speakers"])
    if not (ep.get("title") and ep.get("genre") and len(ep.get("es", "")) > 40):
        bad.append("título, género y presentación")
    meta = w >= serie["metaFrom"]
    qs, longest = ep["questions"], 0
    if len(qs) != 3:
        bad.append("%d preguntas" % len(qs))
    for q in qs:
        if not 3 <= len(q[1]) <= 4 or q[2] not in q[1] or len(set(q[1])) != len(q[1]):
            bad.append("opciones de %r" % q[0])
        griego = bool(re.search(r"[Ͱ-Ͽ]", q[0]))
        if griego != meta or not re.search(r";$" if meta else r"^¿.*\?$", q[0]):
            bad.append("lengua o signo de %r" % q[0])
        L = sorted(len(o) for o in q[1])
        longest += len(q[2]) == L[-1] and L[-1] != L[-2]
    if longest > 1:
        bad.append("la correcta es la más larga en %d de 3" % longest)
    if len({q[1].index(q[2]) for q in qs}) == 1:
        bad.append("la correcta siempre en el mismo lugar")
    if not 2 <= len(ep["info"]) <= 3 or {v[1] for v in ep["info"]} != {True, False}:
        bad.append("¿lo dice o no?: dos o tres, con sí y con no")
    low = " " + flat(script) + " "
    forme = ep.get("grammatica", {}).get("forme", [])
    if not ep.get("grammatica", {}).get("label") or len(forme) < 4:
        bad.append("gramática de la semana")
    bad += ["forma que no está en el guion: " + f for f in forme if " " + flat(f) + " " not in low]
    voc = {v[0] for v in cw["vocab"]}
    if len(ep.get("parole", [])) < 5:
        bad.append("menos de cinco palabras de la semana")
    for f, lem in ep.get("parole", []):
        if " " + flat(f) + " " not in low:
            bad.append("palabra que no está en el guion: " + f)
        if lem not in voc:
            bad.append("«%s» no es de las palabras de la semana" % lem)
    extra = []
    if meta:
        for q in qs:
            extra += [q[0]] + q[1]
        extra += [v[0] for v in ep["info"]]
    return bad, script, extra


def check_dg(t, course):
    bad, w = [], t["week"]
    if w in JEFE or not 2 <= w <= 51:
        bad.append("semana que no va")
    if t["level"] != course["weeks"][w - 1]["level"]:
        bad.append("nivel %s, el curso dice %s" % (t["level"], course["weeks"][w - 1]["level"]))
    if len(t["chunks"]) != 6 or len(set(t["chunks"])) != 6:
        bad.append("%d pedazos" % len(t["chunks"]))
    low = " " + flat(t["text"]) + " "
    for c in t["chunks"]:
        if c.lower() not in t["text"].lower() or low.count(" " + flat(c) + " ") != 1:
            bad.append("pedazo que no es literal o se repite: " + c)
    bad += ["palabra clave que no está: " + k for k in t["keywords"] if " " + flat(k) + " " not in low]
    want = 52 + w * 1.1
    if not want * 0.8 <= nwords(t["text"]) <= want * 1.2:
        bad.append("%d palabras (alrededor de %d)" % (nwords(t["text"]), want))
    return bad


def main():
    verbose = "-v" in ARGS
    only = {int(a) for a in ARGS if a.isdigit()}
    serie = json.load(open(os.path.join(HERE, "radio", "serie.json"), encoding="utf-8"))
    course = json.load(open(os.path.join(ROOT, "docs/lang/el/data/course.json"), encoding="utf-8"))
    lex = vn.lexicon(course["weeks"], "el")
    NOMBRES.update(vn.plain(x) for x in serie["nombres"].split())
    eps = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob(os.path.join(HERE, "radio", "w*.json")))]
    dgs = dictogloss()
    fails = 0
    if not only:
        for name, got, want in (("radio", [e["week"] for e in eps], WEEKS),):
            if got != want:
                fails += 1
                print("%s: semanas %s" % (name, got))
        if len(dgs) != 20 or [d["week"] for d in dgs] != sorted({d["week"] for d in dgs}):
            fails += 1
            print("dictogloss: %d textos, semanas %s" % (len(dgs), [d["week"] for d in dgs]))
        titles = [x["title"] for x in eps + dgs]
        lines = [t[1] for e in eps for t in e["turns"]] + [s for d in dgs for s in re.split(r"(?<=[.;!])\s+", d["text"])]
        for l in (titles, [x for x in lines if len(x) > 12]):
            dup = {x for x in l if l.count(x) > 1}
            if dup:
                fails += 1
                print("repetidos: %s" % sorted(dup))
    jobs = [("radio", e) for e in eps] + [("dictogloss", d) for d in dgs]
    for kind, x in jobs:
        w = x["week"]
        if only and w not in only:
            continue
        if kind == "radio":
            bad, text, extra = check_ep(x, serie, course, lex, verbose)
        else:
            bad, text, extra = check_dg(x, course), x["text"], []
        whole = "\n".join([text] + extra)
        late = {k: v for k, v in sillabo.features(whole, w).items() if v > w}
        if late:
            bad.append("gramática tardía: %s" % late)
        unknown, approx = vocab(whole + "\n" + x["title"], w, x.get("gloss", {}), lex)
        if unknown:
            bad.append("sin enseñar ni glosar: " + ", ".join("%s (%s)" % (k, "nunca" if v == 99 else v) for k, v in sorted(unknown.items())))
        bad += ["glosa que no está en el texto: " + g for g in x.get("gloss", {}) if g.lower() not in text.lower()]
        bad += escritura([x["title"], text] + extra)
        fails += bool(bad)
        if bad or verbose:
            print("%s w%02d %s (%d palabras)" % (kind, w, x["title"], nwords(text)))
            for b in bad:
                print("    ✗ " + b)
            if verbose and approx:
                print("    por parecido: " + ", ".join("%s" % k for k in sorted(approx)))
    print("radio: %d episodios · dictogloss: %d textos · con problemas: %d" % (len(eps), len(dgs), fails))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
