/*
 * Las obras de la Biblioteca: de dónde salen (Project Gutenberg, espejado
 * en GitHub por GITenberg) y cómo se parten en capítulos o cuentos.  Las
 * lee tools/lib/build_biblioteca.js.
 *
 * Todas de autores muertos hace más de 70 años (dominio público).  El orden
 * de cada idioma es el de la biblioteca: cuentos cortos primero, novelas
 * después; build_biblioteca.js lo confirma con la cobertura léxica.  (Cuore
 * y las novelle de Verga no están en GITenberg en italiano: solo en
 * traducción.)
 *
 * Por obra:
 *   repo, file, enc      el repositorio de GITenberg y el .txt (latin1 o utf8)
 *   from: [texto, n]     la línea (recortada) donde empieza el cuerpo: la
 *                        n-ésima vez que aparece después del encabezado
 *   to                   la primera línea que ya no es cuerpo (regex)
 *   stories              [título moderno, línea del encabezado] de cada
 *                        cuento, en orden (colecciones)
 *   parts                encabezados de parte (Primeira parte…), regex
 *   chapter              regex de los capítulos (numeración romana en
 *                        secuencia: I, II, III…; «PRIMEIRO» vale I)
 *   subtitle             largo máximo del renglón que sigue al número y
 *                        es el título del capítulo (0: ninguno)
 *   group                palabras por unidad de lectura (capítulos cortos
 *                        se juntan); split: una unidad más larga que esto
 *                        se parte en sus capítulos
 *   drop                 renglones que se tiran (FIM DA…, numeración de
 *                        los cuentos…)
 *
 * El alemán y el griego (de, el) salen directo de www.gutenberg.org (no
 * todos están en GITenberg) y los arma tools/lib/build_biblioteca_deel.js.
 * Ahí cada obra dice:
 *   src                  los números de Gutenberg; el .txt es
 *                        www.gutenberg.org/cache/epub/<n>/pg<n>.txt
 *   units                en el orden de la app: [título, encabezado(s), src]:
 *                        el encabezado es el bloque entero (sus renglones
 *                        unidos por un espacio); con una lista se juntan
 *                        varios textos cortos en una unidad, cada uno con su
 *                        subtítulo ([encabezado, subtítulo] para darlo a mano,
 *                        «» para ninguno); src es el índice en la lista «src»
 *   auto                 cómo reconocer los encabezados de los textos que NO
 *                        se eligieron, para cortar ahí: «gap» (tres renglones
 *                        en blanco antes) o «ilus» (una lámina antes)
 *   end                  el primer renglón que ya no es cuerpo (regex)
 *   sub                  renglones que son subtítulos dentro de una unidad
 *   max                  una unidad más larga se parte cerca de «cut» palabras
 *   verse                los bloques con sangría son versos: un renglón, un
 *                        párrafo
 *   fix                  erratas de la digitalización: [mal, bien]
 *   names                nombres propios que el texto no delata solo
 */
"use strict";

var ROMAN = "[IVXLC]+";

