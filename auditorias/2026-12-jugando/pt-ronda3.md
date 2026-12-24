# Portugués: partida corta con foco (v4.4, copia congelada de `v3/docs`)

**Cómo jugué.** Navegador a 390×844, `?lang=pt&test`. Semana 11 (días 0, 2 y 4), semana 24 (un arranque), los dos enredos en semanas 6, 11 y 27, los cuatro enigmas enteros sin abrir los datos antes. Corrección: 165 respuestas escritas en semanas 5 a 30 (unas 80 correctas dichas de otra manera, unas 85 con error de argentino) y 52 elegidas mal, más las de las rondas.
**Lo que no hice.** Los ejercicios de «tocá el error» y de fichas los salteé (mi piloto no los maneja): la ronda 2 de la semana 11 quedó en 5 de 8 y la 3 sin esos. En la 24 hice lección 1, ronda 1, duelo y lectura de corrido, no en dos días. `poder · pôr` lo jugué en 6 y 27, no en 11.

## Diario
- **S11, día 0.** Lección 1 (9 pantallas, bien cortadas), ronda de elegir, palabras, duelo, lectura. Lo mejor: *Sair da vida, entrar na história* eligiendo; me equivoqué seis veces y cada porqué fue de un renglón («*O povo* es singular, aunque sea mucha gente: *saiu*»). Lo peor: en la ronda de 10, «Ontem eu trabalhei muito» salió dos veces.
- **S11, enredo `ir · vir · ver`.** Es lo que pidió. El mapa con el castellano abajo se entiende de un vistazo. La ronda aprieta donde duele. Termino con 50 % y con ganas de volver.
- **S11, días 2 y 4.** Ronda de escribir y mezclar: correctas, sin sorpresas. Acá cortaría.
- **S24.** Lección, ronda y duelo de conectores: útil. El duelo pregunta «¿Qué te lo dijo?» después de cada error, y ayuda. Carmen Miranda eligiendo (*enquanto / entretanto*, *a / lhe*) es lo mejor de esa semana.
- **Enigmas.** Los cuatro los terminé queriendo el siguiente. Es lo más fuerte de la app hoy.

## ERRORES (todos vistos en pantalla)

### Graves: tocan justo lo que él dijo que confunde
1. **La corrección miente con *viemos / vimos*.** `t4pt1-13-05`, escribí «…e **viemos** o João». Dice «El verbo es el correcto, pero no el tiempo» y después «*viemos* es pretérito perfeito; acá va presente: *vimos*». Es otro verbo (vir por ver) y el mismo tiempo. Causa: `Enredos.entre` devuelve `null` si las dos formas comparten algún verbo (*vimos* también es de *vir*). **Arreglo:** en `entre`, buscar primero un par del mismo tiempo y persona con verbos distintos, y recién descartar si no hay; que gane a la regla de tiempo.
2. **Semana 6: pregunta con dos respuestas buenas y una marcada mal.** «¿De qué verbo es? **vimos**», y la app da por buena solo *vir (venir)*. *Vimos* es, sobre todo, «vimos», de *ver*. Sale en 176 de 200 rondas simuladas de la semana 6. **Arreglo:** en `sesion`, armar `due` con todas las formas del enredo, no solo con las de tiempos ya dados.
3. **Los tres primeros errores de elegir de cada ronda no se anotan.** En mi ronda faltaron *vim* por *fui* y *viemos* por *vimos*: «Los que confundiste» y el cartel «Se te enredan» arrancan recién con el cuarto. Causa: `retryVersion` (app.js) llama a `Drills.mixOptions`, que con `it.mixed` devuelve **el mismo objeto**, y le pone `retry = true` al original; después `Enredos.nota` lo saltea. Comprobado: la copia del final es el mismo objeto, y las opciones vuelven **en el mismo orden**, en todos los ejercicios de tres o más opciones. **Arreglo:** `copy = Object.assign({}, it, { options: Drills.shuffle(it.options) })`.
   Tampoco se anota lo que se escribe mal y se corrige en el segundo intento (*viu*→*veio*, *vendo*→*vindo*): se compara la respuesta ya corregida. **Arreglo:** usar `round.lastGiven` cuando hubo primer intento.
