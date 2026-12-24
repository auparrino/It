# -*- coding: utf-8 -*-
"""Las funciones chicas con que se arman los ejercicios del curso de griego.

Las usa cada semana de tools/el/semanas/: q (chequeo de la lección), ch
(opción múltiple), cz (hueco), tr (traducir al griego), li (escuchar), ty
(escribir), fx (encontrá el error) y di (dictado).
"""
import re

_G = "\u0370-\u03ff\u1f00-\u1fff"
_B, _E = "(?<![%s])" % _G, "(?![%s])" % _G

# Dos maneras de escribir lo mismo: valen las dos en todo lo que el alumno
# escribe.  Palabras enteras (con su mayúscula) …
_PALABRAS = [("μία", "μια"), ("δύο", "δυο"), ("επτά", "εφτά"), ("οκτώ", "οχτώ"), ("εννέα", "εννιά"),
             ("δεκαεπτά", "δεκαεφτά"), ("δεκαοκτώ", "δεκαοχτώ"), ("δεκαεννέα", "δεκαεννιά"),
             ("χθες", "χτες"), ("προχθές", "προχτές"), ("συγγνώμη", "συγνώμη"),
             ("τέσσερις", "τέσσερεις"), ("μπίρα", "μπύρα"), ("μπίρες", "μπύρες")]
# … y raíces (αδελφός / αδερφός, αδέλφια / αδέρφια, φθηνός / φτηνός, en todas sus formas)
_RAICES = [("αδελφ", "αδερφ"), ("αδέλφ", "αδέρφ"), ("φθην", "φτην"), ("φθήν", "φτήν")]

# La ν final de τον, την, έναν, στον, στην, δεν, μην: se conserva delante de
# vocal y de κ, π, τ, ξ, ψ (y μπ, ντ, γκ, τσ, τζ); delante de las demás
# consonantes valen las dos formas.
_CON_NU = {"τον": "το", "την": "τη", "έναν": "ένα", "στον": "στο", "στην": "στη", "δεν": "δε", "μην": "μη"}
_SIN_NU = {"τη": "την", "στη": "στην", "δε": "δεν", "μη": "μην"}      # το, ένα y στο también son neutros: no se tocan
_CAE = "βδζθλρσφχ"                                                   # γ, μ, ν: según la letra que siga (γκ, μπ, ντ)
# «τον» delante de un verbo es el pronombre («Τον λένε Νίκο», «τον ξέρω») y
# no pierde nunca la ν
_VERBO = re.compile(r"^(?:λένε|ξέρ|βλέπ|είδ|δ(?:ω|εις|ει|ούμε|είτε|ουν)$|ρωτ|θυμ|φοβ|θέλ|περιμέν|αγαπ|βοηθ|πήρ|βρήκ|βρίσκ|έχ|είχ|άκου|ακού)")


def nu_cae(palabra):
    """La palabra que sigue deja caer la ν final de la anterior."""
    w = palabra.lower()
    if not w:
        return False
    if w[0] in _CAE:
        return True
    return (w[0] == "γ" and w[1:2] != "κ") or (w[0] == "μ" and w[1:2] != "π") or (w[0] == "ν" and w[1:2] != "τ")


def _may(como, w):
    return w[0].upper() + w[1:] if como[:1].isupper() else w


def _nu(texto):
    """El texto con cada ν final que puede caer (o volver), una por vez."""
    out = []
    for m in re.finditer(_B + r"([%s]+)(?=\s+([%s]+))" % (_G, _G), texto):
        w, sig = m.group(1), m.group(2)
        low = w.lower()
        otra = None
        if low in _CON_NU and nu_cae(sig) and not (low == "τον" and _VERBO.match(sig.lower())):
            otra = _CON_NU[low]
        elif low in _SIN_NU and nu_cae(sig):
            otra = _SIN_NU[low]
        if otra:
            out.append(texto[:m.start(1)] + _may(w, otra) + texto[m.end(1):])
    return out


def _variantes(x):
    out = []
    for a, b in _PALABRAS:
        for de, a_ in ((a, b), (b, a)):
            for d, h in ((de, a_), (_may("A", de), _may("A", a_))):
                y = re.sub(_B + d + _E, h, x, count=1)
                if y != x:
                    out.append(y)
    for a, b in _RAICES:
        for d, h in ((a, b), (b, a), (_may("A", a), _may("A", b)), (_may("A", b), _may("A", a))):
            y = x.replace(d, h, 1)
            if y != x:
                out.append(y)
    y = re.sub(_B + r"(κ)αι(?= έν)", r"\1ι", x, count=1, flags=re.I)
    if y != x:
        out.append(y)
    out += _nu(x)
    if ", " in x:
        out.append(x.replace(", ", " "))
    return out


