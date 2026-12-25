# -*- coding: utf-8 -*-
"""Las cifras, escritas con palabras, para las voces que no saben leerlas
(Supertonic lee mal «1943» en griego y se come el final de «268» en alemán).

    en_palabras("Το 1943 ήταν 268", "el") → «Το χίλια εννιακόσια σαράντα τρία ήταν διακόσια εξήντα οκτώ»

Solo cambia lo que se le da a la voz: la clave del audio sale del texto como está.
"""
import re

# ------------------------------------------------------------------ griego
U = {"n": ["μηδέν", "ένα", "δύο", "τρία", "τέσσερα", "πέντε", "έξι", "επτά", "οκτώ", "εννέα", "δέκα", "έντεκα", "δώδεκα"],
     "f": ["μηδέν", "μία", "δύο", "τρεις", "τέσσερις", "πέντε", "έξι", "επτά", "οκτώ", "εννέα", "δέκα", "έντεκα", "δώδεκα"]}
D = ["", "δέκα", "είκοσι", "τριάντα", "σαράντα", "πενήντα", "εξήντα", "εβδομήντα", "ογδόντα", "ενενήντα"]
C = ["", "εκατό", "διακόσι", "τριακόσι", "τετρακόσι", "πεντακόσι", "εξακόσι", "επτακόσι", "οκτακόσι", "εννιακόσι"]
ORD = ["", "πρώτ", "δεύτερ", "τρίτ", "τέταρτ", "πέμπτ", "έκτ", "έβδομ", "όγδο", "ένατ", "δέκατ", "ενδέκατ", "δωδέκατ"]
ORD10 = {10: "δέκατ", 20: "εικοστ", 30: "τριακοστ", 40: "τεσσαρακοστ", 50: "πεντηκοστ", 60: "εξηκοστ", 70: "εβδομηκοστ", 80: "ογδοηκοστ", 90: "ενενηκοστ", 100: "εκατοστ"}