4. **«🧶 Es otro verbo:» cuando es el mismo.** Escribí *fomos* por *vamos*: «Es otro verbo: *fomos* es «fuimos», de *ir*. Necesitás «vamos»». El título es fijo (app.js, 4260), así que pasa igual con *fui/vou*, *pode/pôde*, *vem/vêm*. **Arreglo:** si el verbo coincide, «Es otro tiempo:» u «Otra persona:».
5. **Con «se», la pista contradice la consigna.** `irvirver` 38: consigna «**Si van** a pie», pista «Necesitás «**vayan**»». Igual en 39 («Si ven» / «vean») y `poderpor` 17 («Si le ponés» / «ponga»); el porqué repite lo mismo. **Arreglo:** si la oración empieza con *se*, glosar con el presente: «*forem*: «(si) van», de *ir*».

### Respuestas buenas que salen mal
6. `v:anteontem`: «antes de ontem» sale mal, y la nota de esa misma hoja dice «en el habla también *antes de ontem*». **Aceptarla.**
7. `gr4-28-02`: «Não poderia me ajudar com a mudança?» → «Falta *você*». Es correcta. **Aceptar las variantes con *não* sin *você*.**
8. `t4pt14-24-05`: «Embora chova, vamos à praia» → «*embora* es una palabra portuguesa, pero no es la que va acá», y la nota dice «igual que *embora*». **Aceptarla con nota** (*mesmo que* = «incluso si»; *embora* = «aunque», de un hecho) o, al menos, explicar esa diferencia.

### La hoja: qué frase muestra
9. **Repite la pista en vez de contestar.** Pedida la respuesta, la hoja sigue preguntando: «¿Qué modo pide?» (`s3-30-29`, `s3-29-28`, `t4pt14-24-05`), «¿qué modo va?» (`s3-28-29`), «¿Cómo se dice en portugués?» (`s2-18-31`, `cx-b-21-03`), «Mirá las pistas temporales» (`t4pt1-13-05` con *vemos*), «pedí las fichas 🧩» (`gr4-22-03`), «La palabra marcada no es la que va» (`t4pt14-23-06`). **Arreglo:** si la regla no trae explicación, mostrar solo la frase de la nota, nunca la pista.
10. **Corta la nota y deja la mitad que habla del caso contrario.** `gr1-23-01` (elegí *venha*): «Delante del verbo, **en cambio**, pide subjuntivo», sin decir que detrás va indicativo. `gr2-19-04`: solo «Detrás, «correcto»». `s3-29-09`: solo ««Queremos morarmos» es error», sin el porqué. **Arreglo:** nota de hasta unos 180 caracteres, entera; más larga, sumar la frase anterior si la elegida trae «en cambio», «Detrás», «al revés».
11. `s3-30-17`, escribí *teria tocado*: la hoja muestra como buena «hoje **tocava**» y abajo dice «la forma es **tocaria**». **Mostrar `answer`**, no la aceptada más parecida.
12. Diagnósticos corridos:
   - `gr4-14-01`, «Senhora, **você** mora aqui»: «Falta *a* antes de *senhora*». El problema es el trato: «Con *senhora* va *a senhora*, no *você*».
   - `s1-05-34`, «**Me** acordo cedo»: «Acá va *eu*». Sobra el *me*; «Acordo cedo» está bien y la app la acepta.
   - `t4pt14-18-07`, *propina*: «es español». Existe y es coima, como dice la nota. Pasarla a falsos amigos (como ya hace con *padres*, *raro*, *sucesso*).
   - `t4pt14-25-06`, «A cartucheira… linda»: corrige *linda*; el error es *cartucheira*.
   - `cx-c-11-03`, «Quando você chegou?»: «Falta *é*». Faltan dos palabras: «*é que*».
   - `gr4-13-02`, «As **classes** começam…»: la nota habla de *daqui a* y nunca de *aula*.

### Textos del enredo
13. `irvirver.por`: «Son los tres verbos más cortos del idioma, y en casi todos los tiempos se diferencian en una letra». No es cierto: *dar, ler, ser, ter, rir, pôr* son igual de cortos, y *vou / venho / vejo* no se parecen. **Poner:** «Son cortísimos y varias formas cambian en una letra: *vem* y *vê*, *vim* y *vi*, *vindo* y *vendo*».
14. «La que se le parece» elige mal: *foi* → «la que se le parece, *vi*»; *viemos* → *vemos* (la que se confunde es *vimos*); *virmos* → «*vimos* es «venimos»» (la útil es *viermos*). **Arreglo:** primero la del mismo tiempo y persona; si no se parece, callarse.
15. «Practicar · 11 preguntas» en `poder · pôr`, y son 8 en las semanas 6 y 8. **Contar la sesión real.**
16. Menor: si en `irvirver` 32 se elige *indo*, la hoja dice «*indo*: *ir*.» y nada más. Poner «*indo* es «yendo»».
17. Menor: «Con **d** es *poder*; con **s**, *pôr*» choca con *posso, possa, pudesse*. Empezar con «En el pasado:».

