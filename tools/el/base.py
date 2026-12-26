# -*- coding: utf-8 -*-
"""Las funciones chicas con que se arman los ejercicios del curso de griego.

Las usa cada semana de tools/el/semanas/: q (chequeo de la lección), ch
(opción múltiple), cz (hueco), tr (traducir al griego), li (escuchar), ty
(escribir), fx (encontrá el error) y di (dictado).
"""
import re
import unicodedata

_G = "\u0370-\u03ff\u1f00-\u1fff"
_B, _E = "(?<![%s])" % _G, "(?![%s])" % _G

# Dos maneras de escribir lo mismo: valen las dos en todo lo que el alumno
# escribe.  Palabras enteras (con su mayúscula) …
_PALABRAS = [("μία", "μια"), ("δύο", "δυο"), ("επτά", "εφτά"), ("οκτώ", "οχτώ"), ("εννέα", "εννιά"),
             ("δεκαεπτά", "δεκαεφτά"), ("δεκαοκτώ", "δεκαοχτώ"), ("δεκαεννέα", "δεκαεννιά"),
             ("χθες", "χτες"), ("προχθές", "προχτές"), ("συγγνώμη", "συγνώμη"),
             ("τέσσερις", "τέσσερεις"), ("μπίρα", "μπύρα"), ("μπίρες", "μπύρες"), ("δεκαέξι", "δεκάξι"),
             ("πέρσι", "πέρυσι"), ("χρονών", "χρόνων"), ("ακόμα", "ακόμη"), ("αυγό", "αβγό"), ("αυγά", "αβγά"), ("πάρτι", "πάρτυ")]
# … y raíces (αδελφός / αδερφός, αδέλφια / αδέρφια, φθηνός / φτηνός, en todas sus formas)
_RAICES = [("αδελφ", "αδερφ"), ("αδέλφ", "αδέρφ"), ("φθην", "φτην"), ("φθήν", "φτήν"),
           ("κτίρι", "κτήρι"), ("κτιρί", "κτηρί"), ("καινούρι", "καινούργι"), ("προσεκτικ", "προσεχτικ")]

# La ν final de την, στην, δεν, μην: se conserva delante de vocal y de κ, π,
# τ, ξ, ψ (y μπ, ντ, γκ, τσ, τζ); delante de las demás consonantes valen las
# dos formas.  El masculino (τον, έναν, στον) no la pierde nunca: es lo que lo
# separa del neutro, y es lo que enseña la lección 5; «ένα χυμό» no vale en
# ninguna parte del curso.
_CON_NU = {"την": "τη", "στην": "στη", "δεν": "δε", "μην": "μη"}
_SIN_NU = {"τη": "την", "στη": "στην", "δε": "δεν", "μη": "μην"}      # το, ένα y στο también son neutros: no se tocan
_CAE = "βδζθλρσφχ"                                                   # γ, μ, ν: según la letra que siga (γκ, μπ, ντ)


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
        if low in _CON_NU and nu_cae(sig):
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


# Lo que las lecciones dan por igual de bueno, aunque enseñen la otra forma:
# μιλώ / μιλάω (semana 7), μένουνε / μένουν (4), ήμουνα / ήμουν (13),
# σηκωνόσαστε / σηκώνεστε (10), γραφόντουσαν / γράφονταν (28), σ' ένα /
# σε ένα (6), απ' το / από το y
# να 'ρθω / να έρθω (38), θες / θέλεις.  Cada regla se aplica sola, a toda la
# respuesta, y no en el dictado: ahí vale lo que se oye.
_AO = ("αγαπ απαντ βοηθ γελ διψ ζητ κολυμπ κρατ μιλ ξεκιν ξεχν ξυπν πειν περν περπατ πετ πον πουλ προτιμ ρωτ "
       "σταματ συζητ τραγουδ φορ φυσ χρωστ χτυπ").split()
_AO = "(%s)" % "|".join(sorted(_AO, key=len, reverse=True))
_VOC = "αεηιουωάέήίόύώΑΕΗΙΟΥΩΆΈΉΊΌΎΏ"
_UNA = {"πουν": "πούνε", "δουν": "δούνε", "ζουν": "ζούνε", "βγουν": "βγούνε", "μπουν": "μπούνε", "βρουν": "βρούνε", "πιουν": "πιούνε"}


def _sin_tilde(w):
    return unicodedata.normalize("NFC", "".join(c for c in unicodedata.normalize("NFD", w) if c != "\u0301"))


def _plural_largo(m):
    w = m.group(0)
    if w.lower() in _UNA:
        return _may(w, _UNA[w.lower()])
    if re.search("(ήμουν|ήσουν|όμουν|ούμουν|όσουν)$", w.lower()) or w.lower() == "ουν":
        return w
    return w + "ε" if w.endswith("ούν") or _sin_tilde(w) != w else w


