/*
 * La crase en dos toques (docs/js/crase.js): à = la preposición a que pide
 * una palabra + el artículo a del sustantivo que sigue.  Cada oración dice
 * si pide (la palabra de antes) y si lleva (la de después); la forma sale
 * sola.  Van en tríos con las mismas palabras (vou à praia / visitei a
 * praia), porque lo que decide no es el sustantivo sino las dos cosas.
 *
 *   [oración, palabra de antes, ¿pide a?, palabra de después, ¿lleva artículo?,
 *    forma, por qué, traducción]
 */
(function (root) {
  "use strict";
  root.CRASE_DATA = {
    week: 36,
    q: [
      ["Vou ___ praia no domingo.", "vou", 1, "praia", 1, "à", "*ir a* + *a praia*. Con masculino: *vou ao cinema*.", "El domingo voy a la playa."],
      ["Os estudantes foram ___ ruas.", "foram", 1, "ruas", 1, "às", "*ir a* + *as ruas*. Con masculino: *foram aos bairros*.", "Los estudiantes salieron a la calle."],
      ["Entreguei o documento ___ secretária.", "entreguei", 1, "secretária", 1, "à", "*entregar* algo *a* alguien + *a secretária*. Con masculino: *entreguei ao secretário*.", "Le entregué el documento a la secretaria."],
      ["O ministro respondeu ___ críticas da imprensa.", "respondeu", 1, "críticas", 1, "às", "*responder a* + *as críticas*. Con masculino: *respondeu aos ataques*.", "El ministro respondió a las críticas de la prensa."],
      ["Ela se refere ___ ditadura dos anos 60.", "se refere", 1, "ditadura", 1, "à", "*referir-se a* + *a ditadura*. Con masculino: *se refere ao golpe*.", "Se refiere a la dictadura de los años 60."],
      ["Voltei ___ cidade onde nasci.", "voltei", 1, "cidade", 1, "à", "*voltar a* + *a cidade*. Con masculino: *voltei ao bairro*.", "Volví a la ciudad donde nací."],
      ["Ele deu um livro ___ filha mais nova.", "deu", 1, "filha", 1, "à", "*dar* algo *a* alguien + *a filha*. Con masculino: *deu um livro ao filho*.", "Le dio un libro a la hija menor."],
      ["A lei facilita o acesso ___ universidade.", "acesso", 1, "universidade", 1, "à", "*acesso a* + *a universidade*. Con masculino: *acesso ao crédito*.", "La ley facilita el acceso a la universidad."],
      ["O banco fica em frente ___ igreja.", "em frente", 1, "igreja", 1, "à", "*em frente a* + *a igreja*. Con masculino: *em frente ao mercado*.", "El banco queda enfrente de la iglesia."],
      ["O filme começa ___ nove horas.", "começa", 1, "nove horas", 1, "às", "La hora exacta: *a* + *as nove horas*. Igual que *ao meio-dia*.", "La película empieza a las nueve."],

      ["Ela começou ___ trabalhar em 1990.", "começou", 1, "trabalhar", 0, "a", "*começar a* sí, pero *trabalhar* es un verbo: no lleva artículo.", "Empezó a trabajar en 1990."],
      ["Aprendi ___ cozinhar com a minha avó.", "aprendi", 1, "cozinhar", 0, "a", "*aprender a* sí, pero *cozinhar* es un verbo: no lleva artículo.", "Aprendí a cocinar con mi abuela."],
      ["Em julho vou ___ Salvador.", "vou", 1, "Salvador", 0, "a", "*ir a* sí, pero *Salvador* va sin artículo: *volto de Salvador*, no «da».", "En julio voy a Salvador."],
      ["O presidente voltou ___ Brasília.", "voltou", 1, "Brasília", 0, "a", "*voltar a* sí, pero *Brasília* va sin artículo: *saiu de Brasília*.", "El presidente volvió a Brasilia."],
      ["Dei a chave ___ ela.", "dei", 1, "ela", 0, "a", "*dar* algo *a* alguien sí, pero *ela* no lleva artículo.", "Le di la llave a ella."],
      ["Já perguntei ___ você três vezes.", "perguntei", 1, "você", 0, "a", "*perguntar* algo *a* alguien sí, pero *você* no lleva artículo.", "Ya te pregunté tres veces."],
      ["Não contei nada ___ ninguém.", "contei", 1, "ninguém", 0, "a", "*contar* algo *a* alguien sí, pero *ninguém* no lleva artículo.", "No le conté nada a nadie."],
      ["Ele entregou a carta ___ uma jornalista.", "entregou", 1, "uma jornalista", 0, "a", "*entregar* algo *a* alguien sí, pero ya está *uma*: no entra otro artículo.", "Le entregó la carta a una periodista."],
      ["Ela se refere ___ esta lei.", "se refere", 1, "esta lei", 0, "a", "*referir-se a* sí, pero con *esta* no va artículo.", "Se refiere a esta ley."],
      ["Voltamos ___ falar do assunto ontem.", "voltamos", 1, "falar", 0, "a", "*voltar a* sí, pero *falar* es un verbo: no lleva artículo.", "Ayer volvimos a hablar del tema."],

      ["Visitei ___ praia de Ipanema.", "visitei", 0, "praia", 1, "a", "*visitar* no pide nada: queda el artículo. Con masculino: *visitei o museu*.", "Visité la playa de Ipanema."],
      ["A polícia ocupou ___ ruas do centro.", "ocupou", 0, "ruas", 1, "as", "*ocupar* no pide nada: queda el artículo. Con masculino: *ocupou os prédios*.", "La policía ocupó las calles del centro."],
      ["Ninguém viu ___ secretária hoje.", "viu", 0, "secretária", 1, "a", "Nuestro «vio *a* la secretaria» no existe: *ver* no pide *a*. Con masculino: *viu o secretário*.", "Hoy nadie vio a la secretaria."],
      ["O jornal publicou ___ críticas do deputado.", "publicou", 0, "críticas", 1, "as", "*publicar* no pide nada: queda el artículo. Con masculino: *publicou os textos*.", "El diario publicó las críticas del diputado."],
      ["O povo derrubou ___ ditadura.", "derrubou", 0, "ditadura", 1, "a", "*derrubar* no pide nada: queda el artículo. Con masculino: *derrubou o governo*.", "El pueblo derribó la dictadura."],
      ["Eu adoro ___ cidade onde nasci.", "adoro", 0, "cidade", 1, "a", "*adorar* no pide nada: queda el artículo. Con masculino: *adoro o bairro*.", "Me encanta la ciudad donde nací."],
      ["Ela criou ___ filha sozinha.", "criou", 0, "filha", 1, "a", "Nuestro «criar *a* la hija» no existe: *criar* no pide *a*. Con masculino: *criou o filho*.", "Ella sola crio a la hija."],
      ["A lei de cotas mudou ___ universidade.", "mudou", 0, "universidade", 1, "a", "*mudar* algo no pide nada: queda el artículo. Con masculino: *mudou o país*.", "La ley de cupos cambió la universidad."],
      ["Os turistas fotografam ___ igreja.", "fotografam", 0, "igreja", 1, "a", "*fotografar* no pide nada: queda el artículo. Con masculino: *fotografam o mercado*.", "Los turistas le sacan fotos a la iglesia."],
      ["Conheço ___ irmã do Pedro.", "conheço", 0, "irmã", 1, "a", "Nuestro «conozco *a* la hermana» no existe: *conhecer* no pide *a*. Con masculino: *conheço o irmão*.", "Conozco a la hermana de Pedro."]
    ]
  };
  if (typeof module === "object" && module.exports) module.exports = root.CRASE_DATA;
})(typeof window !== "undefined" ? window : globalThis);
