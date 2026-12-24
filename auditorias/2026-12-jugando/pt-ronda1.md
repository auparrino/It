# Portugués: jugar la 4.3 como el dueño

**Qué se hizo.** Semana 5: los días 0, 2, 4, 7, 9, 11, 14 y 16, pantalla por pantalla. Semanas 22 y 40: NO fueron tres días cada una.
En la 22, dos entradas (una ronda, los calcos, una lectura entera). En la 40, una (la portada y una ronda).
Los 5 expedientes, leídos sin mirar las respuestas y recorridos en pantalla leyendo mal la mitad. Los 40 pares de oído y los 50 calcos, leídos;
una ronda de oído y dos de calcos, jugadas. 42 «antes» contra su texto (y las 112 preguntas con su título). 22 hilos.
Los audios de oído no los pude escuchar: juzgué el contraste por la pronunciación estándar. Lo que se escribe a mano se contestó con el
resolvedor, salvo 12 traducciones que probé contra el corrector.
Ojo: el estado sembrado saltea semanas; no saco conclusiones de lo que depende de eso (repasos viejos, «volviste después de…»).

## Diario
- **Día 0.** Lección 1 (13 pantallas). Fallé «vivimos en Botafogo» por poner *no*, y me explicó las terminaciones -ar/-er/-ir: no me contestó.
  Me ofreció «cambiar de aire»: Fogo na praça. **Lo mejor de la noche**; y la pregunta «Para mañana» me dejó con ganas. Seguí con Tiradentes: la
  adivinanza de antes me hizo leer. La última pregunta (tocar verbos que están escritos en la consigna) fue una pavada.
- **Día 2.** Me recibe «ayer no hubo, no pasa nada». Vengo tres veces por semana: me lo va a decir siempre. 2 minutos: *acordar* = ¿jubilarse, mudarse,
  atreverse? Nadie duda. Episodio 2, muy bien. Busqué algo de oído: el botón decía «Sons», el nuevo estaba tercero en la hojita. Me gustó.
- **Día 4.** «Suena bien, ¿pero se dice?», noveno en una lista de diez: dos preguntas y se acabó, las dos «se dice así». Ronda 1: bien, 70 %.
- **Día 7.** Lección 2 (4 pantallas, «¿Qué notás?»): el largo justo. Lección 3 bien. **Repasar leyendo**: el mejor repaso de la app; «¿por qué *em casa* y no *na casa*?».
- **Día 9.** Lecciones 4 y 5. Fallé las dos preguntas de la 4 y me contestó con un ejemplo que no venía al caso.
- **Día 11.** Palabras: 20 pantallas. Acá bostecé: me muestran la palabra y dos pantallas después me la preguntan.
- **Día 14.** Escribir (8) y el duelo: «¿qué te lo dijo? Tocá la pista» obliga a pensar. Bien los dos.
- **Día 16.** Ronda 3, mezclada: la mejor de las tres, porque cada pregunta es distinta. Corté conforme, en 7 de 10 misiones.
- **La cuenta que importa:** en ocho noches no cerré la semana 5. A ese paso el primer caso (semana 7) llega más o menos un mes y medio después (estimado).
- **Semana 7.** El expediente estaba, pero la portada no me lo dijo. Lo encontré abriendo «A história».
- **Semana 22.** La ronda de participios exige. Calcos: las siete primeras seguidas eran «Se dice así»; a la cuarta contestás sin leer. Bossa nova y su hilo al samba: perfecto.
- **Semana 40.** Ronda de nominalizaciones buena.

## Los cinco casos
| Caso | Lo que acusé | Veredicto |
|---|---|---|
| 1 Rádio | Nair y Clarice | Lindo, pero se resuelve solo en el papel 4: la pregunta en castellano ya dice «doña Nair y su sobrina suben al altillo» |
| 2 Caixa | Elisa, para llevarla | Muy bueno: el «quién» sale temprano, el «para qué» recién al final. *Seu quarto* es una trampa justa |
| 3 312 a 0 | Teodoro | **El mejor del lote con el 4.** El cero delata al que votó a los gritos |
| 4 Andorinha | Celeste | **Excelente.** Es la informante y a la vez la que los salvó; *se forem* lo da vuelta todo |
| 5 Caixote 47 | Está en Río | Muy bueno: ocho hojas de recetas y el resto pegado. Final con humor |

