#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Controla «Idee» / «Ideias» / «Ideen» / «Ιδέες» (docs/lang/<código>/idee_data.js:
historia, filosofía, política y sociología) contra el curso.

    python3 tools/lib/check_idee.py            los idiomas que lo tienen
    python3 tools/lib/check_idee.py it         uno solo
    python3 tools/lib/check_idee.py pt -v      con el detalle de cada texto

Para cada texto:
  · forma: id "i-NN" / "i-NNb" con la semana del id, sin repetir y distinto
    de los demás episodios; series "idee"; el nivel de la semana del curso;
    emoji, título, tema (historia | filosofía | política), gramática y texto;
    tres preguntas con 3 o 4 opciones distintas y la respuesta entre ellas;
    tres vf con los valores de la lengua (LETTURE_DATA.vf.options); las
    claves de la glosa y las formas de la caza son formas exactas del texto,
    en minúsculas, leídas como las lee la app (docs/js/letture.js);
  · largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
    40-52, 250-500 (el alemán, el largo de sus lecturas: LARGO de
    tools/de/build_lecturas.py);
  · gramática: nada posterior a su semana (tools/it/sillabo.py; la tabla de
    tools/pt/check_letture.py; tools/<código>/sillabo.py);
  · vocabulario: a lo sumo MAX palabras desconocidas sin glosa, sin contar
    los nombres propios (tools/it/lessico.py; el léxico de
    tools/pt/check_letture.py; el del alemán y el griego, el de sus
    lecturas: tools/lib/lecturas.py, con los nombres propios de
    window.IDEE_NOMBRES).