module.exports = {
  pt: [
    {
      id: "historias-sem-data", title: "Histórias sem data", author: "Machado de Assis", died: 1908, year: 1884,
      kind: "cuentos", gutenberg: 33056, repo: "Historias-Sem-Data_33056", file: "33056-8.txt", enc: "latin1",
      from: ["A EGREJA DO DIABO", 1], to: /^\*\*\* ?END OF/,
      stories: [["A igreja do Diabo", "A EGREJA DO DIABO"], ["O lapso", "O LAPSO"], ["Último capítulo", "ULTIMO CAPITULO"],
        ["Cantiga de esponsais", "CANTIGA DE ESPONSAES"], ["Singular ocorrência", "SINGULAR OCCURRENCIA"],
        ["Galeria póstuma", "GALERIA POSTHUMA"], ["Capítulo dos chapéus", "CAPITULO DOS CHAPÉOS"],
        ["Conto alexandrino", "CONTO ALEXANDRINO"], ["Primas de Sapucaia!", "PRIMAS DE SAPUCAIA!"],
        ["Uma senhora", "UMA SENHORA."], ["Anedota pecuniária", "ANECDOTA PECUNIARIA"], ["Fulano", "FULANO"],
        ["A segunda vida", "A SEGUNDA VIDA"], ["Noite de almirante", "NOITE DE ALMIRANTE"],
        ["Manuscrito de um sacristão", "MANUSCRITO DE UM SACHRISTÃO"], ["Ex cathedra", "EX CATHEDRA"],
        ["A senhora do Galvão", "A SENHORA DO GALVÃO"], ["As academias de Sião", "AS ACADEMIAS DE SIÃO"]],
      chapter: new RegExp("^(CAPITULO )?" + ROMAN + "\\.?$"), subtitle: 70, group: 0, split: 9000,
      drop: [/^FIM D/]
    },
    {
      id: "papeis-avulsos", title: "Papéis avulsos", author: "Machado de Assis", died: 1908, year: 1882,
      kind: "cuentos", gutenberg: 57001, repo: "Papeis-Avulsos_57001", file: "57001-0.txt", enc: "utf8",
      from: ["O ALIENISTA", 1], to: /^INDICE$/,
      stories: [["O alienista", "O ALIENISTA"], ["Teoria do medalhão", "THEORIA DO MEDALHÃO"],
        ["A chinela turca", "A CHINELA TURCA[1]"], ["Na arca", "NA ARCA"], ["D. Benedita", "D. BENEDICTA"],
        ["O segredo do bonzo", "O SEGREDO DO BONZO[1]"], ["O anel de Polícrates", "O ANNEL DE POLYCRATES"],
        ["O empréstimo", "O EMPRESTIMO"], ["A sereníssima república", "A SERENISSIMA REPUBLICA[1]"],
        ["O espelho", "O ESPELHO"], ["Uma visita de Alcibíades", "UMA VISITA DE ALCIBIADES[1]"],
        ["Verba testamentária", "VERBA TESTAMENTARIA"]],
      chapter: new RegExp("^(CAPITULO )?" + ROMAN + "\\.?$"), subtitle: 70, group: 0, split: 9000,
      drop: [/^FIM D/]
    },
    {
      id: "contos-eca", title: "Contos", author: "Eça de Queirós", died: 1900, year: 1902,
      kind: "cuentos", variant: "pt-PT", gutenberg: 31347, repo: "Contos_31347", file: "31347-8.txt", enc: "latin1",
      from: ["SINGULARIDADES DE UMA RAPARIGA LOURA", 1], to: /^FIM$/,
      stories: [["Singularidades de uma rapariga loura", "SINGULARIDADES DE UMA RAPARIGA LOURA"],
        ["Um poeta lírico", "UM POETA LÍRICO"], ["No moinho", "NO MOINHO"], ["Civilização", "CIVILIZAÇÃO"],
        ["O tesouro", "O TESOIRO"], ["Frei Genebro", "FREI GENEBRO"], ["Adão e Eva no Paraíso", "ADÃO E EVA NO PARAÍSO"],
        ["A aia", "A AIA"], ["O defunto", "O DEFUNTO"], ["José Matias", "JOSE MATIAS"], ["A perfeição", "A PERFEIÇÃO"],
        ["O suave milagre", "O SUAVE MILAGRE!"]],
      chapter: new RegExp("^" + ROMAN + "$"), subtitle: 0, group: 0, split: 9000, drop: []
    },
    {
      id: "o-mandarim", title: "O mandarim", author: "Eça de Queirós", died: 1900, year: 1880,
      kind: "novela corta", variant: "pt-PT", gutenberg: 16384, repo: "O-Mandarim_16384", file: "16384-8.txt", enc: "latin1",
      from: ["PROLOGO", 1], to: /^PORTO--TYP/,
      prologue: "Prólogo",
      chapter: new RegExp("^" + ROMAN + "$"), subtitle: 0, group: 2600, drop: [/^\(COMEDIA INEDITA\)\.$/]
    },
    {
      id: "dom-casmurro", title: "Dom Casmurro", author: "Machado de Assis", died: 1908, year: 1899,
      kind: "novela", gutenberg: 55752, repo: "Dom-Casmurro_55752", file: "55752-8.txt", enc: "latin1",
      from: ["I", 1], to: /^FIM$|^INDICE$|^End of the Project/,
      chapter: new RegExp("^" + ROMAN + "\\.?$"), subtitle: 70, group: 2600, drop: []
    },
    {
      id: "memorial-de-aires", title: "Memorial de Aires", author: "Machado de Assis", died: 1908, year: 1908,
      kind: "novela", gutenberg: 55797, repo: "Memorial-de-Ayres_55797", file: "55797-0.txt", enc: "utf8",
      from: ["9 de Janeiro.", 1], to: /^FIM$/,
      chapter: /^\d{1,2} de [A-ZÀ-Úa-zçã]+\.?$/, dated: true, subtitle: 0, group: 2600, drop: [/^1[89]\d\d$/]
    },
    {
      id: "quincas-borba", title: "Quincas Borba", author: "Machado de Assis", died: 1908, year: 1891,
      kind: "novela", gutenberg: 55682, repo: "Quincas-Borba_55682", file: "55682-8.txt", enc: "latin1",
      from: ["CAPITULO PRIMEIRO", 1], to: /^FIM$/,
      chapter: new RegExp("^CAPITULO (PRIMEIRO|" + ROMAN + ")$"), subtitle: 0, group: 2600, drop: []
    },
    {
      id: "policarpo-quaresma", title: "Triste fim de Policarpo Quaresma", author: "Lima Barreto", died: 1922, year: 1915,
      kind: "novela", gutenberg: 67535, repo: "Triste-Fim-de-Polycarpo-Quaresma_67535", file: "67535-0.txt", enc: "utf8",
      from: ["PRIMEIRA PARTE", 1], to: /^FIM$|^\*\*\* ?END OF/,
      parts: /^(PRIMEIRA|SEGUNDA|TERCEIRA) PARTE$/,
      chapter: new RegExp("^" + ROMAN + "$"), subtitle: 70, group: 0, drop: []
    },
    {
      id: "o-cortico", title: "O cortiço", author: "Aluísio Azevedo", died: 1913, year: 1890,
      kind: "novela", gutenberg: 69187, repo: "O-Cortico_69187", file: "69187-0.txt", enc: "utf8",
      from: ["I", 1], to: /^FIM$|^\*\*\* ?END OF/,
      chapter: new RegExp("^" + ROMAN + "$"), subtitle: 0, group: 0, drop: []
    }
  ],

  it: [
    {
      id: "pinocchio", title: "Le avventure di Pinocchio", author: "Carlo Collodi", died: 1890, year: 1883,
      kind: "novela", gutenberg: 52484, repo: "Le-avventure-di-Pinocchio-Storia-di-un-burattino_52484", file: "52484-0.txt", enc: "utf8",
      from: ["I.", 1], to: /^FINE\.$/,
      chapter: new RegExp("^" + ROMAN + "\\.$"), subtitle: 260, group: 2200, drop: []
    },
    {
      id: "cavallo-nella-luna", title: "Un cavallo nella luna", author: "Luigi Pirandello", died: 1936, year: 1918,
      kind: "cuentos", gutenberg: 56775, repo: "Un-cavallo-nella-luna-Novelle_56775", file: "56775-0.txt", enc: "utf8",
      from: ["UN CAVALLO NELLA LUNA.", 2], to: /^INDICE\.$/,
      stories: [["Un cavallo nella luna", "UN CAVALLO NELLA LUNA."], ["Il capretto nero", "IL CAPRETTO NERO."],
        ["I pensionati della memoria", "I PENSIONATI DELLA MEMORIA."], ["Rondone e rondinella", "RONDONE E RONDINELLA."],
        ["Il gatto, un cardellino e le stelle", "IL GATTO, UN CARDELLINO E LE STELLE."], ["Donna Mimma", "_DONNA MIMMA._"],
        ["La vendetta del cane", "LA VENDETTA DEL CANE."], ["Il saltamartino", "IL SALTAMARTINO."],
        ["Quando si comprende", "QUANDO SI COMPRENDE."], ["Visitare gl'infermi", "VISITARE GL'INFERMI."],
        ["L'abito nuovo", "L'ABITO NUOVO."]],
      chapter: new RegExp("^" + ROMAN + "\\.$"), subtitle: 0, group: 0, split: 9000, drop: []
    },
    {
      id: "come-l-onda", title: "Come l'onda…", author: "Luigi Capuana", died: 1915, year: 1921,
      kind: "cuentos", gutenberg: 42610, repo: "Come-l-onda...Novelle_42610", file: "42610-8.txt", enc: "latin1",
      from: ["JELA.", 1], to: /^FINE\.$/,
      stories: [["Jela", "JELA."], ["Orrori", "ORRORI."], ["Sogno vivente", "SOGNO VIVENTE."],
        ["La bella bruttina", "LA BELLA BRUTTINA."], ["Marito giustiziere", "MARITO GIUSTIZIERE."], ["Il suo amore", "IL SUO AMORE."],
        ["Ci siamo?", "CI SIAMO?"], ["L'uomo rappresentativo", "L'UOMO RAPPRESENTATIVO."], ["Nella pensione", "NELLA PENSIONE."],
        ["Al bivio", "AL BIVIO."], ["L'ostacolo", "L'OSTACOLO."], ["Il mistero di don Ciccio", "IL MISTERO DI DON CICCIO."]],
      chapter: /^$^/, subtitle: 0, group: 0, split: 0, drop: [new RegExp("^" + ROMAN + "\\.$")]
    },
    {
      id: "novelle-de-amicis", title: "Novelle", author: "Edmondo De Amicis", died: 1908, year: 1878,
      kind: "cuentos", gutenberg: 58341, repo: "Novelle_58341", file: "58341-0.txt", enc: "utf8",
      from: ["GLI AMICI DI COLLEGIO.", 1], to: /^FINE\.$/,
      stories: [["Gli amici di collegio", "GLI AMICI DI COLLEGIO."], ["Camilla", "CAMILLA."], ["Furio", "FURIO."],
        ["Un gran giorno", "UN GRAN GIORNO."], ["Alberto", "ALBERTO."], ["Fortezza", "FORTEZZA."],
        ["La casa paterna", "LA CASA PATERNA."]],
      chapter: new RegExp("^" + ROMAN + "\\.$"), subtitle: 0, group: 0, split: 7000, drop: [/^RACCONTO\.$/]
    },
    {
      id: "nuove-paesane", title: "Nuove «Paesane»", author: "Luigi Capuana", died: 1915, year: 1898,
      kind: "cuentos", gutenberg: 42608, repo: "Nuove--Paesane-_42608", file: "42608-8.txt", enc: "latin1",
      from: ["IL BARONE DI FONTANE ASCIUTTE", 1], to: /^FINE\.$/,
      stories: [["Il barone di Fontane Asciutte", "IL BARONE DI FONTANE ASCIUTTE"], ["Un tipo", "UN TIPO"],
        ["Il «mulo» di Rosa", "IL «MULO» DI ROSA"], ["Un eccentrico", "UN ECCENTRICO"], ["Il fascio del cavaliere", "IL FASCIO DEL CAVALIERE"],
        ["Le verginelle", "LE VERGINELLE"], ["Donna Stràula", "DONNA STRÀULA"], ["La casa nuova", "LA CASA NUOVA"]],
      chapter: new RegExp("^" + ROMAN + "\\.?$"), subtitle: 0, group: 0, split: 9000, drop: []
    },
    {
      id: "robinson-italiani", title: "I Robinson italiani", author: "Emilio Salgari", died: 1911, year: 1897,
      kind: "novela", gutenberg: 61209, repo: "I-Robinson-italiani_61209", file: "61209-0.txt", enc: "utf8",
      from: ["CAPITOLO I", 1], to: /^INDICE$/,
      chapter: new RegExp("^CAPITOLO " + ROMAN + "$"), subtitle: 70, group: 0, drop: [/^(\. ){3,}\.?$/]
    },
    {
      id: "dopo-il-divorzio", title: "Dopo il divorzio", author: "Grazia Deledda", died: 1936, year: 1902,
      kind: "novela", gutenberg: 43226, repo: "Dopo-il-divorzio_43226", file: "43226-0.txt", enc: "utf8",
      from: ["I.", 1], to: /^FINE\.$/,
      parts: /^PARTE (PRIMA|SECONDA)$/,
      chapter: new RegExp("^" + ROMAN + "\\.$"), subtitle: 0, group: 0, drop: [/^FINE DELLA PARTE/, /^G\. D\.$/]
    }
  ],

  de: [
    {
      id: "hebel", fix: [["er sei er wär", "er sei, er wär"], ['einer sagte. "', 'einer sagte: "'], ['sagte: Yon Bruchsal"', 'sagte: "Von Bruchsal"'], ["von Bretten`, sagte", 'von Bretten", sagte'],
        ["dachte er. Wenn ihnen", 'dachte er. "Wenn ihnen'], ["sagte er, wenn nur Ihr", 'sagte er, "wenn nur Ihr'], ["Feuersbrunst aus die bald", "Feuersbrunst aus, die bald"], ["unter der Spiegelrahmen", "unter dem Spiegelrahmen"]], title: "Kannitverstan und andere Geschichten", author: "Johann Peter Hebel", died: 1826, year: 1811,
      kind: "cuentos", src: [7810], ss: true, auto: "gap", names: ["egetmeier", "segringen", "brienne", "rotterdam", "falun", "neisse", "pensa", "hersfeld", "franziska", "klingenberger", "leiden", "mendelssohn", "amsterdam", "schliengen", "napoleon"], verse: true,
      note: "historias de una o dos páginas",
      noteLong: "Elegimos las más cortas y divertidas del «Schatzkästlein des rheinischen Hausfreundes», que se vendía en un almanaque popular. Kafka las adoraba.",
      units: [
        ["Kannitverstan · Der kluge Richter · Drei Wünsche", ["Kannitverstan", "Der kluge Richter", "Drei Wünsche"]],
        ["Der Barbierjunge von Segringen · Der Star von Segringen · Das seltsame Rezept",
          ["Der Barbierjunge von Segringen", "Der Star von Segringen", "Das seltsame Rezept"]],
        ["Unverhofftes Wiedersehen · Kaiser Napoleon und die Obstfrau", ["Unverhofftes Wiedersehen", "Kaiser Napoleon und die Obstfrau in Brienne"]],
        ["Der geheilte Patient · Der silberne Löffel", ["Der geheilte Patient", "Der silberne Löffel"]],
        ["König Friedrich und sein Nachbar · Moses Mendelssohn · Seltsamer Spazierritt · Der kluge Sultan",
          ["König Friedrich und sein Nachbar", "Moses Mendelssohn", "Seltsamer Spazierritt", "Der kluge Sultan"]],
        ["Das wohlfeile Mittagessen · Der Zahnarzt · Die Ohrfeige · Das Mittagessen im Hof",
          ["Das wohlfeile Mittagessen", "Der Zahnarzt", "Die Ohrfeige", "Das Mittagessen im Hof"]],
        ["Der Husar in Neisse · Der Kommandant und die badischen Jäger", ["Der Husar in Neisse", "Der Kommandant und die badischen Jäger in Hersfeld"]],
        ["Das Bombardement von Kopenhagen · Unglück der Stadt Leiden", ["Das Bombardement von Kopenhagen", "Unglück der Stadt Leiden"]],
        ["Merkwürdige Gespenstergeschichte", ["Merkwürdige Gespenstergeschichte"]],
        ["Der Schneider in Pensa", ["Der Schneider in Pensa"]],
        ["Franziska · Die gute Mutter", ["Franziska", "Die gute Mutter"]]
      ],
      end: /^$^/
    },
    {
      id: "grimm", title: "Märchen", author: "Jacob und Wilhelm Grimm", died: 1863, diedNote: "Wilhelm Grimm murió en 1859 y Jacob en 1863", year: 1812,
      kind: "cuentos", src: [77905], verse: true,
      units: [
        ["Der Froschkönig", "Der Froschkönig oder der eiserne Heinrich"],
        ["Die Wichtelmänner · Die Lebenszeit", ["Die Wichtelmänner", "Die Lebenszeit"]],
        ["Die Bremer Stadtmusikanten", "Die Bremer Stadtmusikanten"], ["Rotkäppchen", "Rotkäppchen"],
        ["Der Wolf und die sieben jungen Geißlein", "Der Wolf und die sieben jungen Geisslein"],
        ["Frau Holle", "Frau Holle"], ["Dornröschen", "Dornröschen"], ["Rapunzel", "Rapunzel"],
        ["Rumpelstilzchen", "Rumpelstilzchen"], ["Hans im Glück", "Hans im Glück"], ["Der Gevatter Tod", "Der Gevatter Tod"],
        ["Hänsel und Gretel", "Hänsel und Gretel"], ["Schneewittchen", "Sneewittchen"], ["Aschenputtel", "Aschenputtel"],
        ["König Drosselbart", "König Drosselbart"], ["Die kluge Bauerntochter", "Die kluge Bauerntochter"],
        ["Der Geist im Glas", "Der Geist im Glas"], ["Das tapfere Schneiderlein", "Das tapfere Schneiderlein"],
        ["Sechse kommen durch die ganze Welt", "Sechse kommen durch die ganze Welt"],
        ["Von einem, der auszog, das Fürchten zu lernen", "Märchen von einem, der auszog das Fürchten zu lernen"],
        ["Der Teufel mit den drei goldenen Haaren", "Der Teufel mit den drei goldenen Haaren"]
      ],
      auto: "ilus", heads: ["Tischchen Goldesel, Knüppel aus deck dich, und dem Sack"],
      sub: /^(Erstes|Zweites|Drittes) Märchen\.$/, end: /^Inhalt$/
    },
    {
      id: "kafka-landarzt", title: "Ein Landarzt", author: "Franz Kafka", died: 1924, year: 1919,
      kind: "cuentos", src: [21989], names: ["bucephalus", "bukephalus", "alexander", "alexanders", "philipp", "rosa", "schmar", "wese", "pallas", "odradek", "hagenbeck", "peter", "josef", "macedonien"],
      note: "«Ante la ley» y otros textos cortos",
      units: [["Vor dem Gesetz", "Vor dem Gesetz."], ["Das nächste Dorf · Eine kaiserliche Botschaft · Die Sorge des Hausvaters", ["Das nächste Dorf.", "Eine kaiserliche Botschaft.", "Die Sorge des Hausvaters."]],
        ["Der neue Advokat · Auf der Galerie · Ein altes Blatt", ["Der neue Advokat.", "Auf der Galerie.", "Ein altes Blatt."]],
        ["Ein Brudermord · Ein Traum", ["Ein Brudermord.", "Ein Traum."]], ["Schakale und Araber", "Schakale und Araber."],
        ["Elf Söhne", "Elf Söhne."], ["Ein Besuch im Bergwerk", "Ein Besuch im Bergwerk."],
        ["Ein Bericht für eine Akademie", "Ein Bericht für eine Akademie."], ["Ein Landarzt", "Ein Landarzt."]],
      end: /^GEDRUCKT/
    },
    {
      id: "immensee", fix: [["Wenn, das alles ist", "Wenn das alles ist"]], title: "Immensee", author: "Theodor Storm", died: 1888, year: 1850,
      kind: "novela corta", src: [6651], names: ["reinhard", "reinhards", "elisabeth", "elisabeths", "erich", "immensee", "elisabethen"],
      units: [["Der Alte · Die Kinder", [["DER ALTE", "Der Alte"], ["DIE KINDER", "Die Kinder"]]], ["Im Walde", "IM WALDE"], ["Da stand das Kind am Wege", "DA STAND DAS KIND AM WEGE"],
        ["Daheim · Ein Brief", [["DAHEIM", "Daheim"], ["EIN BRIEF", "Ein Brief"]]], ["Immensee", "IMMENSEE"], ["Meine Mutter hat’s gewollt", "MEINE MUTTER HAT’S GEWOLLT"],
        ["Elisabeth · Der Alte", [["ELISABETH", "Elisabeth"], ["DER ALTE#2", "Der Alte"]]]],
      end: /^THE END$|^\*\*\*/, verse: true
    },
    {
      id: "verwandlung", title: "Die Verwandlung", author: "Franz Kafka", died: 1924, year: 1915,
      kind: "novela corta", src: [22367], names: ["gregor", "gregors", "grete", "gretes", "samsa", "samsas", "anna", "charlottenstraße"],
      units: [["I", "I."], ["II", "II."], ["III", "III."]], max: 3600, cut: 3200, end: /^\*\*\*/
    },
    {
      id: "brennendes-geheimnis", title: "Brennendes Geheimnis", author: "Stefan Zweig", died: 1942, year: 1911,
      kind: "novela", src: [24173], names: ["edgar", "edgars", "semmering", "othello", "baden", "karl", "wien"],
      units: ["Der Partner", "Rasche Freundschaft", "Terzett", "Angriff", "Die Elefanten", "Geplänkel", "Brennendes Geheimnis", "Schweigen", "Die Lügner",
        "Spuren im Mondlicht", "Der Überfall", "Gewitter", "Erste Einsicht", "Verwirrende Finsternis", "Der letzte Traum"].map(function (t) { return [t, t]; }),
      end: /^Druck von/
    },
    {
      id: "luxemburg-briefe", title: "Briefe aus dem Gefängnis", author: "Rosa Luxemburg", died: 1919, year: 1920,
      kind: "ensayo", src: [26964],
      note: "cartas desde la cárcel, 1916–1918",
      noteLong: "Cartas a Sonia Liebknecht, la mujer de Karl. Está presa por oponerse a la guerra y le escribe sobre pájaros, libros, la política y cómo no caerse.",
      names: ["sonitschka", "sonjuscha", "sonja", "karl", "karls", "mathilde", "liebknecht", "luise", "wronke", "hugo", "shakespeare", "mephistopholes", "brienne", "südende", "barnimstraße", "holl", "sonja", "breslau", "leipzig", "goethe", "goethes", "korolenko", "galsworthy", "rosa", "clara"],
      units: [["Leipzig, Berlín, Wronke, 1916", [["AUS LEIPZIG", ""], ["AUS BERLIN", ""], ["AUS WRONKE", ""]]], ["Wronke, enero a abril de 1917", [["Wronke, 15. 1. 17.", "Wronke, 15. 1. 17."]]],
        ["Wronke, mayo de 1917", [["Wronke, 2. 5. 17.", "Wronke, 2. 5. 17."]]], ["Wronke, junio y julio de 1917", [["Wronke, den 1. 6. 1917.", "Wronke, den 1. 6. 1917."]]],
        ["Breslau, agosto y noviembre de 1917", [["Breslau, den 2. 8. 1917.", "Breslau, den 2. 8. 1917."]]], ["Breslau, diciembre de 1917 y enero de 1918", [["Breslau, Mitte Dezember 1917.", "Breslau, Mitte Dezember 1917."]]],
        ["Breslau, marzo a octubre de 1918", [["Breslau, den 24. 3. 1918.", "Breslau, den 24. 3. 1918."]]]],
      sub: /^(Leipzig|Berlin|Wronke|Breslau), .*\d\.$/, drop: [/^_Postkarte\._/, /^AUS BRESLAU$/], end: /^Anmerkungen$/
    },
    {
      id: "kant", title: "Was ist Aufklärung? · Zum ewigen Frieden", author: "Immanuel Kant", died: 1804, year: 1795,
      kind: "ensayo", src: [30821, 46873], old: true, indentDrop: true,
      note: "dos clásicos de la filosofía política; difícil",
      noteLong: "Frases larguísimas y vocabulario de filosofía: es para leer despacio y de a poco. «Was ist Aufklärung?» son unas diez páginas y es lo mejor para empezar. Sin las notas al pie.",
      units: [["Was ist Aufklärung?", "Beantwortung der Frage: Was ist Aufklärung?", 0],
        ["Zum ewigen Frieden: Erster Abschnitt", "Zum ewigen Frieden.#2", 1],
        ["Zweiter Abschnitt: la república", [["Zweyter Abschnitt,", ""], "Erster Definitivartikel zum ewigen Frieden."], 1],
        ["La federación de Estados y la hospitalidad", ["Zweyter Definitivartikel zum ewigen Frieden.", "Dritter Definitivartikel zum ewigen Frieden."], 1],
        ["Von der Garantie des ewigen Friedens", "Zusatz.", 1], ["Anhang I: moral y política", "I.", 1], ["Anhang II: lo que se puede decir en público", "II.", 1]],
      drop: [/^Anhang\.$/, /^=?I\. Kant\.=?$/, /^\* +\*/], sub: /^(Erster|Zweyter|Dritter) Definitivartikel/, end: /^Lesarten$|^Druckfehler|^Verbesserungen|^\[TN|^Anmerkungen zur|^Verzeichni/
    }
  ],

  el: [
    {
      id: "voskopoula", title: "Η βοσκοπούλα με τα μαργαριτάρια", author: "Παύλος Νιρβάνας", died: 1937, year: 1914,
      kind: "cuentos", src: [32179], note: "cuentos de hadas y relatos muy cortos",
      units: [["Το ατέλειωτο παραμύθι", "ΤΟ ΑΤΕΛΕΙΩΤΟ ΠΑΡΑΜΥΘΙ"],
        ["Το βασιλόπουλο που χαμογελούσε · Ο πλούσιος, ο φτωχός και ο φιλόσοφος", [["ΤΟ ΒΑΣΙΛΟΠΟΥΛΟ ΠΟΥ ΧΑΜΟΓΕΛΟΥΣΕ", "Το βασιλόπουλο που χαμογελούσε"], ["Ο ΠΛΟΥΣΙΟΣ, Ο ΦΤΩΧΟΣ ΚΑΙ Ο ΦΙΛΟΣΟΦΟΣ", "Ο πλούσιος, ο φτωχός και ο φιλόσοφος"]]],
        ["Οι μενεξέδες · Ψεύτρα αγάπη", [["ΟΙ ΜΕΝΕΞΕΔΕΣ", "Οι μενεξέδες"], ["ΨΕΥΤΡΑ ΑΓΑΠΗ", "Ψεύτρα αγάπη"]]],
        ["Η βοσκοπούλα με τα μαργαριτάρια", "Η ΒΟΣΚΟΠΟΥΛΑ ΜΕ ΤΑ ΜΑΡΓΑΡΙΤΑΡΙΑ"],
        ["Το φιλί · Στις όχθες του ποταμού", [["ΤΟ ΦΙΛΙ", "Το φιλί"], ["ΣΤΙΣ ΟΧΘΕΣ ΤΟΥ ΠΟΤΑΜΟΥ", "Στις όχθες του ποταμού"]]],
        ["Η στερνή αγάπη της Δροσούλας", "Η ΣΤΕΡΝΗ ΑΓΑΠΗ ΤΗΣ ΔΡΟΣΟΥΛΑΣ"],
        ["Η καρδιά της κούκλας", "Η ΚΑΡΔΙΑ ΤΗΣ ΚΟΥΚΛΑΣ"],
        ["Ο καμπούρης · Η αγάπη του σκιάχτρου", [["Ο ΚΑΜΠΟΥΡΗΣ", "Ο καμπούρης"], ["Η ΑΓΑΠΗ ΤΟΥ ΣΚΙΑΧΤΡΟΥ", "Η αγάπη του σκιάχτρου"]]],
        ["Η πολιτεία της σιωπής", "Η ΠΟΛΙΤΕΙΑ ΤΗΣ ΣΙΩΠΗΣ"],
        ["Ο ανθρώπινος πόνος · Ο προφήτης", [["Ο ΑΝΘΡΩΠΙΝΟΣ ΠΟΝΟΣ", "Ο ανθρώπινος πόνος"], ["Ο ΠΡΟΦΗΤΗΣ", "Ο προφήτης"]]],
        ["Το δρομαλάκι της ευτυχίας", [["ΤΟ ΔΡΟΜΑΛΑΚΙ ΤΗΞ ΕΥΤΥΧΙΑΣ", ""]]],
        ["Τα μάτια του τυφλού · Όμορφος κόσμος", [["ΤΑ ΜΑΤΙΑ ΤΟΥ ΤΥΦΛΟΥ", "Τα μάτια του τυφλού"], ["ΟΜΟΡΦΟΣ ΚΟΣΜΟΣ", "Όμορφος κόσμος"]]]],
      heads: ["ΤΟ ΑΓΑΠΗΜΕΝΟ ΑΝΤΡΟΓΥΝΟ", "Ο ΓΑΜΟΣ ΤΗΣ ΠΕΝΤΑΜΟΡΦΗΣ", "Η ΕΚΔΙΚΗΣΗ ΤΟΥ ΚΑΜΠΟΥΡΗ"],
      sub: /^(Ι|ΙΙ|III)$/, end: /^ΠΕΡΙΕΧΟΜΕΝΑ$/
    },
    {
      id: "kata-marko", title: "Κατά Μάρκον", author: "Αλέξανδρος Πάλλης (traductor)", died: 1935, year: 1902,
      kind: "novela corta", src: [31802], hyphen: true, gospel: true, fix: [["τον Κυρίου", "του Κυρίου"], ["ΚΑΤΑ ΤΟ ΜΑΡΚΟ", ""]],
      note: "el Evangelio según Marcos en griego del pueblo",
      noteLong: "Traducir el Evangelio a la lengua hablada fue un escándalo: en noviembre de 1901, cuando un diario publicó el de Mateo, hubo disturbios en Atenas, murieron ocho personas y cayó el gobierno. Como la historia ya la conocés, se lee mejor de lo que parece.",
      credit: "La traducción es de Alexandros Pallis, que murió en 1935; el original es antiguo.",
      units: [["Κατά Μάρκον", "ΚΑΤΑ ΤΟ ΜΑΡΚΟ"]], max: 2200, cut: 1900, end: /^ΚΑΤΑ ΤΟ (ΛΟΥΚΑ|ΜΑΡΚΟ)$/
    },
    {
      id: "thanatos-palikariou", title: "Θάνατος παλικαριού", author: "Κωστής Παλαμάς", died: 1943, year: 1901,
      kind: "novela corta", src: [42512], units: [["Θάνατος παλικαριού", "ΘΑΝΑΤΟΣ ΠΑΛΛΗΚΑΡΙΟΥ"]], max: 2400, cut: 2000, end: /^ΤΕΛΟΣ|^End of/
    },
    {
      id: "paramythi", title: "Παραμύθι χωρίς όνομα", author: "Πηνελόπη Δέλτα", died: 1941, year: 1910,
      kind: "novela", src: [42962], note: "una fábula política: un príncipe levanta un país en ruinas",
      noteLong: "Un reino saqueado por sus propios funcionarios y un chico que decide arreglarlo. Es de 1910 y habla de Grecia, pero se lee como si hablara de cualquier lado. La lengua es la más cercana al griego de hoy de toda esta biblioteca.",
      units: [["Α΄. Το δάσος", "A'. ΤΟ ΔΑΣΟΣ"], ["Β΄. Παλάτι και παλατιανοί", "Β'. ΠΑΛΑΤΙ ΚΑΙ ΠΑΛΑΤΙΑΝΟΙ"], ["Γ΄. Στο φτωχικό της κυρα-Φρόνησης", "Γ'. ΣΤΟ ΦΤΩΧΙΚΟ ΤΗΣ ΚΥΡΑ-ΦΡΟΝΗΣΗΣ"],
        ["Δ΄. Στο γυρισμό", "Δ'. ΣΤΟ ΓΥΡΙΣΜΟ"], ["Ε΄. Το δώρο του θείου Βασιλιά", "Ε'. ΤΟ ΔΩΡΟ ΤΟΥ ΘΕΙΟΥ ΒΑΣΙΛΙΑ"], ["ΣΤ΄. Στρατός και στόλος παρών!", "ΣΤ'. ΣΤΡΑΤΟΣ ΚΑΙ ΣΤΟΛΟΣ ΠΑΡΩΝ!"],
        ["Ζ΄. Καινούριες αποκαλύψεις", "Ζ'. ΚΑΙΝΟΥΡΙΕΣ ΑΠΟΚΑΛΥΨΕΙΣ"], ["Η΄. Η κορώνα του Βασιλιά", "Η'. Η ΚΟΡΩΝΑ ΤΟΥ ΒΑΣΙΛΙΑ"], ["Θ΄. Στη θέση όπου μας έβαλε η μοίρα…", "Θ'. ΣΤΗ ΘΕΣΗ ΟΠΟΥ ΜΑΣ ΕΒΑΛΕ Η ΜΟΙΡΑ..."],
        ["Ι΄. Στην ταβέρνα", "Ι'. ΣΤΗΝ ΤΑΒΕΡΝΑ"], ["ΙΑ΄. Χωροφύλακας ή ξυλοκόπος;", "ΙΑ'. ΧΩΡΟΦΥΛΑΚΑΣ Ή ΞΥΛΟΚΟΠΟΣ;"], ["ΙΒ΄. Πανικός", "IB'. ΠΑΝΙΚΟΣ"], ["ΙΓ΄. Πολύδωρος και Μονοχέρης", "ΙΓ'. ΠΟΛΥΔΩΡΟΣ ΚΑΙ ΜΟΝΟΧΕΡΗΣ"],
        ["ΙΔ΄. Η μάχη", "ΙΔ'. Η ΜΑΧΗ"], ["ΙΕ΄. Δικαιοσύνη", "IE'. ΔΙΚΑΙΟΣΥΝΗ"], ["ΙΣΤ΄. Η ζώνη του Πολύδωρου", "ΙΣΤ'. Η ΖΩΝΗ ΤΟΥ ΠΟΛΥΔΩΡΟΥ"], ["ΙΖ΄. Δουλειά", "ΙΖ'. ΔΟΥΛΕΙΑ"], ["ΙΗ΄. Ο εξάδελφος Βασιλιάς", "ΙΗ'. Ο ΕΞΑΔΕΛΦΟΣ ΒΑΣΙΛΙΑΣ"],
        ["ΙΘ΄. Ο θείος Βασιλιάς", "ΙΘ'. Ο ΘΕΙΟΣ ΒΑΣΙΛΙΑΣ"], ["Κ΄. Συνετός Β΄", "Κ'. ΣΥΝΕΤΟΣ Β'"]],
      end: /^ΠΕΡΙΕΧΟΜΕΝΑ$/
    },
    {
      id: "logia-tis-ploris", title: "Λόγια της πλώρης", author: "Ανδρέας Καρκαβίτσας", died: 1922, year: 1899,
      kind: "cuentos", src: [31865], note: "quince cuentos de marineros; vocabulario de barco",
      units: [["Η γοργόνα", "Η ΓΟΡΓΟΝΑ"], ["Ο εκδικητής", "Ο ΕΚΔΙΚΗΤΗΣ"], ["Ναυάγια", "ΝΑΥΑΓΙΑ"], ["Το βασιλόπουλο", "ΤΟ ΒΑΣΙΛΟΠΟΥΛΟ"], ["Θάλασσα", "ΘΑΛΑΣΣΑ"],
        ["Οι φρεγάδες", "ΟΙ ΦΡΕΓΑΔΕΣ"], ["Βιοπαλαιστής", "ΒΙΟΠΑΛΑΙΣΤΗΣ"], ["Οι σφουγγαράδες", "ΟΙ ΣΦΟΥΓΓΑΡΑΔΕΣ"], ["Καβομαλιάς", "ΚΑΒΟΜΑΛΙΑΣ"], ["Η καπετάνισσα", "Η ΚΑΠΕΤΑΝΙΣΑ"],
        ["Γιούσουρι", "ΓΙΟΥΣΟΥΡΙ"], ["Οι κουρσάροι", "ΟΙ ΚΟΥΡΣΑΡΟΙ"], ["Τελώνια", "ΤΕΛΩΝΙΑ"], ["Κάτω Κόσμος", "ΚΑΤΩ ΚΟΣΜΟΣ"], ["Πειράγματα", "ΠΕΙΡΑΓΜΑΤΑ"]],
      heads: ["Η ΔΙΚΑΙΟΣΥΝΗ ΤΗΣ", "ΘΕΙΟΝ ΟΡΑΜΑ", "ΚΑΚΟΤΥΧΟΣ", "ΓΕΡΑΚΑΣ", "ΚΑΚΟΣΗΜΑΔΙΑ"], end: /^ΠΕΡΙΕΧΟΜΕΝΑ$/, max: 5200, cut: 3500
    },
    {
      id: "dragoumis-meletes", fix: [["εα υτό", "εαυτό"]], title: "Μελέτες", author: "Ίων Δραγούμης", died: 1920, year: 1912,
      kind: "ensayo", src: [36129], note: "seis ensayos políticos de 1905 a 1912: nación, clases, socialismo",
      noteLong: "Dragoumis fue diplomático y diputado, nacionalista y defensor de la lengua del pueblo; lo mataron en 1920, en plena pelea entre los partidarios de Venizelos y los del rey. Vas a estar en desacuerdo con más de una cosa.",
      units: [["Τι είναι το γλωσσικό ζήτημα", "ΤΙ ΕΙΝΑΙ ΤΟ ΓΛΩΣΣΙΚΟ ΖΗΤΗΜΑ"], ["Το έθνος, οι τάξεις και ο ένας", "ΤΟ ΕΘΝΟΣ, ΟΙ ΤΑΞΕΣ ΚΑΙ Ο ΕΝΑΣ"],
        ["Η μικρή πατρίδα", "Η ΜΙΚΡΗ ΠΑΤΡΙΔΑ"], ["Κοινωνισμός και κοινωνιολογία", "ΚΟΙΝΩΝΙΣΜΟΣ ΚΑΙ ΚΟΙΝΩΝΙΟΛΟΓΙΑ"], ["Στρατός και άλλα", "ΣΤΡΑΤΟΣ ΚΑΙ ΑΛΛΑ"], ["Στην Πόλη", "ΣΤΗΝ ΠΟΛΗ"]],
      heads: ["“Ο ΔΩΔΕΚΑΛΟΓΟΣ TOΥ ΓΥΦΤΟΥ„", "Ο ΕΥΓΕΝΙΚΩΤΕΡΑ ΠΟΛΙΤΙΣΜΕΝΟΣ ΛΑΟΣ", "ΤΙΜΗ ΚΑΙ ΑΝΑΘΕΜΑ"], drop: [/^_?Δημοσιεύτηκε/, /^_?Είναι η «Γ'/], end: /^ΠΙΝΑΚΑΣ$/, max: 5200, cut: 3500
    },
    {
      id: "romiosyni", fix: [["τω!!", "των"], ["Βασιλεία τον", "Βασιλεία του"], ["ταφήσουρε", "ταφήσουμε"]], title: "Ιστορία της Ρωμιοσύνης", author: "Αργύρης Εφταλιώτης", died: 1923, year: 1901,
      kind: "ensayo", src: [32215], note: "de la conquista romana a Teodosio, contada como un cuento",
      noteLong: "La primera historia de Grecia escrita en la lengua del pueblo. Acá está la mitad del primer tomo: de Sila a Teodosio (87 a. C. – 395). Es una historia de hace más de un siglo, con partido tomado; las formas son muy populares (είτανε, τονέ, μήτε).",
      units: [
        ["Αριστίωνας και Σύλλας", "1 Αριστίωνας και Σύλλας"],
        ["Ρωμαϊκός φιλελληνισμός", "2 Ρωμαϊκός φιλελληνισμός"],
        ["Νέρωνας", "3 Νέρωνας"],
        ["Άλλοι ψεύτικοι κι αληθινοί καλοθελητάδες", "4 Άλλοι ψεύτικοι κι αληθινοί καλοθελητάδες"],
        ["Αεροκοπανίσματα", "5 Αεροκοπανίσματα"],
        ["Ηρώδης. Καλλιτεχνήματα. Γλώσσα", "6 Ηρώδης. Καλλιτεχνήματα. Γλώσσα"],
        ["Μερικοί στοχασμοί", "7 Μερικοί στοχασμοί"],
        ["Γότθοι", "8 Γότθοι"],
        ["Η γη που ριζοβόλησε ο Χριστιανισμός", "9 Η γη που ριζοβόλησε ο Χριστιανισμός"],
        ["Ο Χριστιανισμός", "10 Ο Χριστιανισμός"],
        ["Πρωτοφαίνεται ο Μέγας Κωσταντίνος", "ΠΡΩΤΟ ΚΕΦΑΛΑΙΟ Πρωτοφαίνεται ο Μέγας Κωσταντίνος"],
        ["Κανονίζουνται τα θρησκευτικά", "ΔΕΥΤΕΡΟ ΚΕΦΑΛΑΙΟ Κανονίζουνται τα θρησκευτικά"],
        ["Χτίζεται η Κωνσταντινούπολη", "ΤΡΙΤΟ ΚΕΦΑΛΑΙΟ Χτίζεται η Κωνσταντινούπολη"],
        ["Αρχίζει και βράζει το λεβέτι της Ρωμιοσύνης", "ΤΕΤΑΡΤΟ ΚΕΦΑΛΑΙΟ Αρχίζει και βράζει το λεβέτι της Ρωμιοσύνης"],
        ["Τα υστερνά του Κωσταντίνου", "ΠΕΜΤΟ ΚΕΦΑΛΑΙΟ Τα υστερνά του Κωσταντίνου"],
        ["Βιογραφικά συμπληρώματα", "ΕΧΤΟ ΚΕΦΑΛΑΙΟ Βιογραφικά συμπληρώματα"],
        ["Ο Κωστάντιος", "ΠΡΩΤΟ ΚΕΦΑΛΑΙΟ Ο Κωστάντιος"],
        ["Τα πρώτα χρόνια του Ιουλιανού", "ΔΕΥΤΕΡΟ ΚΕΦΑΛΑΙΟ Τα πρώτα χρόνια τον Ιουλιανού"],
        ["Η Βασιλεία του Ιουλιανού", "ΤΡΙΤΟ ΚΕΦΑΛΑΙΟ Η Βασιλεία τον Ιουλιανού"],
        ["Ιοβιανός και Βάλεντας", "ΤΕΤΑΡΤΟ ΚΕΦΑΛΑΙΟ Ιοβιανός και Βάλεντας"],
        ["Θρησκευτικοί αρχηγοί", "ΠΕΜΤΟ ΚΕΦΑΛΑΙΟ Θρησκευτικοί αρχηγοί"],
        ["Ούννοι και Γότθοι", "ΕΧΤΟ ΚΕΦΑΛΑΙΟ Ούννοι και Γότθοι"],
        ["Ο Μέγας Θεοδόσιος κι οι Γότθοι", "ΕΒΔΟΜΟ ΚΕΦΑΛΑΙΟ Ο Μέγας Θεοδόσιος κ' οι Γότθοι"],
        ["Θεοδόσιος κι Ορθοδοξία", "ΟΓΔΟΟ ΚΕΦΑΛΑΙΟ Θεοδόσιος κι Ορθοδοξία"],
        ["Άλλα καμώματα του Θεοδοσίου", "ΕΝΑΤΟ ΚΕΦΑΛΑΙΟ Άλλα καμώματα του Θεοδοσίου"]],
      drop: [/^(ΠΡΩΤΟ|ΔΕΥΤΕΡΟ) ΜΕΡΟΣ|^ΑΠΟ |^ΤΕΛΟΣ ΤΗΣ ΕΙΣΑΓΩΓΗΣ/], end: /^ΤΡΙΤΟ ΜΕΡΟΣ/
    }
  ]
};