No encontré otro culpable posible en ninguno. Las lecturas malas son las que tientan (*acordei*, *foi*, *oficina*, *a gente*, *tiraram*).
«Algo no cierra» ayuda cuando ya acusaste mal; antes de acusar te dice cuántas leíste mal y saca el gusto de equivocarse, y contradice el «nadie te lo corrige» de la entrada.

## ERRORES (verificados)
1. **El caso no aparece en la portada, ni a medias.** `docs/js/app.js`, `caminoExtra`: la puntata se agrega antes que el expediente, y `camino.js` muestra el primero abierto; como el caso
   ya cuenta como «en el camino» (`!onPath.expediente`), tampoco sale su tarjeta. Visto en la semana 7 con el caso sin abrir y con 3 de 6 papeles leídos: el paso dice «Um sino no vale».
   *Arreglo:* agregar primero el expediente (o darle paso propio), y mostrar `Expediente.card()` siempre que haya un caso nuevo o abierto.
2. **Los chequeos de lección explican otra cosa.** De 352 chequeos en pt, 0 tienen `why` (it 0/152, de 0/908, el 0/1071), aunque `lesRule` lo sabe mostrar. Ejemplos: s5 «no Botafogo» → «Sacá -ar, -er, -ir»;
   «Estou médica» → «Sou engenheira. = Soy ingeniera.»; «Eu conheco» → «Eu conheço o Rio.». *Arreglo:* escribir `why`, empezando por los que tienen una opción mala por otra regla.
3. **La caza da la respuesta en la consigna.** `idee_data.js`: las 13 lecturas i-01 a i-13 listan todas las formas a tocar. En total 42 de 134 lecturas nombran el 60 % o más. *Arreglo:* dejar solo «Tocá los verbos regulares en presente».
4. **i-05, caza incompleta.** Marca mal *denuncia*, *assume* y *transforma*, que son regulares en presente (comprobado: «3 de más»). *Arreglo:* sumar a `targets` `fica, denuncia, recebe, assume, transforma`.
5. **El porqué del oído queda escondido.** La corrección breve muestra solo la primera oración, y en `finos.js` la primera es «Dijo X, no Y». Lo útil («en *bala* se juntan los labios…») está detrás de «Ver más». *Arreglo:* en `oidoItem`, `note: x.why + " Dijo …"`.
6. **Falsos amigos sin el falso amigo.** `drills.js`, `vocabItem`: *acordar* → jubilarse / mudarse / atreverse; *escritório* → cocina / tienda de ropa usada; *manhã* → miércoles / la tormenta / hoy. `banca.js` (`falsoItem`) sí pone la trampa.
   *Arreglo:* si la palabra está en `falsi`, una opción es lo que parece en castellano (acordarse, el escritorio); y para *manhã*, «mañana (el día siguiente)».
7. **Calcos sin equilibrio.** `finos.js`, `ronda`: en la semana 22 salieron 7 «Se dice así» seguidos. En la semana 5 la ronda tiene 2 ítems, los dos bien, con el cartel «casi la mitad está bien». *Arreglo:* entre 4 y 6 de cada uno, no más de 2 iguales seguidos, y no ofrecerla con menos de 6 (semana 9).
8. **ex-03, papel 4:** «ganhar de tudo dá que falar» → **«dá o que falar»** (sin la *o* es de Portugal; el propio curso enseña *dar o que falar* en la semana 50).
9. **ex-01, papel 3:** «Estudam engenharia em Niterói» en 1942: la escuela de ingeniería de Niterói es de 1952. → **«Estudam engenharia e, na segunda, dão aulas em Niterói.»** Además explica por qué vuelven tarde los lunes.
10. **s1-05-35** («A la noche cenamos en casa»): «De noite a gente janta em casa» y «De noite jantamos em casa» dan «quasi». Son correctas, y la lectura de esa semana dice «De noite, elas cozinham». *Arreglo:* sumarlas a `alt`.
11. **Opciones inventadas, contra la norma:** s1-05-01 *falás*; s1-05-03 *trabalhan*; chequeo de la lección 3 de la semana 5, *conheco* y *conhezco*.
12. **c-1922:** el título («…e a antropofagia») contesta la pregunta de antes («Comérsela y volverla propia»). *Arreglo:* preguntar, por ejemplo, dónde está hoy el cuadro del que nació el manifiesto.
13. **Textos de pantalla:** «1 palabras tuyas» y «1 palabras · 188 de las 2.000»; «¿Qué forma va? · abrir, abrir»; «Lo que más te cuesta: Opcional»; «Escreva: texto corto (opcional) opcional»;
   subtítulo de lectura que empieza con «·»; «(conhecer)» pegado a la oración en «oraciones que te salieron»; en la ayuda de lectura, «la escucha cuenta como input y suma xp».

