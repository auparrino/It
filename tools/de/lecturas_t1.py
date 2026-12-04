# -*- coding: utf-8 -*-
"""Lecturas de la primera temporada del alemán (serie «Lesen»).

MUESTRA PROVISORIA: dos lecturas cortas (semanas 3 y 6) para probar
tools/de/build_lecturas.py y el lector de la app.  Las lecturas de verdad
reemplazan este archivo.  El formato está en build_lecturas.py.
"""

# Nombres propios que no se glosan (en alemán no se reconocen por la mayúscula).
NOMBRES = "Martin Luther Wittenberg Immanuel Kant Königsberg Deutschland Deutsch Latein"

LECTURAS = {
    3: [
        {
            "emoji": "📜",
            "title": "Ein Mann und ein Buch",
            "tema": "historia",
            "grammar": "der / die / das, ein / eine y kein / keine",
            "text": """
Das ist Martin Luther. Er kommt aus Deutschland und wohnt in Wittenberg. Wittenberg ist keine große Stadt. Luther ist Lehrer und Mönch. Das Haus ist alt, das Zimmer ist klein. Hier sind ein Tisch, ein Stuhl und eine Lampe.

Die Bibel ist ein Buch. Aber sie ist auf Latein, und Latein ist schwer. Ein Kind, eine Frau, ein Mann aus Wittenberg: sie lesen kein Latein. Luther sagt: «Das ist nicht gut. Das Buch ist für alle.»

Luther übersetzt die Bibel. Jetzt ist sie auf Deutsch. Das ist neu! Das Buch ist sehr bekannt, und Luther auch.
""",
            "gloss": {
                "große": "grande", "mönch": "monje", "alt": "viejo", "klein": "chico", "bibel": "Biblia",
                "aber": "pero", "auf": "en (un idioma)", "schwer": "difícil", "lesen": "leen", "sagt": "dice",
                "für": "para", "alle": "todos", "übersetzt": "traduce", "jetzt": "ahora", "neu": "nuevo",
                "bekannt": "conocido", "nicht": "no",
            },
            "questions": [
                ["¿Dónde vive Lutero?", ["en Wittenberg", "en Berlín", "en Roma"], "en Wittenberg"],
                ["¿Cuál es el problema con la Biblia?", ["está en latín", "es muy cara", "es muy larga"], "está en latín"],
                ["¿Qué hace Lutero?", ["traduce la Biblia al alemán", "escribe un libro en latín", "compra una casa nueva"], "traduce la Biblia al alemán"],
            ],
            "vf": [
                ["Wittenberg ist eine große Stadt.", "falsch"],
                ["Luther ist Lehrer.", "richtig"],
                ["Luther hat sechs Kinder.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá ein, eine y kein, keine (el artículo indeterminado y su negación)",
                     "targets": ["ein", "eine", "kein", "keine"]},
        },
    ],
    6: [
        {
            "emoji": "🕰️",
            "title": "Die Uhr von Königsberg",
            "tema": "filosofía",
            "grammar": "los verbos con cambio vocálico (isst, liest, schläft…), la hora y la rutina",
            "text": """
Immanuel Kant wohnt in Königsberg. Er ist Philosoph und hat einen festen Plan für den Tag.

Um fünf Uhr ist die Nacht zu Ende: Kant schläft nicht mehr. Er trinkt Tee, aber er isst kein Frühstück. Am Morgen arbeitet er: er liest und schreibt. Dann fährt er nicht, er geht zu Fuß zur Universität und spricht dort über Philosophie.

Um ein Uhr isst er mit Freunden. Kant spricht gern: über Politik, über Länder und Städte. Aber er sieht sie nie: er bleibt immer in Königsberg.

Am Nachmittag, um halb vier, nimmt er den Hut und geht spazieren. Die Nachbarn sehen Kant und sagen: «Jetzt ist es halb vier.» Kant ist die Uhr von Königsberg. Um zehn Uhr schläft er.
""",
            "gloss": {
                "philosoph": "filósofo", "festen": "fijo", "plan": "plan", "ende": "fin (zu Ende: terminada)",
                "mehr": "más (nicht mehr: ya no)", "schreibt": "escribe", "dann": "después", "geht": "va",
                "fuß": "pie (zu Fuß: a pie)", "universität": "universidad", "dort": "allá", "über": "sobre",
                "philosophie": "filosofía", "für": "para", "gern": "con gusto", "politik": "política",
                "sieht": "ve", "nie": "nunca", "bleibt": "se queda", "immer": "siempre", "nachmittag": "tarde",
                "hut": "sombrero", "spazieren": "pasear", "nachbarn": "vecinos", "sehen": "ven", "sagen": "dicen",
                "jetzt": "ahora", "aber": "pero", "zur": "a la", "von": "de", "mit": "con",
            },
            "questions": [
                ["¿Qué hace Kant a la mañana?", ["lee y escribe", "duerme hasta tarde", "pasea con amigos"], "lee y escribe"],
                ["¿De qué habla Kant en el almuerzo?", ["de política, países y ciudades", "solo de filosofía", "de su familia"], "de política, países y ciudades"],
                ["¿Por qué Kant es «el reloj de Königsberg»?", ["porque sale a pasear siempre a la misma hora", "porque arregla relojes", "porque se levanta muy temprano"], "porque sale a pasear siempre a la misma hora"],
            ],
            "vf": [
                ["Kant isst am Morgen Brot und Käse.", "falsch"],
                ["Kant geht um halb vier spazieren.", "richtig"],
                ["Kant hat einen Hund.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los verbos que cambian la vocal con er (schläft, isst, liest, fährt, spricht, nimmt, sieht)",
                     "targets": ["schläft", "isst", "liest", "fährt", "spricht", "nimmt", "sieht"]},
        },
    ],
}
