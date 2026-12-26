# -*- coding: utf-8 -*-
"""Los audios grabados con Piper (TTS neuronal, corre local): la radio, el
tramo, los diálogos del examen, las escenas de trabajo y los ejercicios de
escuchar y de dictado del curso, para que no dependan de la voz del teléfono.
En alemán y en griego (TODO_EL_CURSO), además, todo lo que la app lee del curso: las
respuestas, los ejemplos de la lección y las palabras (tools/audio/textos.js).

    python3 -m venv /tmp/piper && /tmp/piper/bin/pip install piper-tts kokoro-onnx supertonic num2words numpy pyworld "setuptools<80"
    /tmp/piper/bin/python tools/audio/grabar.py [it pt de el] [--solo-listar] [--manifiesto] [--preguntas] [--voz=kokoro/im_nicola]

Las preguntas suenan a pregunta por tools/audio/melodia.py (--preguntas:
vuelve a grabar las que ya estaban; --voz=…: las de esa voz, si cambió).  En italiano y portugués, donde el
teléfono suele traer buena voz, del curso solo se graban las preguntas: es lo
que el teléfono dice sin entonación.

Las voces se bajan solas a PIPER_VOICES (por defecto ~/.cache/piper-voices)
desde huggingface.co/rhasspy/piper-voices.  Necesita ffmpeg.

Cada audio es docs/lang/<código>/audio/piper/<clave>.mp3 (MP3 mono de 32
kbps): la clave sale del texto y de la voz (Voces.key de docs/js/voces.js,
la misma cuenta).  Un hablante de un diálogo tiene su lugar: su género y su
orden entre los de ese género («f1», «f2», «m1»…: Voces.slots, con el
«sexes» de los datos); una frase suelta, ninguno («»).  El manifiesto
docs/lang/<código>/audio_data.js (window.AUDIO_DATA) dice qué claves hay; la
app (speak en app.js) toca el archivo si está y si no usa la voz del
teléfono.  Por eso, si cambia un texto, la app sigue andando: ese turno
vuelve a la voz del teléfono hasta que se corra este script de nuevo.

Solo se generan los audios que faltan; los que ya no corresponden a ningún
texto se borran.  Ni el build ni el CI lo corren (no tienen Piper):
tools/lib/test_audio.js controla que el manifiesto y los archivos coincidan
y avisa cuántos textos esperan su audio.
"""
import hashlib
import json
import multiprocessing
import os
import subprocess
import sys
import tempfile
import unicodedata
import urllib.request
import wave

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DOCS = os.path.join(ROOT, "docs")
HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main/"
KOKORO = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
CACHE = os.environ.get("PIPER_VOICES", os.path.expanduser("~/.cache/piper-voices"))

# Las voces por idioma y lugar: (modelo, altura).  «kokoro/…» es Kokoro-82M:
# «supertonic/…» es Supertonic 3 (5.0): cinco hombres y cinco mujeres que hablan
# los cuatro idiomas; es lo más parecido a gente distinta sin grabar a nadie.
# Medido con un reconocedor de voz sobre párrafos enteros: de 4 a 6 % de palabras
# mal en alemán, contando los errores del propio reconocedor.
# Kokoro: las de hombre en italiano y todas en portugués de Brasil, donde Piper tenía
# una muy pobre o ninguna.  Medido con un reconocedor de voz sobre las
# mismas frases: Riccardo 37 de 43 palabras y Nicola 43; una voz de hombre
# aguda 37 de 44 y Dora 44.  Y las preguntas en portugués oídas como pregunta:
# Faber 4 de 8, Cadu 3, Jeff 5, Alex 7 y Dora 7.  Las licencias (para los créditos) van en CREDITS.
VOICES = {
    "it": {"": ("it_IT-paola-medium", 1.0), "lec": ("kokoro/if_sara", 1.0),
           "f1": ("it_IT-paola-medium", 1.0), "f2": ("it_IT-serena-medium", 1.0), "f3": ("it_IT-paola-medium", 1.1),
           "m1": ("kokoro/im_nicola", 1.0), "m2": ("supertonic/M3", 1.0), "m3": ("supertonic/M4", 1.0)},
    "pt": {"": ("kokoro/pm_alex", 1.0), "lec": ("kokoro/pm_alex", 1.0),
           "m1": ("kokoro/pm_alex", 1.0), "m2": ("supertonic/M3", 1.0), "m3": ("supertonic/M4", 1.0),
           "f1": ("kokoro/pf_dora", 1.0), "f2": ("supertonic/F1", 1.0), "f3": ("supertonic/F3", 1.0)},
    "de": {"": ("de_DE-thorsten-medium", 1.0),
           "leca": ("supertonic/F1", 1.0), "lecb": ("de_DE-thorsten-medium", 1.0),
           "m1": ("de_DE-thorsten-medium", 1.0), "m2": ("supertonic/M1", 1.0), "m3": ("supertonic/M3", 1.0),
           "f1": ("supertonic/F1", 1.0), "f2": ("supertonic/F3", 1.0), "f3": ("supertonic/F2", 1.0)},
    # Piper tiene una sola voz griega (de mujer): hasta la 5.0 los hombres eran ella, más grave.
    "el": {"": ("el_GR-rapunzelina-medium", 1.0),
           "leca": ("supertonic/F1", 1.0), "lecb": ("supertonic/M1", 1.0),
           "f1": ("el_GR-rapunzelina-medium", 1.0), "f2": ("supertonic/F3", 1.0), "f3": ("supertonic/F2", 1.0),
           "m1": ("supertonic/M1", 1.0), "m2": ("supertonic/M3", 1.0), "m3": ("supertonic/M4", 1.0)},
}
# Los idiomas en los que se graba todo lo que la app lee del curso, no solo
# la escucha: los que el teléfono no suele tener instalados.
TODO_EL_CURSO = ("it", "pt", "de", "el")