**Menores, a criterio.** ex-04: los papeles 1 y 4 dicen «portugués de Portugal» y los otros, escritos por gente de Lisboa o Luanda, van en brasileño («tem pão», «camas de vocês», «contado para você»): avisarlo en la intro.
En los cinco casos de pt el culpable está tercero o cuarto (3, 4, 4, 3, 4): mezclar las opciones. oi-08 «Que jato!» como «¡qué chorro!» no lo dice nadie: cambiar el par.
ca-20: la nota dice que «tampoco» son dos palabras; *tampouco* existe, formal. ca-13: *ganhar a* es normal en Portugal; aclarar «en Brasil».
Prompt de calcos: «Vivo en Brasil.»: suena bien, ¿pero se dice?» parece hablar del castellano → «Querés decir «Vivo en Brasil». ¿Se dice así?». w-13: «bloques» → «comparsas».

## LO QUE ABURRE O FRENA
- **Las palabras** (20 pantallas, misma pregunta): pasar la mitad a oraciones donde haya que decidir, con el falso amigo de rival.
- **«ayer no hubo, no pasa nada»** cada vez que entra (días 2, 9, 11, 16): sacarlo. Viene día por medio; no faltó.
- **Lo nuevo está enterrado:** oído, tercero en «Escuta»; calcos, noveno de diez en «Prática». Que el paso muestre lo nuevo.
- **Preguntas de antes repetidas** para quien lee todo: Pessoa (i-01, c-pessoa, w-46), el hombre cordial (w-35, c-sergio), la ley de 1888 (i-07, c-abolicao), Grândola (i-04, w-49).
- **El hilo pregunta por un texto y ofrece otro:** al terminar i-02 pregunta por «una ley de dos artículos» y ofrece el sermón a los peces. La pregunta debería ser la de la lectura ofrecida. Y con portugués solo, i-01, i-03, i-04 e i-13 no tienen hilo hasta después de la semana 22.
- **Lección 1:** 13 pantallas contra 4 de la 2.

## LO QUE ENGANCHA (más de esto)
Canudos con su «¿cómo termina?»; los casos 3, 4 y 5; repasar leyendo con sus porqués; el duelo con «tocá la pista»; la ronda mezclada y «¿cuál dirías?»;
las preguntas de antes de las lecturas de historia (Tiradentes, Selarón, Capitu); las lecciones de 4 pantallas con «¿Qué notás?».

## CINCO MEJORAS PARA MAÑANA, por impacto
1. **El caso y el episodio, arriba y con su pregunta**, sobre todo si quedó a medias: «Te faltan 3 papeles: ¿quién maneja la radio?».
2. **El primer caso antes, y uno cada 3 o 4 semanas.** Hoy hay cinco en 52. En ex-01, además, mandar la carta de la vecina al final: 1, 2, 3, 6, 5, 4.
3. **Que cada error de lección se conteste a sí mismo** (`why`).
4. **Palabras con rival de verdad**: el falso amigo siempre entre las opciones.
5. **Sacar lo que ofende la inteligencia**: la caza con la lista puesta, los calcos de dos preguntas y «ayer no hubo».