### Enigmas y lecciones
18. `en-02`, cruce 2: Luzia llega a la estación a las cuatro de la tarde (ahí le dicen «Boa tarde») y en la tienda le dicen «**Bom dia**. Nome e documentos». **→ «Boa tarde.»**
19. `en-04`: el diario «cierra en una hora» y todavía faltan los pies de foto, pero ya hay una carta de una lectora sobre la foto y «Mãe, **saí** no jornal!». **→** en la introducción, «la foto ya salió, sin nombres; mañana va de nuevo, con los pies que escribas vos».
20. `en-02` promete que el papel «queda a la vista» y al abrir está debajo de la pantalla (y = 856 de 844). **→** «queda abajo», o plegable arriba de las opciones.
21. Misma oración dos veces en una ronda: `s1-10-03` + `s1-10-29` («Essa mala é minha», 5 de 5 rondas de la semana 10) y `s1-11-17` + `s1-11-30` (las dos primeras que abrí en la 11). **Descartar por oración completa al armar la ronda.**
22. Lección 24·1, «antes ___ chova»: *que / quem / onde*. La trampa que acaba de explicar es *antes de que*. **Opciones: *que / de que / de*.**
23. Lección 11·1: el chequeo de tabla pidió «**tu** → falar», la persona que el curso casi no usa. **Sacar *tu* de los chequeos.**

## Los enredos: ¿le sirven?
Sí, mucho. **Se recuerdan y son ciertas** «Con la *m* de *vem* ya es «vine»: *vim*», «La que tiene *e*, como «viene», es de *vir*», «La que tiene *nh*…» y «El más traicionero: *quando eu vir*». **Las 63 oraciones están bien**; la única algo dura es «Eu venho do trabalho agora» (se diría *Estou vindo do trabalho*). **La pista saca de la duda** cuando el verbo es otro (*viu* es «vio», de *ver*. Necesitás «vino»). **Vuelve:** a los 3 días apareció «Otra vuelta, para que quede»; lo que falla es la memoria de qué confundió (punto 3). En la pantalla de la semana no se lo nombra: está adentro de «Prática» (y los enigmas, de «O caso»), o en la Biblioteca.

## Los enigmas
- **`en-02` Uma camélia no peito.** El mejor. *Roxo, oficina, esquisito, em frente, a gente*: cada mala lectura lleva a algo que pasa, sin cartel. Una sola salida.
- **`en-03` A lagosta e o canguru.** Muy bueno. Las dos frases bien traducidas que suenan raras (*acordou*, el canguro) evitan frenar todo.
- **`en-04` Os oito batutas.** Una sola solución. *Apelido* leído como «apellido» tienta de verdad, y el final (nadie preguntó el nombre del octavo) emociona.
- **`en-01` O papel que ainda não existia.** Cierra perfecto: 10, 15, 16, 17, 18 y 19 de junio, 500 − 488 = 12. *Ficarão / ficaram* es la trampa justa.
- El portugués, impecable salvo el «Bom dia».

## Pantallas
Medí desbordes en los dos enredos y los cuatro enigmas, en claro y en oscuro, y miré unas diez capturas (también hojas y un resultado): nada cortado ni encimado. En `en-04` los nombres van en una tira que se corre de costado: se ve uno y medio de siete.

## LO QUE ABURRE O FRENA
- Oraciones repetidas en la misma ronda (21) y opciones que vuelven en el mismo orden (3): se contesta por posición.
- La hoja que contesta con una pregunta (9).
- El enredo y los enigmas no se ven sin abrir un paso.

## LO QUE ENGANCHA
Los enigmas; leer eligiendo, con su porqué de un renglón; el mapa del enredo con el castellano debajo. Y la corrección acepta muy bien lo dicho de otra manera: de unas 80 respuestas correctas, tres salieron mal.

## Las 5 mejoras, por impacto
1. Que la corrección no mienta con *vir / ver / ir* (1, 2, 4 y 5).
2. Que anote todo lo que confundió, desde el primer error, y que mezcle las opciones al repetir (3).
3. Que la hoja conteste: nunca la pista repetida ni media nota (9 y 10).
4. Nombrar el enredo y el enigma en la pantalla de la semana.
5. Más enigmas como `en-02` y `en-03`: son lo que lo haría abrir la app el jueves.
