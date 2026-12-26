# Plan: lo particular de cada idioma, y el ejercicio que le toca

Pedido del alumno (26/12/2026): pensar en las dificultades propias de cada
idioma y **también en el tipo de ejercicio**, no solo en sumar más de lo mismo.
De a una por vez.

## Cómo se usa

1. Tomar la primera fila sin tildar de «Orden».
2. Ver qué hay hoy (columna «Hoy») y no repetirlo.
3. Escribir los datos en `docs/lang/<código>/taller_data.js`, con lo que la
   lección de esa semana ya explicó, y **llevarlo a los otros lugares** de la
   columna «También en».
4. `node tools/lib/test_taller.js`, `test_coherencia.js`, `smoke_taller.js`, un
   revisor aparte, y recién ahí la siguiente.

## Los ejercicios que ya hay para esto

| Ejercicio | Qué exige | Dónde vive |
|---|---|---|
| ¿Dónde va? | el lugar de una palabra | Taller `lugar` |
| ¿Dónde cae la fuerza? | la sílaba | Taller `fuerza` |
| La frase que crece | cambiar la oración entera, por vueltas | Taller `crece` |
| **Una pieza por vez** | la misma cosa en seis situaciones: qué cambia en cada una, y cuándo **no va nada** | Taller `pieza` |
| El oído | dos oraciones que cambian por un sonido | `oido_data.js` |
| De caso en caso | la misma palabra en todas sus formas | `cadena_data.js` (de, el) |
| La misma frase, otro sentido | dos frases casi iguales | `sentido_data.js` |
| Contestá | cómo se contesta ahí: *Gosto*, *Doch*, *Ce le ho* | Taller `contesta` |
| Desarmala | dónde empieza la última palabra de una larga (de) | Taller `corte` |
| El cartel | leer lo de la calle, en mayúsculas | Taller `cartel` |
| Suena bien, ¿pero se dice? | desconfiar del calco | `calcos_data.js` (it, pt) |

## Orden

| | Idioma | Particularidad | Ejercicio | También en |
|---|---|---|---|---|
| [x] 1 | it | Partitivo: *del pane*, nada, *il pane*, *di*, *ne* | pieza | rondas, «¿Dónde va?», crece, calcos |
| [x] 2 | de | El final del adjetivo: *der gute*, *ein guter*, *mit gutem* | pieza | crece, rondas |
| [x] 3 | el | Las cinco «i» (y *αι/ε*, *ο/ω*): *φίλοι, φίλη* | cómo se escribe | dictados, rondas |
| [x] 4 | pt | Contestar con el verbo: *Gosto. Tenho. Fui.* (y en los otros: *doch*, *ce le ho*, *της το έδωσα*) | contestar | diálogos, rondas |
| [x] 5 | it | El artículo mira a la palabra de al lado: *lo zio, il vecchio zio* | pieza | rondas |
| [x] 6 | de | ¿Dónde o adónde?: *im, ins, auf dem, auf den* | pieza | crece |
| [x] 7 | el | Llamar a alguien, y las otras caras del nombre: *Νίκος, Νίκο, Νίκου* | pieza | crece |
| [x] 8 | pt | *Ficar*: quedarse, ponerse, estar, quedar bien | pieza | sentido |
| [x] 9 | it | *Mi piace, mi manca, mi serve*: quién manda en el verbo | pieza | crece |
| [x] 10 | de | Desarmar palabras largas, y el género de la última | cortar | lecturas |
| [x] 11 | el | Una vez o seguido, con la escena a la vista | pieza | crece |
| [x] 12 | pt | *Todo, tudo, toda, todos* | pieza | dictados |
| [x] 13 | it | *Essere* o *avere*, y el final que copia | pieza | crece |
| [x] 14 | de | *Darauf, worauf, auf ihn*: cosa o persona | pieza | crece |
| [x] 15 | el | Carteles: mayúsculas sin acento | leer | lecturas |
| [x] 16 | pt | *Ser, estar, ficar* con lugares y estados | pieza | sentido |

**Segunda tanda, hecha** (una pieza por vez): it *a, in, da, al* · *per, da,
tra* · *mio, il mio* · *di, che* · *posso, so, riesco a* · *ci vuole, ci metto*;
de *nicht, kein* · *zum, zur, nach, beim* · *schon, noch, erst* · *als, wenn,
ob* · *weil, deshalb, obwohl, trotzdem* · *steht, liegt, stelle, lege*; pt *no,
na, do, da* · los cuatro *por que* · *seu, dele* · *for, vier, vir, tiver* ·
*há, a, daqui a* · los «quedar»; el *στον, στην, στο* · *δεν, μην, όχι* ·
*τρεις, τρία* · *που, ότι, να, αν* · *πολύ, πολλή, πολλοί* · *γράφετε,
γράφεται*.

## Dónde se usan

- **Las tres rondas de la semana:** dos en elegir, una respuesta corta en
  escribir y uno en mezclar (`docs/js/rondas.js`).
