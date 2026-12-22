/* La Biblioteca en alemán: lo que docs/js/biblioteca.js necesita saber de
   la lengua.  Los libros y su glosario están en lang/de/biblioteca/ (los arma
   tools/lib/build_biblioteca.js de). */
(function (root) {
  "use strict";
  root.BIBLIO_DATA = {
    ui: {
      name: "Biblioteca",
      blurb: "Los hermanos Grimm, Hebel, Kafka, Storm, Zweig, Rosa Luxemburg, Kant: cuentos, novelas, cartas y ensayos de verdad, " +
             "de dominio público. Tocás una palabra y te dice qué significa.",
      lead: "Textos enteros para leer a tu ritmo, en el teléfono. Primero cuentos cortos; después, novelas y ensayos. " +
            "Tienen más de ochenta años: vas a ver formas antiguas (ward = wurde, dem Manne = dem Mann).",
      tip: "Son libros de verdad, con muchas palabras que el curso no enseña: ni al final llegás al 95 % que hace falta para leer sin ayuda. " +
           "Por eso conviene empezar donde entiendas <b>80 % o más</b> y tocar lo que falta.",
      science: "Con 95 % de palabras conocidas se lee con poca ayuda; con 98 %, solo (Hu y Nation 2000). Acá el porcentaje es más bajo y es aproximado: " +
               "cuenta las palabras que el curso ya te enseñó, los nombres propios y las que se entienden por el castellano. " +
               "Las otras las tenés al tocarlas."
    },
    // sin data/glossario.json ni frequenza.json: el glosario viene con los libros
    glosario: true,
    // con qué cobertura conviene empezar (los libros no llegan al 95 %)
    target: 80,
    cognates: [], stems: []
  };
})(typeof window !== "undefined" ? window : globalThis);
