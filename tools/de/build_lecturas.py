# -*- coding: utf-8 -*-
"""Arma docs/lang/de/letture_settimana.js (las lecturas de cada semana del
alemán, la serie «Lesen») y las controla.

Fuentes, en este orden dentro de cada semana:
  · tools/de/lecturas_t*.py (uno por temporada; puede no haber ninguno):
    LECTURAS = {semana: [lectura, …]} y, opcional,
    NOMBRES = "Kant Königsberg Berlin …" (nombres propios que no se glosan:
    en alemán todo sustantivo lleva mayúscula, así que un nombre no se
    reconoce solo)
  · el «lecturas» opcional de cada semana (tools/de/semanas/sNN.py:
    WEEK["lecturas"] = [lectura, …])

Cada lectura es un dict:
  emoji, title, tema ("historia" | "filosofía" | "política" | "vida"),
  grammar (qué gramática usa, en castellano),
  text (párrafos separados por una línea en blanco),
  gloss {forma exacta del texto, en minúsculas: significado en castellano},
  questions: 3 × [pregunta, [opciones], respuesta],
  vf: 3 × [afirmación en alemán, "richtig" | "falsch" | "steht nicht im Text"],
  hunt: {"label": consigna, "targets": [formas exactas, en minúsculas]}

La salida tiene la forma de docs/lang/pt/letture_settimana.js
(window.LettureSettimana = {TESTI, VF_OPTIONS}); la lee el núcleo
(docs/js/letture.js) con la configuración de docs/lang/de/letture_data.js.
ids: "w-NN" la primera lectura de la semana NN, "w-NNb" la segunda; week y
level salen de la semana del curso.  Lo común con el griego (los controles,
la salida) está en tools/lib/lecturas.py.

Controles (si alguno falla, no se escribe nada):
  · cada clave de la glosa y cada forma de la caza está en el texto, leída
    como la lee la app (minúsculas —«Freiheit» se glosa «freiheit»—, sin la
    puntuación de alrededor);
  · las respuestas están entre las opciones; los valores de vf son válidos;
  · el largo según la semana (2-13: 50-120 palabras; 14-26: 100-200;
    27-39: 180-320; 40-52: 280-480);
  · cobertura: cada palabra del texto está enseñada hasta esa semana
    (tools/lib/vocab_norma.py, como en build_course.py: la raíz de una
    palabra enseñada, un participio, un compuesto de dos enseñadas), o
    glosada, o es un nombre de NOMBRES o un número.  Se listan las que no;
    más de MAX_SIN_GLOSA por texto: falla.  Los cognados (Demokratie,
    Philosophie) no se dan por sabidos: se glosan o entran en las tres.

Run: python3 tools/de/build_lecturas.py            (controla y escribe)
     python3 tools/de/build_lecturas.py --check    (solo controla)
     python3 tools/de/build_lecturas.py --check --max 6   (otro tope de palabras sin glosa)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import curso  # noqa: E402
sys.path.insert(0, os.path.join(ROOT, "tools", "lib"))
import lecturas  # noqa: E402

VF_OPTIONS = ["richtig", "falsch", "steht nicht im Text"]
# (first week, last week, fewest words, most words)
LARGO = [(2, 13, 50, 120), (14, 26, 100, 200), (27, 39, 180, 320), (40, 52, 280, 480)]
MAX_SIN_GLOSA = 3

# The letters of a word, as docs/lang/de/letture_data.js gives them to
# docs/js/letture.js (keep the two in step): the Latin ones and ß.
LETTER = "a-zß-öø-ÿ"

HEAD = """/*
 * Lesen: las lecturas de cada semana del alemán (historia, filosofía,
 * política y vida), con glosas, preguntas de comprensión, richtig / falsch /
 * steht nicht im Text y la caza de formas.
 *
 * ARCHIVO GENERADO por tools/de/build_lecturas.py desde
 * tools/de/lecturas_t*.py y el «lecturas» de cada semana
 * (tools/de/semanas/sNN.py): no se edita a mano.  La forma es la de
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

CFG = lecturas.Config(code="de", name="alemán", here=HERE, curso=curso, vf_options=VF_OPTIONS, largo=LARGO,
                      letter=LETTER, head=HEAD, caps_are_names=False, max_sin_glosa=MAX_SIN_GLOSA)

if __name__ == "__main__":
    lecturas.main(CFG)
