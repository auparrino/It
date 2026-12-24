/* Enigmas del portugués (docs/js/enigmas.js; los controla tools/lib/check_enigmas.js). */
(function (root) {
  "use strict";
  root.ENIGMAS_DATA = [
    { id: "en-01", tipo: "fechas", week: 21, emoji: "🗓️", title: "O papel que ainda não existia", es: "El papel que todavía no existía",
      intro: "Río de Janeiro, noviembre de 1921. Un diario publicó una carta con membrete del gobierno de Minas Gerais, fechada el **3 de junio** y firmada por Artur Bernardes, candidato a presidente. Llama «canalha» a los militares. Bernardes jura que no la escribió. El general te da un sobre con papeles de la imprenta oficial y te pide una sola cosa.",
      q: "¿Cuál es el primer día en que esa carta se pudo escribir?",
      cal: { t: "Junho de 1921", sem: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], desde: 3, dias: 30, marca: { 3: "la carta", 8: "el recibo" }, fecha: function (d) { return d + " de junio"; } },
      docs: [
        { l: "✓", tipo: "Recibo de la imprenta, el único con fecha",
          text: "Imprensa Oficial, Belo Horizonte, 8 de junho de 1921. Encomenda do palácio: quinhentas folhas de papel de carta, sem pauta, com o timbre do governo. É a primeira vez que fazemos este papel.",
          gloss: { "Encomenda": "pedido", "folhas": "hojas", "pauta": "renglones", "timbre": "membrete", "governo": "gobierno", "Imprensa": "imprenta" } },
        { l: "A", sin: 1, tipo: "Nota del jefe a Rosa, la encargada del taller",
          text: "Sexta-feira. Rosa, o palácio encomendou o papel anteontem e tem pressa. As folhas ficarão prontas daqui a cinco dias. Guarde tudo no armário e não mostre a ninguém.",
          gloss: { "encomendou": "encargar", "folhas": "hojas", "Guarde": "guardar", "armário": "armario", "pressa": "apuro", "prontas": "listas", "mostre": "mostrar" } },
        { l: "B", sin: 1, tipo: "Rosa, a su madre",
          text: "Quarta-feira. Mãe, hoje posso dormir: as folhas do palácio ficaram prontas. São quinhentas, muito bonitas. O chefe fechou tudo no armário. Amanhã virá um senhor do Rio para ver a oficina.",
          gloss: { "folhas": "hojas", "fechou": "cerrar con llave", "oficina": "taller", "chefe": "jefe", "armário": "armario", "prontas": "listas" } },
        { l: "C", sin: 1, tipo: "Cuaderno del portero",
          text: "Sábado. Anteontem veio um senhor do Rio, muito simpático. Rosa mostrou as máquinas e o papel novo. Ele pediu um copo d'água, e ela saiu. Ele ficou sozinho cinco minutos.",
          gloss: { "sozinho": "solo", "mostrou": "mostrar", "máquinas": "máquinas", "copo": "vaso", "saiu": "salir" } },
        { l: "D", sin: 1, tipo: "Rosa, al jefe",
          text: "Sexta-feira. Chefe, o papel ficou pronto há dois dias e já faltam folhas. Ontem de manhã, antes da visita, contei quinhentas. Hoje contei quatrocentas e oitenta e oito.",
          gloss: { "folhas": "hojas", "Chefe": "jefe", "pronto": "listo", "contei": "contar" } },
        { l: "E", sin: 1, tipo: "Telegrama, sin firma",
          text: "SEXTA-FEIRA. TENHO DOZE FOLHAS. PEDRO SAI HOJE E CHEGARÁ AO RIO DEPOIS DE AMANHÃ. JACINTO ESCREVERÁ A CARTA AÍ.",
          gloss: { "FOLHAS": "hojas", "JACINTO": "un hombre" } }
      ],
      sol: { p1: "10", p2: "15", p3: "18", p4: "17", p5: "17" },
      pistas: { p1: 1, p2: 1, p3: 3, p4: 4, p5: 5 },
      final: { q: "¿Cuál es el primer día en que esa carta se pudo escribir?", a: "19",
        no: { 3: "Es lo que dice la carta. Pero ¿había papel?", 8: "Ese día recién lo encargaron.", 10: "*Ficarão prontas* es «van a estar listas»: ese viernes todavía no había papel.",
          15: "El papel ya estaba, pero bajo llave.", 16: "El visitante ya tenía las hojas; el que iba a escribir, no.", 17: "Las hojas salieron ese día. ¿Dónde estaba el que iba a escribir?",
          18: "*Depois de amanhã* no es «mañana»: es pasado mañana." },
        nada: "Mirá quién escribió la carta, dónde estaba, y cuándo le llegaron las hojas." },
      trampas: [
        ["ficarão prontas · ficaram prontas", "*-rão* todavía no pasó: van a estar listas. *-ram* ya pasó: quedaron listas. Una vocal cambia cinco días."],
        ["daqui a cinco dias · há dois dias", "*Daqui a* mira para adelante, «dentro de»; *há*, para atrás, «hace»."],
        ["sexta-feira · quarta-feira", "*Sexta* es viernes, no sábado; *quarta*, miércoles. La cuenta arranca el domingo."],
        ["chegará ao Rio depois de amanhã… aí", "Llega pasado mañana, y Jacinto escribe *aí*: allá, donde está el que recibe el telegrama."]
      ],
      fin: { t: "El papel no existía",
        p: "Las hojas llegaron a Río el domingo 19 de junio, y ahí estaba el que iba a escribir. La carta dice 3 de junio: ese día el papel no solo no había salido de la imprenta, nadie lo había pedido. El perito lo publicó. ¿Y qué resolvió la comisión de los militares? Que la carta era auténtica." },
      real: "Son las «cartas falsas» de 1921. Es cierto que el papel se encargó el 8 de junio, que uno de los falsificadores lo consiguió visitando los talleres y que Jacinto Guimarães escribió las cartas en Río. En marzo de 1922, tres semanas después de que Bernardes ganara la elección, confesaron. En julio se sublevó el fuerte de Copacabana. Rosa, el jefe, el portero, estos papeles y las fechas del 10 al 19 son inventados.",
      src: [["«Cartas falsas» (Fundação Getulio Vargas)", "https://atlas.fgv.br/verbetes/cartas-falsas"]] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
