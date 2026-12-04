# -*- coding: utf-8 -*-
"""Arma docs/lang/el/letture_settimana.js (las lecturas de cada semana del
griego, la serie «Διαβάζω») y las controla.

Fuentes, en este orden dentro de cada semana:
  · tools/el/lecturas_t*.py (uno por temporada; puede no haber ninguno):
    LECTURAS = {semana: [lectura, …]}
  · el «lecturas» opcional de cada semana (tools/el/semanas/sNN.py:
    WEEK["lecturas"] = [lectura, …])

Cada lectura es un dict:
  emoji, title, tema ("historia" | "filosofía" | "política" | "vida"),
  grammar (qué gramática usa, en castellano),
  text (párrafos separados por una línea en blanco),
  gloss {forma exacta del texto, en minúsculas: significado en castellano},
  questions: 3 × [pregunta, [opciones], respuesta],
  vf: 3 × [afirmación en griego, "σωστό" | "λάθος" | "δεν αναφέρεται"],
  hunt: {"label": consigna, "targets": [formas exactas, en minúsculas]}

La salida tiene la forma de docs/lang/pt/letture_settimana.js
(window.LettureSettimana = {TESTI, VF_OPTIONS}); la lee el núcleo
(docs/js/letture.js) con la configuración de docs/lang/el/letture_data.js.
ids: "w-NN" la primera lectura de la semana NN, "w-NNb" la segunda; week y
level salen de la semana del curso.

Controles (si alguno falla, no se escribe nada):
  · cada clave de la glosa y cada forma de la caza está en el texto, leída
    como la lee la app (minúsculas, sin la puntuación de alrededor, ς = σ);
  · las respuestas están entre las opciones; los valores de vf son válidos;
  · el largo según la semana (3-13: 50-120 palabras; 14-26: 100-200;
    27-39: 180-320; 40-52: 280-480);
  · cobertura: cada palabra del texto está enseñada hasta esa semana
    (tools/lib/vocab_norma.py, como en build_course.py, más curso.NOMBRES),
    o glosada, o es un nombre propio (con mayúscula y no al principio de la
    oración) o un número.  Se listan las que no; más de 3 por texto: falla.

Run: python3 tools/el/build_lecturas.py            (controla y escribe)
     python3 tools/el/build_lecturas.py --check    (solo controla)
"""
import glob
import importlib.util
import json
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import curso  # noqa: E402
sys.path.insert(0, os.path.join(ROOT, "tools", "lib"))
import vocab_norma  # noqa: E402

OUT = os.path.join(ROOT, "docs", "lang", "el", "letture_settimana.js")

TEMAS = ("historia", "filosofía", "política", "vida")
VF_OPTIONS = ["σωστό", "λάθος", "δεν αναφέρεται"]
# (first week, last week, fewest words, most words)
LARGO = [(3, 13, 50, 120), (14, 26, 100, 200), (27, 39, 180, 320), (40, 52, 280, 480)]
MAX_SIN_GLOSA = 3
SUFIJOS = ["", "b", "c", "d"]

# The letters of a word, as docs/lang/el/letture_data.js gives them to
# docs/js/letture.js (keep the two in step).
LETTER = "a-zà-öø-ÿͰ-ͷͻ-ͽͿΆΈ-Ͽἀ-῿"
LEAD = re.compile("^[^" + LETTER + "]+")
TRAIL = re.compile("[^" + LETTER + "']+$")
HAS_LETTER = re.compile("[" + LETTER + "]", re.I)
GREEK = re.compile("[Ͱ-Ͽἀ-῿]")
# After these a capital letter only opens a sentence (it is not a name).
SENTENCE_END = re.compile(r"[.!;:…·»«\"“”(—–-]$")


def nfc(x):
    if isinstance(x, str):
        return unicodedata.normalize("NFC", x)
    if isinstance(x, (list, tuple)):
        return [nfc(v) for v in x]
    if isinstance(x, dict):
        return {nfc(k): nfc(v) for k, v in x.items()}
    return x