- **«Seguir con este bloque»** y «Más ejercicios»: los del Taller que son de
  ese bloque van con los del curso (`docs/js/bloques.js`).
- **El camino de la semana:** cada recorrido, cada frase que crece, una ronda de
  taller y una de contestar, opcionales.
- **El repaso:** lo que falla vuelve solo.
- **Las tareas de escribir** ya los piden y los cuentan: *ne* y *ci* (it 21),
  *per / da*, subordinadas (de 18), *που, ότι* (el). Faltaba el partitivo: está
  en la 9.
- **Falta:** que las lecturas los tengan a propósito, y «Dominala».

## Registro: qué le cuesta a un castellanohablante

De dónde sale cada uno: **[F]** lo dice una fuente que leí; **[C]** lo sé por el
idioma y no encontré un estudio que lo cuente. «Hecho» es que tiene su recorrido
o su tipo de ejercicio en el Taller, además de la lección.

### Alemán

Fuentes: Sprachzentrum Buenos Aires, «Los 12 errores más comunes de
hispanohablantes en alemán», de los textos que corrigen a sus alumnos
(sprachzentrum.com.ar/es/blog); «Los 10 errores más comunes», diloenaleman.com.
Los que duran hasta B1, según la primera: mayúsculas, casos y lugar del verbo.

| Qué | De dónde | Estado |
|---|---|---|
| Mayúscula en toda cosa: *das Essen / wir essen* | F | hecho: Taller `mayus` |
| Verbo segundo: *Normalerweise esse ich* | F | hecho: `lugar`, `crece` |
| Verbo al final: *dass die Firma innovativ ist* | F | hecho: `lugar`, `crece` |
| Casos con *mit, für, auf*: *mit meiner Familie* | F | hecho en parte: de-kino, de-zu, de-mantel |
| *am, um, im* | F | hecho: de-um |
| *seit* y el presente, *für* | F | hecho: de-seit |
| *als, wie, wenn* | F | hecho: de-als-wie, de-als-wenn |
| *warten auf* y los verbos con su palabra | F | hecho: de-darauf; falta uno por verbo |
| *haben / sein* en el pasado | F | hecho: de-perfekt (`crece`) |
| *du / Sie* mezclados en un mismo texto | F | falta: corregir una carta |
| Los puntitos: *hatte / hätte*, *konnte / könnte* | F | hecho: de-hatte; *ß / ss* falta |
| Engañosas: *Bibliothek, fressen, Kleidung* | F | en parte: 1.2 y «calcos» |
| *der, die, das* y el plural | F | falta un recorrido por final de palabra |
| *nicht, kein* · *schon, noch, erst* · *weil, deshalb* | C | hecho |
| *wo, wohin, woher* | C | hecho: de-wohin |
| *man*, *es* que no se traduce | C | falta |

### Portugués

Fuente: Juan Pedro Rojas, «Processo de fossilização na interlíngua de
hispanofalantes aprendizes de português no Brasil» (Universidade de Brasília,
2006), que analiza uno por uno los errores de tres personas grabadas.

| Qué | De dónde | Estado |
|---|---|---|
| Pegar: *no Uruguai, na Argentina* | F | hecho: pt-no |
| …y no pegar: *em Brasília* | F | hecho en parte: pt-no, pt-ir |
| *Todo mundo*, no *tudo mundo* | F | hecho: pt-tudo |
| *Gosto **das** coisas* | F | hecho: pt-gosto |
| *me fazer*, no *fazer-me* al hablar | F | hecho: `lugar` |
| *andar / ir*, *dar*, *ponto*: parecen y no son | F | en parte: 52.3 y «calcos» |
| *as pessoas **vão*** | F | falta; *a gente mora* está en pt-gente |
| *no* por «no»: es «en el» | F | falta |
| *muito, muita* · *levar, trazer, buscar, procurar* | C | hecho |
| *por que, porque* · *há, a* · *for, vier* | C | hecho |
| *s, z, x, ch*; *-ão, -ões* | C | falta |

### Italiano

No encontré una lista de errores de hispanohablantes con ejemplos: tres de los
trabajos que aparecen son de italianos que aprenden castellano, y no los usé.

| Qué | De dónde | Estado |
|---|---|---|
| El partitivo y *ne* | C | hecho: it-panetteria, it-frigo, it-spesa, it-ne-ci, it-ne-ho, it-ne-crece |
| *ci*, *ce n'è*, *ce l'ho* | C | hecho: it-ne-ci, `contesta` |
| *ho / sono* y el final que copia | C | hecho: it-ho-sono |
| *-isc-* | C | hecho: it-isc |
| *molto, bello* | C | hecho |
| *presto, subito, spesso, ormai* | C | hecho: it-ormai |
| Doble letra: *nonno / nono* | C | falta en el Taller |
| *le uova, le dita, le braccia* | C | falta: ninguna lección lo junta |
| *mica, magari*; *stare per*; *-ino, -one* | C | falta |

### Griego

No encontré ningún estudio de hispanohablantes que aprendan griego.