CREDITS = {
    "it_IT-paola-medium": "Paola (Piper, datos CC0)",
    "it_IT-serena-medium": "Serena (Piper, datos CC BY 4.0, committa/serena-synthetic-it)",
    "kokoro/im_nicola": "Nicola (Kokoro-82M, Apache 2.0)",
    "kokoro/if_sara": "Sara (Kokoro-82M, Apache 2.0)",
    "kokoro/pf_dora": "Dora (Kokoro-82M, Apache 2.0)",
    "kokoro/pm_alex": "Alex (Kokoro-82M, Apache 2.0)",
    "pt_BR-faber-medium": "Faber (Piper, CC0)",
    "pt_BR-cadu-medium": "Cadu (Piper, CC0)",
    "pt_BR-jeff-medium": "Jeff (Piper, CC0)",
    "de_DE-thorsten-medium": "Thorsten (Piper, Thorsten-Voice, CC0)",
    "de_DE-kerstin-low": "Kerstin (Piper, CC0)",
    "el_GR-rapunzelina-medium": "Rapunzelina (Piper, datos CC0)",
    **{"supertonic/" + v: v + " (Supertonic 3, Supertone, OpenRAIL-M)" for v in ("F1", "F2", "F3", "M1", "M3", "M4")},
}


# --------------------------------------------------------------- la clave
def norm(text):
    s = str(text if text is not None else "")
    while "_" in s:
        s = s.replace("_", " ")
    s = unicodedata.normalize("NFC", s)
    return " ".join(s.split())


def _fnv(s, h):
    for u in _utf16(s):
        h ^= u
        h = (h * 16777619) & 0xFFFFFFFF
    return "%08x" % h


def _utf16(s):
    b = s.encode("utf-16-le")
    return [b[i] | (b[i + 1] << 8) for i in range(0, len(b), 2)]


def key(text, slot=""):
    s = (slot or "") + "|" + norm(text)
    return _fnv(s, 2166136261) + _fnv(s, 3735928559)


def slots(sexes, n):
    seen, out = {"f": 0, "m": 0}, []
    sexes = sexes or []
    for k in range(max(n, len(sexes))):
        s = sexes[k] if k < len(sexes) and sexes[k] in ("f", "m") else ("f" if k % 2 else "m")
        seen[s] += 1
        out.append(s + str(seen[s]))
    return out


# ---------------------------------------------------------- qué se graba
def _who(letter):
    c = ord(str(letter or "A")[0]) - 65
    return c if 0 <= c < 26 else 0


def _dialog(jobs, turns, sexes):
    n = max([_who(t[0]) for t in turns] + [0]) + 1
    sl = slots(sexes, n)
    for t in turns:
        jobs.append((sl[_who(t[0])], t[1]))