def fold(w):
    """ς = σ: the same letter when a word is looked up (LETTURE_DATA.fold)."""
    return w.replace("ς", "σ")


def bare(tok):
    """Letture.bare: lower case, no punctuation around."""
    b = TRAIL.sub("", LEAD.sub("", tok.lower()))
    return b[:-1] if b.endswith("'") else b


def core(tok):
    """Letture.core: the word after an apostrophe."""
    b = bare(tok)
    return b.rsplit("'", 1)[-1]


def clean_text(text):
    """Paragraphs separated by one blank line, single spaces inside."""
    pars = [" ".join(p.split()) for p in re.split(r"\n\s*\n", nfc(str(text)).strip())]
    return "\n\n".join(p for p in pars if p)


def tokens(text):
    return [t for p in text.split("\n") for t in p.split()]


def lexicon():
    """What the lessons teach, week by week: the same lexicon as
    tools/el/build_course.py (lesson, words and keys of each week)."""
    weeks = [{"week": w["week"], "lesson": w["lesson"], "vocab": w.get("vocab", []), "keys": w["keys"]}
             for w in curso.WEEKS]
    lex = vocab_norma.lexicon(nfc(weeks), "el")
    for name in curso.NOMBRES:
        lex["first"].setdefault(vocab_norma.plain(name), 1)
        lex["first"].setdefault(vocab_norma.stem(name, "el"), 1)
    return lex


