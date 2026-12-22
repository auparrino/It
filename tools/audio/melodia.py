# -*- coding: utf-8 -*-
"""Que una pregunta suene a pregunta (lo usa tools/audio/grabar.py).

Las voces de Piper leen «Hai fame?» y «Hai fame.» casi con la misma melodía:
en italiano, en portugués y en griego, donde esa melodía es lo único que
distingue la pregunta de la afirmación, no se entiende qué es (lo notó el
alumno; medido: solo una de diez voces subía siempre).

Para cada oración:
  1. se decide qué es: «total» (se contesta con sí o no), «parcial» (con
     quién, qué, dónde…), «alterna» (té o café) o afirmación;
  2. se generan varias versiones (Piper varía de una a otra) y se elige la
     que termina como tiene que terminar;
  3. si ninguna llega, se corrige la melodía del final, y solo del final, de
     la mejor (WORLD, con pyworld).

El final de una pregunta total, por lengua:
  «sube»     italiano y alemán: el tono sube hasta el final;
  «sube-cae» griego: sube en la última sílaba acentuada y después cae
             (Arvaniti, Ladd y Mennen 2006), pero no hasta abajo;
  «sube-queda» portugués de Brasil: sube en la última sílaba acentuada
             (Moraes 2006) y se queda arriba.  Lo más común es que después
             caiga; con la caída el alumno no distinguía la pregunta (3.36),
             y entender qué es va primero.
Las parciales y las alternas quedan como salen: la palabra que pregunta ya
dice qué son, y en estas lenguas suelen terminar bajando.

Necesita numpy y pyworld.  Sin ellos, grabar.py graba como antes.
"""
import re
import tempfile
import wave

import numpy as np
import pyworld as pw

STRETCH = 1.25
FINAL = {"it": "sube", "de": "sube", "pt": "sube-queda", "el": "sube-cae"}
MARK = {"it": "?", "de": "?", "pt": "?", "el": ";"}
W = {
    "it": r"chi|che|cosa|cos'|come|com'|dove|dov'|quando|quand'|quant[oaie]|quant'|quali?|qual|perché|perchè|come mai",
    "pt": r"quem|que|quê|como|onde|aonde|quando|quant[oa]s?|qual|quais|por que|por quê|cadê|o que|o quê",
    "de": r"wer|wen|wem|wessen|was|wie|wo|woher|wohin|wann|warum|wieso|weshalb|welch\w*|wo(?:r?)(?:auf|an|aus|für|mit|über|von|zu|durch|gegen|bei|in|um|nach|vor)",
    "el": r"ποι\w+|τι|πού|πώς|πότε|γιατί|πόσ\w+",
}
# what may come before the question word: a preposition, a connector
PRE = {
    "it": r"(?:e|ma|allora|scusi|scusa|di|a|ad|da|in|con|su|per|tra|fra|del|al|dal|nel|sul|dalle|alle|a che|tu|lei|voi|loro|io|noi)",
    "pt": r"(?:e|mas|então|de|a|em|com|para|pra|por|até|desde|no|na|do|da|sobre|você|vocês)",
    "de": r"(?:und|aber|also|mit|von|aus|zu|bei|für|an|auf|in|um|seit|bis|nach|ab|über|gegen|durch|ohne|denn|entschuldigung)",
    "el": r"(?:και|κι|αλλά|από|με|για|σε|μέχρι|ως|εσύ|εσείς|συγγνώμη)",
}
OR = {"it": r"\bo\b|\boppure\b", "pt": r"\bou\b", "de": r"\boder\b(?!\s*\?)", "el": r"\bή\b"}


def kind(sentence, lang):
    """«total», «parcial», «alterna» or «afirma» (anything that is not a question)."""
    s = sentence.strip()
    if not re.search(re.escape(MARK[lang]) + r"[»\"”')\s]*$", s):
        return "afirma"
    low = re.sub(r"^[^\w]+", "", s.lower())
    clauses = [c.strip() for c in low.split(",")]
    head = clauses[0]
    if len(clauses) > 1 and len(head.split()) <= 2:       # «Tu, cosa cerchi?», «Scusi, dov'è…?»
        head = clauses[1]
    if re.match(r"(?:%s[\s,]+){0,2}(?:%s)(?:\b|(?<='))" % (PRE[lang], W[lang]), head):
        return "parcial"
    if re.search(r"(?:^|\s)(?:%s)\W*$" % W[lang], low):    # «Você vai votar em quem?»
        return "parcial"
    if re.search(OR[lang], low):
        return "alterna"
    return "total"


def split(text, lang):
    """The sentences, only when there is a question among them."""
    parts = re.split(r"(?<=[.!?…%s])\s+(?=[^\s])" % ("" if lang != "el" else ";·"), text.strip())
    return [p for p in parts if re.search(r"\w", p)]