def _mono(jobs, text, voice):
    slot = "f1" if voice == 1 else "m1"
    for p in (text if isinstance(text, list) else str(text or "").split("\n")):
        if str(p).strip():
            jobs.append((slot, p))


def _js(path, expr):
    """Un dato de un .js de docs/lang (window.X) como JSON, con node."""
    code = ("global.window={};global.self=window;require(%s);process.stdout.write(JSON.stringify(%s)||'null')"
            % (json.dumps(path), expr))
    out = subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def _walk_dialogs(jobs, o):
    """Los diálogos (turns + sexes) y los monólogos (voice + text) de un dato."""
    if isinstance(o, list):
        for x in o:
            _walk_dialogs(jobs, x)
    elif isinstance(o, dict):
        if isinstance(o.get("turns"), list) and o["turns"] and isinstance(o["turns"][0], list):
            _dialog(jobs, o["turns"], o.get("sexes"))
        elif o.get("voice") in (0, 1) and o.get("text"):
            _mono(jobs, o["text"], o["voice"])
        for k, v in o.items():
            if k not in ("turns", "text"):
                _walk_dialogs(jobs, v)


def collect(lang):
    jobs = []
    for sub in ("radio", "tramo"):
        d = os.path.join(ROOT, "tools", lang, sub)
        if os.path.isdir(d):
            for fn in sorted(os.listdir(d)):
                if fn.startswith("w") and fn.endswith(".json"):
                    _walk_dialogs(jobs, json.load(open(os.path.join(d, fn), encoding="utf-8")))
    es = os.path.join(DOCS, "lang", lang, "esame_data.js")
    if os.path.exists(es):
        _walk_dialogs(jobs, _js(es, "window.EsameData"))
    tr = os.path.join(DOCS, "lang", lang, "trabajo_data.js")
    if os.path.exists(tr):
        t = _js(tr, "window.TRABAJO_DATA")
        sx = t.get("sexes") or {}
        for s in t.get("SCENES", []):
            seen = []
            for d in s.get("dialogo", []):
                if d[0] not in seen:
                    seen.append(d[0])
            sl = slots([sx.get(n) for n in seen], len(seen))
            for d in s.get("dialogo", []):
                jobs.append((sl[seen.index(d[0])], d[1]))
    course = json.load(open(os.path.join(DOCS, "lang", lang, "data", "course.json"), encoding="utf-8"))
    for it in course.get("items", []):
        if it.get("type") == "listen" and not it.get("parts"):
            jobs.append(("", it.get("stem")))
        elif it.get("type") == "dictation":
            jobs.append(("", it.get("answer")))
    # las lecturas y las historias por entregas, en los cuatro idiomas, por
    # párrafos (el karaoke, «Escucharlo» y «Para escuchar» van así).  «lec» es
    # solo quién las lee: en la app son una frase suelta (clave sin lugar)
    out = subprocess.run(["node", os.path.join(ROOT, "tools", "audio", "textos.js"), lang, "--lecturas"],
                         capture_output=True, text=True, check=True).stdout
    for t, quien in json.loads(out):         # quien: «a» o «b», un lector por texto
        jobs.append(("lec" + quien if "lec" + quien in VOICES[lang] else "lec", t))
    # El alemán: el teléfono casi nunca trae voz alemana, así que se graba
    # todo lo que la app lee del curso (tools/audio/textos.js).
    if lang in TODO_EL_CURSO:
        out = subprocess.run(["node", os.path.join(ROOT, "tools", "audio", "textos.js"), lang],
                             capture_output=True, text=True, check=True).stdout
        for t in json.loads(out):
            jobs.append(("", t))
    else:
        out = subprocess.run(["node", os.path.join(ROOT, "tools", "audio", "textos.js"), lang],
                             capture_output=True, text=True, check=True).stdout
        for t in json.loads(out):
            if "?" in t:
                jobs.append(("", t))
    out, seen = [], set()
    for slot, text in jobs:
        t = norm(text)
        k = key(t, "" if slot.startswith("lec") else slot)
        if t and k not in seen:
            seen.add(k)
            out.append((k, slot, t))
    return out


# ---------------------------------------------------------------- Piper
_loaded = {}


