/* Las parejas que se confunden en griego: qué se pregunta y qué se explica
   (docs/js/tropiezos.js).  m: lo que se puso; b: lo que iba; si / no: en qué
   respuestas vale; sigue / antes: qué hay detrás o delante de la palabra. */
(function (root) {
  "use strict";
  var F = { "ο": "m.nom", "η": "f.nom", "το": "n.nom n.ak", "τον": "m.ak", "την": "f.ak", "τη": "f.ak", "του": "m.gen n.gen", "της": "f.gen",
    "οι": "pm.nom pf.nom", "τους": "pm.ak", "τις": "pf.ak", "τα": "pn.nom pn.ak", "των": "pm.gen pf.gen pn.gen",
    "στον": "m.σε", "στην": "f.σε", "στη": "f.σε", "στο": "n.σε", "στους": "pm.σε", "στις": "pf.σε", "στα": "pn.σε",
    "ένας": "m.nom", "έναν": "m.ak", "ένα": "n.nom n.ak", "μία": "f.nom f.ak", "μια": "f.nom f.ak", "ενός": "m.gen n.gen", "μιας": "f.gen", "μίας": "f.gen" };
  var VERBO = "(?:θέλ|ήθελ|θελήσ|μπορ|πρέπει|έπρεπε|αρχί|άρχι|σταμάτ|συνεχί|προσπαθ|ελπίζ|προτιμ|αφήν|άφησ|χρειάζ|ας|πριν|χωρίς|για|αντί|σαν|απαγορεύεται|επιτρέπεται|είναι)";
  var FINV = "(ω|ώ|εις|είς|ει|εί|ουμε|ούμε|ετε|είτε|ουν|ούν|ομαι|εσαι|εται|όμαστε|εστε|ονται)";
  function forma(m, b, t, at, week, U) {
    var a = m.toLowerCase(), z = b.toLowerCase(), ant = (t[at - 1] || "").toLowerCase(), va = U.verbo(m), vb = U.verbo(b);
    if (/^(του|της|τους|μου|σου|μας|σας|με|σε|τον|την|το|τα|τις)$/.test(ant)) ant = (t[at - 2] || "").toLowerCase();
    // θα γυρίζω / θα γυρίσω: all the time, or once
    var A = new RegExp("^(.+?)([ζνγβφκχπτλμαεύ]*)" + FINV + "$").exec(a), Z = new RegExp("^(.+?)(σ|ξ|ψ)" + FINV + "$").exec(z), A2 = new RegExp("^(.+?)(σ|ξ|ψ)" + FINV + "$").exec(a), Z2 = new RegExp("^(.+?)([ζνγβφκχπτλμαεύ]*)" + FINV + "$").exec(z);
    if (week >= 22 && /^(να|θα)$/.test(ant)) {
      if (A && Z && !A2 && A[3] === Z[3] && a.slice(0, 3) === z.slice(0, 3) && Math.abs(a.length - z.length) < 4) return { l: "Una vez, o seguido", d: ant === "θα" ? "thagrafo" : "nagrafo", p: "¿Es una sola vez, o seguido?", e: "Una vez, y se termina: *" + b + "*. *" + m + "* sería seguido o cada vez." };
      if (A2 && Z2 && !Z && A2[3] === Z2[3] && a.slice(0, 3) === z.slice(0, 3) && Math.abs(a.length - z.length) < 4) return { l: "Una vez, o seguido", d: ant === "θα" ? "thagrafo" : "nagrafo", p: "¿Es una sola vez, o seguido?", e: "Seguido, o cada vez: *" + b + "*. *" + m + "* sería una sola vez." };
    }
    // κήπος / κήπο: who does it keeps its -ς
    if (z === a + "ς" && /[οόηήαά]$/.test(a) && !va.length && (/^(ο|ένας|αυτός|εκείνος|κάποιος|είμαι|είσαι|είναι|ήμουν|ήταν|πολύ|πιο|πάντα)$/.test((t[at - 1] || "").toLowerCase()) || /^(αυτ|εκείν)/.test(z))) return { l: "El caso", d: "filos", p: "¿Hace la acción, o la recibe?", e: "El que hace la acción, o de quien se dice cómo es, conserva la *-ς*: *" + b + "*." };
    if (a === z + "ς" && /[οό]$/.test(z) && /^(το|στο|ένα|αυτό)$/.test((t[at - 1] || "").toLowerCase())) return { l: "El género", p: "Mirá el artículo: ¿es *ο* o es *το*?", e: "*" + b + "* es neutro, *το*: termina en *-ο*, sin *-ς*." };
    if (a === z + "ς" && /[οόηήαά]$/.test(z) && /^(τον|στον|έναν|από|για|με|χωρίς)$/.test((t[at - 1] || "").toLowerCase())) return { l: "El caso", d: "filos", p: "¿Hace la acción, o la recibe?", e: "El que recibe la acción, y el que va detrás de una preposición, pierde la *-ς*: *" + b + "*." };
    // the same verb and tense, another person
    var x = va.filter(function (p) { return vb.some(function (q) { return q.v === p.v && q.t === p.t && q.p.length && p.p.length && q.p.join() !== p.p.join(); }); })[0], y = x && vb.filter(function (q) { return q.v === x.v && q.t === x.t; })[0];
    var uno = function (l) { return l.filter(function (p, i) { return p && l.indexOf(p) === i; }); };
    if (x) { x = { p: uno(x.p) }; y = { p: uno(y.p) }; }
    if (x && x.p.length && y.p.length && x.p.length < 3 && y.p.length < 3) return { l: "La persona", p: "¿Quién lo hace? *" + m + "* es con *" + x.p.join("* o *") + "*.", e: "*" + m + "* es con *" + x.p.join("* o *") + "*; acá va *" + b + "*, con *" + y.p.join("* o *") + "*." };
    return null;
  }
  function falta(b, t, at) {
    var s = t[at + 1] || "";
    if (/^(ο|η|τον|την|τη|το|του|της|οι|τα)$/i.test(b) && /^[Α-ΩΆ-Ώ]/.test(s)) return { l: "Falta el artículo", p: "En castellano va solo. ¿Y en griego?", e: "Los nombres de personas, de lugares y de los días llevan artículo: *" + b.toLowerCase() + " " + s + "*." };
    if (/^(ο|η|τον|την|τη|το|του|της|οι|τα|τις|τους)$/i.test(b) && /^[α-ωά-ώ]/.test(s)) return { l: "Falta el artículo", p: "Falta una palabra chica, delante de *" + s + "*.", e: "Acá *" + s + "* lleva su artículo: *" + b.toLowerCase() + " " + s + "*." };
    return null;
  }

  // «θα δω σε»: the little pronouns, before the verb
  function orden(g, t) {
    for (var i = 0; i < t.length - 1; i++) if (t[i].toLowerCase() !== g[i].toLowerCase()) break;
    var p = t[i].toLowerCase(), v = t[i + 1] || "", k = g.findIndex(function (w, j) { return j > i && w.toLowerCase() === p; });
    if (k !== i + 1 || g[i] !== v || !/^(με|σε|μου|σου|του|μας|σας|τους|τον|την|τη|το|τα|τις)$/.test(p) || !/(ω|ώ|ει|εί|εις|είς|άς|ουμε|ούμε|ετε|είτε|ουν|ούν|α|ε|αν|ες|άει)$/.test(v.toLowerCase())) return null;
    if (/^(τον|την|τη|το|τα|τις|τους|του|μου|σου|μας|σας)$/.test(p) && !/^(να|θα|δεν|δε|μην|μη|που|ότι)$/.test((t[i - 1] || "").toLowerCase())) return null;
    return { l: "El lugar del pronombre", p: "Mirá dónde va *" + t[i] + "*: ¿antes o después del verbo?", e: "Los pronombres chicos (*με, σου, τον…*) van delante del verbo: *" + t[i] + " " + v + "*. Van detrás solo en las órdenes: *πες μου*." };
  }

  root.TROPIEZOS_DATA = {
    orden: orden, forma: forma, falta: falta,
    formas: F,
    desde: { nom: 5, ak: 5, gen: 15 },          // la semana en que se explica cada caso
    dic: { m: "ο", f: "η", n: "το" }, pregunta: "*ο*, *η* o *το*",
    marcas: function (t, at, w) {
      var k = root.LANG.rules.color.marcas(t).filter(function (x) { return x.at === at && x.noun; })[0]; if (!k || !F[w]) return null;
      var f = F[w].split(" ").map(function (x) { return x.split("."); }), why = String(k.why.split(" · ")[1] || "").replace(/ \(.*\)$/, ""), prep = /después de «([^»]+)»/.exec(why);
      // the number is in the article; the gender, in the noun
      var g = f[0][0].charAt(0) === "p" ? (f.length > 1 && /^p/.test(f[1][0]) && f[0][0] !== f[1][0] ? "p" + k.c : f[0][0]) : k.c;
      var c = /σε/.test(f[0][1]) ? "σε" : k.k || (f.length > 1 ? "ak" : f[0][1]);
      if (!f.some(function (x) { return x[0] === g; })) return null;
      return { c: g, k: c, noun: k.noun, why: why, prep: prep ? prep[1] : "" };
    },
    chicas: "και κι ή αλλά όμως ότι πως που πού πώς να θα ας δεν μην μη αν όταν γιατί επειδή αφού πριν μόλις ενώ σαν σε από με για μέχρι χωρίς προς κατά μετά παρά ως μου σου μας σας εμένα εσένα εγώ εσύ εμείς εσείς αυτός αυτή αυτό είμαι είσαι είναι είμαστε είστε ήμουν ήταν έχω έχεις έχει έχουμε έχετε έχουν είχα είχε είχαν πολύ πολλή πολλά πολλοί πολλές τι ποιος ποια ποιο ποιον πόσο πόσα πότε ποτέ τίποτα κάτι κανείς κάποιος μόνο ούτε όχι ναι ακόμα πια ήδη",
    pares: [
      { m: "θα", b: "να", si: new RegExp(VERBO + "\\S*(?:\\s\\S+){0,3}\\s(?:να)(?=\\s)", "i"), p: "¿Es algo que va a pasar, o depende de otro verbo?", e: "Detrás de *θέλω, μπορώ, πρέπει…* y de *για* y *χωρίς* va *να*. *θα* solo arma el futuro y el «-ría».", d: "thana", w: 11 },
      { m: "να", b: "θα", p: "¿Es algo que va a pasar, o depende de otro verbo?", e: "*θα* arma el futuro («voy a») y el «-ría». *να* va detrás de otro verbo, como *θέλω* o *πρέπει*, o al pedir algo.", d: "thana", w: 12 },
      { m: "δεν|δε", b: "μην|μη", p: "¿Contás que no, o pedís que no?", e: "Con *να* y en los pedidos, «no» es *μην*. *δεν* niega lo que se cuenta.", d: "denmin", w: 2 },
      { m: "μην|μη", b: "δεν|δε", p: "¿Contás que no, o pedís que no?", e: "Lo que se cuenta se niega con *δεν*. *μην* va con *να* y en los pedidos.", d: "denmin", w: 2 },
      { m: "που", b: "ότι|πως", p: "¿Decís algo (creo, sé, dijo), o hablás de una cosa ya nombrada?", e: "Con decir, creer y saber, «que» es *ότι* (o *πως*). *που* sigue a una cosa o persona, *ο φίλος που…*, o a un sentimiento, *χαίρομαι που…*", d: "pouoti", w: 24 },
      { m: "ότι|πως", b: "που", p: "¿Decís algo (creo, sé, dijo), o hablás de una cosa ya nombrada?", e: "*που* es el «que» que sigue a una cosa o persona ya nombrada, o a un sentimiento. *ότι* va con decir, creer y saber.", d: "pouoti", w: 24 },
      { m: "να", b: "ότι|πως", p: "¿Es un hecho, o algo que se quiere?", e: "Un hecho que se dice, se sabe o se cree va con *ότι*. Lo que se quiere o se pide, con *να*.", d: "otina", w: 24 },
      { m: "ότι|πως|που", b: "να", p: "¿Es un hecho, o algo que se quiere o hay que hacer?", e: "Lo que se quiere, se puede o hay que hacer va con *να*. *ότι* presenta un hecho: *ξέρω ότι…*", d: "otina", w: 24 },
      { m: "όταν", b: "αν", p: "¿Seguro pasa, o puede que no?", e: "Puede que no pase: *αν*, «si». *όταν* es «cuando».", d: "anotan", w: 31 },
      { m: "αν", b: "όταν", p: "¿Seguro pasa, o puede que no?", e: "Pasa, y se dice cuándo: *όταν*. *αν* es «si».", d: "anotan", w: 31 },
      { m: "μου", b: "με", antes: /^(?!.*(?:^|\s)(?:από|για|σε|με)$)/i, sigue: /^\S*(?:ει|εις|ουν|ετε|ε|α|αν|ες|άς|ά)(?=[\s.;,]|$)/, p: "¿La acción cae sobre vos, o te llega algo?", e: "*με* es «me» cuando la acción cae sobre uno: *με βλέπει*, *με λένε*. *μου* es «a mí» (*μου δίνει*) y «mi» (*το σπίτι μου*).", d: "memou", w: 16 },
      { m: "με", b: "μου", p: "¿La acción cae sobre vos, te llega algo, o es tuyo?", e: "*μου* es «a mí» (*μου δίνει*, *μου αρέσει*) y «mi» (*το σπίτι μου*). *με* es «me» cuando la acción cae sobre uno: *με βλέπει*.", d: "memou", w: 16 },
      { m: "σε", b: "σου", p: "¿La acción cae sobre vos, te llega algo, o es tuyo?", e: "*σου* es «a vos» (*σου δίνω*) y «tu» (*το σπίτι σου*). *σε* es «te» cuando la acción cae sobre uno: *σε βλέπω*.", d: "memou", w: 16 },
      { m: "σου", b: "σε", antes: /^(?!.*(?:^|\s)(?:από|για|με)$)/i, sigue: /^\S*(?:ω|ώ|ει|εί|ουμε|ούμε|ουν|ούν|ετε|είτε|α|αν|ες|ε|άω|άει|άς)(?=[\s.;,]|$)/, p: "¿La acción cae sobre vos, o te llega algo?", e: "*σε* es «te» cuando la acción cae sobre uno: *σε βλέπω*. *σου* es «a vos» (*σου δίνω*) y «tu» (*το σπίτι σου*).", d: "memou", w: 16 },
      { m: "σε|για|με|στον|παρά", b: "από", si: /(?:^|\s)(?:πιο|περισσότερ\S*|λιγότερ\S*|\S+[όύέ]τερ\S*)\s/i, p: "Estás comparando. ¿Cómo es ese «que»?", e: "En la comparación, «que» es *από* + acusativo: *καλύτερο από…*", w: 23 },
      { m: "ο|η|το|τον|την|τη|οι|τους|τις|τα", b: "του|της|των", sigue: /^(?:\S+(?:ου|ού|ματος|ων|ών|εως|έα|ους)|[Α-ΩΆ-Ώ]\S*[αηάή])(?=[\s.,;!·]|$)/, l: "El caso", p: "¿Es de quién o de qué es la cosa?", e: "El «de» del dueño es el genitivo, sin preposición: *{b}*.", d: "tontou", w: 15 },
      { m: "τον|την|τη|το|τους", b: "του|της", fin: true, p: "¿Lo ves, o le decís algo?", e: "«Le», a quien se le da o se le dice algo, es *{b}*. *τον, την, το* son «lo, la»: sobre quien cae la acción.", d: "lole", w: 16 },
      { m: "του|της", b: "τον|την|τη|το", fin: true, p: "¿Lo ves, o le decís algo?", e: "«Lo, la», sobre quien cae la acción, es *{b}*. *του, της* son «le»: a quien se le da o se le dice algo.", d: "lole", w: 16 },
      { m: "τον|την|τη|το", b: "τον|την|τη|το", fin: true, p: "¿Qué reemplaza? Pensá en su artículo.", e: "Tiene el género de lo que reemplaza: *τον* si es *ο*, *την* si es *η*, *το* si es *το*. Acá, *{b}*.", w: 14 },
      { m: "έχω|έχεις|έχει|έχουμε|έχετε|έχουν|είχα|είχες|είχε|είχαμε|είχατε|είχαν", b: "είμαι|είσαι|είναι|είμαστε|είστε|ήμουν|ήσουν|ήταν|ήμασταν|ήσασταν", p: "¿Es «tener», o es «ser» o «estar»?", e: "*έχω* es «tener»; «ser» y «estar» son *είμαι*: acá, *{b}*.", w: 2 },
      { m: "είμαι|είσαι|είναι|είμαστε|είστε|ήμουν|ήσουν|ήταν|ήμασταν|ήσασταν", b: "έχω|έχεις|έχει|έχουμε|έχετε|έχουν|είχα|είχες|είχε|είχαμε|είχατε|είχαν", no: /(?:έχ|είχ)\S*\s\S+(?:σει|ξει|ψει|θεί|έρθει|πάει|δει|πει|φάει|πιει|βγει|μπει|γίνει|φύγει|μάθει)(?=[\s.,;!]|$)/, p: "¿Es «ser» o «estar», o es «tener»?", e: "*είμαι* es «ser» y «estar»; «tener» es *έχω*: acá, *{b}*.", w: 2 },
      { m: "ποτέ", b: "πότε", p: "¿«Nunca» o «cuándo»?", e: "Mirá el acento: *πότε* pregunta «cuándo»; *ποτέ* es «nunca».", w: 6 },
      { m: "πότε", b: "ποτέ", p: "¿«Nunca» o «cuándo»?", e: "Mirá el acento: *ποτέ* es «nunca»; *πότε* pregunta «cuándo».", w: 6 },
      { m: "πολύ", b: "πολλ\\S+", p: "¿Acompaña a un sustantivo?", e: "Con un sustantivo concuerda: *{b}*. *πολύ* queda igual con un verbo o un adjetivo, «mucho» o «muy».", d: "poly", w: 23 },
      { m: "πολλ\\S+", b: "πολύ", sigue: /^(?!χρόνο|καιρό|κόσμο|νερό|καφέ|θόρυβο)\S/, si: /πολύ\s\S+(?:ος|η|ο|οι|ες|α|ά|ή|ό|ός|οί|ές|ω|ώ|ει|εί)(?=[\s.,;!]|$)/, no: /πολύ\s\S+(?:ου|ων)(?=[\s.,;!]|$)/, p: "¿Es «mucho» o es «muy»?", e: "Con un adjetivo o un verbo no cambia: *πολύ*. Las otras formas acompañan a un sustantivo.", d: "poly", w: 23 }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