def sources():
    """{week: [reading, …]}: the season files first, then the week's own."""
    by_week = {}
    for path in sorted(glob.glob(os.path.join(HERE, "lecturas_t*.py"))):
        name = os.path.splitext(os.path.basename(path))[0]
        spec = importlib.util.spec_from_file_location(name, path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        lect = getattr(mod, "LECTURAS", None)
        if not isinstance(lect, dict):
            raise SystemExit("%s: falta LECTURAS = {semana: [lectura, …]}" % os.path.basename(path))
        for wk in sorted(lect):
            if not isinstance(lect[wk], (list, tuple)):
                raise SystemExit("%s: LECTURAS[%r] tiene que ser una lista de lecturas" % (os.path.basename(path), wk))
            by_week.setdefault(int(wk), []).extend(lect[wk])
    for w in curso.WEEKS:
        if w.get("lecturas"):
            by_week.setdefault(int(w["week"]), []).extend(w["lecturas"])
    return by_week


def bounds(week):
    for lo, hi, mn, mx in LARGO:
        if lo <= week <= hi:
            return mn, mx
    return None


def check(r, rid, week, lex, errs, warns):
    """Checks one reading (already NFC, its text clean); returns the entry."""
    def err(msg):
        errs.append("%s (semana %d): %s" % (rid, week, msg))

    if not isinstance(r, dict):
        err("la lectura tiene que ser un dict")
        return None
    for key in ("emoji", "title", "tema", "grammar", "text"):
        if not isinstance(r.get(key), str) or not r[key].strip():
            err("falta «%s»" % key)
    for key in ("gloss", "questions", "vf", "hunt"):
        if key not in r:
            err("falta «%s»" % key)
    extra = sorted(set(r) - {"emoji", "title", "tema", "grammar", "text", "gloss", "questions", "vf", "hunt"})
    if extra:
        err("campos que no se conocen: %s" % ", ".join(extra))
    if any(m.startswith(rid + " ") for m in errs):
        return None
    if r["tema"] not in TEMAS:
        err("tema %r: tiene que ser uno de %s" % (r["tema"], ", ".join(TEMAS)))

    text = clean_text(r["text"])
    toks = tokens(text)
    words = [t for t in toks if HAS_LETTER.search(t)]
    in_text = set()
    for t in toks:
        in_text.add(fold(bare(t)))
        in_text.add(fold(core(t)))
    in_text.discard("")

    # the length of the week
    b = bounds(week)
    if b is None:
        err("las lecturas van de la semana 3 a la 52")
    elif not b[0] <= len(words) <= b[1]:
        err("el texto tiene %d palabras: en la semana %d van de %d a %d" % (len(words), week, b[0], b[1]))

    # the gloss: exact lower-case forms of the text
    gloss = r["gloss"]
    if not isinstance(gloss, dict):
        err("gloss tiene que ser un dict {forma: significado}")
        gloss = {}
    for k, v in gloss.items():
        if not isinstance(v, str) or not v.strip():
            err("glosa «%s»: sin significado" % k)
        if k != k.lower() or bare(k) != k:
            err("glosa «%s»: va la forma exacta del texto, en minúsculas, una sola palabra y sin puntuación" % k)
        elif fold(k) not in in_text:
            err("glosa «%s»: esa forma no está en el texto" % k)
    glossed = {fold(k) for k in gloss}

    # the questions
    qs = r["questions"]
    if not isinstance(qs, (list, tuple)) or len(qs) != 3:
        err("questions: van 3 preguntas [pregunta, [opciones], respuesta]")
        qs = []
    for i, q in enumerate(qs, 1):
        if not isinstance(q, (list, tuple)) or len(q) != 3 or not isinstance(q[1], (list, tuple)):
            err("pregunta %d: va [pregunta, [opciones], respuesta]" % i)
            continue
        if not 3 <= len(q[1]) <= 4 or len(set(q[1])) != len(q[1]):
            err("pregunta %d: van 3 o 4 opciones distintas" % i)
        if q[2] not in q[1]:
            err("pregunta %d: la respuesta «%s» no está entre las opciones" % (i, q[2]))

    # true / false / not said, in Greek
    vf = r["vf"]
    if not isinstance(vf, (list, tuple)) or len(vf) != 3:
        err("vf: van 3 afirmaciones [afirmación en griego, valor]")
        vf = []
    for i, x in enumerate(vf, 1):
        if not isinstance(x, (list, tuple)) or len(x) != 2:
            err("vf %d: va [afirmación, valor]" % i)
            continue
        if x[1] not in VF_OPTIONS:
            err("vf %d: «%s» no vale; va %s" % (i, x[1], " / ".join(VF_OPTIONS)))
        if not GREEK.search(str(x[0])):
            err("vf %d: la afirmación va en griego" % i)

    # the hunt: exact lower-case forms of the text
    hunt = r["hunt"]
    if not isinstance(hunt, dict) or not str(hunt.get("label") or "").strip() or not hunt.get("targets"):
        err("hunt: va {\"label\": consigna, \"targets\": [formas]}")
        hunt = {"label": "", "targets": []}
    if len(set(hunt["targets"])) != len(hunt["targets"]):
        err("hunt: hay formas repetidas")
    for t in hunt["targets"]:
        if t != t.lower() or bare(t) != t:
            err("caza «%s»: va la forma exacta del texto, en minúsculas, una sola palabra y sin puntuación" % t)
        elif fold(t) not in in_text:
            err("caza «%s»: esa forma no está en el texto" % t)

    # coverage: taught by this week, glossed, a proper name or a number
    unknown, prev = [], ""
    for t in toks:
        opens = not prev or bool(SENTENCE_END.search(prev))
        prev = t
        if not HAS_LETTER.search(t):
            continue                                   # a number, a dash
        shown = LEAD.sub("", t)
        b0, c0 = bare(t), core(t)
        if fold(b0) in glossed or fold(c0) in glossed:
            continue
        if shown[:1].isupper() and not opens:
            continue                                   # a proper name
        for part in b0.split("'"):
            for piece in part.split("-"):
                if not piece or fold(piece) in glossed:
                    continue
                if vocab_norma.word_week(piece, lex, set(), [], ()) > week and piece not in unknown:
                    unknown.append(piece)
    if unknown:
        msg = "palabras sin enseñar ni glosar: %s" % ", ".join(unknown)
        if len(unknown) > MAX_SIN_GLOSA:
            err(msg + " (más de %d: glosalas o cambialas)" % MAX_SIN_GLOSA)
        else:
            warns.append("%s (semana %d): %s" % (rid, week, msg))

    return {"emoji": r["emoji"].strip(), "title": r["title"].strip(), "tema": r["tema"],
            "grammar": r["grammar"].strip(), "text": text, "gloss": dict(gloss),
            "questions": [[q[0], list(q[1]), q[2]] for q in qs if isinstance(q, (list, tuple)) and len(q) == 3],
            "vf": [[x[0], x[1]] for x in vf if isinstance(x, (list, tuple)) and len(x) == 2],
            "hunt": {"label": str(hunt["label"]).strip(), "targets": list(hunt["targets"])},
            "words": len(words)}


def build():
    lex = lexicon()
    level = {w["week"]: w["level"] for w in curso.WEEKS}
    errs, warns, testi, titles = [], [], [], {}
    by_week = sources()
    n = 0
    for week in sorted(by_week):
        if week not in level:
            errs.append("semana %d: no está en el curso (tools/el/semanas/)" % week)
            continue
        if len(by_week[week]) > len(SUFIJOS):
            errs.append("semana %d: %d lecturas (como mucho %d)" % (week, len(by_week[week]), len(SUFIJOS)))
            continue
        for k, raw in enumerate(by_week[week]):
            rid = "w-%02d%s" % (week, SUFIJOS[k])
            e = check(nfc(raw), rid, week, lex, errs, warns)
            if not e:
                continue
            if e["title"] in titles:
                errs.append("%s (semana %d): el título «%s» ya es el de %s" % (rid, week, e["title"], titles[e["title"]]))
            titles[e["title"]] = rid
            n += 1
            words = e.pop("words")
            out = {"id": rid, "week": week, "n": n, "level": level[week]}
            out.update(e)
            testi.append((out, words))
    return testi, errs, warns


HEAD = """/*
 * Διαβάζω: las lecturas de cada semana del griego (historia, filosofía,
 * política y vida), con glosas, preguntas de comprensión, σωστό / λάθος /
 * δεν αναφέρεται y la caza de formas.
 *
 * ARCHIVO GENERADO por tools/el/build_lecturas.py desde
 * tools/el/lecturas_t*.py y el «lecturas» de cada semana
 * (tools/el/semanas/sNN.py): no se edita a mano.  La forma es la de
 * docs/lang/pt/letture_settimana.js; la lógica está en docs/js/letture.js.
 */
(function (root) {
  "use strict";

  var TESTI = %s;

  var VF_OPTIONS = %s;
  var api = { TESTI: TESTI, VF_OPTIONS: VF_OPTIONS };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LettureSettimana = api;
})(typeof window !== "undefined" ? window : globalThis);
"""


def render(testi):
    body = json.dumps([t for t, _ in testi], ensure_ascii=False, indent=2).replace("\n", "\n  ")
    return HEAD % (body, json.dumps(VF_OPTIONS, ensure_ascii=False))


def main():
    only_check = "--check" in sys.argv[1:]
    testi, errs, warns = build()
    for t, words in testi:
        print("  %-6s semana %2d · %-9s · %3d palabras · %2d glosas · %s" % (
            t["id"], t["week"], t["tema"], words, len(t["gloss"]), t["title"]))
    for w in warns:
        print("aviso:", w)
    if errs:
        raise SystemExit("Lecturas del griego con errores (no se escribió nada):\n  " + "\n  ".join(errs))
    if only_check:
        print("lecturas: %d, sin errores (no se escribió nada: --check)" % len(testi))
        return
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(render(testi))
    print("%s: %d lecturas" % (os.path.relpath(OUT, ROOT), len(testi)))


if __name__ == "__main__":
    main()
