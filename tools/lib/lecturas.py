# -*- coding: utf-8 -*-
"""Las lecturas de cada semana de un idioma que las escribe en Python (el
griego, «Διαβάζω»; el alemán, «Lesen»): lo común de
tools/el/build_lecturas.py y tools/de/build_lecturas.py, que arman
docs/lang/<código>/letture_settimana.js y lo controlan.

Fuentes, en este orden dentro de cada semana:
  · tools/<código>/lecturas_t*.py (uno por temporada; puede no haber
    ninguno): LECTURAS = {semana: [lectura, …]} y, si hace falta,
    NOMBRES = "Kant Berlin …" (nombres propios que no se glosan)
  · el «lecturas» opcional de cada semana (tools/<código>/semanas/sNN.py:
    WEEK["lecturas"] = [lectura, …])

Cada lectura es un dict:
  emoji, title, tema ("historia" | "filosofía" | "política" | "vida"),
  grammar (qué gramática usa, en castellano),
  text (párrafos separados por una línea en blanco),
  gloss {forma exacta del texto, en minúsculas: significado en castellano},
  questions: 3 × [pregunta, [opciones], respuesta],
  vf: 3 × [afirmación en la lengua, uno de los tres valores de la lengua];
      la falsa lleva además el trozo del texto que la desmiente, tal cual,
  hunt: {"label": consigna, "targets": [formas exactas, en minúsculas]}

La salida tiene la forma de docs/lang/pt/letture_settimana.js
(window.LettureSettimana = {TESTI, VF_OPTIONS}); la lee el núcleo
(docs/js/letture.js) con la configuración de
docs/lang/<código>/letture_data.js.  ids: "w-NN" la primera lectura de la
semana NN, "w-NNb" la segunda; week y level salen de la semana del curso.

Controles (si alguno falla, no se escribe nada):
  · cada clave de la glosa y cada forma de la caza está en el texto, leída
    como la lee la app (minúsculas, sin la puntuación de alrededor, y con el
    «fold» de la lengua: ς = σ);
  · las respuestas están entre las opciones; los valores de vf son válidos;
  · el largo según la semana (cfg.largo);
  · cobertura: cada palabra del texto está enseñada hasta esa semana
    (tools/lib/vocab_norma.py, como en build_course.py, con su regla laxa
    de raíces, más los nombres), o glosada, o es un nombre propio o un
    número.  Se listan las que no; más de cfg.max_sin_glosa (o --max N) por
    texto: falla.

Uso (desde tools/<código>/build_lecturas.py):
    import lecturas
    lecturas.main(lecturas.Config(code="de", here=HERE, curso=curso, …))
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
import vocab_norma  # noqa: E402

TEMAS = ("historia", "filosofía", "política", "sociología", "vida")
SUFIJOS = ["", "b", "c", "d"]
# After these a capital letter only opens a sentence (it is not a name).
SENTENCE_END = re.compile(r"[.!;:…·»«\"“”„(—–-]$")


class Config(object):
    """What changes from one language to another.

    code           "el", "de"
    here           tools/<código>/ (where lecturas_t*.py live)
    curso          the module with WEEKS (and NOMBRES, if it has them)
    vf_options     the three values of true / false / not said
    largo          [(first week, last week, fewest words, most words), …]
    letter         the letters of a word, as letture_data.js gives them to
                   docs/js/letture.js (keep the two in step)
    head           the generated file, with two %%s: TESTI and VF_OPTIONS
    fold           letters that are the same one when a word is looked up
                   (LETTURE_DATA.fold), or None
    statement      a regex every vf statement has to match (its alphabet)
    statement_msg  what to say when it does not
    caps_are_names a capital inside the sentence is a proper name (not in
                   German, where every noun has one: the names come from
                   NOMBRES)
    max_sin_glosa  unknown unglossed words a text may have
    name           the language, for the messages
    """
    def __init__(self, code, here, curso, vf_options, largo, letter, head, fold=None, statement=None,
                 statement_msg="", caps_are_names=True, max_sin_glosa=3, name=""):
        self.code, self.here, self.curso = code, here, curso
        self.vf_options, self.largo, self.letter, self.head = list(vf_options), list(largo), letter, head
        self.fold = fold or (lambda w: w)
        self.statement, self.statement_msg = statement, statement_msg
        self.caps_are_names, self.max_sin_glosa, self.name = caps_are_names, max_sin_glosa, name or code
        self.out = os.path.join(ROOT, "docs", "lang", code, "letture_settimana.js")
        self.LEAD = re.compile("^[^" + letter + "]+")
        self.TRAIL = re.compile("[^" + letter + "']+$")
        self.HAS_LETTER = re.compile("[" + letter + "]", re.I)
        self.names = []          # NOMBRES of the course and of the lecturas_t*.py

    def bare(self, tok):
        """Letture.bare: lower case, no punctuation around."""
        b = self.TRAIL.sub("", self.LEAD.sub("", tok.lower()))
        return b[:-1] if b.endswith("'") else b

    def core(self, tok):
        """Letture.core: the word after an apostrophe."""
        return self.bare(tok).rsplit("'", 1)[-1]


def nfc(x):
    if isinstance(x, str):
        return unicodedata.normalize("NFC", x)
    if isinstance(x, (list, tuple)):
        return [nfc(v) for v in x]
    if isinstance(x, dict):
        return {nfc(k): nfc(v) for k, v in x.items()}
    return x


def clean_text(text):
    """Paragraphs separated by one blank line, single spaces inside."""
    pars = [" ".join(p.split()) for p in re.split(r"\n\s*\n", nfc(str(text)).strip())]
    return "\n\n".join(p for p in pars if p)


# abbreviations every text may use (the lesson of week 12 explains π.Χ.),
# and ό,τι (week 24), which the tokenizer cannot match to its list entry
ABREV = {"π.χ", "μ.χ", "ό,τι", "ο,τι"}


def tokens(text):
    return [t for p in text.split("\n") for t in p.split()]


def _names(x):
    return x.split() if isinstance(x, str) else list(x or [])


def lexicon(cfg):
    """What the lessons teach, week by week: the same lexicon as
    tools/<código>/build_course.py (lesson, words and keys of each week),
    plus the names."""
    weeks = [{"week": w["week"], "lesson": w["lesson"], "vocab": w.get("vocab", []), "keys": w["keys"]}
             for w in cfg.curso.WEEKS]
    lex = vocab_norma.lexicon(nfc(weeks), cfg.code)
    for name in nfc(_names(getattr(cfg.curso, "NOMBRES", [])) + cfg.names):
        lex["first"].setdefault(vocab_norma.plain(name), 1)
        lex["first"].setdefault(vocab_norma.stem(name, cfg.code), 1)
    return lex


def sources(cfg):
    """{week: [reading, …]}: the season files first, then the week's own."""
    by_week = {}
    for path in sorted(glob.glob(os.path.join(cfg.here, "lecturas_t*.py"))):
        name = os.path.splitext(os.path.basename(path))[0]
        spec = importlib.util.spec_from_file_location(name, path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        lect = getattr(mod, "LECTURAS", None)
        if not isinstance(lect, dict):
            raise SystemExit("%s: falta LECTURAS = {semana: [lectura, …]}" % os.path.basename(path))
        cfg.names += _names(getattr(mod, "NOMBRES", []))
        for wk in sorted(lect):
            if not isinstance(lect[wk], (list, tuple)):
                raise SystemExit("%s: LECTURAS[%r] tiene que ser una lista de lecturas" % (os.path.basename(path), wk))
            by_week.setdefault(int(wk), []).extend(lect[wk])
    for w in cfg.curso.WEEKS:
        if w.get("lecturas"):
            by_week.setdefault(int(w["week"]), []).extend(w["lecturas"])
    return by_week


def bounds(cfg, week):
    for lo, hi, mn, mx in cfg.largo:
        if lo <= week <= hi:
            return mn, mx
    return None


def check(cfg, r, rid, week, lex, errs, warns):
    """Checks one reading (already NFC, its text clean); returns the entry."""
    fold, bare, core = cfg.fold, cfg.bare, cfg.core
    HAS_LETTER, LEAD, VF_OPTIONS = cfg.HAS_LETTER, cfg.LEAD, cfg.vf_options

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
    b = bounds(cfg, week)
    if b is None:
        err("las lecturas van de la semana %d a la %d" % (cfg.largo[0][0], cfg.largo[-1][1]))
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

    # true / false / not said, in the language
    vf = r["vf"]
    if not isinstance(vf, (list, tuple)) or not 3 <= len(vf) <= 7:
        err("vf: van cinco afirmaciones (test_preguntas.js) [afirmación en %s, valor]" % cfg.name)
        vf = []
    for i, x in enumerate(vf, 1):
        if not isinstance(x, (list, tuple)) or len(x) not in (2, 3):
            err("vf %d: va [afirmación, valor] y, en la falsa, el trozo del texto que la desmiente" % i)
            continue
        if len(x) == 3 and (x[1] != VF_OPTIONS[1] or not str(x[2]).strip() or not all(" ".join(p.split()) in " ".join(text.split()) for p in str(x[2]).split(" … "))):
            err("vf %d: el trozo «%s» va solo en la falsa, copiado tal cual del texto" % (i, x[2]))
        if len(x) == 2 and x[1] == VF_OPTIONS[1]:
            warns.append("%s (semana %d): vf %d, falsa sin el trozo que la desmiente" % (rid, week, i))
        if x[1] not in VF_OPTIONS:
            err("vf %d: «%s» no vale; va %s" % (i, x[1], " / ".join(VF_OPTIONS)))
        if not str(x[0]).strip() or (cfg.statement and not cfg.statement.search(str(x[0]))):
            err("vf %d: %s" % (i, cfg.statement_msg or "falta la afirmación"))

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
    names = {vocab_norma.plain(x) for x in nfc(cfg.names)}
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
        if fold(b0).rstrip(".") in ABREV:
            continue                                   # π.Χ., μ.Χ.: abbreviations
        if cfg.caps_are_names and shown[:1].isupper() and not opens:
            continue                                   # a proper name
        for part in b0.split("'"):
            for piece in part.split("-"):
                if not piece or fold(piece) in glossed:
                    continue
                if vocab_norma.plain(piece) in names:
                    continue                           # a name of NOMBRES
                if vocab_norma.word_week(piece, lex, set(), [], ()) > week and piece not in unknown:
                    unknown.append(piece)
    if unknown:
        msg = "palabras sin enseñar ni glosar: %s" % ", ".join(unknown)
        if len(unknown) > cfg.max_sin_glosa:
            err(msg + " (más de %d: glosalas o cambialas)" % cfg.max_sin_glosa)
        else:
            warns.append("%s (semana %d): %s" % (rid, week, msg))

    return {"emoji": r["emoji"].strip(), "title": r["title"].strip(), "tema": r["tema"],
            "grammar": r["grammar"].strip(), "text": text, "gloss": dict(gloss),
            "questions": [[q[0], list(q[1]), q[2]] for q in qs if isinstance(q, (list, tuple)) and len(q) == 3],
            "vf": [list(x) for x in vf if isinstance(x, (list, tuple)) and len(x) in (2, 3)],
            "hunt": {"label": str(hunt["label"]).strip(), "targets": list(hunt["targets"]), **({"skip": list(hunt["skip"])} if hunt.get("skip") else {})},
            "words": len(words)}


def build(cfg):
    level = {w["week"]: w["level"] for w in cfg.curso.WEEKS}
    errs, warns, testi, titles = [], [], [], {}
    by_week = sources(cfg)
    lex = lexicon(cfg)           # after the sources: their NOMBRES count
    n = 0
    for week in sorted(by_week):
        if week not in level:
            errs.append("semana %d: no está en el curso (tools/%s/semanas/)" % (week, cfg.code))
            continue
        if len(by_week[week]) > len(SUFIJOS):
            errs.append("semana %d: %d lecturas (como mucho %d)" % (week, len(by_week[week]), len(SUFIJOS)))
            continue
        for k, raw in enumerate(by_week[week]):
            rid = "w-%02d%s" % (week, SUFIJOS[k])
            e = check(cfg, nfc(raw), rid, week, lex, errs, warns)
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


def render(cfg, testi):
    body = json.dumps([t for t, _ in testi], ensure_ascii=False, indent=2).replace("\n", "\n  ")
    return cfg.head % (body, json.dumps(cfg.vf_options, ensure_ascii=False))


def main(cfg):
    args = sys.argv[1:]
    only_check = "--check" in args
    if "--max" in args:          # the threshold of unknown unglossed words, for one run
        cfg.max_sin_glosa = int(args[args.index("--max") + 1])
    testi, errs, warns = build(cfg)
    for t, words in testi:
        print("  %-6s semana %2d · %-9s · %3d palabras · %2d glosas · %s" % (
            t["id"], t["week"], t["tema"], words, len(t["gloss"]), t["title"]))
    for w in warns:
        print("aviso:", w)
    if errs:
        raise SystemExit("Lecturas del %s con errores (no se escribió nada):\n  " % cfg.name + "\n  ".join(errs))
    if only_check:
        print("lecturas: %d, sin errores (no se escribió nada: --check)" % len(testi))
        return
    with open(cfg.out, "w", encoding="utf-8") as f:
        f.write(render(cfg, testi))
    print("%s: %d lecturas" % (os.path.relpath(cfg.out, ROOT), len(testi)))