_IGUALES = [
    (_B + _AO + "άω" + _E, r"\1ώ"), (_B + _AO + "ώ" + _E, r"\1άω"),
    (_B + _AO + "άει" + _E, r"\1ά"), (_B + _AO + "άνε" + _E, r"\1ούν"), (_B + _AO + "άμε" + _E, r"\1ούμε"),
    (_B + "θέλεις" + _E, "θες"), (_B + "Θέλεις" + _E, "Θες"), (_B + "θες" + _E, "θέλεις"), (_B + "Θες" + _E, "Θέλεις"),
    (_B + "([%s]+ουν|[%s]+ούν)" % (_G, _G) + _E, _plural_largo),
    (_B + "(ήμουν|ήσουν|Ήμουν|Ήσουν|[%s]+όμουν|[%s]+ούμουν|[%s]+όσουν)" % (_G, _G, _G) + _E, r"\1α"),
    (_B + "([ήΉ])ταν" + _E, r"\1τανε"), (_B + "([ήΉ])μασταν" + _E, r"\1μαστε"), (_B + "([ήΉ])σασταν" + _E, r"\1σαστε"),
    (_B + "([%s]{2,})ονταν" % _G + _E, lambda m: _sin_tilde(m.group(1)) + "όντουσαν"), (_B + "([%s]{2,})όταν" % _G + _E, r"\1ότανε"),
    (_B + "([εΕ])ίστε" + _E, r"\1ίσαστε"),
    (_B + "([%s]{2,})εστε" % _G + _E, lambda m: _sin_tilde(m.group(1)) + "όσαστε"),
    (_B + "([σΣ])ε (?=[%s])" % _VOC, r"\1' "), (_B + "([μΜ])ε (?=[αεάέ])", r"\1' "),
    (_B + "([αΑ])πό (?=(?:το|τον|τη|την|του|της|των|τους|τις|τα)" + _E + "|[%s])" % _VOC, r"\1π' "),
    (_B + "([κΚ])αι (?=[%s])" % _VOC, r"\1ι "),
    (_B + "(θα|να|Θα|Να) έρ(?=θ)", r"\1 'ρ"), (_B + "(θα|να|Θα|Να) εί(?=μαι|σαι|ναι)", r"\1 '"),
    (_B + "([μσΜΣ])ου (?=αρέσ)", r"\1' "), (_B + "(το|τα|Το|Τα) [έεΈ]ί?(?=χ)", r"\1 '"),
    (_B + "(αυτή|Αυτή) (?=τη)", r"\1ν "),
    (_B + "(?:την|τη) μέρα" + _E, "την ημέρα"), (_B + "(κάθε|μία|μια|όλη) μέρα" + _E, r"\1 ημέρα"), (_B + "μέρες" + _E, "ημέρες"),
    (_B + "την ημέρ", "τη μέρ"), (_B + "(?<!την )ημέρ", "μέρ"),
    (_B + "(στ|τ)ην? εβδομάδ", r"\1η βδομάδ"), (_B + "(?<!την )(?<!τη )εβδομάδ", "βδομάδ"),
]
# … y, al traducir, dos palabras para lo mismo
_IR = {"πάω": "πηγαίνω", "πας": "πηγαίνεις", "πάει": "πηγαίνει", "πάμε": "πηγαίνουμε", "πάτε": "πηγαίνετε", "πάνε": "πηγαίνουν"}
_VIVIR = {"μένω": "ζω", "μένεις": "ζεις", "μένει": "ζει", "μένουμε": "ζούμε", "μένετε": "ζείτε", "μένουν": "ζουν",
          "έμενα": "ζούσα", "έμενες": "ζούσες", "έμενε": "ζούσε", "μέναμε": "ζούσαμε", "έμεναν": "ζούσαν"}
_TRABAJAR = {"δουλεύω": "εργάζομαι", "δουλεύεις": "εργάζεσαι", "δουλεύει": "εργάζεται", "δουλεύουμε": "εργαζόμαστε",
             "δουλεύετε": "εργάζεστε", "δουλεύουν": "εργάζονται"}


def _cambia(d, x, antes=""):
    return re.sub(antes + _B + "(%s)" % "|".join(d) + _E, lambda m: _may(m.group(1), d[m.group(1).lower()]), x, flags=re.I)