"""
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
TEMAS = ("historia", "filosofía", "política", "sociología")
LARGO = [(1, 13, 80, 160), (14, 26, 120, 240), (27, 39, 180, 350), (40, 52, 250, 500)]
MAX = 3
KEYS = {"id", "series", "week", "level", "emoji", "title", "tema", "grammar", "text", "gloss", "questions", "vf", "hunt", "n"}

LETTER = "a-zà-öø-ÿ"
LEAD = re.compile("^[^" + LETTER + "]+")
TRAIL = re.compile("[^" + LETTER + "']+$")
HAS = re.compile("[" + LETTER + "]", re.I)
LANGS = ("it", "pt", "de", "el")
FOLD = lambda w: w                       # letters that are the same one (Greek ς = σ)


def letters(cfg):
    """German and Greek: the letters of their own readings (and, in German, the lengths)."""
    global LEAD, TRAIL, HAS, FOLD, LARGO
    LEAD, TRAIL, HAS, FOLD = cfg.LEAD, cfg.TRAIL, cfg.HAS_LETTER, cfg.fold
    if cfg.code == "de":
        LARGO = list(cfg.largo)


def bare(tok):
    b = TRAIL.sub("", LEAD.sub("", tok.lower()))
    return b[:-1] if b.endswith("'") else b


def core(tok):
    return bare(tok).rsplit("'", 1)[-1]


def load(code):
    """The texts as the file gives them, and what the core knows around them."""
    js = ("var path = require('path'), pack = require(%r);"
          "var raw = JSON.parse(JSON.stringify((function () { var g = {}; "
          "  new Function('window', require('fs').readFileSync(path.join(pack.langDir(%r), 'idee_data.js'), 'utf8'))(g); return [g.IDEE_DATA, g.IDEE_NOMBRES || '']; })()));"
          "var ctx = pack(%r, { upTo: 'letture.js', includeStop: true });"
          "console.log(JSON.stringify({ idee: raw[0], nombres: raw[1], vf: ctx.LETTURE_DATA.vf.options,"
          "  series: ctx.Letture.SERIES.map(function (s) { return s.id; }), today: ctx.Letture.TODAY,"
          "  merged: ctx.Letture.ofSeries('idee').map(function (e) { return e.id; }),"
          "  others: ctx.Letture.EPISODI.filter(function (e) { return e.series !== 'idee'; }).map(function (e) { return e.id; }),"
          "  settimana: ctx.Letture.ofSeries('settimana').map(function (e) { return { week: e.week, gloss: e.gloss }; }),"
          "  levels: pack.data(%r, 'course.json').weeks.map(function (w) { return w.level; }) }))"
          ) % (os.path.join(HERE, "pack.js"), code, code, code)
    return json.loads(subprocess.check_output(["node", "-e", js]))


def module(code, name):
    d = os.path.join(ROOT, "tools", code)
    sys.path.insert(0, d)
    spec = importlib.util.spec_from_file_location("%s_%s" % (code, name), os.path.join(d, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def content_it(data):
    lessico, sillabo = module("it", "lessico"), module("it", "sillabo")
    course = json.load(open(os.path.join(ROOT, "docs/lang/it/data/course.json"), encoding="utf-8"))
    seen = lessico.lesson_words(course)

    def check(ep):
        week, text = ep["week"], ep["text"]
        late = {k: v for k, v in sillabo.analyze(text, answer=False).items() if v > week}
        gloss = set(ep["gloss"])
        names = {w.lower() for w in re.findall(r"(?<![.!?\n] )(?<!^)\b([A-ZÀ-Ý][a-zà-ÿ]+)", text)}
        unknown = set()
        for t in lessico.words_of(text):
            if t in gloss or t.split("'")[-1] in gloss or t in names:
                continue
            if lessico.word_week(t, seen)[0] > week:
                unknown.add(t)
        return late, sorted(unknown)
    return check


def content_pt(data):
    cl = module("pt", "check_letture")
    lex = cl.Lexicon()
    seen_gloss = {}          # glossed in «A semana»: lemma → week
    for e in sorted(data["settimana"], key=lambda e: e["week"]):
        for g in e.get("gloss") or {}:
            for c in cl.lemma_candidates(g.lower()) | lex.verb_of.get(g.lower(), set()):
                seen_gloss.setdefault(c, e["week"])
    clitics = ("o", "a", "os", "as", "lo", "la", "los", "las", "no", "na", "lhe", "lhes", "me", "te", "se", "nos")

    def check(ep):
        week, text = ep["week"], ep["text"]
        late = {k: v for k, v in cl.grammar(text, lex).items() if v > week}
        gloss = {k.lower() for k in ep["gloss"]}
        names = cl.names_in(text)
        here = set()
        for g in gloss:
            here |= cl.lemma_candidates(g) | lex.verb_of.get(g, set())
        unknown = set()
        for t in cl.words(text):
            if t in gloss or t in names or t in cl.FOREIGN:
                continue
            parts = t.split("-")
            if len(parts) > 1 and all(p in gloss or p in names or lex.week_of(p) <= week or
                                      seen_gloss.get(p, 99) < week or p in clitics for p in parts):
                continue
            if lex.week_of(t) <= week or seen_gloss.get(t, 99) < week:
                continue
            cands = cl.lemma_candidates(t) | lex.verb_of.get(t, set())
            if any(seen_gloss.get(c, 99) < week or c in here for c in cands):
                continue
            unknown.add(t)
        return late, sorted(unknown)
    return check


def content_py(code, data):
    """German and Greek: the words of build_lecturas.py and the syllabus."""
    bl, sil = module(code, "build_lecturas"), module(code, "sillabo")
    import lecturas
    letters(bl.CFG)
    lecturas.sources(bl.CFG)                       # the names of the other readings
    bl.CFG.names += data["nombres"].split()
    lex = lecturas.lexicon(bl.CFG)

    def check(ep):
        late, errs, warns = {}, [], []
        for s in re.split(r"(?<=[.!?;…])\s+", ep["text"]):
            late.update({k: v for k, v in sil.features(s, ep["week"]).items() if v > ep["week"]})
        r = {k: ep[k] for k in ("emoji", "title", "tema", "grammar", "text", "gloss", "questions", "vf", "hunt")}
        lecturas.check(bl.CFG, lecturas.nfc(r), ep["id"], ep["week"], lex, errs, warns)
        said = [m.split("palabras sin enseñar ni glosar: ", 1)[1].split(" (más de")[0] for m in errs + warns if "palabras sin enseñar" in m]
        return late, said[0].split(", ") if said else []
    return check


def check_lang(code, verbose):
    data = load(code)
    idee = data["idee"]
    glob = []
    if not isinstance(idee, list):
        print("%s: window.IDEE_DATA tiene que ser una lista de textos" % code)
        return 1
    if "idee" not in data["series"]:
        glob.append("letture_data.js: falta la serie «idee» en SERIES")
    if not data["today"]:
        glob.append("letture_data.js: falta «today» (Para leer hoy)")
    content = content_it(data) if code == "it" else content_pt(data) if code == "pt" else content_py(code, data)
    bad, ids, titles = 0, set(), set()
    for k, ep in enumerate(idee):
        probs = []
        rid = ep.get("id") if isinstance(ep, dict) else None
        tag = rid or "texto %d" % (k + 1)
        if not isinstance(ep, dict):
            print("%s %s: tiene que ser un objeto" % (code, tag))
            bad += 1
            continue
        for key in ("id", "emoji", "title", "tema", "grammar", "text", "level"):
            if not isinstance(ep.get(key), str) or not ep[key].strip():
                probs.append("falta «%s»" % key)
        for key in ("week", "gloss", "questions", "vf", "hunt"):
            if key not in ep:
                probs.append("falta «%s»" % key)
        extra = sorted(set(ep) - KEYS)
        if extra:
            probs.append("campos que no se conocen: %s" % ", ".join(extra))
        week = ep.get("week")
        if not isinstance(week, int) or not 1 <= week <= 52:
            probs.append("week: un número de 1 a 52")
        if not probs:
            if not re.match(r"^i-\d\d[b-d]?$", rid) or int(rid[2:4]) != week:
                probs.append("id: va «i-%02d» (o i-%02db, c, d), con la semana del texto" % week)
            if rid in ids:
                probs.append("id repetido")
            if rid in data["others"]:
                probs.append("id: ya es el de otro episodio")
            elif rid not in data["merged"]:
                probs.append("el núcleo no lo suma a la serie (docs/js/letture.js)")
            ids.add(rid)
            if ep["title"] in titles:
                probs.append("título repetido")
            titles.add(ep["title"])
            if ep.get("series", "idee") != "idee":
                probs.append("series: va \"idee\"")
            if ep["tema"] not in TEMAS:
                probs.append("tema %r: va %s" % (ep["tema"], " | ".join(TEMAS)))
            if ep["level"] != data["levels"][week - 1]:
                probs.append("nivel %s ≠ %s, el de la semana %d" % (ep["level"], data["levels"][week - 1], week))
            text = ep["text"]
            if text != text.strip() or re.search(r"[ \t]{2,}|\n{3,}| \n|\n ", text) or re.search(r"(?<!\n)\n(?!\n)", text):
                probs.append("text: párrafos separados por \\n\\n, sin espacios dobles")
            toks = text.split()
            words = [t for t in toks if HAS.search(t)]
            in_text = {FOLD(bare(t)) for t in toks} | {FOLD(core(t)) for t in toks}
            lo, hi = next((mn, mx) for a, b, mn, mx in LARGO if a <= week <= b)
            if not lo <= len(words) <= hi:
                probs.append("%d palabras: en la semana %d van de %d a %d" % (len(words), week, lo, hi))
            gloss = ep["gloss"]
            if not isinstance(gloss, dict) or not gloss:
                probs.append("gloss: va {forma: significado}")
                gloss = {}
            for g, v in gloss.items():
                if not isinstance(v, str) or not v.strip():
                    probs.append("glosa «%s»: sin significado" % g)
                if g != g.lower() or bare(g) != g:
                    probs.append("glosa «%s»: va la forma exacta del texto, en minúsculas, una sola palabra" % g)
                elif FOLD(g) not in in_text:
                    probs.append("glosa «%s»: esa forma no está en el texto" % g)
            qs = ep["questions"]
            if not isinstance(qs, list) or len(qs) != 3:
                probs.append("questions: van 3 [pregunta, [opciones], respuesta]")
                qs = []
            for i, q in enumerate(qs, 1):
                if not isinstance(q, list) or len(q) != 3 or not isinstance(q[1], list):
                    probs.append("pregunta %d: va [pregunta, [opciones], respuesta]" % i)
                elif not 3 <= len(q[1]) <= 4 or len(set(q[1])) != len(q[1]) or q[2] not in q[1]:
                    probs.append("pregunta %d: 3 o 4 opciones distintas, con la respuesta entre ellas" % i)
            vf = ep["vf"]
            if not isinstance(vf, list) or not 3 <= len(vf) <= 7 or any(
                    not isinstance(x, list) or len(x) not in (2, 3) or not str(x[0]).strip() or x[1] not in data["vf"] for x in vf):
                probs.append("vf: cinco [afirmación, valor] con %s (la falsa, con el trozo que la desmiente: test_porque_propio.js)" % " / ".join(data["vf"]))
            hunt = ep["hunt"]
            if not isinstance(hunt, dict) or not str(hunt.get("label") or "").strip() or not hunt.get("targets"):
                probs.append("hunt: va { label, targets: [formas] }")
            else:
                if len(set(hunt["targets"])) != len(hunt["targets"]):
                    probs.append("hunt: formas repetidas")
                for t in hunt["targets"]:
                    if t != t.lower() or bare(t) != t:
                        probs.append("caza «%s»: va la forma exacta del texto, en minúsculas, una sola palabra" % t)
                    elif FOLD(t) not in in_text:
                        probs.append("caza «%s»: esa forma no está en el texto" % t)
            if isinstance(ep["gloss"], dict):
                late, unknown = content(ep)
                if late:
                    probs.append("gramática posterior a la semana %d: %s" % (week, ", ".join("%s (sem. %s)" % kv for kv in sorted(late.items()))))
                if len(unknown) > MAX:
                    probs.append("%d palabras desconocidas sin glosa (como mucho %d): %s" % (len(unknown), MAX, " ".join(unknown)))
                elif unknown and verbose:
                    probs.append("(aviso) sin glosa: " + " ".join(unknown))
        real = [p for p in probs if not p.startswith("(aviso)")]
        bad += bool(real)
        if probs or verbose:
            print("%s %-6s sem %s  %s" % (code, tag, week, "" if real else "OK"))
            for p in probs:
                print("        " + p)
    for g in glob:
        print("%s: %s" % (code, g))
    print("%s: %d textos de «idee», con problemas: %d" % (code, len(idee), bad))
    return 1 if bad or glob else 0


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    verbose = "-v" in sys.argv
    if len(args) == 1 and args[0] in LANGS:
        return check_lang(args[0], verbose)
    if args:
        print("uso: python3 tools/lib/check_idee.py [it|pt|de|el] [-v]")
        return 2
    # one process per language: tools/<code> have modules of the same name
    rc = 0
    for code in LANGS:
        if not os.path.exists(os.path.join(ROOT, "docs/lang", code, "idee_data.js")):
            continue
        rc |= subprocess.call([sys.executable, os.path.abspath(__file__), code] + (["-v"] if verbose else []))
    return rc


if __name__ == "__main__":
    sys.exit(main())