class Kokoro:
    """A voice of Kokoro-82M (Apache 2.0) with the two methods of Piper that
    melodia.py uses.  It says a sentence always the same way, and never lifts a
    yes/no question by itself: one version is enough, and the ending is
    corrected.  If that is not enough, the next ones change the pace a little."""
    tries = 1
    PACE = (1.0, 0.95, 1.05, 0.92, 1.02, 0.97)
    model = None

    def __init__(self, name):
        from kokoro_onnx import Kokoro as K
        paths = [fetch(KOKORO + f, f) for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin")]
        if Kokoro.model is None:
            Kokoro.model = K(*paths)
        self.id, self.n, self.last = name, 0, None
        self.lang = {"i": "it", "p": "pt-br"}[name[0]]

    def phonemize(self, text):
        return [list(Kokoro.model.tokenizer.phonemize(text, self.lang))]

    def samples(self, text):
        import numpy as np
        self.n = self.n + 1 if text == self.last else 0
        self.last = text
        x, sr = Kokoro.model.create(text, voice=self.id, speed=self.PACE[self.n % len(self.PACE)], lang=self.lang)
        return np.asarray(x, dtype=np.float64), sr


class Supertonic:
    """Supertonic 3 (ONNX, corre local): diez voces en los cuatro idiomas."""
    tries = 2
    PACE = (1.0, 0.97, 1.03, 0.95)
    model = None

    def __init__(self, name):
        from supertonic import TTS
        if Supertonic.model is None:
            Supertonic.model = TTS(intra_op_num_threads=1)
        self.st, self.n, self.last, self.lang = Supertonic.model.get_voice_style(name), 0, None, "it"

    def phonemize(self, text):
        return [[c for c in text if c.isalpha()]]

    def samples(self, text):
        import numpy as np
        self.n = self.n + 1 if text == self.last else 0
        self.last = text
        from cifras import en_palabras
        text = en_palabras(text, self.lang).translate(str.maketrans("„“”‚‘‹›", '"""\'\'\'\''))
        x, _ = Supertonic.model.synthesize(text, voice_style=self.st, total_steps=8, speed=self.PACE[self.n % 4], lang=self.lang)
        return np.asarray(x, dtype=np.float64).squeeze(), 44100


def fetch(url, name):
    p = os.path.join(CACHE, name)
    if not os.path.exists(p):
        os.makedirs(CACHE, exist_ok=True)
        print("bajando", url)
        urllib.request.urlretrieve(url, p + ".part")
        os.replace(p + ".part", p)
    return p


def voice(name):
    if name not in _loaded and name.startswith("kokoro/"):
        _loaded[name] = Kokoro(name.split("/")[1])
    if name not in _loaded and name.startswith("supertonic/"):
        _loaded[name] = Supertonic(name.split("/")[1])
    if name not in _loaded:
        from piper import PiperVoice
        os.makedirs(CACHE, exist_ok=True)
        lang, rest = name.split("-", 1)
        spk, q = rest.rsplit("-", 1)
        for ext in (".onnx", ".onnx.json"):
            p = os.path.join(CACHE, name + ext)
            if not os.path.exists(p):
                url = HF + "%s/%s/%s/%s/%s%s" % (lang.split("_")[0], lang, spk, q, name, ext)
                print("bajando", url)
                urllib.request.urlretrieve(url, p)
        _loaded[name] = PiperVoice.load(os.path.join(CACHE, name + ".onnx"))
    return _loaded[name]


def render(slot_voice, text, out, lang="it", rate="32k"):
    name, pitch = slot_voice
    v = voice(name)
    if isinstance(v, Supertonic):
        v.lang = lang
    import numpy as np
    import melodia
    x, sr, did = melodia.say(v, text, lang)
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        with wave.open(tmp.name, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr)
            w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
        af = "apad=pad_dur=0.25"
        if pitch != 1.0:
            af = "asetrate=%d,aresample=%d,atempo=%.4f,%s" % (int(sr * pitch), sr, 1 / pitch, af)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-af", af,
                        "-ac", "1", "-ar", "22050", "-b:a", rate, out + ".tmp.mp3"], check=True)
    os.replace(out + ".tmp.mp3", out)          # never half a file, even if it is stopped
    return did


def _one_core(counter):
    """Each worker on its own core: more audios a minute than one with all."""
    with counter.get_lock():
        k = counter.value
        counter.value += 1
    if hasattr(os, "sched_setaffinity"):
        cores = sorted(os.sched_getaffinity(0))
        os.sched_setaffinity(0, {cores[k % len(cores)]})


