"""Arma docs/lang/el/data/course.json (griego moderno) desde tools/el/curso.py.

Mismo formato que el curso de italiano (tools/build_course.py), así el motor
de la app lo juega igual: cuatro temporadas de 13 semanas, lección en partes,
ejercicios con id, vocabulario de la semana.  Sin gimnasio de verbos, sin
jefes por ahora.  Publica las temporadas que ya tienen semanas (curso.py).

Run: python3 tools/el/build_course.py
"""
import json
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import curso  # noqa: E402
import esame_c1  # noqa: E402
import can  # noqa: E402
import sillabo  # noqa: E402
sys.path.insert(0, os.path.join(ROOT, "tools", "lib"))
import puedo  # noqa: E402
import alternativas  # noqa: E402
import vocab_norma  # noqa: E402
import base  # noqa: E402
import practica  # noqa: E402  (tools/el/practica/)
from parapano import PIO  # noqa: E402
from reconocer import RECONOCER  # noqa: E402

OUT = os.path.join(ROOT, "docs", "lang", "el", "data", "course.json")
TYPES = {"choice", "cloze", "translate", "listen", "typed", "fixerr", "dictation"}


def nfc(x):
    if isinstance(x, str):
        return unicodedata.normalize("NFC", x)
    if isinstance(x, list):
        return [nfc(v) for v in x]
    if isinstance(x, dict):
        return {k: nfc(v) for k, v in x.items()}
    return x


def season_of(n):
    for s in curso.SEASONS:
        if s["weeks"][0] <= n <= s["weeks"][1]:
            return s["n"]
    raise SystemExit("semana %d: fuera de las temporadas" % n)


def early(weeks, items):
    """Nada antes de su teoría (tools/el/sillabo.py): un ejercicio que usa algo
    que su semana todavía no enseñó (el acusativo en la 3, el futuro con θα
    en la 9) pasa a la semana que lo enseña, a la última parte de la
    lección.  Como en el italiano, el portugués y el alemán."""
    by_week = {w["week"]: w for w in weeks}
    moved, never = [], []
    # y las palabras: lo que el alumno escribe, enseñado antes (tools/lib/vocab_norma.py)
    lex = vocab_norma.lexicon(weeks, "el")
    # los nombres de persona y de lugar se escriben sin haberse «enseñado»
    for name in curso.NOMBRES:
        lex["first"].setdefault(vocab_norma.plain(name), 1)
        lex["first"].setdefault(vocab_norma.stem(name, "el"), 1)
    for it in items:
        n = it["wk"]
        if it["type"] == "listen":
            continue
        to, feats = sillabo.min_week(it, n)
        vw, why = vocab_norma.need_week(it, lex)
        if vw == 99:
            never.append("%s (semana %d): «%s» no se enseña en ninguna lección" % (it["id"], n, ", ".join(why)))
        elif vw > max(to, n):
            to, feats = vw, dict(feats, **{"vocabulario " + "/".join(why): vw})
        if to <= n or to not in by_week:
            continue
        src, dst = by_week[n], by_week[to]
        src["items"].remove(it["id"])
        for p in src["parts"]:
            if it["id"] in p["items"]:
                p["items"].remove(it["id"])
        dst["items"].append(it["id"])
        dst["parts"][-1]["items"].append(it["id"])
        it["wk"], it["level"], it["topic"] = to, dst["level"], "el%d" % to
        moved.append("%s (semana %d → %d) usa %s" % (it["id"], n, to,
                     ", ".join("%s:%d" % kv for kv in feats.items() if kv[1] > n)))
    print("sillabo: %d ejercicios pasan a una semana posterior, a su teoría" % len(moved))
    for m in moved:
        print("   ", m)
    if never:
        raise SystemExit("Palabras que el alumno tiene que escribir y ninguna lección enseña "
                         "(glosalas en la consigna o enseñalas en la lección):\n  " + "\n  ".join(never))


def examen(weeks):
    """Los ejercicios del examen C1 (esame_c1.py): en el curso, pero en ninguna
    semana.  Lo que se escribe tiene que estar enseñado o a la vista."""
    lex, out, never = vocab_norma.lexicon(weeks, "el"), [], []
    for name in curso.NOMBRES:
        lex["first"].setdefault(vocab_norma.plain(name), 1)
        lex["first"].setdefault(vocab_norma.stem(name, "el"), 1)
    for k, it in enumerate(esame_c1.EXAMEN, 1):
        it = dict(it, id="el-ex-%03d" % k, src="autore", level="C1", topic="esame", wk=52, accept=list(it.get("accept") or [it["answer"]]))
        w, why = vocab_norma.need_week(it, lex)
        if w == 99:
            never.append("%s: «%s» (%s)" % (it["id"], ", ".join(why), it["stem"]))
        out.append(it)
    if never:
        raise SystemExit("Examen C1: palabras que ninguna lección enseña:\n  " + "\n  ".join(never))
    return out