def var(*answers):
    """Las respuestas con todas sus variantes toleradas: αδελφ- / αδερφ-,
    μία / μια, δύο / δυο, επτά / εφτά, οκτώ / οχτώ, εννέα / εννιά, χθες /
    χτες, συγγνώμη / συγνώμη, τέσσερις / τέσσερεις, φθηνός / φτηνός, μπίρα /
    μπύρα, και ένα / κι ένα, la ν final donde puede caer y la coma interna.
    cz, tr, ty, fx y di ya la aplican a su «accept»: no hace falta llamarla."""
    out = []
    for a in answers:
        if isinstance(a, (list, tuple)):
            cola = list(a)
        else:
            cola = [a]
        while cola:
            x = cola.pop(0)
            if x in out:
                continue
            out.append(x)
            cola += [y for y in _variantes(x) if y not in out]
    return out


def q(prompt, answer, options, stem=None, why=None):
    """Un chequeo de la lección.  why: el porqué de ESA respuesta, en una
    oración corta (hasta 140 letras); la app lo muestra al fallar y, sin él,
    busca la regla o el ejemplo del bloque que más se le parece."""
    d = {"prompt": prompt, "answer": answer, "options": list(options)}
    if stem:
        d["stem"] = stem
    if why:
        d["why"] = why
    return d


def _acc(answer, accept):
    acc = list(accept or [])
    if answer not in acc:
        acc.insert(0, answer)
    return var(*acc)


def _acc_hueco(stem, answer, accept):
    """Un hueco: la ν final de la respuesta depende de la palabra que sigue
    al hueco («Θέλω ___ σαλάτα»: τη y την)."""
    acc = _acc(answer, accept)
    m = re.search(r"_{3,}\s+([%s]+)" % _G, stem or "")
    if m:
        cola = " " + m.group(1)
        for a in list(acc):
            for v in var(a + cola):
                if v.endswith(cola) and v[:-len(cola)] not in acc:
                    acc.append(v[:-len(cola)])
    # el hueco es el artículo masculino mismo: «το δρόμο», «ένα χυμό» se oyen,
    # pero ahí se mide justo eso (y το, ένα, στο son el neutro)
    solo = {"τον": "το", "έναν": "ένα", "στον": "στο"}.get(answer.lower())
    return [a for a in acc if a.lower() != solo] if solo else acc


def ch(part, prompt, stem, answer, options, note=""):
    return {"type": "choice", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "options": list(options), "note": note}


def li(part, word, options, note=""):
    return {"type": "listen", "part": part, "prompt": "Escuchá: ¿qué palabra dice?",
            "stem": word, "answer": word, "options": list(options), "note": note}


def cz(part, prompt, stem, answer, accept=None, note=""):
    return {"type": "cloze", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "accept": _acc_hueco(stem, answer, accept), "note": note}


def tr(part, stem, answer, accept=None, note=""):
    return {"type": "translate", "part": part, "prompt": "Traducí al griego.", "stem": stem,
            "answer": answer, "accept": _acc(answer, accept), "note": note}


def ty(part, prompt, stem, answer, accept=None, note=""):
    return {"type": "typed", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "accept": _acc(answer, accept), "note": note}


def fx(part, stem, bad, good, cat, note, accept=None):
    """Encontrá el error: stem con una sola palabra (o grupo) mal, bad; good la
    corrige (None: sobra).  La respuesta es la oración corregida."""
    answer = stem.replace(bad, good, 1) if good is not None else " ".join(stem.replace(bad, "", 1).split())
    return {"type": "fixerr", "part": part, "prompt": "Encontrá el error: tocá la palabra que está mal y corregila.",
            "stem": stem, "answer": answer, "accept": _acc(answer, accept), "bad": bad, "good": good,
            "cat": cat, "note": note}


def di(part, sentence, accept=None, note=""):
    """Dictado: se escucha la oración y se escribe entera (las terminaciones
    que el hispanohablante no oye o no sabe escribir: η/ι/υ/ει/οι, ο/ω, αι/ε)."""
    return {"type": "dictation", "part": part, "prompt": "Dictado: escuchá y escribí lo que oís.",
            "stem": sentence, "answer": sentence, "accept": _acc(sentence, accept), "note": note}


TON = "Toda palabra de dos sílabas o más lleva su acento escrito: sin él, la app te la marca como «casi»."
