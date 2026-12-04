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

Lo común con el alemán (los controles, la salida) está en
tools/lib/lecturas.py; acá, lo propio del griego.  Un lecturas_t*.py puede
traer además NOMBRES = "…" (nombres propios que no se glosan).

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
     python3 tools/el/build_lecturas.py --check --max 6   (otro tope de palabras sin glosa)
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import curso  # noqa: E402
sys.path.insert(0, os.path.join(ROOT, "tools", "lib"))
import lecturas  # noqa: E402

VF_OPTIONS = ["σωστό", "λάθος", "δεν αναφέρεται"]
# (first week, last week, fewest words, most words)
LARGO = [(3, 13, 50, 120), (14, 26, 100, 200), (27, 39, 180, 320), (40, 52, 280, 480)]
MAX_SIN_GLOSA = 3

# The letters of a word, as docs/lang/el/letture_data.js gives them to
# docs/js/letture.js (keep the two in step).
LETTER = "a-zà-öø-ÿͰ-ͷͻ-ͽͿΆΈ-Ͽἀ-῿"


def fold(w):
    """ς = σ: the same letter when a word is looked up (LETTURE_DATA.fold)."""
    return w.replace("ς", "σ")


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

CFG = lecturas.Config(code="el", name="griego", here=HERE, curso=curso, vf_options=VF_OPTIONS, largo=LARGO,
                      letter=LETTER, head=HEAD, fold=fold, max_sin_glosa=MAX_SIN_GLOSA,
                      statement=re.compile("[Ͱ-Ͽἀ-῿]"), statement_msg="la afirmación va en griego")

if __name__ == "__main__":
    lecturas.main(CFG)
