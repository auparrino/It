#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Controla lo que se escucha en alemán contra el curso: la serie «Radio»
(tools/de/radio/serie.json y wNN.json) y los textos del dictogloss
(docs/lang/de/dictogloss_data.js).

    python3 tools/de/check_radio.py             todo (informe de lo que falla)
    python3 tools/de/check_radio.py 14          la semana 14, con detalle
    python3 tools/de/check_radio.py --dudas     además, las palabras que pasan
                                                solo por parecido con una enseñada

Nada antes de su teoría: la gramática (sillabo.py) no pasa de la semana del
texto y cada palabra está enseñada hasta esa semana, o tiene glosa, o es un
nombre propio (NOMBRES), un número o una palabra transparente (TRANSP, una
lista cerrada, revisada a mano).  No se perdona ninguna.  Desde la semana en
que las preguntas van en alemán (metaFrom) se controlan también ellas.

El vocabulario usa tools/lib/vocab_norma.py, pero con un léxico más estricto
que el de los ejercicios: solo el alemán de las lecciones (lo que va entre
asteriscos, los ejemplos, las tablas, las opciones) y de las palabras de la
semana, no las explicaciones en castellano, que se le parecen por azar.

Lo demás: la forma de los JSON, el largo (como tools/lib/test_radio.js), los
turnos que se alternan, las respuestas entre las opciones, la correcta que
no es siempre la primera ni la más larga, las glosas y las formas que están
en el guion, los pedazos literales del dictogloss, las semanas y que no haya
nada repetido.
"""
import glob
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(ROOT, "tools", "lib"))
import sillabo  # noqa: E402
import vocab_norma as vn  # noqa: E402

# semanas de jefe del curso y las que la serie saltea (como en it y pt)
SALTEA = {13}
WEEKS = [w for w in range(6, 26) if w not in SALTEA]
TOL = 0.12
N_DICTO = 47

NOMBRES = set(vn.plain(x) for x in """
Vroni Jonas Huber Lucía Leni Rosi Kastanie Giesing Haidhausen Schwabing Isar München Münchens Hamburg Hamburger Rosario
Argentinien Berlin Italien Gardasee Brenner Alpen Zugspitze Bern Ungarn Deutschland Bayern Viktualienmarkt Linde Carl
Levi Strauss Buttenheim Amerika Oktoberfest Österreich Sepp Peter Fernández Clara Diego Karl Karls Julia Wien Tomás
Lena Lukas Bruno Nina Ninas Paul Mia Tim Lea Max Freiburg Eva Sofia England Jana Berger Klein Yilmaz Amira Köln Keller
""".split())

# transparentes para quien habla castellano: se entienden al oírlas
TRANSP = set(vn.plain(x) for x in """
Radio Musik Film Filme Kilometer Kilo Kaktus Meter Museum Museen Kamera Hotel Problem Probleme Programm Sport Fußball
Restaurant Restaurants Park Parks Bus Taxi Auto Autos Telefon Tomate Tomaten Minister Konzert Reporter Reporterin
Interview Mikrofon Studio Idee Ideen Tango Gitarre Motor Balkon Internet Foto Fotos Million Millionen Jeans
Mama Super Theater Liter Familie Stadion Professor Maschine Computer normal Kopie Papier perfekt Solidarität Moment
Quiz Tourist Touristen Thema September November Februar Yerba oh pst äh na bravo
Sofa Biologie Tenor Liste Listen
""".split())


def german(x, table=False):
    """El alemán de un pedazo de la lección: lo que va entre asteriscos y,
    en los ejemplos, las tablas y las opciones, el texto entero."""
    return x.replace("*", " ") if table else " ".join(re.findall(r"\*+([^*]+)\*+", x))


def lexicon(course):
    weeks = []
    for w in course["weeks"]:
        out = [german(k) for k in w.get("keys", [])]
        for v in w.get("vocab", []):
            out.append(v[0])
            out += [german(x, True) for x in v[2:3]]
        les = w.get("lesson") or {}
        out.append(german(les.get("intro") or ""))
        for b in les.get("blocks", []):
            out += [german(b.get(k) or "") for k in ("h", "r", "warn", "tip")]
            out += [german(e[0], True) for e in b.get("ex", [])]
            for row in (b.get("table") or {}).get("rows", []):
                out += [german(c, True) for c in row]
            for q in (b.get("q") or []) + (b.get("qq") or []):
                out.append(german(q["prompt"]))
                out += [german(o, True) for o in q["options"]]
        weeks.append({"week": w["week"], "vocab": out})
    return vn.lexicon(weeks, "de")


def unknown_words(text, week, gloss, lex, dudas):
    """Las palabras del texto que la semana no conoce."""
    gl = set()
    for g in gloss:
        gl |= {vn.plain(t) for t in vn.words(g)}
    out = []
    for t in vn.words(text):
        p = vn.plain(t)
        if len(p) < 2 or p in gl or p in NOMBRES or p in TRANSP:
            continue
        if any(len(g) >= 4 and p.startswith(g) and p[len(g):] in ("e", "n", "en", "in", "s", "es") for g in gl):
            continue                           # otra forma de una palabra con glosa: Hörer → Hörern
        wk = vn.word_week(t, lex, set(), [], ())
        m = re.match(r"^([a-z]*?)ge([a-z]{3,})$", p)
        if wk > week and m:                    # el participio de un verbo enseñado antes: gesagt, gegeben
            wk = min(wk, min(lex["first"].get(k, 99) for k in (vn.stem(m.group(1) + m.group(2), "de"), vn.stem(m.group(2), "de"))))
        if wk > week:
            out.append(t)
        elif dudas is not None and not vn.NUMBER["de"].match(p):
            exact = min(lex["first"].get(p, 99), lex["first"].get(vn.stem(t, "de"), 99))
            if exact > week:
                dudas.add(t)
    return sorted(set(out))


def nwords(s):
    return len([x for x in s.split() if re.search(r"[A-Za-zÀ-ÿ]", x)])


def squash(s):
    return " ".join(s.lower().split())


def check_gram(text, week):
    return {k: v for k, v in sillabo.features(text, week).items() if v > week}


def check_ep(e, week, meta_from, course, lex, dudas):
    errs = []
    bad = errs.append
    cw = course["weeks"][week - 1]
    for k in ("title", "genre", "es", "speakers", "sexes", "turns", "gloss", "questions", "info", "grammatica", "parole"):
        if not e.get(k):
            bad("falta %s" % k)
    if errs:
        return errs
    if e["week"] != week:
        bad("week %s en w%02d.json" % (e["week"], week))
    if cw.get("boss") or week not in WEEKS:
        bad("la semana %d no lleva episodio" % week)
    if e["level"] != cw["level"]:
        bad("nivel %s, el curso dice %s" % (e["level"], cw["level"]))
    turns = e["turns"]
    script = "\n".join(t[1] for t in turns)
    low = squash(script)
    n, tg = nwords(script), 120 + (week - 6) * 180.0 / 19
    if not tg * (1 - TOL) <= n <= tg * (1 + TOL):
        bad("%d palabras (van de %d a %d)" % (n, tg * (1 - TOL) + 1, tg * (1 + TOL)))
    if not 9 <= len(turns) <= 14:
        bad("%d turnos (van de 9 a 14)" % len(turns))
    if any(t[0] not in "AB" for t in turns) or any(a[0] == b[0] for a, b in zip(turns, turns[1:])):
        bad("los turnos no se alternan entre A y B")
    if len(e["speakers"]) != 2 or len(e["sexes"]) != 2 or not set(e["sexes"]) <= {"f", "m"}:
        bad("van dos voces con su sexo")
    meta = week >= meta_from
    if len(e["questions"]) != 3:
        bad("van tres preguntas")
    longest = first = 0
    for q, opts, ans in e["questions"]:
        if ans not in opts:
            bad("la respuesta no está entre las opciones: %s" % q)
        if not 3 <= len(opts) <= 4 or len(set(opts)) != len(opts):
            bad("van 3 o 4 opciones distintas: %s" % q)
        if q[-1] != "?" or (q[0] == "¿") == meta:
            bad("lengua de la pregunta: %s" % q)
        first += opts[0] == ans
        top = max(len(o) for o in opts)
        longest += len(ans) == top and sum(len(o) == top for o in opts) == 1
    if longest > 1:
        bad("la correcta es la más larga en %d preguntas" % longest)
    if first > 1:
        bad("la correcta es la primera en %d preguntas" % first)
    vals = [v for _, v in e["info"]]
    if not 2 <= len(vals) <= 3 or True not in vals or False not in vals:
        bad("van dos o tres «¿lo dice?», con sí y con no")
    for g in e["gloss"]:
        if squash(g) not in low:
            bad("glosa que no está en el guion: %s" % g)
    toks = {vn.plain(t) for t in vn.words(script)}
    if len(e["grammatica"].get("forme", [])) < 4 or not e["grammatica"].get("label"):
        bad("la gramática de la semana lleva cuatro formas o más")
    for f in e["grammatica"].get("forme", []):
        if any(vn.plain(t) not in toks for t in vn.words(f)):
            bad("forma que no está en el guion: %s" % f)
    voc = {v[0] for v in cw["vocab"]}
    if len(e["parole"]) < 5:
        bad("van cinco palabras de la semana o más")
    for f, lemma in e["parole"]:
        if any(vn.plain(t) not in toks for t in vn.words(f)):
            bad("palabra que no está en el guion: %s" % f)
        if lemma not in voc:
            bad("«%s» no es de las palabras de la semana" % lemma)
    text = script
    if meta:
        text += "\n" + ".\n".join([e["title"]] + [s for q in e["questions"] for s in [q[0]] + q[1]] + [v[0] for v in e["info"]])
    late = check_gram(text, week)
    if late:
        bad("gramática tardía: %s" % late)
    unk = unknown_words(text, week, e["gloss"], lex, dudas)
    if unk:
        bad("sin enseñar ni glosar: %s" % " ".join(unk))
    return errs


def check_dg(t, course, lex, dudas):
    errs = []
    bad = errs.append
    for k in ("week", "level", "title", "es", "text", "chunks", "keywords"):
        if not t.get(k):
            bad("falta %s" % k)
    if errs:
        return errs
    cw = course["weeks"][t["week"] - 1]
    if not 2 <= t["week"] <= 51 or cw.get("boss"):
        bad("semana fuera de la serie")
    if t["level"] != cw["level"]:
        bad("nivel %s, el curso dice %s" % (t["level"], cw["level"]))
    n = nwords(t["text"])
    tope = {"A1": (45, 70), "A2": (52, 80), "B1": (62, 95), "B2": (72, 105), "C1": (85, 120)}[t["level"]]
    if not tope[0] <= n <= tope[1]:
        bad("%d palabras (van de %d a %d)" % (n, tope[0], tope[1]))
    ch, low = t["chunks"], t["text"].lower()
    if len(ch) != 6 or len(set(ch)) != 6:
        bad("van seis pedazos distintos")
    spans = []
    for c in ch:
        if low.count(c.lower()) != 1:
            bad("el pedazo tiene que estar una vez, literal: %s" % c)
        at = low.find(c.lower())
        spans.append((at, at + len(c)))
        if "ß" in c:
            bad("pedazo con ß (la comparación de js/suoni.js la pierde): %s" % c)
    spans.sort()
    if any(a[1] > b[0] for a, b in zip(spans, spans[1:])):
        bad("hay pedazos que se pisan")
    toks = {vn.plain(x) for x in vn.words(t["text"])}
    for k in t["keywords"]:
        if any(vn.plain(x) not in toks for x in vn.words(k)):
            bad("palabra clave que no está en el texto: %s" % k)
    for g in t.get("gloss") or {}:
        if squash(g) not in squash(t["text"]):
            bad("glosa que no está en el texto: %s" % g)
    late = check_gram(t["text"], t["week"])
    if late:
        bad("gramática tardía: %s" % late)
    unk = unknown_words(t["text"], t["week"], t.get("gloss") or {}, lex, dudas)
    if unk:
        bad("sin enseñar ni glosar: %s" % " ".join(unk))
    return errs


def main():
    args = sys.argv[1:]
    con_dudas = "--dudas" in args
    only = [int(a) for a in args if a.isdigit()]
    course = json.load(open(os.path.join(ROOT, "docs/lang/de/data/course.json"), encoding="utf-8"))
    lex = lexicon(course)
    serie = json.load(open(os.path.join(HERE, "radio", "serie.json"), encoding="utf-8"))
    nbad = 0

    def report(tag, errs, dudas):
        for m in errs:
            print("%s: %s" % (tag, m))
        if dudas:
            print("%s · por parecido: %s" % (tag, " ".join(sorted(dudas))))
        return len(errs)

    eps, titles, asked = {}, {}, {}
    for f in sorted(glob.glob(os.path.join(HERE, "radio", "w[0-9][0-9].json"))):
        week = int(os.path.basename(f)[1:3])
        eps[week] = e = json.load(open(f, encoding="utf-8"))
        if only and week not in only:
            continue
        dudas = set() if con_dudas or only else None
        errs = check_ep(e, week, serie["metaFrom"], course, lex, dudas)
        for s in e.get("speakers", []):
            if s not in serie["personaggi"]:
                errs.append("%s no está en los personajes de la serie" % s)
        for key, where in [(e.get("title"), titles)] + [(q[0], asked) for q in e.get("questions", [])]:
            if key in where:
                errs.append("repetido (semana %d): %s" % (where[key], key))
            where[key] = week
        nbad += report("radio w%02d" % week, errs, dudas)
        if only:
            print("radio w%02d: %d palabras, %d turnos" % (week, nwords("\n".join(t[1] for t in e["turns"])), len(e["turns"])))
    if not only and sorted(eps) != WEEKS:
        nbad += report("radio", ["semanas: faltan o sobran %s" % sorted(set(eps) ^ set(WEEKS))], None)

    js = os.path.join(ROOT, "docs/lang/de/dictogloss_data.js")
    testi = json.loads(subprocess.check_output(["node", "-e", "process.stdout.write(JSON.stringify(require(process.argv[1]).TESTI))", js]))
    ws = [t["week"] for t in testi]
    if not only:
        if len(testi) != N_DICTO or ws != sorted(set(ws)):
            nbad += report("dictogloss", ["van %d textos, en orden y uno por semana: %s" % (N_DICTO, ws)], None)
        for k in ("title", "text", "es"):
            if len({t[k] for t in testi}) != len(testi):
                nbad += report("dictogloss", ["hay un %s repetido" % k], None)
    for t in testi:
        if only and t["week"] not in only:
            continue
        dudas = set() if con_dudas or only else None
        nbad += report("dictogloss s%02d" % t["week"], check_dg(t, course, lex, dudas), dudas)
    print("alemán: %d episodios de la radio, %d dictogloss, %d problemas" % (len(eps), len(testi), nbad))
    return 1 if nbad else 0


if __name__ == "__main__":
    sys.exit(main())