def after_stress(voice, sentence):
    """Syllables after the last stressed one (0, 1, 2)."""
    ph = [p for s in voice.phonemize(sentence) for p in s]
    k = max([i for i, p in enumerate(ph) if p == "ˈ"] or [-1])
    if k < 0:
        return 1
    n, prev = 0, False
    for p in ph[k:]:
        v = p in "aeiouyɐɑɒæɛɜəɪɔʊʌøœɨʉɤɯ"
        n += v and not prev
        prev = v
    return min(max(n - 1, 0), 2)


def f0_of(x, sr, fast=False):
    if fast:                                      # enough to choose among versions
        return pw.dio(x, sr, f0_floor=65, f0_ceil=480)
    f, t = pw.harvest(x, sr, f0_floor=65, f0_ceil=480)
    return f, t


def shape(x, sr, fast=False):
    """How it ends, in semitones over the median: the last pitch, the peak
    of the last 450 ms and of the last 200."""
    f, t = f0_of(x, sr, fast)
    v = np.where(f > 0)[0]
    if len(v) < 15:
        return None
    med = np.median(f[v])
    st = 12 * np.log2(f[v] / med)
    end = t[v[-1]]
    tail, last = st[t[v] > end - 0.45], st[t[v] > end - 0.2]
    # the peak that counts is not a stray frame
    pk = lambda a: float(np.percentile(a, 90)) if len(a) else 0.0
    return {"end": float(np.median(st[-5:])), "p45": pk(tail), "p20": pk(last), "med": med, "tend": end}


def miss(h, final, k=1):
    """How far it is from the ending it should have (0: right)."""
    if h is None:
        return 99.0
    # The bar is high on purpose: with a rise of 4 or 5 semitones the ear of
    # the learner did not tell a question from a statement (3.35).
    if final != "baja" and max(h["end"], h["p45"]) > 15:
        return 20.0                                 # a croak or an octave off, not a rise
    if final == "sube":
        return max(0, 8.5 - h["p20"]) + max(0, 7.0 - h["end"])
    if final == "sube-queda":
        return max(0, 8.5 - h["p45"]) + max(0, 8.0 - h["p20"]) + max(0, 7.0 - h["end"])
    if final == "sube-cae":
        # up high, and a fall that does not go all the way down: if it ends as
        # low as a statement, a Spanish ear hears a statement
        return max(0, 8.5 - h["p45"]) + max(0, 1.0 - h["end"]) + (0 if k == 0 else max(0, 2.0 - (h["p45"] - h["end"])))
    return max(0, h["p20"] - 2.5) + max(0, h["end"] - 0.5)        # a statement does not end high


