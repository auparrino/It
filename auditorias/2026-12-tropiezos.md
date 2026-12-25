# Qué contesta la app a un error típico (diciembre de 2026)

Las partidas anteriores miraban los ejercicios. Esta vez se miró la respuesta: se tomaron las
traducciones del curso, se les metió a propósito un error de los que comete quien habla castellano
(*mit den Bus*, *als* por *wenn*, *lleva* por *leva*, *molti bene*) y se leyó lo que decía la app.
Entre treinta y cuarenta clases de error por idioma. Los ejercicios y los chequeos de las lecciones están sanos (se
leyeron los de alemán, semanas 1 a 37); lo que fallaba era la corrección.

## Lo que se encontró

| | antes | ahora |
|---|---|---|
| Alemán y griego: una palabra chica por otra (*als / wenn*, *seit / vor*, *zu Berlin*) | «No la tengo anotada: puede que valga» | la pregunta que decide, los dos dibujos y la regla |
| Alemán y griego: el caso (*mit den Zug*) | «*den* es «el, al (masculino, acusativo)»» | «Va *dem*, dativo, porque va después de «mit»» |
| Alemán: el verbo fuera de lugar | «Cambia el orden» | «Con *weil*, el verbo conjugado va al final de su parte» |
| Alemán: la *ß* | partía la palabra en dos al comparar: sin pista | se compara como *ss* |
| Alemán: tocar *konnte* y *könnte* | lo mismo para las dos | «podía», «podría»; igual con *wusste / wüsste*, *hatte / hätte*… |
| Griego: *πότε* por *ποτέ* | «casi», una tilde | mal, y qué es cada una |
| Italiano y portugués: una palabra en castellano (*lleva*, *boca*, *dia*) | «existe», o «puede que valga» | que es castellano |
| Se mostraba una respuesta buena y se explicaba otra | «era *appuntamenti*… acá va *impegni*» | la misma |
| El sustantivo cambiado (*molte citazioni*) | se corregía la concordancia, que estaba bien | se corrige el sustantivo |
| *Embora é caro*, *benché è ricco* | «acá se quiere algo, o se duda» (falso: es un hecho) | lo pide la palabra |
| *Tenemos visto Daniele che aspettava* | bien | mal |

## Cómo está hecho

- `docs/js/tropiezos.js` y `docs/lang/{de,el}/tropiezos_data.js`: el orden, la terminación, lo que falta, el
  artículo (género o caso, con el porqué que ya usaban las lecturas en color) y las parejas, cada una con las
  oraciones en las que su regla es cierta. Ningún caso se nombra antes de la semana que lo explica.
- El dibujo sale de las claves del duelo de esa pareja (`Claves.entre`).
- Italiano y portugués: `diagnosi.js`, y `disp` en `contrastes_data.js` para los modos que pide una palabra.

Lo controlan `tools/lib/test_tropiezos.js` y los casos nuevos de `tools/lib/test_corrige.js`.

## Lo que queda

- Dos o tres errores en la misma oración se explican de a uno si cada palabra está en su lugar; si además cambia el orden o falta algo, solo se marcan.
- Los cambios de preposición detrás de un verbo que no está en los contrastes solo dicen qué es cada una.
