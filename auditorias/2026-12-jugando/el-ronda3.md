# Griego: jugado como el dueño, mirado por un nativo

Los textos citados son los que mostró la app servida en :8812. Las cuentas salen de guiones que corren el código de la app.

## Diario

**Semana 6, rato 1 (≈11 min).** La portada ofrece un caso y una lección. Toco el caso (Το μικρό σπίτι). Leo Ναι como «no» y el `;` como punto y coma, y acuso a Petros. Me señala el papel, lo releo, cierra. Quiero otro. Después hago la lección 1/7: primero los ejemplos, arriesgo («de si vas o si estás»), y la regla me dice que elegí eso y por qué no. Lo mejor: empieza por mi error.

**Rato 2 (≈9 min).** Ronda «elegir». Pongo στο ταβέρνα, στον τράπεζα, στον σταθμός. Las correcciones son cortas y ciertas («η τράπεζα es femenino, aunque *el banco* sea masculino»). Una me habla de otra cosa: elijo σε **ένας** ξενοδοχείο y contesta «Con ένα no hay contracción».

**Rato 3 (≈12 min).** Ronda «escribir»: el teclado griego en pantalla es comodísimo, acepta οχτώ y σ' ένα. Duelo στην/στο: «¿Qué te lo dijo?» obliga a mirar el sustantivo. Fallo dos veces la misma y a la segunda no me dice por qué: solo «στο: al, en el (neutro)». Cierro con la lectura del ágora («su oficina es el ágora»), y sigo leyendo.

**Semana 15, rato 1 (≈10 min).** Lección del genitivo, muy clara: avisa que no use από. Ronda «elegir»: de 10, 3 no preguntan el genitivo (είναι, μένει y el artículo de νοίκι). Fallo μείνει y me explica «η Ελένη → της Ελένης: una ς más». Ahí bostecé: no entendí qué había hecho mal.

**Rato 2 (≈10 min).** Lectura de la democracia eligiendo, 7 huecos. Es lo mejor de la app: cada porqué habla de ESE lugar («Las leyes no escriben: las escribe otro», «La plata es plural en griego»). Corto contento.

## Expedientes nuevos

**ex-09 Πατάτες; Ποτέ! (semana 10).** Muy bueno. Un solo culpable: el perro no se levanta, así que no estaba el chancho, y Zoí no va a ningún lado sin él; Green duerme en Argos; el carro duerme en lo de Thomás. Las trampas (φοβάται con el objeto adelante, σου, σηκώνει/σηκώνεται, πότε/ποτέ, σπάνια/España) son las que comete un hispanohablante. *Se adivina antes:* la presentación dice «en toda Nauplia nadie vio jamás una papa en un plato» y lista un panadero; con el papel 3 (tres sacos, tres de la mañana, «hija de Thomás») ya está. Arreglo: sacar esa oración de la presentación; el papel 5 ya da la pista del pan.
Griego: impecable salvo un matiz. «Στις τρεις ο μπαμπάς σηκώνει και εγώ μετράω»: σηκώνει sin objeto suena trunco. «ο μπαμπάς σηκώνει, σηκώνει, και εγώ μετράω» lo hace natural y no regala nada.

**ex-10 Πρώτος ή νεκρός (semana 12).** El mejor armado. No se sabe hasta el último papel, y la lectura mala (θέλω να πάρει = «quiero tomar») lleva derecho a Vasilikí, la otra madre. Un solo culpable posible. Griego impecable. Las fechas y los hechos que reconozco (tercero descalificado, Revithi) son los reales.

**ex-11 Ο Ερμής χωρίς μύτη (semana 28).** El más fino: la luna llena imposible, los once guardias y las once pesas. Un solo culpable: Eudikos miente por plata, pero no estuvo (si no, sabría que no había luna). Desde el papel 5 («μια γυναίκα») queda una sola sospechosa mujer, y el 6 lo confirma; está bien, porque para verlo hay que leer bien «που είδε ο φύλακας». Griego impecable (μνες, ρωτιούνται, καλύτερα… παρά).

Detalle menor en 09 y 10: «ένα κιλό» en 1829 y «σαράντα κιλά» en 1896; en Grecia se pesaba en οκάδες. No molesta para leer.

## ERRORES (verificados en pantalla)

### 1. La corrección breve muestra la oración equivocada de la nota — `docs/js/app.js`, `firstSentence()` y `condense()`
Muestra la primera oración y esconde en «Ver más» la que explica el error. Tres caras:

**a) Solo el rótulo.** En «Elegir la forma del verbo», si el rótulo tiene 18 letras o más, eso es todo lo que se ve.
- `verb:βάζω:1`, elijo βάζεις. Se ve: «βάζεις: presente, con εσύ. **Aoristo (pasado terminado).**» Escondido: «Lleva λ, no σ: έβαλες».
- `verb:σηκώνομαι:3`, elijo να σηκωθώ. Se ve: «**Subjuntivo, una vez.**» y nada más.
- Son 132 de 325 preguntas con ese rótulo largo (aoristo 70, subjuntivo 41, imperativo 21). Se salva la que nombra en la nota la forma que elegiste.
- Arreglo: no cortar en el punto final de un `**rótulo**` inicial (hoy la excepción es `m.index < 18`).

**b) La oración que explica es la segunda.** 26 huecos en 20 traducciones de las semanas 5 a 30.
- `el23-017` «Έχω λιγότερα λεφτά ___ σένα», elijo με. Se ve: «*Menos* no cambia en castellano; λιγότερος concuerda…». Escondido: «Y *que vos* es από σένα».
- `el29-013` «μετατράπηκε ___ τζαμί», elijo με. Se ve: «tiene pasiva irregular». Escondido: «Y *en* es σε».
- Escribiendo también: `el15-011`, pongo «Το αυτοκίνητο **από τον** Κώστα», LA trampa de la lección. Se ve: «ο Κώστας pierde la ς». Escondido: «no hay από: el *de* del dueño es el genitivo».
- `duel:thana:6:cue`: la respuesta es δεν y se ve «El Πρέπει ya tiene su να». Escondido: «con δεν va θα».
- Arreglo: elegir la oración que nombra lo que puso; si no hay, la que nombra `it.answer`; si no, la primera. Al escribir, usar la palabra que cambió.

**c) Ninguna oración habla del hueco.** 19 traducciones (sacadas a mano las que lo explican sin nombrarlo): `hueco()` de `docs/js/rivales.js` no encuentra rivales para la palabra de la regla y pregunta otra.
- `el15-013` «Ο αδελφός της Ελένης ___ στην Αθήνα», elijo μείνει → «η Ελένη → της Ελένης: una ς más».
- `el15-011` pregunta είναι en vez del genitivo.
- Otros: el05-016, el06-033, el07-030, el09-013, el10-034, el12-034, el13-053, el15-012, el19-047, el20-033, el22-012, el22-030, el28-031, el29-030, el29-031, el29-047, el30-044.
- En algunas (el19-047, el28-031) la app esconde la nota y queda sin porqué: «στον: al, en el (masculino)», sin decir que η ουρά es femenina.
- Arreglo: si la palabra elegida no está en la nota, `hueco()` devuelve null (se arma con piezas o se escribe).

### 2. Nota falsa al tocar una palabra — `docs/lang/el/rules.js`, `ePorque()` (línea 277) y `eCaso()` (284)
«Μετά» seguido de un sujeto se toma por preposición.
- w-11 «Μετά η Εκκλησία ψηφίζει» → «femenino · **acusativo, porque va después de «μετά»**». Es nominativo: la asamblea vota.
- w-16 «Μετά ο Σόλων…» y w-26 «Μετά ένας ντόπιος, ο Εφιάλτης, έδειξε…»: igual.
- En «Quién hace qué», ένας ντόπιος sale pintado como el que recibe, al lado de ο Εφιάλτης pintado como el que hace. El mismo patrón está en w-15 (μετά η οικογένεια), w-21 (Μετά ο Μέλητος) y cuatro veces en `puntate2_data.js`.
- Arreglo: en las dos funciones, mirar primero si el artículo es ο/η/οι/ένας (nominativo siempre) y recién después `E_PREP`.
- Misma función: w-11 «σε έναν λόφο» → «acusativo: **lo que recibe la acción**». Falta `"σε": 1` en `E_PREP`.

### 3. Dos o tres respuestas buenas y una sola aceptada — `docs/lang/el/verbos_data.js`
- `verb:σηκώνομαι:0` «Κάθε πρωί ___ στις επτά» {σηκώνεστε, σηκωνόμαστε, σηκώνομαι}: **las tres están bien**. → «Κάθε πρωί **εμείς** ___ στις επτά.»
- `verb:καλώ:2` «Την άλλη εβδομάδα ___ τους γείτονες στο σπίτι» {θα καλέσουμε, θα καλέσουν…}: valen las dos. → agregar **εμείς**.
- `verb:θέλω:2` «Όταν ήμουν παιδί, ___ να γίνω γιατρός» {ήθελα, ήθελε, ήθελαν}: «ήθελαν να γίνω γιατρός» (querían que fuera médico) es griego perfecto. → agregar **εγώ**.

### 4. El duelo se queda sin porqué — `docs/js/duelli.js`, `session()`
Las dos primeras oraciones salen con `note: ""` y nadie guarda el motivo. Si las fallás, vuelven al final sin explicación y tampoco la tienen en «Para mirar otra vez». `duel:enas:17`: «Era así: Ένα τσάι και έναν χυμό, παρακαλώ. VOS ένας», y nada más.
Arreglo: `{ note: "", why0: d.items[k].why }` (app.js ya usa `why0` al volver a preguntar) y usar `why0` en el resumen. Es código común a todos los idiomas.