def bend(x, sr, final, k):
    """The same recording with the ending corrected; before it, untouched."""
    f, t = f0_of(x, sr)
    v = np.where(f > 0)[0]
    if len(v) < 15:
        return x
    med, end = np.median(f[v]), t[v[-1]]
    syl = float(np.clip((end - t[v[0]]) / 9.0, 0.13, 0.2))
    if final == "sube":
        a = end - 0.42
        pts = [(a, None), (a + 0.1, -3.0), (a + 0.16, -3.0), (end - 0.06, 10.0), (end + 0.2, 11.0)]
    elif final in ("sube-cae", "sube-queda"):
        if final == "sube-queda" and k:
            p = end - (k + 0.4) * syl * 1.15
            a = p - 0.26
            pts = [(a, -3.0), (p - 0.14, -3.0), (p, 9.0), (end - 0.02, 11.0), (end + 0.3, 11.0)]
        elif k == 0:
            # it ends on the stressed syllable (português): there is no room to fall
            p = end - 0.07
            a = p - 0.32
            pts = [(a, -3.0), (p - 0.18, -3.0), (p, 11.0), (end + 0.2, 9.0)]
        else:
            p = end - (k + 0.4) * syl * 1.15
            a = p - 0.26
            pts = [(a, -3.0), (p - 0.14, -3.0), (p - 0.03, 11.0), (p + 0.07, 11.0), (max(end - 0.02, p + 0.12), 3.0), (end + 0.3, 2.0)]
    else:
        a = end - 0.45
        pts = [(a, None), (end - 0.05, -3.5), (end + 0.2, -4.0)]
    i0 = int(np.searchsorted(t, max(a, 0)))
    near = v[np.argmin(np.abs(v - i0))]
    start = 12 * np.log2(f[near] / med)
    xs = [p[0] for p in pts]
    ys = [start if p[1] is None else p[1] for p in pts]
    g = f.copy()
    for i in range(i0, len(f)):
        if f[i] > 0:
            old, u = 12 * np.log2(f[i] / med), np.interp(t[i], xs, ys)
            b = min(1.0, (t[i] - t[i0]) / 0.08)                    # comes in little by little
            g[i] = med * 2 ** ((old * (1 - b) + u * b) / 12)
    if final in ("sube-cae", "sube-queda"):
        # before the jump the tone stays low and flat (L* and its plateau):
        # that is what makes the last rise stand out
        a0 = t[v[0]] + 0.3 * (end - t[v[0]])
        for i in range(len(f)):
            if f[i] > 0 and t[i] < t[i0]:
                old = 12 * np.log2(f[i] / med)
                b = float(np.clip((t[i] - a0) / 0.15, 0, 1))
                g[i] = med * 2 ** ((old * (1 - b) + (old * 0.35 - 3.0) * b) / 12)
        a = 0.0
    sp = pw.cheaptrick(x, f, t, sr)
    ap = pw.d4c(x, f, t, sr)
    if final != "baja":
        # the end of a question, a little longer: a jump this big in a tenth of
        # a second is not heard as a rise
        j = np.concatenate([np.arange(i0), np.arange(i0, len(f) - 1, 1 / STRETCH)])
        lo = j.astype(int)
        w = (j - lo)[:, None]
        hi = np.minimum(lo + 1, len(f) - 1)
        g = np.where((g[lo] > 0) & (g[hi] > 0), g[lo] * (1 - w[:, 0]) + g[hi] * w[:, 0], g[lo])
        sp, ap = [np.ascontiguousarray(m[lo] * (1 - w) + m[hi] * w) for m in (sp, ap)]
        x = np.concatenate([x, np.zeros(int(len(g) * 0.005 * sr) - len(x))]) if int(len(g) * 0.005 * sr) > len(x) else x
    y = pw.synthesize(g, sp, ap, sr)[:len(x)]
    if len(y) < len(x):
        y = np.concatenate([y, np.zeros(len(x) - len(y))])
    if final in ("sube-cae", "sube-queda"):
        return y                                                    # the whole sentence was drawn again
    c, n = int(max(a, 0) * sr), int(0.03 * sr)                      # 30 ms from one to the other
    ramp = np.clip((np.arange(len(x)) - c) / float(n), 0, 1)
    return x * (1 - ramp) + y * ramp


def piper(voice, text):
    if hasattr(voice, "samples"):              # Kokoro (grabar.py)
        return voice.samples(text)
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        with wave.open(f.name, "wb") as w:
            voice.synthesize_wav(text, w)
        with wave.open(f.name) as w:
            x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
            return x, w.getframerate()


def say(voice, text, lang):
    """→ (samples, rate, what was done)."""
    parts = split(text, lang)
    kinds = [kind(p, lang) for p in parts]
    if "total" not in kinds:
        # statements: only a second chance for one that ends like a question
        best = None
        for _ in range(min(4, getattr(voice, "tries", 4))):
            x, sr = piper(voice, text)
            m = miss(shape(x, sr, True), "baja") if kinds and kinds[-1] == "afirma" else 0
            if m <= 0.5 and kinds and kinds[-1] == "afirma":
                m = miss(shape(x, sr), "baja")
            if best is None or m < best[0]:
                best = (m, x, sr)
            if best[0] <= 0.5:
                break
        if best[0] > 0.5:
            z = bend(best[1], best[2], "baja", 1)
            if miss(shape(z, best[2]), "baja") < best[0]:
                return z, best[2], "bajada"
        return best[1], best[2], "igual"
    out, sr, did = [], 22050, []
    for p, kd in zip(parts, kinds):
        final = FINAL[lang] if kd == "total" else None
        k = after_stress(voice, p) if final else 1
        tries = []
        for _ in range(getattr(voice, "tries", 6) if final else 1):
            x, sr = piper(voice, p)
            m = miss(shape(x, sr, True), final, k) if final else 0
            if final and m <= 0.8:
                m = miss(shape(x, sr), final, k)       # the quick look can be an octave off: confirmed
            tries.append((m, len(tries), x))
            if m <= 0.8:
                break
        tries.sort()
        m, _, x = tries[0]
        if final and m > 0.8:
            # corrected, and measured again: the best of the three nearest ones
            fixed = None
            for turn in range(3):
                for _, _, y in tries[:3]:
                    z = bend(y, sr, final, k)
                    mz = miss(shape(z, sr), final, k)
                    if fixed is None or mz < fixed[0]:
                        fixed = (mz, z)
                    if mz <= 1:
                        break
                if fixed[0] <= 2:
                    break
                tries = [(0, i, piper(voice, p)[0]) for i in range(3)]          # another three to correct
            x = fixed[1]
            did.append("corregida" if fixed[0] <= 2 else "dudosa")
        elif final:
            did.append("elegida")
        if out:
            out.append(np.zeros(int(0.28 * sr)))
        out.append(x)
    return np.concatenate(out), sr, ",".join(did)
