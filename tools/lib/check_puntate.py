#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Controla la historia por entregas (docs/lang/<código>/puntate_data.js).

    python3 tools/lib/check_puntate.py            los cuatro idiomas
    python3 tools/lib/check_puntate.py de -v      uno solo, con el detalle

window.PUNTATE_DATA = {
  title    el título de la historia, en la lengua
  titleEs  el mismo, en castellano
  emoji
  blurb    qué cuenta, en una o dos frases en castellano, sin contar el final
  names    "Gramsci Torino …": nombres propios que no se glosan
  src      [[nombre de la fuente, url], …]: de dónde salen los hechos
  episodes: [ {
    id       "pu-01", "pu-02"… en orden
    week     la semana en que se abre: el texto no usa gramática ni palabras
             posteriores (no baja de un episodio al siguiente)
    level, emoji, title (en la lengua), tema, grammar, text, gloss,
    questions, vf, hunt            como en idee_data.js
    prev     del segundo en adelante: lo que pasó antes, una frase en castellano
    guess    menos en el último: {q, options: [3], right: índice}: qué va a
             pasar; la respuesta se ve al abrir el episodio siguiente
    idea     {who, title, text}: la idea de historia, política, filosofía o
             sociología que hay detrás, en castellano, 30 a 80 palabras
  }, … ]
}

La segunda historia va en puntate2_data.js (window.PUNTATE2_DATA), con la
misma forma: veinte episodios, pu-11 a pu-30, semanas 8 a 26.

