/* Las parejas que se confunden en alemán: qué se pregunta y qué se explica
   (docs/js/tropiezos.js).  m: lo que se puso; b: lo que iba; si / no: en qué
   respuestas vale; sigue / antes: qué hay detrás o delante de la palabra.
   La regla que no es cierta en todas esas oraciones, no va. */
(function (root) {
  "use strict";
  var HABEN = "habe|hast|hat|haben|habt|hatte|hattest|hatten|hattet|hätte|hättest|hätten|hättet", SEIN = "bin|bist|ist|sind|seid|war|warst|waren|wart|wäre|wärst|wären|wärt";
  // participles that make their past with *sein*, and nothing else that looks like one
  var P_SEIN = "gegangen|gekommen|gefahren|geflogen|gelaufen|gereist|geblieben|gewesen|geworden|passiert|gestorben|aufgestanden|angekommen|eingeschlafen|aufgewacht|aufgewachsen|gewachsen|umgezogen|ausgezogen|eingezogen|ausgestiegen|eingestiegen|umgestiegen|gefallen|gesprungen|geschwommen|gewandert|gescheitert|abgefahren|losgefahren|weggefahren|weggegangen|ausgegangen|zurückgekommen|mitgekommen|vorbeigekommen|geflohen|gesunken|gestiegen|verschwunden|ausgewandert|eingewandert|gelandet|geschehen|entstanden|begegnet|ausgefallen";
  var P_HABEN = "gemacht|gearbeitet|gelernt|gegessen|getrunken|gekauft|gesehen|gehört|gelesen|geschrieben|gesagt|gewusst|gedacht|gesprochen|geschlafen|gewohnt|gelebt|getroffen|gefunden|verstanden|vergessen|verloren|bekommen|begonnen|angefangen|angerufen|eingekauft|ferngesehen|gekocht|gespielt|getanzt|gefragt|geantwortet|geholfen|genommen|gegeben|gebracht|bezahlt|besucht|bestellt|gewartet|geregnet|telefoniert|studiert|gelacht|geöffnet|kennengelernt|gehabt|verkauft|geschenkt|gewonnen";
  var LUGAR = /^(?!Weihnachten|Ostern|Mitternacht|Feierabend|Meinung|Art|Hause|Ansicht)[A-ZÄÖÜ]/;
  var TIEMPO = /^(?:\S+\s){0,2}(?:Tag|Woche|Monat|Jahr|Stunde|Minute|Sekunde|Jahrzehnt|Jahrhundert)/;

  var PARTE = /(?:^|\s)(?:\p{Ll}*ge\p{Ll}{2,}(?:t|en)|\p{Ll}{2,}iert|(?:be|ver|er|ent|zer|miss)\p{Ll}{2,}(?:t|en))(?=[\s.,;!?]|$)/u;

  root.TROPIEZOS_DATA = {
    formas: { "der": "m.nom f.dat f.gen pl.gen", "die": "f.nom f.ak pl.nom pl.ak", "das": "n.nom n.ak", "den": "m.ak pl.dat", "dem": "m.dat n.dat", "des": "m.gen n.gen",
      "ein": "m.nom n.nom n.ak", "eine": "f.nom f.ak pl.nom pl.ak", "einen": "m.ak pl.dat", "einem": "m.dat n.dat", "einer": "f.dat f.gen pl.gen", "eines": "m.gen n.gen" },
    // meinem, keinem, unserem: como einem
    raiz: function (w) { var m = /^(?:k|m|d|s)(ein(?:e|en|em|er|es)?)$/.exec(w) || /^(?:ihr|unser|eur|euer)(e|en|em|er|es)?$/.exec(w); return !m ? w : /^ein/.test(m[1] || "") ? m[1] : "ein" + (m[1] || ""); },
    dic: { m: "der", f: "die", n: "das" }, pregunta: "*der*, *die* o *das*",
    marcas: function (t, at, w) {
      var raw = t.slice(at, at + w.length), r = root.TROPIEZOS_DATA.raiz(w), d = r !== w;
      // «meinem Bruder» is read as «einem Bruder»: the same endings
      var u = d ? t.slice(0, at) + (/^[A-ZÄÖÜ]/.test(raw) ? r.charAt(0).toUpperCase() + r.slice(1) : r) + t.slice(at + w.length) : t;
      var k = root.LANG.rules.color.marcas(u).filter(function (x) { return x.at === at && x.art; })[0]; if (!k) return null;
      var noun = k.w.split(/\s+/).pop(), why = k.why.split(" · ")[1] || "", prep = /después de «([^»]+)»/.exec(why);
      var ant = (/([A-Za-zäöüß]+)\s+$/.exec(t.slice(0, at)) || [])[1] || "";
      // «von den Nachbarn», «mit meinen Freunden»: *den* after a preposition of dative is a plural
      if (/^(?:den|einen)$/.test(r) && /^(?:aus|bei|mit|nach|seit|von|zu)$/i.test(ant)) return { c: "pl", k: "dat", noun: noun, why: "dativo plural, porque va después de «" + ant.toLowerCase() + "»", prep: ant.toLowerCase() };
      // «den Nachbarn», one or many: only the sentence knows
      if (/^(?:den|einen)$/.test(r) && /n$/.test(noun) && k.k === "ak" && !prep && !root.LANG.rules.gender.lookup(noun)) return null;
      // the accusative and the nominative of what is not masculine look the same: nothing to say
      if (!k.k && /^(?:die|das|eine|ein)$/.test(r)) return { c: k.c, k: "ak", noun: noun, why: "igual en nominativo y en acusativo", prep: "" };
      return { c: k.c, k: k.k, noun: noun, why: why, prep: prep ? prep[1] : "" };
    },
    chicas: "wenn als wie ob dass das weil denn deshalb deswegen darum trotzdem obwohl aber sondern oder und seit vor nach zu in im ins an am ans auf für mit bei von vom aus durch gegen ohne um bis über unter hinter neben zwischen während wegen trotz statt damit sobald bevor nachdem seitdem nicht kein keine keinen keinem keiner nichts sehr viel viele wer wen wem wessen was wo wohin woher wann warum wozu ich du er sie es wir ihr mich dich ihn uns euch mir dir ihm ihnen sich man zum zur beim schon noch erst nur auch ja doch " + HABEN.replace(/\|/g, " ") + " " + SEIN.replace(/\|/g, " ") + " werde wirst wird werden werdet wurde wurden würde würden",
    pares: [
      // ---- wenn, als, wie, ob
      { m: "wenn", b: "als", si: /\bals ob\b/, p: "Es «**como si**»: no lleva *wenn* delante de *ob*.", e: "«Como si» es *als ob*; también *als wenn*, pero nunca *wenn ob*.", w: 21 },
      { m: "wie|wenn|dass", b: "als", si: /(?:[a-zäöüß]er|mehr|weniger|lieber|besser|anders)\s+als\b/, p: "Uno le gana al otro. ¿Con qué se compara así?", e: "Cuando uno gana (*größer*, *mehr*, *lieber*), «que» es *als*. *wie* compara iguales: *so groß wie*.", d: "alswie", w: 16 },
      { m: "wie", b: "als", si: /\bals (?:ob|wenn)\b/, p: "Es «**como si**»: ¿qué va delante de *ob*?", e: "«Como si» es *als ob*. *wie* solo es «como»: *wie du*, como vos.", w: 30 },
      { m: "wie|wenn", b: "als", si: /\bals dass\b/, p: "«Demasiado… como para que»: ¿qué va delante de *dass*?", e: "«Demasiado… como para que» es *zu …, als dass*.", w: 30 },
      { m: "wie", b: "als", si: /\b(?:arbeite\w*|gearbeitet)\b.*\bals\b|\bals\b.*\b(?:arbeite\w*|gearbeitet)\b/, no: /\bals ob\b/, p: "¿Es su trabajo, o trabaja «parecido a»?", e: "El oficio va con *als* (*Ich arbeite als Lehrer*). *wie* sería «igual que un…».", w: 19 },
      { m: "als", b: "wie", si: /\b(?:so|genauso|ebenso)\s+\S+\s+wie\b/, p: "¿Son iguales, o uno le gana al otro?", e: "Con *so … wie* son iguales. *als* va cuando uno gana: *größer als*.", d: "alswie", w: 16 },
      { m: "als", b: "wenn", si: /\bwenn\b/i, no: /\bals wenn\b/, p: "¿Pasó una sola vez, o es algo que se repite, que todavía no pasó o una condición?", e: "«Cuando» es *als* solo para lo que pasó una vez, en el pasado. Lo que se repite, lo que todavía no pasó y el «si» van con *wenn*.", d: "alswenn", w: 16 },
      { m: "wenn", b: "als", si: /(?:^|,\s)als (?:ich|du|er|sie|es|wir|ihr|der|die|das|mein\w*|ein\w*|[A-ZÄÖÜ]\w+)\b/i, no: /(?:[a-zäöüß]er|mehr|weniger|lieber|besser),?\s+als\b|\bals (?:ob|wenn)\b/, p: "¿Pasó una sola vez, o cada vez?", e: "Pasó una sola vez, en el pasado: *als*. *wenn* es para lo que se repite, y para «si».", d: "alswenn", w: 21 },
      { m: "wann", b: "wenn", p: "¿Preguntás la hora o el día, o decís «cuando»?", e: "*wann* pregunta el momento, también dentro de otra oración. «Cuando» y «si» son *wenn*.", w: 18 },
      { m: "wenn|als", b: "wann", p: "¿Es una pregunta por el momento?", e: "Para preguntar «cuándo», *wann*. *wenn* es «cuando» o «si», y *als*, «cuando» de algo que pasó una vez.", w: 18 },
      { m: "wenn", b: "ob", no: /\bals ob\b/, p: "¿Es una condición, o algo que no se sabe (sí o no)?", e: "El «si» de lo que no se sabe es *ob*: la respuesta sería «sí» o «no». *wenn* es el «si» de las condiciones.", d: "wennob", w: 26 },
      { m: "ob", b: "wenn", no: /\bals wenn\b/, p: "¿Es una condición, o algo que no se sabe (sí o no)?", e: "Es una condición: *wenn*. *ob* es para lo que no se sabe: *Ich weiß nicht, ob er kommt*.", d: "wennob", w: 26 },
      // ---- que
      { m: "das", b: "dass", p: "¿Lo podés cambiar por *dieses*?", e: "Es el «que» que une dos oraciones: *dass*, con dos eses. *das* se puede cambiar por *dieses* o *welches*, y acá no.", d: "dassdas", w: 18 },
      { m: "dass", b: "das", p: "¿Lo podés cambiar por *dieses* o *welches*?", e: "Se puede cambiar por *dieses* o *welches*: es *das*, con una sola ese.", d: "dassdas", w: 18 },
      { m: "der|die|das|den|dem|denen|dessen|deren|was|wer|wen|wem|dass|wo", b: "der|die|das|den|dem|denen", antes: /,(?:\s(?:mit|von|bei|zu|für|auf|an|in|über|aus|nach|ohne|um))?$/, sigue: /^(?!(?:[a-zäöü]+e[nrsm]?\s)?[A-ZÄÖÜ])/, l: "El relativo", p: "¿A quién se refiere, y qué hace adentro de su oración?", e: "El relativo toma el género de lo que tiene adelante, y el caso de lo que hace en su propia oración (o el de su preposición): *{b}*.", d: "", w: 24 },
      // ---- causa y contraste: qué pasa con el verbo
      { m: "weil", b: "denn", p: "¿Dónde quedó el verbo?", e: "Después de *denn* la oración sigue como siempre, con el verbo segundo; *weil* lo manda al final.", d: "weildenn", w: 18 },
      { m: "denn", b: "weil", p: "¿Dónde quedó el verbo?", e: "El verbo está al final, y al final lo manda *weil*. Después de *denn* va segundo.", d: "weildenn", w: 18 },
      { m: "obwohl", b: "trotzdem", p: "¿Dónde quedó el verbo?", e: "*obwohl* («aunque») manda el verbo al final. Con *trotzdem* («igual, de todos modos») el verbo sigue segundo.", d: "obwohltrotzdem", w: 34 },
      { m: "trotzdem", b: "obwohl", p: "¿Dónde quedó el verbo?", e: "El verbo está al final: *obwohl*, «aunque». *trotzdem* es «igual, de todos modos», con el verbo segundo.", d: "obwohltrotzdem", w: 34 },
      { m: "weil", b: "deshalb|deswegen|darum", p: "¿Decís la causa, o lo que pasó por eso?", e: "Lo que viene es la consecuencia: *{b}*, «por eso». *weil* presenta la causa.", w: 18 },
      { m: "deshalb|deswegen|darum", b: "weil", p: "¿Decís la causa, o lo que pasó por eso?", e: "Lo que viene es la causa: *weil*. *{m}* es «por eso».", w: 18 },
      { m: "aber", b: "sondern", p: "¿Corregís algo que recién negaste?", e: "Después de una negación que se corrige («no es esto, **sino** aquello») va *sondern*.", w: 18 },
      { m: "sondern", b: "aber", p: "¿Es «pero» o es «sino»?", e: "Es «pero»: *aber*. *sondern* es «sino», para corregir lo que se acaba de negar.", w: 18 },
      { m: "damit", b: "um", si: /\bzu\b|\S{2,}zu\S+/, p: "¿Es la misma persona en las dos partes?", e: "Es la misma persona: *um … zu* + infinitivo. *damit* va cuando en la segunda parte es otra.", d: "umdamit", w: 23 },
      { m: "um", b: "damit", p: "¿Es la misma persona en las dos partes?", e: "Hay un sujeto y un verbo conjugado: *damit*. *um … zu* lleva infinitivo, y no se dice quién.", d: "umdamit", w: 23 },
      { m: "für", b: "um", si: /\bum\b.*\bzu\b|\bum\b.*\S{2,}zu\S+/, p: "Detrás viene un verbo. ¿Cómo es «para» con un verbo?", e: "«Para» + verbo es *um … zu*. *für* va con una persona o una cosa: *für dich*.", w: 23 },
      // ---- tiempo
      { m: "vor", b: "seit", p: "¿Todavía sigue, o ya terminó?", e: "Empezó y todavía sigue: *seit*. *vor* dice cuánto hace que algo pasó y terminó.", d: "seitvor", w: 20 },
      { m: "seit", b: "vor", sigue: TIEMPO, p: "¿Todavía sigue, o ya terminó?", e: "Pasó y terminó: *vor*. *seit* es para lo que empezó y todavía sigue.", d: "seitvor", w: 20 },
      { m: "nach|für|vor", b: "in", sigue: TIEMPO, si: /\bin (?:einer?m?|zwei|drei|vier|fünf|zehn|ein paar)\b/i, p: "¿Contás desde ahora para adelante?", e: "«Dentro de» un tiempo, contado desde ahora, es *in* + dativo: *in einer Woche*.", w: 20 },
      { m: "nach", b: "nachdem", p: "¿Detrás viene un sustantivo, o una oración con su verbo?", e: "Con una oración, *nachdem*. *nach* va con un sustantivo: *nach dem Essen*.", d: "nachnachdem", w: 28 },
      { m: "nachdem", b: "nach", p: "¿Detrás viene un sustantivo, o una oración con su verbo?", e: "Con un sustantivo, *nach*. *nachdem* presenta una oración, con su verbo al final.", d: "nachnachdem", w: 28 },
      { m: "vor", b: "bevor", p: "¿Detrás viene un sustantivo, o una oración con su verbo?", e: "Con una oración, *bevor*. *vor* va con un sustantivo: *vor dem Essen*.", d: "nachnachdem", w: 28 },
      { m: "bevor", b: "vor", p: "¿Detrás viene un sustantivo, o una oración con su verbo?", e: "Con un sustantivo, *vor*. *bevor* presenta una oración, con su verbo al final.", d: "nachnachdem", w: 28 },
      // ---- lugar
      { m: "zu|in|an", b: "nach", sigue: /^Hause\b/, p: "¿Vas a casa, o ya estás en casa?", e: "Ir a casa es *nach Hause*; estar en casa, *zu Hause*.", w: 12 },
      { m: "nach|in|an|bei", b: "zu", sigue: /^Hause\b/, p: "¿Vas a casa, o ya estás en casa?", e: "Estar en casa es *zu Hause*; ir a casa, *nach Hause*.", w: 12 },
      { m: "zu|in|an|auf|für", b: "nach", si: /\b(?:fahr|fähr|flieg|flog|geflogen|gefahren|reis|gereist|komm|kam|will|möcht|zieh|zog|umgezogen|geht|gehen|ging)/i, sigue: LUGAR, p: "Es una ciudad o un país, y vas para allá.", e: "A una ciudad o a un país sin artículo se va con *nach*. *zu* es para personas y lugares de todos los días: *zum Arzt*, *zur Post*.", d: "nachzu", w: 12 },
      { m: "nach|für|um", b: "zu", sigue: /^(?!ab|an|auf|den\b|(?:k|m|d|s)?einen\b|ihren\b|unseren\b|diesen\b|Hause)[a-zäöüß]+(?:en|ern|eln|tun|sein)\b/, no: /^\s*$/, p: "Detrás viene un infinitivo.", e: "Delante del infinitivo va *zu*, pegado a él.", w: 23 },
      { m: "im", b: "in", sigue: LUGAR, p: "*im* es *in* + *dem*. ¿Ese lugar lleva artículo?", e: "Las ciudades y casi todos los países van sin artículo: *in*. *im* ya trae uno adentro, *in dem*.", w: 2 },
      { m: "im|ins", b: "in", sigue: /^(?:d(?:er|ie|as|en|em)|(?:k|m|d|s)?ein\w*|ihr\w*|unser\w*)\s/, p: "*{m}* ya trae un artículo adentro.", e: "*{m}* es *in* con su artículo pegado. Si el artículo va aparte, *in* solo.", w: 14 },
      { m: "wo", b: "wohin", p: "¿Está ahí, o va para ahí?", e: "Va para ahí: *wohin*, «adónde». *wo* es «dónde».", w: 14 },
      { m: "wohin", b: "wo", p: "¿Está ahí, o va para ahí?", e: "Está ahí: *wo*, «dónde». *wohin* es «adónde».", w: 14 },
      // ---- nicht, kein
      { m: "kein\\w*", b: "nicht", p: "¿Negás una cosa, o negás lo que se hace o cómo es?", e: "*kein* niega un sustantivo que iría con *ein* o sin nada. Todo lo demás se niega con *nicht*.", d: "nichtkein", w: 4 },
      { m: "nicht", b: "kein\\w*", p: "¿Negás una cosa, o negás lo que se hace?", e: "El sustantivo que iría con *ein* o sin artículo se niega con *kein*.", d: "nichtkein", w: 4 },
      { m: "viel", b: "sehr", p: "¿Es «mucho» o es «muy»?", e: "«Muy» es *sehr*. *viel* es «mucho», de cantidad.", si: /\bsehr [a-zäöüß]+/, w: 4 },
      // ---- wer, wen, wem
      { m: "wer|wen", b: "wem", p: "¿Quién lo hace, a quién ve, o a quién le da?", e: "*wem* es el dativo: «a quién le», y también detrás de *mit, von, bei, zu*.", w: 13 },
      { m: "wer|wem", b: "wen", p: "¿Quién lo hace, a quién ve, o a quién le da?", e: "*wen* es el acusativo: a quién se ve, se llama, se busca; y también detrás de *für, ohne, gegen*.", w: 13 },
      { m: "wen|wem", b: "wer", p: "¿Quién lo hace, a quién ve, o a quién le da?", e: "Es quien hace la acción: *wer*.", w: 13 },
      // ---- mir, mich
      { m: "mich|dich|ihn|sie", b: "mir|dir|ihm|ihr", antes: /\b(?:mit|von|bei|zu|nach|aus|seit)$/i, l: "El caso", p: "Mirá la palabra de adelante: ¿qué caso pide?", e: "*mit, von, bei, zu, nach, aus* y *seit* piden siempre dativo: *{b}*.", d: "michmir", w: 13 },
      { m: "mir|dir|ihm|ihr", b: "mich|dich|ihn|sie", antes: /\b(?:für|ohne|gegen|durch|um)$/i, l: "El caso", p: "Mirá la palabra de adelante: ¿qué caso pide?", e: "*für, ohne, gegen, durch* y *um* piden siempre acusativo: *{b}*.", d: "michmir", w: 13 },
      { m: "mich|dich|ihn", b: "mir|dir|ihm", no: /\b(?:in|an|auf|über|unter|vor|hinter|neben|zwischen) (?:mir|dir|ihm)\b/, l: "El caso", p: "¿Le pasa a esa persona, o le llega algo?", e: "Acá va el dativo, *{b}*: es a quien le llega, o el que pide el verbo.", d: "michmir", w: 13 },
      { m: "mir|dir|ihm", b: "mich|dich|ihn", no: /\b(?:in|an|auf|über|unter|vor|hinter|neben|zwischen) (?:mich|dich|ihn)\b/, l: "El caso", p: "¿Le llega algo, o la acción cae sobre esa persona?", e: "Acá va el acusativo, *{b}*: la acción cae sobre esa persona, o lo pide el verbo.", d: "michmir", w: 13 },
      { m: "sie", b: "ihr", sigue: /^(?![A-ZÄÖÜ])/, l: "El caso", p: "¿La acción cae sobre ella, o le llega algo?", e: "«A ella», cuando le llega algo o lo pide el verbo, es *ihr*, dativo. *sie* es la que lo hace, o sobre quien cae la acción.", w: 13 },
      { m: "sie|sein\\w*", b: "ihr\\w*", sigue: /^[A-ZÄÖÜ]/, p: "¿De quién es: de él o de ella?", e: "«Su» de ella (o de ellos) es *ihr*, con la terminación de lo que sigue. De él, *sein*.", d: "seinihr", w: 10 },
      { m: "ihr\\w*", b: "sein\\w*", sigue: /^[A-ZÄÖÜ]/, p: "¿De quién es: de él o de ella?", e: "«Su» de él es *sein*, con la terminación de lo que sigue. De ella (o de ellos), *ihr*.", d: "seinihr", w: 10 },
      { m: "er", b: "ihn", l: "El caso", p: "¿Lo hace él, o le pasa a él?", e: "*er* es el que hace la acción; el que la recibe es *ihn*.", w: 4 },
      { m: "ihn", b: "er", l: "El caso", p: "¿Lo hace él, o le pasa a él?", e: "Es el que hace la acción: *er*. *ihn* es el que la recibe.", w: 4 },
      // ---- haben, sein en el pasado
      { m: HABEN, b: SEIN, si: new RegExp("\\b(?:" + P_SEIN + ")\\b"), l: "El auxiliar", p: "¿Va de un lugar a otro, o cambia de estado?", e: "Ir de un lugar a otro, cambiar de estado, quedarse y ser: esos arman el pasado con *sein*. Los demás, con *haben*.", d: "habensein", w: 12 },
      { m: SEIN, b: HABEN, si: new RegExp("\\b(?:" + P_HABEN + ")\\b"), l: "El auxiliar", p: "¿Va de un lugar a otro, o cambia de estado?", e: "Ni va de un lugar a otro ni cambia de estado: el pasado se arma con *haben*.", d: "habensein", w: 11 },
      { m: HABEN, b: SEIN, no: PARTE, p: "¿Es «tener», o es «ser» o «estar»?", e: "*haben* es «tener»; «ser» y «estar» son *sein*: acá, *{b}*.", w: 2 },
      { m: SEIN, b: HABEN, no: PARTE, p: "¿Es «ser» o «estar», o es «tener»?", e: "*sein* es «ser» y «estar»; «tener» es *haben*: acá, *{b}*.", w: 2 }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
