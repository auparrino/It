# Los verbos que se enredan (diciembre de 2026)

El dueño: «En portugués me confundo el vai, ver, vir y esos verbos. Extrapolalo a las otras
lenguas y buscá cómo encarar esa situación».

## Qué pasa

No falta una regla: son formas cortas que se parecen y compiten (*vai / vem / vê*, *foi / veio /
viu*, *vier / vir*). Laufer (1988) las llama *synforms*. Practicar cada verbo por su lado no las
separa; hay que verlas juntas y tener que decidir entre ellas. En cada idioma hay varios grupos así:

| | los que se pisan | dónde |
|---|---|---|
| portugués | ir · vir · ver; poder · pôr | *vim / vi*, *viram / vieram*, *quando eu vir / vier*; *pude / pus*, *pôde / pode* |
| italiano | andare · venire · vedere; dare · dire · dovere | *verrò / vedrò*, *verrei / vedrei / vorrei*; *darò / dirò / dovrò* |
| alemán | kennen · können · wissen; gehen · geben · sehen; sein · werden · wollen | *kannte / konnte / könnte*; *geht / gibt / sieht*; *war / wurde / wollte*, *will / wird* |
| griego | βλέπω · λέω · πίνω · πάω; μπαίνω · βγαίνω · βρίσκω | *δω / πω / πιω*, *είδα / είπα / ήπια*; *μπω / βγω / βρω* |

## Qué se hizo (`docs/js/enredos.js`, `docs/lang/<código>/enredos_data.js`)

1. **El mapa**: los verbos en columnas, tiempo por tiempo, con el castellano debajo. El castellano
   tiene el mismo juego (*fue / vino / vio*), y es de donde se agarra el que lo habla.
2. **Las claves**: dos o tres por tiempo, de letra y no de regla («*Vi* es «vi»; con la **m** de
   *vem* ya es «vine»: *vim*»). A la vista, las de lo que se confundió.
3. **La ronda**: de qué verbo es esta forma, cuál va en la oración (las opciones son siempre las
   de los otros verbos en el mismo tiempo y persona, y la que más se le parece) y escribirla. La
   pista del primer error dice qué se puso: «*viu* es «vio», de *ver*. Necesitás «vinimos»».
4. **Vuelve**: a los 3, 7 y 21 días, empezando por lo confundido. Mezclar formas verbales
   parecidas ayudó cuando se repartió en varias sesiones, y no en una sola (Pan, Lovelett, Phun
   y Rickard 2019, con verbos del español). Sobre esto la evidencia es despareja: en gramática de
   segundas lenguas, intercalar no siempre gana.
5. **Se da cuenta solo**: si en cualquier ejercicio se pone una forma de un verbo por la de otro
   que se le parece, lo anota (`Enredos.nota`); a la segunda, la pantalla de inicio lo ofrece. Si
   el par no tiene enredo escrito, lo arma con las oraciones del curso (`Enredos.auto`).

Lo controlan `tools/lib/check_enredos.js` (cada forma existe y es del verbo que dice, ningún
tiempo antes de su semana, rivales de verdad, lo confundido vuelve) y `test_norma43.py`.

Fuentes: Laufer, B. (1988), «The concept of synforms»,
<https://cris.haifa.ac.il/en/publications/the-concept-of-synforms-similar-lexical-forms-in-vocabulary-acqui/>;
Pan y otros (2019), <https://sc-pan.github.io/pdf/PLPR_2019.pdf>.