Largo: 80-160 palabras en italiano y portugués, 50-120 en alemán y griego
(semanas 1-13); 120-240 y 100-200 en las semanas 14-26.  Gramática y vocabulario: los mismos controles que las otras
lecturas de cada idioma (check_idee.py; lecturas.py y sillabo.py).
"""
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
LANGS = ("it", "pt", "de", "el")
TEMAS = ("historia", "filosofía", "política", "sociología")
KEYS = {"id", "week", "level", "emoji", "title", "tema", "grammar", "text", "gloss", "questions", "vf", "hunt",
        "prev", "guess", "idea"}
VF = {"it": ["vero", "falso", "non si dice"], "pt": ["verdadeiro", "falso", "não se diz"],
      "de": ["richtig", "falsch", "steht nicht im Text"], "el": ["σωστό", "λάθος", "δεν αναφέρεται"]}
MAX = 3


def module(path, name):
    sys.path.insert(0, os.path.dirname(path))
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


# file, global, first episode, how many, first and last week
STORIES = [("puntate_data.js", "PUNTATE_DATA", 1, 10, 1, 13), ("puntate2_data.js", "PUNTATE2_DATA", 11, 20, 8, 26)]


def load(code, which):
    js = ("var g = {}, fs = require('fs'), p = %r; new Function('window', fs.readFileSync(p, 'utf8'))(g);"
          "var c = JSON.parse(fs.readFileSync(%r, 'utf8'));"
          "console.log(JSON.stringify({ d: g.%s || null, levels: c.weeks.map(function (w) { return w.level; }) }))") % (
              os.path.join(ROOT, "docs/lang", code, which[0]),
              os.path.join(ROOT, "docs/lang", code, "data/course.json"), which[1])
    return json.loads(subprocess.check_output(["node", "-e", js]))


def romance(code, story):
    """Italian and Portuguese: length, forms, grammar and words."""
    ci = module(os.path.join(HERE, "check_idee.py"), "check_idee")
    data = ci.load(code)
    content = (ci.content_it if code == "it" else ci.content_pt)(data)
    names = {w.lower() for w in story.get("names", "").split()}

    def check(ep):
        probs, toks = [], ep["text"].split()
        words = [t for t in toks if ci.HAS.search(t)]
        in_text = {ci.bare(t) for t in toks} | {ci.core(t) for t in toks}
        lo, hi = (80, 160) if ep["week"] <= 13 else (120, 240)
        if not lo <= len(words) <= hi:
            probs.append("%d palabras: van de %d a %d" % (len(words), lo, hi))
        for what, forms in (("glosa", ep["gloss"]), ("caza", ep["hunt"].get("targets") or [])):
            for f in forms:
                if f != f.lower() or ci.bare(f) != f or f not in in_text:
                    probs.append("%s «%s»: va la forma exacta del texto, en minúsculas, una sola palabra" % (what, f))
        # a name is a name, not a verb (Belo Monte, João VI)
        plain = re.sub(r"\b(%s)\b" % "|".join(map(re.escape, sorted(story.get("names", "").split(), key=len, reverse=True)) or ["$^"]), "Bia", ep["text"])
        late = content(dict(ep, text=plain))[0]
        unknown = content(ep)[1]
        unknown = [u for u in unknown if u not in names]
        if late:
            probs.append("gramática posterior: %s" % ", ".join("%s (sem. %s)" % kv for kv in sorted(late.items())))
        if len(unknown) > MAX:
            probs.append("%d palabras sin enseñar ni glosar (como mucho %d): %s" % (len(unknown), MAX, " ".join(unknown)))
        return probs, unknown
    return check


def others(code, story):
    """German and Greek: the checks of build_lecturas.py plus the syllabus."""
    d = os.path.join(ROOT, "tools", code)
    bl = module(os.path.join(d, "build_lecturas.py"), "build_lecturas_" + code)
    sil = module(os.path.join(d, "sillabo.py"), "sillabo_" + code)
    import lecturas
    lecturas.sources(bl.CFG)
    bl.CFG.names += story.get("names", "").split()
    lex = lecturas.lexicon(bl.CFG)

    def check(ep):
        errs, warns = [], []
        r = {k: ep[k] for k in ("emoji", "title", "tema", "grammar", "text", "gloss", "questions", "vf", "hunt")}
        lecturas.check(bl.CFG, lecturas.nfc(r), ep["id"], ep["week"], lex, errs, warns)
        late = {}
        for s in re.split(r"(?<=[.!?;…])\s+", ep["text"]):
            for name, wk in sil.features(s).items():
                if wk > ep["week"]:
                    late[name] = (wk, s[:60])
        if late:
            errs.append("gramática posterior: " + "; ".join("%s (sem. %d) en «%s»" % (k, v[0], v[1]) for k, v in late.items()))
        return errs, warns
    return check


def form(code, story, levels, which):
    """What every language shares: [(id, problem)]."""
    out, last = [], 0
    for k in ("title", "titleEs", "emoji", "blurb"):
        if not str(story.get(k) or "").strip():
            out.append(("historia", "falta «%s»" % k))
    if not story.get("src") or any(len(s) != 2 or not s[1].startswith("http") for s in story["src"]):
        out.append(("historia", "src: van [nombre, url]"))
    eps = story.get("episodes") or []
    if len(eps) != which[3]:
        out.append(("historia", "van %d episodios (hay %d)" % (which[3], len(eps))))
    for n, ep in enumerate(eps, 1):
        rid = ep.get("id") or "episodio %d" % n
        def err(m):
            out.append((rid, m))
        if ep.get("id") != "pu-%02d" % (n + which[2] - 1):
            err("id: va pu-%02d" % (n + which[2] - 1))
        for k in ("level", "emoji", "title", "tema", "grammar", "text"):
            if not isinstance(ep.get(k), str) or not ep[k].strip():
                err("falta «%s»" % k)
        extra = sorted(set(ep) - KEYS)
        if extra:
            err("campos que no se conocen: " + ", ".join(extra))
        wk = ep.get("week")
        if not isinstance(wk, int) or not which[4] <= wk <= which[5] or wk < last:
            err("week: de %d a %d, sin bajar" % which[4:6])
            continue
        last = wk
        if ep.get("level") != levels[wk - 1]:
            err("nivel: el de la semana %d es %s" % (wk, levels[wk - 1]))
        if ep.get("tema") not in TEMAS:
            err("tema: va " + " | ".join(TEMAS))
        qs = ep.get("questions") or []
        if len(qs) != 3 or any(len(q) != 3 or not 3 <= len(q[1]) <= 4 or len(set(q[1])) != len(q[1]) or q[2] not in q[1] for q in qs):
            err("questions: 3 × [pregunta, 3 o 4 opciones distintas, respuesta entre ellas]")
        vf = ep.get("vf") or []
        if not 3 <= len(vf) <= 7 or any(len(x) not in (2, 3) or x[1] not in VF[code] for x in vf):
            err("vf: 5 × [afirmación, %s]" % " / ".join(VF[code]))
        if not (ep.get("hunt") or {}).get("label") or not ep["hunt"].get("targets"):
            err("hunt: {label, targets}")
        if n > 1 and not str(ep.get("prev") or "").strip():
            err("falta «prev»")
        g = ep.get("guess")
        if n < len(eps):
            if not g or not g.get("q") or len(g.get("options") or []) != 3 or g.get("right") not in (0, 1, 2):
                err("guess: {q, options: [3], right: 0-2}")
        elif g:
            err("el último no lleva guess")
        idea = ep.get("idea") or {}
        nw = len(str(idea.get("text") or "").split())
        if not idea.get("title") or not idea.get("who") or not 30 <= nw <= 80:
            err("idea: {who, title, text de 30 a 80 palabras} (%d)" % nw)
    return out


def check_lang(code, verbose):
    rc = 0
    for which in STORIES:
        if not os.path.exists(os.path.join(ROOT, "docs/lang", code, which[0])):
            print("%s: falta %s" % (code, which[0]))
            rc = 1
            continue
        got = load(code, which)
        story = got["d"]
        probs = form(code, story, got["levels"], which)
        if not any("falta" in p[1] or "week" in p[1] for p in probs):
            one = (romance if code in ("it", "pt") else others)(code, story)
            for ep in story["episodes"]:
                errs, warns = one(ep)
                probs += [(ep["id"], e) for e in errs]
                if verbose and warns:
                    print("  aviso %s: %s" % (ep["id"], " ".join(warns)))
        for rid, p in probs:
            print("  %s: %s" % (rid, p))
        print("%s: «%s», %d episodios, con problemas: %d" % (code, story.get("title"), len(story["episodes"]), len(probs)))
        rc |= bool(probs)
    return rc


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    if args:
        return check_lang(args[0], "-v" in sys.argv)
    rc = 0
    for code in LANGS:        # one process each: the languages have modules of the same name
        rc |= subprocess.call([sys.executable, os.path.abspath(__file__), code] + (["-v"] if "-v" in sys.argv else []))
    return rc


if __name__ == "__main__":
    sys.exit(main())