def el(n, g="n"):
    if n <= 12:
        return U[g][n]
    if n < 20:
        return ("δεκα" + {3: "τρία", 4: "τέσσερα"}.get(n - 10, U[g][n - 10]) if g == "n" else "δεκα" + U[g][n - 10])
    if n < 100:
        return D[n // 10] + (" " + U[g][n % 10] if n % 10 else "")
    if n < 1000:
        c, r = divmod(n, 100)
        w = ("εκατόν" if r else "εκατό") if c == 1 else C[c] + ("ες" if g == "f" else "α")
        return w + (" " + el(r, g) if r else "")
    if n < 1000000:
        k, r = divmod(n, 1000)
        w = ("χίλιες" if g == "f" else "χίλια") if k == 1 else el(k, "f") + " χιλιάδες"
        return w + (" " + el(r, g) if r else "")
    k, r = divmod(n, 1000000)
    return ("ένα εκατομμύριο" if k == 1 else el(k) + " εκατομμύρια") + (" " + el(r, g) if r else "")


def sin_tilde(w):
    return w.translate(str.maketrans("άέήίόύώ", "αεηιουω"))


def ordinal(n, fin):
    """5ο → πέμπτο, 24ης → εικοστής τετάρτης: la terminación es la que está escrita."""
    def uno(root, suf, aguda):
        if aguda:                                     # εικοστός, -ή: el acento en la terminación
            return root + {"ος": "ός", "ο": "ό", "η": "ή", "ης": "ής", "ου": "ού", "ων": "ών", "οι": "οί", "α": "ά", "ες": "ές", "ους": "ούς", "ον": "όν", "ην": "ήν"}[suf]
        if suf in ("ου", "ης", "ων", "ους") and len(re.findall("[αεηιουωάέήίόύώ]", root)) > 1:   # πέμπτου, pero τετάρτου, δεκάτης
            r = sin_tilde(root)
            i = max(j for j, c in enumerate(r) if c in "αεηιουω")
            root = r[:i] + "άέήίόύώ"["αεηιουω".index(r[i])] + r[i + 1:]
        return root + suf
    if n <= 12:
        return uno(ORD[n], fin, False)
    if n in ORD10:
        return uno(ORD10[n], fin, n != 10)
    if n < 100:
        return uno(ORD10[n // 10 * 10], fin, n >= 20) + " " + uno(ORD[n % 10], fin, False)
    return el(n)


FIN = "ος|ους|ου|ον|ο|ης|ην|η|ων|οι|α|ες"


def griego(t):
    t = re.sub(r"π\.\s?Χ\.", "προ Χριστού", t)
    t = re.sub(r"μ\.\s?Χ\.", "μετά Χριστόν", t)
    t = re.sub(r"(\d)\.(\d{3})(?!\d)", r"\1\2", t)
    t = re.sub(r"(\d)\.(\d{3})(?!\d)", r"\1\2", t)
    t = re.sub(r"(\d+)-(\d+)", r"\1 έως \2", t)
    t = re.sub(r"(\d+)(%s)(?!\w)" % FIN, lambda m: ordinal(int(m.group(1)), m.group(2)), t)
    t = re.sub(r"(\d+):(\d\d)", lambda m: el(int(m.group(1)), "f") + ("" if m.group(2) == "00" else " και " + el(int(m.group(2)))), t)
    t = re.sub(r"(\d+),(\d+)", lambda m: el(int(m.group(1))) + " κόμμα " + el(int(m.group(2))), t)

    def g(m):
        antes, despues = t[:m.start()].rstrip().split(" ")[-1].lower(), t[m.end():].lstrip()[:9].lower()
        fem = antes in ("στις", "τις", "οι", "μέχρι") and int(m.group(0)) < 100 or re.match(r"χιλιάδες|ώρες|μέρες|σελίδες|γυναίκες|φορές|δραχμές", despues)
        return el(int(m.group(0)), "f" if fem else "n")
    t = re.sub(r"\d+", g, t)
    return re.sub(r"\s?%", " τοις εκατό", t)


# ------------------------------------------------------------------ alemán
def aleman(t):
    from num2words import num2words as nw
    t = re.sub(r"(\d)\.(\d{3})(?!\d)", r"\1\2", t)

    def g(m):
        n = int(m.group(0))
        if n < 100:
            return m.group(0)
        return nw(n, lang="de", to="year") if 1100 <= n <= 1999 else nw(n, lang="de")
    return re.sub(r"(?<![\d,.:])\d+(?![\d:]|,\d|\.(?=\s[a-zäöüA-ZÄÖÜ]))", g, t)


def en_palabras(t, lang):
    if not re.search(r"\d|Χ\.", t):
        return t
    return griego(t) if lang == "el" else aleman(t) if lang == "de" else t


if __name__ == "__main__":
    for a, b in (("Το 1943 ήταν 268.", "Το χίλια εννιακόσια σαράντα τρία ήταν διακόσια εξήντα οκτώ."), ("στις 3 Μαΐου", "στις τρεις Μαΐου"), ("στις 14:30", "στις δεκατέσσερις και τριάντα"),
                 ("το 5ο βιβλίο", "το πέμπτο βιβλίο"), ("της 24ης Ιουλίου", "της εικοστής τετάρτης Ιουλίου"), ("του 5ου αιώνα", "του πέμπτου αιώνα"), ("12,5%", "δώδεκα κόμμα πέντε τοις εκατό"),
                 ("το 416 π.Χ.", "το τετρακόσια δεκαέξι προ Χριστού"), ("33.333 στίχους", "τριάντα τρεις χιλιάδες τριακόσια τριάντα τρία στίχους"), ("Στις 15 Ιουλίου", "Στις δεκαπέντε Ιουλίου"), ("τον 19ο αιώνα", "τον δέκατο ένατο αιώνα")):
        assert griego(a) == b, (a, griego(a), b)
    assert aleman("Im Jahr 1943 waren es 268, am 3. Mai.") == "Im Jahr neunzehnhundertdreiundvierzig waren es zweihundertachtundsechzig, am 3. Mai.", aleman("Im Jahr 1943 waren es 268, am 3. Mai.")
    print("✓ cifras")
