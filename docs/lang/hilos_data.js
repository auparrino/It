/*
 * Hilos: lecturas de los cuatro idiomas unidas por un mismo tema.
 *
 * Datos compartidos por todos los paquetes (docs/lang/it, pt, de y el): al
 * terminar una lectura, la app ofrece otras del mismo hilo, en ese idioma o
 * en otro que el alumno también estudia.
 *
 *   id   identificador estable del hilo
 *   t    título, en castellano
 *   p    la pregunta que une esas lecturas
 *   l    por idioma, los id de las lecturas (Letture.EPISODI) y de los casos
 *        (ex-NN, expediente_data.js), por semana creciente
 *
 * Una lectura está en dos hilos como mucho.  Las series «martin» y «flood»
 * no entran: ya tienen su propio orden.
 */
(function (root) {
  "use strict";

  root.HILOS_DATA = [
    /* El mismo, de nuevo: van primero (hilo.js). */
    { id: "de-gramsci", autor: 1, t: "De nuevo, Gramsci", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-12", "c-gramsci"] } },
    { id: "de-dante", autor: 1, t: "De nuevo, Dante", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-03", "c-dante"] } },
    { id: "de-maquiavelo", autor: 1, t: "De nuevo, Maquiavelo", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-04", "c-machiavelli"] } },
    { id: "de-galileo", autor: 1, t: "De nuevo, Galileo", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-06", "c-galileo"] } },
    { id: "de-garibaldi", autor: 1, t: "De nuevo, Garibaldi", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-09", "c-garibaldi"] } },
    { id: "de-beccaria", autor: 1, t: "De nuevo, Beccaria", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { it: ["i-05", "c-beccaria"] } },
    { id: "de-pessoa", autor: 1, t: "De nuevo, Pessoa", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["i-01", "c-pessoa"] } },
    { id: "de-clarice", autor: 1, t: "De nuevo, Clarice Lispector", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["c-clarice", "w-41"] } },
    { id: "de-freire", autor: 1, t: "De nuevo, Paulo Freire", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["i-08", "w-29", "c-freire"] } },
    { id: "de-vieira", autor: 1, t: "De nuevo, El padre Vieira", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["i-06", "c-vieira"] } },
    { id: "de-vargas", autor: 1, t: "De nuevo, Vargas", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["i-11", "w-32"] } },
    { id: "de-holanda", autor: 1, t: "De nuevo, Sérgio Buarque", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { pt: ["w-35", "c-sergio"] } },
    { id: "de-kant", autor: 1, t: "De nuevo, Kant", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { de: ["w-06", "w-09"] } },
    { id: "de-benjamin", autor: 1, t: "De nuevo, Walter Benjamin", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { de: ["w-30", "w-49"] } },
    { id: "de-nietzsche", autor: 1, t: "De nuevo, Nietzsche", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { de: ["w-25", "w-43"] } },
    { id: "de-wittgenstein", autor: 1, t: "De nuevo, Wittgenstein", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { de: ["w-23", "w-44"] } },
    { id: "de-socrates", autor: 1, t: "De nuevo, Sócrates", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { el: ["w-03", "w-19", "w-21", "w-33"] } },
    { id: "de-platon", autor: 1, t: "De nuevo, Platón", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { el: ["w-04", "w-17", "w-30"] } },
    { id: "de-aristoteles", autor: 1, t: "De nuevo, Aristóteles", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { el: ["w-04", "w-32"] } },
    { id: "de-tucidides", autor: 1, t: "De nuevo, Tucídides", p: "Lo que ya leíste te va a servir: ¿seguís pensando lo mismo?", l: { el: ["w-31", "w-51b"] } },
    { id: "dictaduras", t: "Vivir bajo una dictadura",
      p: "Cuando hablar cuesta la cárcel, ¿quién escribe igual, quién canta con doble sentido y quién se calla?",
      l: {
        it: ["ex-10", "ex-06", "c-gramsci"],
        pt: ["i-11", "i-21", "w-32", "ex-06", "c-chico", "c-cravos"],
        de: ["w-27", "w-28", "i-29", "ex-06", "i-33", "w-43"],
        el: ["ex-07", "i-42", "w-45", "ex-08", "w-47"]
      } },
    { id: "caida-regimen", t: "El día que se cae un régimen",
      p: "Una canción en la radio, un papel leído a destiempo, un error de los generales: ¿por qué lo que parecía eterno se cae en una noche?",
      l: {
        it: ["i-07", "ex-11"],
        pt: ["i-04", "ex-01", "i-19", "w-39", "c-cravos", "w-49"],
        de: ["w-08", "ex-11", "w-41"],
        el: ["w-47b"]
      } },
    { id: "constituciones", t: "Escribir las reglas de todos",
      p: "¿Cómo se sientan a la misma mesa los que no están de acuerdo en casi nada, y qué ponen en el primer artículo?",
      l: {
        it: ["i-13", "ex-05", "cv-28", "ex-07", "cv-48"],
        pt: ["i-20", "w-40"],
        de: ["w-14", "w-40"],
        el: ["i-28", "w-34b", "w-44", "w-44b", "i-44"]
      } },
    { id: "quien-decide", t: "Quién decide en una democracia",
      p: "En Atenas votaban a mano alzada, y las mujeres y los esclavos miraban de afuera. ¿A quién dejamos afuera nosotros, y hasta cuándo?",
      l: {
        it: ["i-07", "i-10", "ex-09", "ex-05", "ex-11", "cv-29", "l-37", "l-49"],
        pt: ["ex-10", "i-18", "ex-05", "w-39"],
        de: ["w-07", "w-21", "i-31"],
        el: ["w-09", "w-11", "i-12", "w-15", "w-22", "w-23", "w-25", "w-27", "w-28", "ex-06", "w-41b", "w-50", "w-51", "w-52b"]
      } },
    { id: "pasado", t: "Qué se hace con el pasado",
      p: "¿Un país entero puede pedir perdón? ¿Y qué pasa cuando prefiere cambiar de tema?",
      l: {
        it: ["i-17", "ex-04", "c-levi"],
        pt: ["w-51"],
        de: ["ex-11", "w-32", "w-35", "w-41", "i-41", "w-42", "i-45", "ex-08", "w-48"],
        el: ["ex-03", "ex-08", "w-46", "w-49"]
      } },
    { id: "guerra", t: "La guerra, contada desde abajo",
      p: "Las guerras las cuentan los generales. ¿Y si la cuenta una madre, un isleño o el que tuvo que irse?",
      l: {
        it: ["ex-01", "i-19", "c-levi"],
        pt: ["ex-02"],
        de: ["ex-10", "i-21", "w-33", "ex-07"],
        el: ["ex-01", "w-12", "w-13", "ex-03", "w-26", "ex-11", "w-31", "w-41", "w-42", "w-45", "w-46"]
      } },
    { id: "exilios", t: "Irse esta misma noche",
      p: "¿Qué te llevás cuando no sabés si vas a volver, y quién te abre la puerta del otro lado?",
      l: {
        it: ["i-03", "i-21", "ex-07"],
        pt: ["i-13", "i-16", "ex-06", "c-clarice", "w-41"],
        de: ["w-02", "w-30", "w-38"],
        el: ["w-42"]
      } },
    { id: "emigrantes", t: "Los que cruzaron el mar",
      p: "Uno llega con una valija y la dirección de un primo. ¿Cuándo deja de ser «el que vino» y empieza a ser de ahí?",
      l: {
        it: ["w-09", "ex-03", "l-32", "w-39"],
        pt: ["w-01", "c-carmen", "w-26"],
        de: ["w-29", "w-34", "ex-07", "i-50"],
        el: ["w-04b", "i-38", "w-50b", "w-52"]
      } },
    { id: "mujeres", t: "Mujeres que no estaban invitadas",
      p: "Médica, diputada, física, heredera de un imperio, escritora con cuadernos sacados de la basura: ¿cómo se entra a una sala donde nadie te esperaba?",
      l: {
        it: ["i-11", "l-37"],
        pt: ["i-20", "w-31"],
        de: ["w-13", "i-13", "w-21", "i-21", "w-22", "w-31", "w-38", "w-52"],
        el: ["i-03", "ex-10", "i-18", "i-21", "ex-11"]
      } },
    { id: "nacion", t: "Cómo se inventa una nación",
      p: "¿Una nación estaba ahí desde siempre, o alguien la escribió, la pintó y la hizo aprender en la escuela?",
      l: {
        it: ["i-09", "i-19", "c-garibaldi"],
        pt: ["i-05", "i-10", "i-17", "w-27", "w-30"],
        de: ["w-04", "w-14", "i-37"],
        el: ["i-32", "w-39", "w-39b", "w-40"]
      } },
    { id: "pais-en-una-frase", t: "Un país en una sola frase",
      p: "El hombre cordial, el que se come al enemigo, el que siempre encuentra una salida: ¿las ideas sobre un pueblo lo describen o lo inventan?",
      l: {
        it: ["l-45"],
        pt: ["i-18", "c-1922", "w-34", "w-35", "c-freyre", "c-sergio", "w-44", "c-darcy", "w-45", "w-47", "w-48", "c-damatta", "c-saudade"],
        de: ["w-51"],
        el: ["w-52"]
      } },
    { id: "esclavitud", t: "Después de las cadenas",
      p: "Una ley de dos artículos terminó con tres siglos de esclavitud. ¿Qué fue lo que no dijo?",
      l: {
        pt: ["i-02", "i-06", "i-07", "c-samba", "w-23", "w-28", "ex-11", "c-abolicao", "w-34", "c-freyre", "c-vieira", "w-51"],
        de: ["i-07", "w-42"],
        el: ["i-12", "w-16"]
      } },
    { id: "poder", t: "Mandar y seguir mandando",
      p: "¿Con qué se conserva el poder: con miedo, con plata, con reformas o haciendo creer que no lo tenés?",
      l: {
        it: ["i-02", "i-04", "i-10", "ex-09", "i-15", "c-machiavelli", "ex-08"],
        pt: ["i-10", "ex-09", "i-11", "i-15", "i-17", "w-27", "ex-11"],
        de: ["ex-09", "w-11", "w-13"],
        el: ["w-08", "ex-09", "w-31", "w-34"]
      } },
    { id: "juicios", t: "Condenados",
      p: "Sócrates, Galileo, un dentista que soñaba con una república: ¿qué está defendiendo una sociedad cuando condena a alguien?",
      l: {
        it: ["i-05", "i-06", "i-08", "i-16", "i-20", "c-galileo", "c-beccaria"],
        pt: ["i-05", "i-06", "i-12", "i-16", "c-vieira", "c-saramago"],
        de: ["w-03", "i-27", "w-35", "w-47"],
        el: ["w-19", "w-21", "w-25", "w-33", "i-39", "i-51"]
      } },
    { id: "amistad", t: "La amistad, según los filósofos y según la agenda",
      p: "¿Un amigo es el que piensa con vos, el que se sienta a tu mesa o el que todavía contesta cuando proponés una fecha?",
      l: {
        it: ["l-34", "w-44"],
        pt: ["w-16"],
        de: ["w-10", "i-35"],
        el: ["w-05", "w-10", "w-11b", "w-32", "w-46b"]
      } },
    { id: "vivir-bien", t: "Cuánto hace falta para vivir bien",
      p: "Un tonel, un jardín, una fortuna regalada: ¿qué soltarías vos para vivir como pensás?",
      l: {
        it: ["w-42"],
        pt: ["i-14", "l-28"],
        de: ["w-06", "w-18", "w-23", "w-25", "i-47"],
        el: ["w-03", "w-07", "i-09", "w-10", "w-17", "w-24", "w-35"]
      } },
    { id: "saber", t: "Cómo sabemos lo que sabemos",
      p: "Un médico pide que se laven las manos, los números le dan la razón y los colegas se ofenden. ¿Qué hace falta para que una verdad convenza?",
      l: {
        it: ["i-15", "i-17", "i-20", "c-galileo", "l-43", "l-44"],
        pt: ["l-48"],
        de: ["ex-10", "i-13", "w-17", "ex-04", "w-19", "i-39", "i-43"],
        el: ["w-14", "w-18", "i-24", "w-30", "i-30", "w-49b"]
      } },
    { id: "salud", t: "Enfermarse es asunto de todos",
      p: "¿Quién paga cuando te enfermás: vos, tu patrón o los vecinos que ni te conocen?",
      l: {
        it: ["w-06", "i-18", "cv-37", "cv-41", "cv-43", "cv-44"],
        pt: ["ex-09", "i-14", "l-48"],
        de: ["w-11", "w-17"],
        el: ["w-18", "w-18b", "ex-04", "i-18"]
      } },
    { id: "aprender", t: "Aprender, enseñar, rendir",
      p: "Trescientos trabajadores aprendieron a leer en unas cuarenta horas. ¿Enseñar es llenar una cabeza o prenderla?",
      l: {
        it: ["i-11", "i-12", "cv-33", "w-43", "c-gramsci", "cv-49", "cv-50", "w-51", "w-52"],
        pt: ["i-08", "w-21", "w-26", "w-29", "l-29", "c-freire", "l-40", "w-52"],
        de: ["i-04", "w-09", "w-39"],
        el: ["w-04", "w-10b", "w-20"]
      } },
    { id: "trabajo-derechos", t: "Lo que se ganó parando las máquinas",
      p: "El salario mínimo, las vacaciones, la semana corta: ¿los regaló alguien o hubo que pelearlos?",
      l: {
        it: ["ex-02", "i-13", "i-16", "c-boom", "cv-31", "cv-38", "l-51", "cv-51"],
        pt: ["ex-04", "l-29", "w-32"],
        de: ["ex-03", "w-22", "w-26", "w-34"],
        el: ["i-42", "w-43"]
      } },
    { id: "trabajo-y-plan-b", t: "El trabajo que tenés y la vida que querés",
      p: "Le das más horas que a casi nadie. ¿Cuándo un trabajo es tuyo, y cuándo es hora de usar el plan B?",
      l: {
        it: ["w-05", "w-06", "w-07", "w-08", "w-19", "w-20", "w-23", "w-24", "w-25", "w-26", "w-27", "l-31", "l-33", "w-38", "w-42"],
        pt: ["w-05", "w-07", "l-27", "l-28", "l-31", "l-35"],
        de: ["w-19", "w-23"],
        el: ["w-07b", "w-22b", "w-23b", "w-27b", "w-31b", "w-36b"]
      } },
    { id: "pueblos", t: "Pueblos que se vacían",
      p: "Los que se fueron son los que más lo extrañan. ¿Un pueblo se salva con turistas, con casas a un euro o con una escuela abierta?",
      l: {
        it: ["i-21", "l-27", "w-28", "l-28", "l-32", "l-35", "l-38"],
        pt: ["l-27", "l-31", "l-41"],
        de: ["w-50"],
        el: ["w-20b"]
      } },
    { id: "de-quien-es-la-ciudad", t: "De quién es la ciudad",
      p: "Cuando el centro queda lindo, ¿quién puede seguir viviendo ahí?",
      l: {
        it: ["l-29", "w-33", "l-36", "cv-47", "l-47"],
        pt: ["l-32", "l-42", "l-47", "l-51"],
        de: ["i-10"],
        el: ["w-24b", "w-35b", "w-42b"]
      } },
    { id: "ciudades-dibujadas", t: "Ciudades que alguien imaginó primero",
      p: "Una capital en medio de la nada, una vereda con olas, un templo a la vista de todos: ¿se puede dibujar cómo va a vivir la gente?",
      l: {
        it: ["w-11", "c-calvino"],
        pt: ["i-02", "w-09", "i-15", "w-19", "w-22", "c-burle", "c-niemeyer", "w-37", "ex-07"],
        de: ["ex-01", "w-31"],
        el: ["w-06", "i-06", "w-29", "w-37"]
      } },
    { id: "casa-y-barrio", t: "La casa y el barrio",
      p: "El de arriba conoce tus horarios, tu música y tus peleas. ¿Eso es control o es compañía?",
      l: {
        it: ["w-02", "w-03", "w-13", "w-17", "cv-36", "w-40", "w-41", "l-41", "w-46", "w-49"],
        pt: ["w-02", "w-03", "w-10"],
        el: ["w-03b", "w-15b", "w-28b"]
      } },
    { id: "cafe-y-mercado", t: "Lo que se arregla en el café",
      p: "En el mostrador, en la feria o en la plaza se habla de todo. ¿La política empezó ahí?",
      l: {
        it: ["w-21", "cv-27", "w-48"],
        pt: ["w-14", "w-38", "l-42"],
        de: ["ex-09", "w-46"],
        el: ["w-05b", "w-06", "w-09", "w-09b", "w-46b"]
      } },
    { id: "mesa-y-fiesta", t: "La mesa y la fiesta",
      p: "¿Por qué una receta se defiende como una bandera, y por qué toda fiesta termina en una mesa?",
      l: {
        it: ["w-08", "w-10", "i-14", "cv-34", "w-35", "w-36", "cv-45", "cv-46", "w-47", "cv-51"],
        pt: ["w-12", "w-13", "w-14", "w-17"],
        de: ["w-24", "w-51"],
        el: ["w-05", "ex-09", "w-16b", "w-17b", "w-38b"]
      } },
    { id: "musica-de-rio", t: "Del puerto al mundo: samba y bossa",
      p: "¿Cómo termina siendo el orgullo de un país la música de los que ese país no quería ver?",
      l: {
        pt: ["w-08", "w-13", "c-bossa", "c-samba", "w-23", "c-carmen", "w-25", "c-chico", "w-36", "w-42"]
      } },
    { id: "herencias", t: "Lo que se hereda",
      p: "Un reloj desarmado, una caja de cartas, una forma de hablar en la mesa: ¿qué te dejaron, además de cosas?",
      l: {
        it: ["w-01", "w-04", "w-10", "w-12", "w-14", "w-15", "w-30", "w-32", "w-39", "w-47", "c-ginzburg"],
        pt: ["w-10", "w-15", "l-30", "l-33", "l-41"],
        el: ["w-08", "w-08b", "w-20b", "i-48"]
      } },
    { id: "tramites", t: "Sin papeles no sos nadie",
      p: "Un zapatero sin pasaporte se compró un uniforme de capitán y nadie le pidió los documentos. ¿Cuánto vale un sello?",
      l: {
        it: ["cv-32", "cv-40", "l-40", "cv-42", "l-42", "w-49"],
        pt: ["l-35", "w-43", "l-43"],
        de: ["w-20", "w-45"],
        el: ["ex-05", "w-30b", "w-32b", "w-34b", "i-44"]
      } },
    { id: "planes-torcidos", t: "Viajes, salidas y planes torcidos",
      p: "¿Por qué el viaje que más contás es siempre el que salió mal?",
      l: {
        it: ["w-09", "w-11", "w-16", "w-18", "w-22", "w-29", "w-31", "w-45"],
        pt: ["w-01", "w-04", "w-06", "w-09", "w-11", "w-18", "w-20", "w-24"],
        el: ["w-06b", "w-12b", "w-13b", "w-14b", "w-19b", "w-21b", "w-25b", "w-26b", "w-33b", "w-35b", "w-37b"]
      } },
    { id: "mar", t: "Lo que el mar trae y se lleva",
      p: "Especias, bacalao, imperios, chicos que nadan como peces: ¿qué viaja en un barco además de la carga?",
      l: {
        it: ["w-37"],
        pt: ["w-06", "i-09", "ex-03", "c-camoes", "w-52"],
        de: ["w-12"],
        el: ["ex-02", "w-38"]
      } },
    { id: "catastrofes", t: "El día después de la catástrofe",
      p: "Un volcán, un terremoto, una nube radiactiva, el agua hasta el techo: ¿quién tuvo la culpa, la naturaleza o nosotros?",
      l: {
        it: ["i-01", "cv-35", "l-35"],
        pt: ["i-03", "l-34", "l-37", "c-1755", "w-50"],
        de: ["w-16", "i-16", "w-36"],
        el: ["i-40"]
      } },
    { id: "quien-decide-la-lengua", t: "Quién decide cómo se habla",
      p: "A una nena le prohibieron el dialecto en la escuela; su nieta lo usa con orgullo. ¿De quién es una lengua?",
      l: {
        it: ["c-dante", "ex-10", "l-48"],
        pt: ["i-19", "l-38", "l-46", "l-49", "c-mia"],
        de: ["w-03", "w-04"],
        el: ["w-36", "i-39", "w-40b"]
      } },
    { id: "palabras-tramposas", t: "Palabras que te hacen quedar mal",
      p: "En una cena elogiás la comida y todos se quedan mudos. ¿Qué dijiste en realidad?",
      l: {
        it: ["l-45", "l-46", "w-50", "l-50"],
        pt: ["l-32", "l-36", "l-44", "l-45", "c-saudade", "l-50"],
        de: ["w-44"],
        el: ["w-36", "w-45b"]
      } },
    { id: "escribir-desde-el-borde", t: "Escribir desde el borde",
      p: "Nietos de esclavos, hijos de campesinos, recién llegados: ¿se ve mejor un mundo cuando uno no es del todo de ahí?",
      l: {
        it: ["c-ginzburg"],
        pt: ["i-21", "c-machado", "w-31", "c-clarice", "w-33", "w-41", "c-saramago", "c-mia"],
        de: ["w-52"],
        el: ["w-48", "w-48b"]
      } },
    { id: "ser-otro", t: "Ser otro",
      p: "Un poeta que era varios, un chico sin pasado, un falso capitán: ¿quién sos cuando nadie puede comprobarlo?",
      l: {
        it: ["c-calvino"],
        pt: ["i-01", "c-pessoa", "w-46"],
        de: ["w-20", "w-37", "w-43"],
        el: ["w-07", "i-45"]
      } },
    { id: "impreso", t: "Lo que puede un papel impreso",
      p: "¿Qué cambia el día que mucha gente lee lo mismo a la misma hora?",
      l: {
        it: ["w-05", "cv-30", "l-30", "ex-06", "w-34"],
        pt: ["ex-10", "w-43", "ex-08"],
        de: ["w-05", "ex-02", "w-27", "w-49"],
        el: ["i-21", "w-24b", "w-29b", "i-34", "w-42b", "w-51b"]
      } },
    { id: "sin-darse-cuenta", t: "Lo que hacemos sin darnos cuenta",
      p: "La moda, los modales, la vuelta a la plaza: ¿cuánto de lo que elegís ya lo había elegido alguien por vos?",
      l: {
        it: ["c-boom", "l-27", "w-36"],
        pt: ["w-35", "w-47", "c-damatta"],
        de: ["w-15", "i-18", "w-24", "w-46", "w-48", "w-50", "i-50"]
      } },
    { id: "deudas", t: "Pedir prestado",
      p: "Un campesino que no puede pagar, un rey que le debe a un banquero, un país con los bancos cerrados: ¿quién manda, el que debe o el que presta?",
      l: {
        it: ["i-02"],
        de: ["i-10", "ex-05", "i-24", "w-29"],
        el: ["w-16", "i-34", "w-43", "w-43b", "w-50b"]
      } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