def _job(a):
    return render(*a)


def rev(path):
    """The version of a recording: it goes in its address (?v=…), so a phone that
    keeps the old one asks for the new one when it is recorded again."""
    return hashlib.md5(open(path, "rb").read()).hexdigest()[:4]


def manifest(lang, keys, used):
    path = os.path.join(DOCS, "lang", lang, "audio_data.js")
    keys = sorted(keys)
    lines = [
        "/*",
        " * Los audios grabados con Piper (TTS neuronal): " + str(len(keys)) + " archivos en",
        " * audio/piper/<clave>.mp3.  Lo escribe tools/audio/grabar.py; no editar a mano.",
        " * app.js (speak) toca el archivo de la clave (Voces.key) si está, y si no",
        " * usa la voz del teléfono.  rev: la versión de cada archivo (cuatro letras",
        " * por clave, en el orden de have): si se regraba, el teléfono baja el nuevo.",
        " * credits: las voces, para el perfil.",
        " */",
        "window.AUDIO_DATA = {",
        '  dir: "audio/piper/",',
        "  credits: " + json.dumps([CREDITS[v] for v in sorted(used)], ensure_ascii=False) + ",",
        '  have: "' + " ".join(keys) + '",',
        '  rev: "' + "".join(rev(os.path.join(DOCS, "lang", lang, "audio", "piper", k + ".mp3")) for k in keys) + '"',
        "};",
        "",
    ]
    open(path, "w", encoding="utf-8").write("\n".join(lines))


def main(args):
    args_ = args
    langs = [a for a in args if a in VOICES] or list(VOICES)
    only_list = "--solo-listar" in args
    for lang in langs:
        jobs = collect(lang)
        d = os.path.join(DOCS, "lang", lang, "audio", "piper")
        os.makedirs(d, exist_ok=True)
        have = {f[:-4] for f in os.listdir(d) if f.endswith(".mp3")}
        if "--preguntas" in args_:
            import melodia
            again = {k for k, _, x in jobs if "total" in [melodia.kind(p, lang) for p in melodia.split(x, lang)]}
            have -= again
        for m in [a[6:] for a in args_ if a.startswith("--voz=")]:     # a voice that changed
            # --hechos=<segundos unix>: los grabados después de esa hora ya son de la voz nueva (para retomar)
            t0 = max([float(a[9:]) for a in args_ if a.startswith("--hechos=")] or [0])
            have -= {k for k, s, _ in jobs if VOICES[lang][s if s in VOICES[lang] else ""][0] == m
                     and not (t0 and k in have and os.path.getmtime(os.path.join(d, k + ".mp3")) > t0)}
        todo = [j for j in jobs if j[0] not in have]
        print("%s: %d textos, %d ya grabados, %d por grabar" % (lang, len(jobs), len(jobs) - len(todo), len(todo)))
        if only_list:
            continue
        if "--manifiesto" in args_:            # only the manifest, from the files there are
            manifest(lang, have & {j[0] for j in jobs}, {VOICES[lang][s if s in VOICES[lang] else ""][0] for _, s, _ in jobs})
            continue
        args = [(VOICES[lang][slot if slot in VOICES[lang] else ""], text, os.path.join(d, k + ".mp3"), lang, "24k" if slot.startswith("lec") else "32k") for k, slot, text in todo]
        for n in {a[0][0] for a in args}:
            voice(n)                             # downloaded once, before the workers start
        _loaded.clear()
        done = {}
        with multiprocessing.get_context("spawn").Pool(os.cpu_count() or 2, _one_core, (multiprocessing.get_context("spawn").Value("i", 0),)) as pool:
            for i, did in enumerate(pool.imap_unordered(_job, args, chunksize=4)):
                done[did] = done.get(did, 0) + 1
                if (i + 1) % 100 == 0:
                    print("  %s: %d / %d %s" % (lang, i + 1, len(todo), done), flush=True)
        keep = {j[0] for j in jobs}
        for k in {f[:-4] for f in os.listdir(d) if f.endswith(".mp3")} - keep:
            os.remove(os.path.join(d, k + ".mp3"))
        used = {VOICES[lang][s if s in VOICES[lang] else ""][0] for _, s, _ in jobs}
        manifest(lang, keep, used)


if __name__ == "__main__":
    main(sys.argv[1:])