def iguales(acc, visto="", tr=False):
    """Las respuestas con cada una de las formas que las lecciones dan por
    buenas.  visto: la consigna y la oración; una forma que ya está ahí es la
    que se pide cambiar, y no vale."""
    ojo = set(re.findall("['%s]+" % _G, visto.lower()))
    out = list(acc)
    for x in acc:
        ys = []
        for de, a in _IGUALES:
            ys.append(re.sub(de, a, x))
        if tr:
            ys.append(_cambia(_IR, x, "(?<!θα )(?<!να )(?<!μην )(?<!Θα )(?<!Να )(?<!έχω )(?<!έχεις )"))
            if re.search(r"\b[Vv]iv", visto):
                ys.append(_cambia(_VIVIR, x))
            if re.search(r"\b[Tt]rabaj", visto):
                ys.append(_cambia(_TRABAJAR, x))
            ys.append(re.sub(_B + "ότι" + _E, "πως", x))
            ys.append(re.sub(_B + "([πΠ])ριν από ", r"\1ριν ", x))
        antes = set(re.findall("['%s]+" % _G, x.lower()))
        for y in ys:
            # δε δουλεύει → δεν εργάζεται: delante de una vocal la ν vuelve
            y = re.sub(_B + "([Ττ]η|[Σσ]τη|[Δδ]ε|[Μμ]η)(?= ([%s]+))" % _G, lambda m: m.group(1) if nu_cae(m.group(2)) else m.group(1) + "ν", y)
            nuevas = set(re.findall("['%s]+" % _G, y.lower())) - antes
            if y != x and not (nuevas & ojo):
                out += [z for z in [y] + _nu(y) if z not in out]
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
    return acc


def practica_iguales(its):
    """Los ejercicios de tools/el/practica con las mismas formas toleradas que
    los de semanas/ (cz, tr, ty, fx y di las aplican al armarse)."""
    for it in its:
        t, a, s = it["type"], it["answer"], it.get("stem") or ""
        if t == "cloze":
            base = _acc(a, it["accept"]) if "||" in a else _acc_hueco(s, a, it["accept"])
            it["accept"] = iguales(base, it["prompt"] + " " + s)
        elif t == "translate":
            it["accept"] = iguales(_acc(a, it["accept"]), s, tr=True)
        elif t == "typed":
            it["accept"] = iguales(_acc(a, it["accept"]), it["prompt"] + " " + s)
        elif t == "fixerr":
            it["accept"] = iguales(_acc(a, it["accept"]), it["bad"])
        elif t == "dictation":
            it["accept"] = _acc(a, it["accept"])
    return its


def ch(part, prompt, stem, answer, options, note=""):
    return {"type": "choice", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "options": list(options), "note": note}


def li(part, word, options, note=""):
    return {"type": "listen", "part": part, "prompt": "Escuchá: ¿qué palabra dice?",
            "stem": word, "answer": word, "options": list(options), "note": note}


def cz(part, prompt, stem, answer, accept=None, note=""):
    return {"type": "cloze", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "accept": iguales(_acc_hueco(stem, answer, accept), prompt + " " + stem), "note": note}


def tr(part, stem, answer, accept=None, note=""):
    return {"type": "translate", "part": part, "prompt": "Traducí al griego.", "stem": stem,
            "answer": answer, "accept": iguales(_acc(answer, accept), stem, tr=True), "note": note}


def ty(part, prompt, stem, answer, accept=None, note=""):
    return {"type": "typed", "part": part, "prompt": prompt, "stem": stem,
            "answer": answer, "accept": iguales(_acc(answer, accept), prompt + " " + stem), "note": note}


def fx(part, stem, bad, good, cat, note, accept=None):
    """Encontrá el error: stem con una sola palabra (o grupo) mal, bad; good la
    corrige (None: sobra).  La respuesta es la oración corregida."""
    answer = stem.replace(bad, good, 1) if good is not None else " ".join(stem.replace(bad, "", 1).split())
    return {"type": "fixerr", "part": part, "prompt": "Encontrá el error: tocá la palabra que está mal y corregila.",
            "stem": stem, "answer": answer, "accept": iguales(_acc(answer, accept), bad), "bad": bad, "good": good,
            "cat": cat, "note": note}


def di(part, sentence, accept=None, note=""):
    """Dictado: se escucha la oración y se escribe entera (las terminaciones
    que el hispanohablante no oye o no sabe escribir: η/ι/υ/ει/οι, ο/ω, αι/ε)."""
    return {"type": "dictation", "part": part, "prompt": "Dictado: escuchá y escribí lo que oís.",
            "stem": sentence, "answer": sentence, "accept": _acc(sentence, accept), "note": note}


TON = "Toda palabra de dos sílabas o más lleva su acento escrito: sin él, la app te la marca como «casi»."


def bl(bloque, it):
    """Este ejercicio es de ese bloque de la lección: el «¿Por qué?» lo abre sin adivinar."""
    it["bloque"] = bloque
    return it