def build():
    weeks, items = [], []
    for w in curso.WEEKS:
        n = w["week"]
        lesson = w["lesson"]
        parts = [{"h": p["h"], "blocks": list(p["blocks"]), "items": []} for p in lesson["parts"]]
        ids = []
        for k, it in enumerate(w["items"] + base.practica_iguales(practica.leer("el", n, lesson, w["items"])), 1):
            if it is None:        # uno que se sacó: los demás conservan su número
                continue
            if it["type"] not in TYPES:
                raise SystemExit("semana %d, ejercicio %d: tipo %r" % (n, k, it["type"]))
            iid = "el%02d-%03d" % (n, k)
            out = {"id": iid, "src": "autore", "level": w["level"], "topic": "el%d" % n, "wk": n}
            for key in ("type", "prompt", "stem", "answer", "options", "note", "bad", "cat"):
                if it.get(key) not in (None, ""):
                    out[key] = it[key]
            if it.get("bloque") is not None:      # the block that explains it (porque.js)
                if it["bloque"] >= len(lesson["blocks"]):
                    raise SystemExit("semana %d, ejercicio %d: no hay bloque %d" % (n, k, it["bloque"]))
                out["bl"] = "%d.%d" % (n, it["bloque"])
            # the prompt and the stem are shown as plain text: no *marks* in sight
            for key in ("prompt", "stem"):
                if key in out:
                    out[key] = out[key].replace("*", "")
            acc = list(it.get("accept") or [])
            if it["answer"] not in acc:
                acc.insert(0, it["answer"])
            # the same answer without its inner commas is right too, in every
            # week (the correction only drops the final punctuation); the comma
            # inside *ό,τι* («lo que») is spelling, not punctuation: it stays
            if it["type"] in ("translate", "typed", "cloze", "fixerr", "dictation"):
                sin = [re.sub(r",(?=\s|$)", "", a) for a in acc]
                acc += [s for k, s in enumerate(sin) if s not in acc and s not in sin[:k]]
            out["accept"] = acc
            if it["type"] == "fixerr":
                out["good"] = it["good"]
            if it["type"] in ("listen", "dictation"):
                out["nopeek"] = True
            items.append(out)
            ids.append(iid)
            parts[it.get("part", 0)]["items"].append(iid)
        weeks.append({
            "week": n, "season": season_of(n), "title": w["title"], "level": w["level"],
            "focus": w["focus"], "fare": w.get("fare", ""), "tema": w.get("tema", ""), "keys": w["keys"],
            "lesson": {"intro": lesson["intro"], "parts": [{"h": p["h"], "blocks": p["blocks"]} for p in parts],
                       "blocks": lesson["blocks"]},
            "boss": False,
            **({"tappa": True} if n in (13, 26, 39) else {}),      # la prueba de la etapa, un paso más de esa semana (app.js)
            "refs": {"dummies": [], "routledge": [], "sections": []},
            "items": ids, "challenges": [], "verbs": [], "persons": None, "tenses": [], "known": [],
            "gymShare": 0, "extra": [],
            "parts": parts,
            "vocab": [list(v) for v in w.get("vocab", [])],
        })
    # «Más palabras»: el segundo juego, para reconocer (parapano.py)
    given = {v[0].lower() for w in weeks for v in w["vocab"]}
    for w in weeks:
        for v in PIO.get(w["week"], []):
            if v[0].lower() in given:
                raise SystemExit("parapano.py repite una palabra de la semana: %s" % v[0])
            late = sillabo.min_week({"type": "cloze", "stem": "", "answer": v[2]}, w["week"])[0]
            if late > w["week"]:
                raise SystemExit("semana %d: el ejemplo de «%s» (parapano.py) usa gramática de la semana %d: %s" % (w["week"], v[0], late, v[2]))
        if w["week"] in PIO:
            w["mas"] = [list(v) for v in PIO[w["week"]]]
    early(weeks, items)
    items += examen(weeks)
    # las menos usadas de las semanas cargadas pasan a «Más palabras» (reconocer.py)
    for w in weeks:
        fuera = RECONOCER.get(w["week"], [])
        falta = [x for x in fuera if x not in [v[0] for v in w["vocab"]]]
        if falta:
            raise SystemExit("reconocer.py, semana %d: no son palabras de la semana: %s" % (w["week"], ", ".join(falta)))
        if fuera:
            w["mas"] = w.get("mas", []) + [v + [""] * (4 - len(v)) for v in w["vocab"] if v[0] in fuera]
            w["vocab"] = [v for v in w["vocab"] if v[0] not in fuera]
    import palabras_leer
    palabras_leer.poner(weeks, "el", lambda s, w: sillabo.min_week({"type": "cloze", "stem": "", "answer": s}, w)[0])
    course = {"title": "Δρόμος — griego moderno", "lang": "el", "seasons": [s for s in curso.SEASONS if any(s["weeks"][0] <= w["week"] <= s["weeks"][1] for w in curso.WEEKS)],
              "weeks": weeks, "items": items, "challenges": [], "sources": []}
    # los nombres que se escriben sin haberse enseñado (tools/lib/test_vocab_norma.py los lee de acá)
    course["names"] = list(curso.NOMBRES)
    # «Ya puedo…»: los objetivos de cada semana, atados a sus ítems
    # (tools/el/can.py, tools/lib/puedo.py)
    for p in puedo.attach(course, can.CAN):
        print("aviso:", p)
    return nfc(course)


def main():
    course = build()
    alternativas.sumar(course, "el")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(course, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    print("%s: %d semanas, %d ejercicios" % (os.path.relpath(OUT, ROOT), len(course["weeks"]), len(course["items"])))


if __name__ == "__main__":
    main()
