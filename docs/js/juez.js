/*
 * El juez: qué vale una respuesta escrita, y por qué.  Una sola función, sin
 * pantalla, para que la app, las pruebas y tools/audit/corrige.js decidan
 * exactamente lo mismo.
 *
 *   Juez.juzga(ítem, respuesta, { semana, intento, articulos })
 *     → { verdict: "giusto" | "quasi" | "sbagliato",
 *         d         el diagnóstico (italiano y portugués), con sus palabras a tiempo
 *         modo      "" | "castellano" (se pide en castellano) | "trampa" | "lejos" | "copia" (contestó en castellano)
 *         accept    las respuestas aceptadas, como se escriben
 *         pista     lo que se dice antes de mostrar la respuesta, o null }
 *   Juez.mensaje(ítem, respuesta, juicio)   en texto, lo que el alumno lee (para revisar)
 *
 * El orden importa: primero si está bien (Engine.grade, o el diagnóstico, que
 * conoce las variantes); después si no se parece en nada; después si el error es
 * de regla (que nunca es «casi») o un dedo que se fue.
 */
(function (root) {
  "use strict";
  var LG = root.LANG || {}, G = null;
  function grupos() { return G || (G = (root.Diagnosi && root.Diagnosi.GROUPS) || LG.diagGroups || {}); }
  function DV() { return root.Devolucion || null; }

  // The register the item asks for («Trova l'errore», a formal item): the diagnosis accepts the forms of speech, or not.
  function registro(it) {
    if (!it) return null;
    if (it.registro) return /^(formal|culto)$/i.test(it.registro) ? "formal" : String(it.registro);
    if ((it.tags || []).indexOf("formal") >= 0 || it.type === "fixerr" || it.bank === "err") return "formal";
    return null;
  }
  function articulos() { var D = (LG.rules || {}).distract || {}; return (D.artSg || []).concat(D.artPl || []); }

  // The diagnosis works in small letters: back as it was written («Paolo», not «paolo»).
  function como(toks, src) {
    var m = {};
    String(src || "").split(/[\s.,;:!?…«»"()]+/).forEach(function (w) { if (w && !m[w.toLowerCase()]) m[w.toLowerCase()] = w; });
    (toks || []).forEach(function (t) { if (t && m[t.w]) t.w = m[t.w]; });
  }
  // More than half of it is in the Spanish of the exercise (names, and words that are the same in both, aside).
  function copia(given, es, accept) {
    // the whole prompt sent back is Spanish, however few words change («No te preocupes» / «Não te preocupes»)
    var M = root.Engine.normalise, sola = M(String(es).replace(/\([^)]*\)/g, " ")), toda = M(given);
    if (toda && (toda === sola || toda === M(es)) && !accept.some(function (a) { return M(a) === toda; })) return true;
    var N = root.Engine.normalise, esW = N(es).split(/\s+/), gW = N(given).split(/\s+/), suyas = {};
    accept.forEach(function (a) { N(a).split(/\s+/).forEach(function (w) { suyas[w] = 1; }); });
    return gW.length >= 2 && gW.filter(function (w) { return w.length > 1 && !suyas[w] && esW.indexOf(w) >= 0; }).length * 2 >= gW.length;
  }

  /* Una palabra del castellano que en italiano o portugués se dice de otra manera (*lleva*, *pasado*, *boca*).  Está en alguna lista
     porque aparece citada; no por eso existe.  Con `otra`, también las que existen y son otra cosa (*dia*, de *dare*). */
  function castellana(w, otra) {
    var D = root.Diagnosi, t = D && D.DATA && (D.DATA.esIt || D.DATA.esPt), llana = t && root.Engine.deaccent(w), x = t && w === llana && t[w];
    if (!x || String(x[0]).toLowerCase().split(/[\s\/,]+/).indexOf(w) >= 0) return false;
    if (otra) return true;
    return !(D.verbForms(w).length || D.participleOf(w) || (D.DATA.lex || {})[w] || (D.DATA.nouns || {})[w] || (D.DATA.nounsByPlural || {})[w] || (D.DATA.falsi || {})[w] || (root.Juez.dic || {})[w]);
  }
  /* ¿Existe? Una palabra que está en el curso, o que el diagnóstico o la lista de frecuencia conocen.
     Sin el curso leído, no se sabe: nada existe. */
  function existe(w) {
    var R = root.Rivales, D = root.Diagnosi;
    w = w && String(w).replace(/σ$/, "ς");                              // (normalised, the final sigma is lost)
    if (w && R && R.leido && !R.leido() && root.Juez.curso) R.learn(root.Juez.curso);
    if (!w || w.length < 2 || !R || !R.leido || !R.leido()) return false;
    return !castellana(w) && (R.real(w) || !!(D && D.knownWord && D.knownWord(w)));
  }
  /* «Casi» es un dedo que se fue, no otra palabra.  Palabra por palabra contra la
     respuesta más parecida: null si es un descuido; si no, por qué no lo es:
       { que: "falta" }                     falta o sobra una palabra
       { que: "otra", mal, bien }           escribió otra que existe: *quanto* por *quando*
       { que: "termina", mal, bien }        cambió la terminación: *hätta* por *hätte* */
  function noEsDescuido(given, tg) {
    var E = root.Engine, corta = function (s) { return E.normalise(s).replace(/[.,;:!?…«»"()]+/g, " ").trim().split(/\s+/); };
    var a = corta(given), b = corta(tg), pega = function (l) { return l.join("").replace(/['’\-]/g, ""); };
    if (pega(a) === pega(b)) return null;                                     // «dell' acqua»
    if (a.length !== b.length) return a.length === b.length + 1 && a.some(function (w, i) { return i && w === a[i - 1]; }) ? null : { que: "falta" };
    for (var i = 0; i < a.length; i++) {
      var g = a[i], w = b[i], ss = function (x) { return E.deaccent(x).replace(/ß/g, "ss"); }, llana = ss(g) === ss(w);
      if (g === w || llana || E.mismaGrafia(g, w)) continue;
      if (existe(g)) return { que: "otra", mal: g, bien: w };
      if (g.length === w.length && w.length > 3 && g.slice(0, -1) === w.slice(0, -1) && !E.vecinas(g.slice(-1), w.slice(-1))) return { que: "termina", mal: g, bien: w };
    }
    return null;
  }
  /* El género que se deja elegir es el de quien habla o escucha («sono stanca / stanco»,
     «obrigada / obrigado»), y nada más: no «tutte i giorni», ni «ela… cansado», ni «non è giusta
     che».  Mira la respuesta contra la aceptada más parecida, si lo único que
     cambia es la última vocal: false = no se puede cambiar. */
  var COPULA = /^(essere|stare|restare|rimanere|diventare|sembrare|sentire|ser|estar|ficar|andar|continuar|parecer|sentir|virar)$/;
  var ENTRE = /^(molto|così|tanto|troppo|più|meno|già|proprio|davvero|mai|ancora|anche|non|un|po|abbastanza|piuttosto|appena|stat[oaie]|dovut[oaie]|potut[oaie]|volut[oaie]|muito|tão|mais|menos|já|bem|ainda|sempre|também|meio|bastante|um|pouco|me|te|se|mi|ti|si|ci|vi)$|mente$/;
  var NUNCA = /^(quest|quell|tutt|mesm|propri|molt|tant|tropp|poc|muit|tod)[oaie]s?$/;
  function piezas(x) { return (String(x).toLowerCase().replace(/[’`]/g, "'").match(/[\p{L}]+(?:-[\p{L}]+)*'?/gu) || []); }
  function generoLibre(it, given, tg) {
    var D = root.Diagnosi, a = piezas(given), b = piezas(tg), dif = [], i, j;
    if (!D || !D.verbForms || a.length !== b.length) return true;
    for (i = 0; i < b.length; i++) if (a[i] !== b[i]) {
      var ra = a[i].replace(/s$/, ""), rb = b[i].replace(/s$/, "");
      if (ra.length < 3 || ra.length !== rb.length || ra.slice(0, -1) !== rb.slice(0, -1) || !/^(oa|ao|ie|ei)$/.test(ra.slice(-1) + rb.slice(-1))) return true;   // something else: not for this rule
      dif.push(i);
    }
    if (!dif.length) return true;
    var stem = String(it.stem || ""), todo = stem + " " + tg, hueco = /_{3,}/.test(stem), masc = /[oi]s?$/.test(a[dif[0]]);
    if (/\b(mujer|ella|ellas|señora)\b/i.test(stem) && masc || /(^|[^\p{L}])(él|ellos|varón|señor)(?=$|[^\p{L}])/iu.test(stem) && !masc) return false;
    var esP = function (w) { return !!((D.DATA.adj || {})[w] || D.participleOf(w)); }, esN = function (w) { return !!((D.DATA.nouns || {})[w] || (D.DATA.nounsByPlural || {})[w]); };
    for (var n = 0; n < dif.length; n++) {
      i = dif[n];
      if (/^obrigad/.test(b[i])) continue;
      if (NUNCA.test(b[i]) || !existe(a[i]) && !esP(a[i])) return false;
      // the feminine is written in the Spanish: «Somos uruguayas», «(yo) cansada»
      if (masc && piezas(stem).some(function (w) { return /as?$/.test(w) && w.length > 4 && (lev(E().deaccent(w), E().deaccent(b[i])) <= 1 || /(ad|id)as?$/.test(w)); }) && !/\?/.test(stem)) return false;
      for (j = i - 1; j >= 0 && j >= i - 5; j--) if (D.verbForms(b[j]).some(function (x) { return COPULA.test(x.lemma); })) break; else if (!ENTRE.test(b[j])) { j = -1; break; }
      if (j < 0 && hueco && i === 0) {                                          // the copula is in the sentence of the gap: «Sono ___»
        var ant = piezas(stem.split(/_{3,}/)[0]).slice(-3).filter(function (w) { return D.verbForms(w).some(function (x) { return COPULA.test(x.lemma); }); });
        if (!ant.length) return false;
        if (!persona(D, ant[ant.length - 1], b[i], todo)) return false;
        continue;
      }
      if (j < 0 || j < i - 5) return false;
      if (!persona(D, b[j], b[i], todo)) return false;
    }
    // what goes with it changes too: not «nervosa quanto contento»
    for (j = 0; j < b.length; j++) if (dif.indexOf(j) < 0 && b[j].slice(-1) === b[dif[0]].slice(-1) && b[j].length > 3 && esP(b[j]) && !NUNCA.test(b[j]) && !esN(b[j]) && !esN(b[j + 1]) && !esN(b[j - 1]) &&
      (j === 0 || /^(appena|quanto|come|e|ma|mas|quando|una|uma)$/.test(b[j - 1]) || D.verbForms(b[j - 1]).some(function (x) { return COPULA.test(x.lemma) && x.p !== 2 && x.p !== 5; }))) return false;
    return true;
  }
  function E() { return root.Engine; }
  function lev(x, y) { return E().editDistance(E().deaccent(x).replace(/ß/g, "ss"), E().deaccent(y).replace(/ß/g, "ss")); }
  // Is that verb about who speaks or who listens?  «sono» is io or loro; «era», eu or ele.
  function persona(D, v, adj, todo) {
    var ps = D.verbForms(v).filter(function (x) { return COPULA.test(x.lemma); }).map(function (x) { return x.p; });
    var yo = ps.some(function (p) { return p !== 2 && p !== 5; }), otro = ps.some(function (p) { return p === 2 || p === 5; });
    var tercera = /(^|[^\p{L}])(ele|ela|eles|elas|lui|lei|loro|él|ella|ellos|ellas|che lei)(?=$|[^\p{L}])/u.test(todo) || /(^|[^\p{L}])(o|a|os|as|il|lo|la|i|gli|le|el|los|las)\s+\p{Ll}{3,}/u.test(todo.split(new RegExp("(^|[^\\p{L}])" + v + "(?=$|[^\\p{L}])", "u"))[0]) || /[^.!?:«]\s+\p{Lu}\p{Ll}+/u.test(" " + todo.split("___")[0].replace(/^\s*\S+/, "")) && otro;
    if (!otro) return true;
    if (v === "sono") return /[oa]$/.test(adj);
    if (yo) return !tercera;
    return /(^|[^\p{L}])([Vv]oc[eê]s?|[Aa] gente|Lei|[Uu]sted|[Uu]stedes|o senhor|a senhora)(?=$|[^\p{L}])/u.test(todo);
  }

  // Todo lo que difiere es un acento, y nada más.
  function soloTildes(given, tg) {
    var E = root.Engine, a = E.normalise(given), b = E.normalise(tg);
    return a !== b && E.deaccent(a) === E.deaccent(b);
  }

  function juzga(it, given, o) {
    o = o || {};
    var E = root.Engine, V = E.VERDICT, dv = DV(), D = root.Diagnosi;
    // several gaps typed as «a / b» (or a | b): same as a b
    if (/\|/.test(it.answer || "")) given = String(given).replace(/\s*[\/|]\s*/g, " ");
    var accept = (it.accept && it.accept.length ? it.accept : [it.answer]).map(function (x) { return String(x).replace(/\s*\|\s*/g, " "); });
    var r = { verdict: V.WRONG, d: { verdict: V.WRONG }, modo: "", accept: accept, given: given, pista: null };
    // the learner writes Spanish: no diagnosis of the language, just the match
    if (it.dir === "it-es") { r.modo = "castellano"; r.verdict = E.grade(given, it); return r; }
    var ctx = { stem: it.stem, prompt: it.prompt, nominal: it.type === "plural" || /plural/i.test(it.prompt || ""), week: o.semana, tags: it.tags }, reg = registro(it);
    if (reg) ctx.registro = reg;
    var d = r.d = D ? D.diagnose(given, accept, ctx) : { verdict: V.WRONG };
    // the answer that is shown is the one that is explained: not «era *appuntamenti*… acá va *impegni*»
    if (D && dv && d.verdict !== V.RIGHT && d.cat !== "vuoto" && accept.length > 1) {
      var t0 = dv.target(given, accept);
      if (t0 && d.target && E.normalise(t0) !== E.normalise(d.target)) { var d2 = D.diagnose(given, [t0], ctx); if (d2.verdict !== V.RIGHT && d2.cat) d = r.d = d2; }
    }
    if (dv) dv.tidy(d);
    como(d.given, given); como(d.fixed, d.target);
    // Garden path (Tomasello & Herron 1988): led into the transfer error on purpose
    if (it.type === "garden" && it.trap && E.normalise(given) === E.normalise(it.trap)) { r.modo = "trampa"; return r; }
    // a wrong option with its own why (written by hand): it is wrong, and it is never «too far» to explain
    var suyo = it.type === "choice" && it.pq && it.pq[given] || "";
    var es = it.frase ? it.frase.es : it.type === "translate" ? it.stem : "";
    if (d.hint && es && copia(given, es, accept)) { d.inSpanish = true; r.modo = "copia"; }
    // Nothing like the answer («boh», another sentence): no rule to invent (Aljaafreh & Lantolf 1994)
    if (dv && !suyo && d.verdict !== V.RIGHT && d.cat !== "vuoto" && !d.inSpanish && !(it.type === "garden" && it.trap) && dv.far(given, accept, d)) { r.modo = "lejos"; return r; }
    // A rule error always wins over typo tolerance: a letter can be grammar (a il / al, em o / no).
    var v1 = it.frase && (it.type === "write" || it.type === "dictation") ? root.Frasi.gradeWritten(given, it.answer).verdict : E.grade(given, it);
    var v = v1 === V.RIGHT || d.verdict === V.RIGHT ? V.RIGHT : d.verdict === V.WRONG && d.cat ? V.WRONG : v1 === V.CLOSE || d.verdict === V.CLOSE ? V.CLOSE : V.WRONG;
    // the package's own ways of saying it in another order (LANG.rules.varia)
    if (v !== V.RIGHT && !(it.type === "dictation")) ((LG.rules || {}).varia || []).forEach(function (x) {
      var g2 = E.normalise(given).replace(x[0], x[1]);
      if (v !== V.RIGHT && g2 !== E.normalise(given) && E.grade(g2, it) === V.RIGHT) { v = V.RIGHT; r.d = d = { verdict: v, note: "", level: "aceptable", cat: "", all: [] }; r.igual = true; }
    });
    // The same in another order, or the other spelling of a word (orden.js)
    var pide = /empez|empiez|comenz|orden|adelant|primero|dictad/i.test([it.prompt, it.prompt_es, it.stem].join(" ")) || it.type === "dictation";   // there the order is what is asked
    if (!D && v !== V.RIGHT && !pide && root.Orden) for (var q = 0; q < accept.length && v !== V.RIGHT; q++) {
      var ig = root.Orden.igual(given, accept[q]);
      if (ig) { v = ig.casi ? V.CLOSE : V.RIGHT; r.d = d = { verdict: v, note: ig.nota, explain: ig.casi ? ig.nota : "", nuevo: ig.casi, cat: "", target: accept[q], level: ig.casi ? "desliz" : "aceptable" }; r.igual = true; }
    }
    // A finger slip is «casi» even when the diagnosis names it (Engine.slipOf leaves out what is grammar)
    if (v === V.WRONG && String(it.answer).trim().length > 3 && E.slipOf && E.slipOf(given, accept) && !(it.type === "garden" && it.trap)) v = V.CLOSE;
    // the drills of phrases, lenient on accents only
    var slips = grupos().slips || {};
    if (it.frase && v === V.WRONG && d.all && d.all.every(function (c) { return slips[c]; })) v = V.CLOSE;
    // …y a sentence with every accent missing is the same kind of slip as with one (never the crase, never tem / têm)
    var tg = dv ? dv.target(given, accept) : accept[0];
    if (v === V.WRONG && /\s/.test(String(tg)) && d.all && d.all.length && d.all.every(function (c) { return (grupos().tildes || {})[c]; }) && soloTildes(given, tg)) v = V.CLOSE;
    if (suyo) v = V.WRONG;
    var no = v === V.CLOSE && !r.igual ? noEsDescuido(given, tg) : null;
    if (no) { v = V.WRONG; r.no = no; explica(r, given, tg, no, o); }
    if (!no && v === V.RIGHT && v1 !== V.RIGHT && !generoLibre(it, given, tg)) {
      var pa = piezas(given), pb = piezas(tg), z = pb.findIndex(function (w, i) { return w !== pa[i]; });
      v = V.WRONG; r.no = { que: "genero", mal: pa[z], bien: pb[z] }; r.d = d = { verdict: V.WRONG, cat: "" }; explica(r, given, tg, r.no, o);
    }
    r.verdict = v;
    d = r.d;
    // one word for another, in a language without a diagnosis: what each one is
    var c1 = null, p1 = null;
    if (v === V.WRONG && !D && !no && dv && root.Hoja) {
      c1 = root.Hoja.compara(given, tg); var m1 = c1.mal.map(E.normalise), b1 = c1.bien.map(E.normalise);
      if (m1.length === 1 && b1.length === 1 && m1[0] && b1[0] && existe(m1[0]) && significa(m1[0], o.semana)) {
        p1 = dos(c1.mal[0], c1.bien[0], o.semana);
        if (p1.que) r.d = d = Object.assign({}, d, { cat: "", explain: p1.exp, nuevo: true, label: "", all: [] });
      }
    }
    // *viu* where *veio* was asked: that they are two verbs is what has to be said (enredos.js)
    if (v === V.WRONG && root.Enredos && root.Enredos.entre && root.Hoja && it.src !== "enredo") {
      var c2 = root.Hoja.compara(given, tg), en = c2.mal.length === 1 && c2.bien.length === 1 ? root.Enredos.entre(c2.mal[0], c2.bien[0], [it.stem, it.prompt, it.es, it.trad].join(" ")) : null;
      if (!en && root.Contrastes) { en = root.Contrastes.entre(given, tg, o.semana || 52); if (en) en.id = en.e.id; }
      if (en) { var tk = dv ? dv.pista(given, [tg], articulos()) : null; r.d = d = Object.assign({}, d, { hint: en.hint, explain: en.exp, nuevo: true, label: en.e ? (en.e.tipo === "modo" ? "Es otro modo" : "La preposición") : "Es otro verbo", enredo: en.id, given: d.given || (tk && tk.given) || [], fixed: d.fixed || (tk && tk.fixed) || [], target: tg, all: [] }); r.enredo = en.id; }
    }
    // German and Greek: a little word for another, or the wrong article: the rule, not only what each one is (tropiezos.js)
    if (v === V.WRONG && !D && !r.enredo && !r.modo && root.Tropiezos && it.src !== "enredo") {
      var tz = root.Tropiezos.entre(given, tg, o.semana);
      if (tz) { var tp = dv ? dv.pista(given, [tg], articulos()) : null; r.d = d = Object.assign({}, d, { hint: tz.hint, explain: tz.exp, nuevo: true, label: tz.label, given: (tp && tp.given) || d.given || [], fixed: (tp && tp.fixed) || d.fixed || [], target: tg, all: [] }); r.tropiezo = tz; r.no = null; }
    }
    // written by hand for that option in that sentence: nothing says it better
    if (suyo) {
      var tq = dv ? dv.pista(given, [tg], articulos()) : null;
      r.d = d = Object.assign({}, d, { hint: "", explain: suyo, nuevo: true, label: "", cat: "", given: (tq && tq.given) || d.given || [], fixed: (tq && tq.fixed) || d.fixed || [], target: tg, all: [] });
      r.tropiezo = null; r.enredo = null; r.no = null; r.porque = true;
    }
    if (v === V.WRONG && d.cat !== "vuoto") {
      if (d.hint) r.pista = d;
      // a language without a diagnosis: only the hint that is sure
      else if (!D && dv && !it.trap) {
        r.pista = dv.pista(given, accept, articulos());
        if (r.pista && p1 && p1.que && /otra (palabra|forma)|la forma de/.test(r.pista.hint)) r.pista.hint = "*" + escrita(c1.mal[0]) + "* es " + p1.que + ". ¿Cuál va acá?";
        // the note speaks of what was put («no hay *από*…») and does not say the answer: that is the hint
        var H = root.Hoja, cp = H && it.note && r.pista && /marcad|otra palabra|la forma de/.test(r.pista.hint) ? H.compara(given, r.pista.target || tg) : null;
        if (cp && cp.mal.length) {
          var nt = String(it.note).replace(/\*\*/g, ""), fr = H.frases(nt).map(function (f) { return nt.slice(f[0], f[1]); }).filter(function (f) { return H.nombra(f, cp.mal) && !H.nombra(f, cp.bien); })[0];
          if (fr && fr.length < 150 && fr.split("*").length % 2) r.pista.hint = fr.replace(/^(Y|Pero)\s+([«¿¡(]*)(\p{L})/u, function (m, y, a, b) { return a + b.toUpperCase(); });
        }
      }
      if ((r.enredo || r.tropiezo) && !D) r.pista = d;
      if ((!r.no || r.no.que === "otra") && !r.enredo && !r.tropiezo && !r.porque) r.duda = puedeValer(it, given, tg, r);
    }
    return r;
  }

  /* Qué es una palabra, en pocas: de qué verbo y qué forma, o qué quiere decir.
     "" si no se sabe. */
  function escrita(w) { return String(w).replace(/^[«"“(¿¡]+|[»"”).,;:!?…]+$/g, "").replace(/σ$/, "ς"); }        // (normalised, the final sigma is lost)
  function significa(w, semana) {
    w = escrita(w);
    var dv = DV(), D = root.Diagnosi, l = String(w).toLowerCase(), v = dv.verbo(l), dic = root.Juez.dic || {}, g = dic[w] || dic[l];
    var corta = function (s) { return dv.glosa(String(s), semana).replace(/\.$/, "").split(/;\s*/)[0]; };
    var es = g ? corta(g[1]) : D && D.DATA && D.DATA.lex && D.DATA.lex[l] ? corta(D.DATA.lex[l]) : "";
    if (v && v.length) {
      var t = v.filter(function (x) { return x.id !== "maisQuePerfeito"; })[0] || v[0], p = t.p.filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      if (t.v === l) return es ? "«" + es + "»" : "";
      return "de *" + t.v + "*, " + dv.plain(t.t, semana) + (p.length && p.length < 4 ? ", con " + p.map(function (x) { return "*" + x + "*"; }).join(", ").replace(/, ([^,]*)$/, " o $1") : "");
    }
    var part = D && D.participleOf && D.participleOf(l);
    if (part) return "el participio de *" + part + "*";
    if (!es || !g) return es ? "«" + es + "»" : "";
    // «έβρεχε: mojar» would say that it is an infinitive
    return g[0].toLowerCase() !== l && /^[a-záéíóúñü]+([aeií]r)(se)?\b/.test(es) ? "de *" + g[0] + "*, «" + es + "»" : "«" + es + "»";
  }
  /* Lo que se dice cuando no era un descuido.  Lo que ya encontró el diagnóstico
     (la persona, el tiempo) queda; «error de tipeo», no. */
  function dos(mal, bien, semana) {
    mal = escrita(mal); bien = escrita(bien);
    var que = significa(mal, semana), sig = significa(bien, semana), verbo = /^de \*([^*]+)\*, /.exec(que), v2 = /^de \*([^*]+)\*, /.exec(sig);
    // the same verb: its name is not the news, the form is
    if (verbo && v2 && verbo[1] === v2[1]) { que = que.slice(verbo[0].length); sig = sig.slice(v2[0].length); }
    if (que === sig) que = sig = "";                                           // the same gloss tells nothing
    return { que: que, exp: (que ? "*" + mal + "* es " + que + "; acá" : "*" + mal + "* es otra palabra. Acá") + " va *" + bien + "*" + (sig ? ", " + sig : "") + "." };
  }
  function explica(r, given, tg, no, o) {
    var dv = DV(), d = r.d, G = grupos(), slip = !d.cat || d.slip || (G.generic || {})[d.cat] || (G.lexical || {})[d.cat] || (G.slips || {})[d.cat];
    if (!slip || !dv) return;
    var ps = dv.pista(given, [tg], articulos()) || { given: [], fixed: [], target: tg }, par = no.que === "otra" ? dos(no.mal, no.bien, o.semana) : null, que = par && par.que;
    var hint, exp = "";
    if (no.que === "otra") {
      hint = que ? "*" + escrita(no.mal) + "* es " + que + ". ¿Cuál va acá?" : "*" + escrita(no.mal) + "* existe, pero acá va otra.";
      exp = par.exp;
    } else if (no.que === "genero") { hint = "Mirá cómo termina *" + escrita(no.mal) + "*: ¿con qué concuerda acá?"; exp = "Acá la terminación no se elige: va *" + no.bien + "*."; }
    else if (no.que === "termina") { hint = "Mirá cómo termina *" + escrita(no.mal) + "*."; exp = "Termina en *-" + escrita(no.bien).slice(-1) + "*: *" + escrita(no.bien) + "*."; }
    else hint = ps.hint || "Falta o sobra una palabra.";
    r.d = { verdict: "sbagliato", cat: no.que !== "otra" ? "" : (G.lexical || {}).lexico ? "lexico" : (G.lexical || {}).lessico ? "lessico" : "", hint: hint, explain: exp, given: ps.given, fixed: ps.fixed, target: tg, all: [], nuevo: true };
    r.d.label = no.que === "otra" ? "Es otra palabra" : no.que === "termina" || no.que === "genero" ? "La terminación" : "";
  }

  /* ¿Puede estar bien y que nadie la haya previsto?  Una traducción libre, con palabras que
     existen, que no se diferencia en nada de la gramática (artículos, preposiciones, auxiliares,
     otra forma del mismo verbo, algo que falta).  No es un «mal»: la app no sabe, y lo dice. */
  function cerrada(w) {
    var D = root.Diagnosi, U = D && D.util, G = (LG.rules || {}).grade || {};
    if (root.Tropiezos && root.Tropiezos.chica(w)) return true;
    if (U) return !!(U.ARTICLES[w] || U.prepInfo && U.prepInfo(w) || U.CLITICS.indexOf(w) >= 0 || (U.POSSESSIVE || []).indexOf(w) >= 0 || (U.SUBJECTS || []).indexOf(w) >= 0 || (U.AVERE || U.TER || []).indexOf(w) >= 0 || (U.ESSERE || []).indexOf(w) >= 0 || (U.PREP_BASE || {})[w] || (U.CONTR || {})[w] || (U.SER || []).indexOf && (U.SER || []).indexOf(w) >= 0);
    return !!(G.typoIsGrammar && G.typoIsGrammar(w, "-"));
  }
  function puedeValer(it, given, tg, r) {
    var libre = it.type === "translate" || it.frase && it.type === "write", H = root.Hoja, dv = DV(), Nz = root.Engine.normalise;
    if (!libre || !H || !dv || r.verdict !== "sbagliato" || r.modo || it.dir === "it-es" || piezas(tg).length < 4) return false;
    if (r.d && r.d.cat && !r.d.nuevo && !/[Aa]cá va|significa/.test(String(r.d.explain || ""))) return false;       // jogar / brincar: the diagnosis knows this pair
    if (it.note && H.nombra(it.note, H.compara(given, tg).mal)) return false;                                      // the note speaks of it
    var c = H.compara(given, tg), mal = c.mal.map(Nz).filter(Boolean), bien = c.bien.map(Nz).filter(Boolean);
    // the note explains the verb of the form put («*salire* es subir», and *salgo di casa*): that is the mistake
    if (it.note && mal.some(function (w) { var v = dv.verbo(w); return v && v.length && H.nombra(it.note, [v[0].v]); })) return false;
    if (root.Diagnosi && root.Diagnosi.confunde && mal.some(function (w) { return bien.some(function (b) { return root.Diagnosi.confunde(w, b); }); })) return false;
    if (!mal.length || mal.length > 4 || bien.length > 4 || bien.length > mal.length + 1) return false;
    if (mal.slice().sort().join(" ") === bien.slice().sort().join(" ")) return false;         // the order
    if (mal.concat(bien).some(cerrada) || mal.some(function (w) { return castellana(w, true); })) return false;
    return mal.every(function (w) {
      if (!existe(w) && !/^\d+$/.test(w)) return false;
      var v = dv.verbo(w), lem = v && v.length ? v[0].v : "", part = root.Diagnosi && root.Diagnosi.participleOf ? root.Diagnosi.participleOf(w) : "";
      return !bien.some(function (b) {
        var vb = dv.verbo(b), p = root.Diagnosi && root.Diagnosi.participleOf ? root.Diagnosi.participleOf(b) : "";
        if (lev(w, b) <= (b.length > 6 ? 2 : 1)) return true;                  // one word taken for another: dúvida / dívida
        return lem && vb && vb.length && vb[0].v === lem || part && part === p || w.length > 3 && b.length > 3 && w.slice(0, Math.max(3, Math.min(w.length, b.length) - 2)) === b.slice(0, Math.max(3, Math.min(w.length, b.length) - 2));
      });
    });
  }

  // What the learner reads, as text (tools/audit/corrige.js): the hint, and the correction.
  function mensaje(it, given, r) {
    if (r.duda) return "No la tengo anotada: puede que valga. Yo tenía: " + (DV() ? DV().target(given, r.accept) : it.answer);
    var out = [], dv = DV(), limpio = function (s) { return String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
    if (r.modo === "lejos") out.push("No se parece a la respuesta.");
    if (r.modo === "copia") out.push("Está en castellano.");
    if (r.pista) out.push("Pista: " + limpio(r.pista.hint));
    if (r.verdict !== root.Engine.VERDICT.RIGHT) {
      var tg = dv ? dv.target(given, r.accept) : it.answer;
      out.push("Era: " + tg);
      if (r.d && r.d.explain) out.push(limpio(r.d.explain));
      else if (dv) { var x = dv.difiere(given, tg, articulos()); if (x) out.push(x.orden ? "Cambia el orden." : x.art ? "El artículo es " + x.art.bien + "." : (x.falta.length ? "Falta: " + x.falta.join(" ") + ". " : "") + (x.sobra.length ? "Sobra: " + x.sobra.join(" ") + "." : "")); }
      if (it.note) out.push("Nota: " + limpio(it.note));
    } else if (r.d && r.d.note) out.push("Vale. " + limpio(r.d.note));
    return out.join(" · ");
  }

  var api = { dic: null, curso: null, significa: significa, dos: dos, juzga: juzga, existe: existe, mensaje: mensaje, registro: registro, articulos: articulos, copia: copia };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Juez = api;
})(typeof window !== "undefined" ? window : globalThis);