### 5. Opciones y piezas que no existen — `docs/js/rivales.js`
- `el28-045` «Ενοικιάζονται **δωμάτιό**»; `el15-009` «του **γείτονάς**»; `el15-024` «των γείτονάς»; `el15-029` «γείτονάς». El segundo acento solo existe delante de μου, σου… Arreglo: descartar formas con dos acentos si no sigue un posesivo.
- `el14-045` y `el27-030`: con πέρσι («el año pasado») sobran las piezas **πέρσες / περσών**: los persas, en minúscula. Arreglo: no pasar a minúscula nombres propios.
- `el15-014` «Armá *el … de …* con el genitivo» → {η, ο, ένα, το νοίκι του διαμερίσματος}: el genitivo es igual en las cuatro. Arreglo: opciones propias: το νοίκι το διαμέρισμα / του διαμέρισμα / του διαμερίσματος.
- `el03-014` «Completá con el artículo (ο, η, το)»: al volver como elección ofrece también ένα.

### 6. Glosas
- «**π.χ** — antes de Cristo» (w-05, 12, 13, 14, 16, 18, 19, 24, 25, 26, 27). En griego π.χ. en minúscula es «por ejemplo»; antes de Cristo es **π.Χ.** Arreglo: mostrar la palabra como está en el texto. Lo mismo arregla ξέρξης, σωκράτης, ηρόδοτο, con minúscula.
- `w-24` «μια φωτιά που ζει **πάντα**» → «**acá: todas las cosas** (τα πάντα); también *siempre*». Acá es «siempre». Fuente: `tools/el/semanas/s24.py`. Arreglo: «siempre; τα πάντα: todas las cosas».
- `docs/lang/el/data/toque.json`, να → «(**na + verbo: infinitivo**)». Contradice a la app: ex-10 dice «Lo que sigue a να no es un infinitivo: tiene persona» y w-11 «no hay infinitivo». Arreglo: «que; para que (να + verbo con persona)».

### 7. Notas sueltas
- `el06-011` σε ένας / σε μία → «Con ένα no hay contracción». El error es el género. Nota: «το ξενοδοχείο es neutro: ένα. Y con ένα no hay contracción: σε ένα».
- `el28-044`: escribo «Απαγορεύεται καπνίζω»; muestra «Απαγορεύεται **να καπνίζετε**» y explica «+ el sustantivo: το κάπνισμα». Agregar «o να + verbo».
- `el30-044` «Volvimos a casa caminando»: rechaza «Γυρίσαμε στο σπίτι με τα πόδια», lo que diría un griego. Agregar «(con el gerundio)» a la consigna.

### 8. Pantalla
- `docs/js/expediente.js:121`, al cerrar un caso: «🌊 Otro caso**Η πράσινη πέτρα**¿Quién se llevó la piedra?», todo pegado (`f/ex09-otro.png`). A la tarjeta le falta la clase `weekcard`, que sí tiene la de la portada.
- No vi nada más cortado, superpuesto ni sin salida en lo que pisé.

## LO QUE ABURRE O FRENA
- **Una corrección que no contesta** (errores 1 y 4). Es lo que más frena: él se equivoca, lee, no entiende, y para saber tiene que tocar «Ver más».
- **La ronda «elegir» gasta preguntas en otra cosa.** Semana 15: 3 de 10 no preguntan el genitivo.
- **«Subjuntivo, una vez.»** no le dice nada a quien no sabe gramática. Empezar por el sentido: «mañana, una sola vez: σηκωθεί».
- **La presentación de los casos es larga** y «Abrir el expediente» queda debajo de la pantalla. Una oración menos, o el botón fijo.

## LO QUE ENGANCHA
- Los expedientes, por lejos. Las lecturas eligiendo: sus porqués son el modelo para todo lo demás.
- La lección que arranca de lo que arriesgaste. «¿Qué te lo dijo?» en el duelo.
- «La misma frase, otro sentido» (άλλον έναν καφέ / έναν άλλο καφέ).
- Al escribir, la app acepta mucho y bien: σ' ένα, οχτώ, πιο λίγα, με o μου πονάει.

## LAS 5 MEJORAS, por impacto en que vuelva el jueves
1. Que la corrección breve muestre la oración que habla de SU error (1a y 1b). Un arreglo en una función; se nota en cada ronda.
2. Que «elegir» pregunte solo la regla de la semana (1c y el15-014).
3. Que tocar una palabra nunca mienta sobre quién hace qué (2 y 6): es su punto débil y ahí confía.
4. Que ninguna respuesta buena salga como mala (3) y que el duelo explique siempre (4).
5. Al terminar una ronda, ofrecer primero un caso o una lectura eligiendo, y arreglar la tarjeta «Otro caso».