| Qué | De dónde | Estado |
|---|---|---|
| Las cinco «i», *ω / ο*, *αι / ε* | C | hecho |
| Una vez o seguido | C | hecho: el-grafo, el-grapse |
| *ο / τον*: el que hace y el que recibe | C | hecho: el-nikos, el-aresei |
| *δεν, μην* · *που, ότι, να, αν* · *τρεις, τρία* | C | hecho |
| *χρόνος, καιρός, ώρα, φορά* | C | hecho: el-kairos |
| La *-ν* de *την, τον* que se va | C | falta: ninguna lección lo explica |
| Femeninos en *-ος*: *η οδός, η είσοδος* | C | falta |
| Engañosas: *ναι* es «sí» | C | falta un recorrido |

## El inventario entero, por idioma

Lo que a un castellanohablante no le avisa nadie. **T**: ya en el Taller.

**Italiano.** Partitivo · *ne* y *ci* (T) · dobles (oído) · fuerza tres sílabas
atrás (T) · artículo según el sonido, y según la palabra de al lado · artículo
con *mio* (T) y sin él con la familia · *essere/avere* y el final que copia ·
*l'ho vista* · dos pronombres juntos (T) · *piacere, mancare, servire,
bastare* · *a, in, da* con lugares; *da* para «desde hace» y «en lo de» ·
plurales que cambian de género (*le uova, le dita*) · verbos en *-isc-* ·
*andare/venire* · el Lei que manda en femenino · *credo che* + otra forma (T) ·
*di* + verbo cuando es la misma persona (T) · *si* con plural (*si vendono*) ·
el pasado de dos piezas también para ayer · *mica, magari, ormai, anzi,
insomma* · *-ino, -one, -accio*, y los que engañan · sin nuestra «a» (*vedo
Marco*) · *stare per*, *stare a* · el futuro para suponer · *qualche* con
singular · siglos (*il Cinquecento*) · *che* y *di* al comparar.

**Alemán.** Verbo al final (T) · verbo segundo (T) · prefijo que se separa (T) ·
lugar de *nicht* (T) y *nicht/kein* · final del adjetivo · tres géneros y cómo
adivinarlos · cinco maneras de hacer el plural · *der, den, dem* (cadenas) ·
dónde o adónde · *liegen/legen, stehen/stellen* · palabras largas · *darauf,
worauf* · verbos que piden *dem* (*helfen, danken*) · *haben/sein* en el pasado
· *hatte/hätte*, la diéresis que cambia el tiempo · números al revés
(*einundzwanzig*) · *halb drei* · no hay «estoy comiendo» (*gerade, beim*) ·
«quiero que vengas» sin forma especial · *es* que no se traduce · *man* ·
*doch, mal, ja, halt* · *schon, noch, erst* · *als, wenn, wann* · *du, ihr,
Sie* · el sustantivo con mayúscula · *lassen* · *sein* más *zu* · participio
largo delante de la palabra · *Konjunktiv I* en los diarios.

**Portugués.** Contestar con el verbo · contracciones (*dele, naquele, pela*) ·
*ficar* · *quando eu for* (T) · *para eles lerem* (T) · *me, te* (T) · *tenho
feito* que no es «he hecho» (T) · vocales abiertas y nasales (oído) · *s/z,
x/ch, j/g*: cómo se escribe lo que suena igual · misma palabra, otra fuerza (T)
· *o leite, a viagem*: géneros cambiados · falsos amigos (*esquisito, polvo,
apelido*) · *todo/tudo* · *a gente* con el verbo en singular · *você* con *te*
· lo que se habla y lo que se escribe (*vi ele / vi-o*) · crase · *por que,
porque, por quê, porquê* · *há* y *a* con el tiempo · *gostar de, precisar de,
assistir a* · *levar, trazer, buscar* · *ser, estar, ficar* · *mesmo* ·
diminutivos (*-inho*) · plurales de *-ão* · *seu/dele* · *né, tá, então, ué*.

**Griego.** Acento que se corre (T) · las cinco «i», *αι/ε*, *ο/ω* · una vez o
seguido (T en parte) · *μου* detrás (T) · *μου, το* con *δεν, θα, να* (T) ·
el nombre cambia: *ο Νίκος, τον Νίκο, του Νίκου, Νίκο!* · artículo con el
nombre de la persona · tres géneros, y los femeninos en *-ος* (*η οδός*) ·
la *-ν* que aparece y desaparece · *στον, στην, στο* · *δεν/μην* · *ότι, να,
που, αν* · verbos en *-μαι* · *μου αρέσει, μου αρέσουν* · repetir el objeto
(T) · el imperativo de dos maneras · números que cambian (*τρεις, τρία*) · el
signo de pregunta es «;» · *ναι* que suena a «no» · carteles en mayúsculas ·
palabras griegas que ya usamos y allá son otra cosa · dos letras, un sonido
(*μπ, ντ, γκ, τσ*) · *γ* suave · *κύριε, κυρία* · diminutivos (*-άκι*).
