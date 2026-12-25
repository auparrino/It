# Jugar portugués como alumno: ¿se llega a avanzado desde cero?

Diciembre de 2026. Mismo juego que en italiano (`2026-12-alumno-italiano.md`), más corto:
se repasó lo que enseña cada semana (temas y palabras), se midió el vocabulario y se
escribieron 102 respuestas en la app, dos por semana. Lo jugó una IA, no una persona, y no
se volvieron a leer enteras las 52 lecciones.

## Respuesta corta

- **Gramática: C1.** Futuro do subjuntivo, infinitivo pessoal, crase y registro formal, todo está.
- **Vocabulario: era el hueco, igual que en italiano.** Entre las 2.000 más usadas el camino
  enseñaba la mitad (77 % contando las que se adivinan). Faltaban *céu, perigo, doença, risco,
  esforço, endereço, vergonha*. Sobraban, en cambio, muchas palabras de barrio y de trámite.
- **Leer y escribir: B2** con lo obligatorio. Leer es lo más fácil desde el castellano.
- **Escuchar y hablar no se certifican acá**, y en portugués pesan más: lo escrito se entiende
  mucho antes que lo hablado.

## Lo que confunde

| Semanas | Por el castellano | Por el inglés |
|---|---|---|
| 1-12 | *acordar, esquisito, polvo*; el género de *o nariz, o sangue, a mensagem* | *data, lanche, puxar* |
| 14-25 | el pasado compuesto: «he comido» es *comi*, no *tenho comido* | *costume, resumo* |
| 27-38 | futuro do subjuntivo donde va «cuando venga» | *pretender, assumir, realizar, atualmente, eventualmente* |
| 40-51 | sinónimos cultos que en castellano son otra cosa: *contestar, propina* | *decepção, parente* |

## Un mail en cada corte, con lo aprendido

- **13:** «Oi, Ana. Hoje não posso ir: estou doente. Terminei o trabalho ontem. Até amanhã!» Alcanza.
- **26:** «Boa tarde. Escrevo porque recebi o produto quebrado. Gostaria de trocar. Espero que seja possível.»
  Correcto. Faltaba *o prejuízo, o prazo, a devolução*.
- **39:** «Se houver algum problema, me avisem. Quando o relatório estiver pronto, a gente marca uma reunião.»
  B2 real. Faltaban verbos comunes: *evitar, enfrentar, alcançar*.
- **52:** «Prezada Sra. Lima, em atenção à sua solicitação, encaminho o relatório. Cumpre salientar que os
  prazos foram revistos. Fico no aguardo.» Registro de C1.

## Las respuestas

La app aceptó 98 de 102. Las otras cuatro: *almoço aqui todo dia* por «como acá», *ao Recife*
y *viu?* por «¿viste?», que valían y ya se aceptan; y *Rosario* sin tilde, que se corrigió bien.

## Qué se corrigió (4.8)

1. **«Más palabras»**: 16 por semana, de la 5 a la 51 (`tools/pt/vocab/mais.py`), con artículo.
2. **Un error de los cuatro idiomas**: si una palabra con artículo se preguntaba dentro de su
   ejemplo, la ficha que la presenta no aparecía. Lo controla `tools/lib/test_mas.js`.
3. **El inglés**: lección 35.8 con siete ejercicios y los falsos amigos que tira el inglés, en el Lab.
4. **Las tres respuestas buenas** que se rechazaban.
