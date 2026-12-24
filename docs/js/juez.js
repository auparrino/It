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
    var N = root.Engine.normalise, esW = N(es).split(/\s+/), gW = N(given).split(/\s+/), suyas = {};
    accept.forEach(function (a) { N(a).split(/\s+/).forEach(function (w) { suyas[w] = 1; }); });
    return gW.length >= 2 && gW.filter(function (w) { return w.length > 1 && !suyas[w] && esW.indexOf(w) >= 0; }).length * 2 >= gW.length;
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
    if (dv) dv.tidy(d);
    como(d.given, given); como(d.fixed, d.target);
    // Garden path (Tomasello & Herron 1988): led into the transfer error on purpose
    if (it.type === "garden" && it.trap && E.normalise(given) === E.normalise(it.trap)) { r.modo = "trampa"; return r; }
    var es = it.frase ? it.frase.es : it.type === "translate" ? it.stem : "";
    if (d.hint && es && copia(given, es, accept)) { d.inSpanish = true; r.modo = "copia"; }
    // Nothing like the answer («boh», another sentence): no rule to invent (Aljaafreh & Lantolf 1994)
    if (dv && d.verdict !== V.RIGHT && d.cat !== "vuoto" && !d.inSpanish && !(it.type === "garden" && it.trap) && dv.far(given, accept, d)) { r.modo = "lejos"; return r; }
    // A rule error always wins over typo tolerance: a letter can be grammar (a il / al, em o / no).
    var v1 = it.frase && (it.type === "write" || it.type === "dictation") ? root.Frasi.gradeWritten(given, it.answer).verdict : E.grade(given, it);
    var v = v1 === V.RIGHT || d.verdict === V.RIGHT ? V.RIGHT : d.verdict === V.WRONG && d.cat ? V.WRONG : v1 === V.CLOSE || d.verdict === V.CLOSE ? V.CLOSE : V.WRONG;
    // A finger slip is «casi» even when the diagnosis names it (Engine.slipOf leaves out what is grammar)
    if (v === V.WRONG && String(it.answer).trim().length > 3 && E.slipOf && E.slipOf(given, accept) && !(it.type === "garden" && it.trap)) v = V.CLOSE;
    // the drills of phrases, lenient on accents only
    var slips = grupos().slips || {};
    if (it.frase && v === V.WRONG && d.all && d.all.every(function (c) { return slips[c]; })) v = V.CLOSE;
    r.verdict = v;
    if (v === V.WRONG && d.cat !== "vuoto") {
      if (d.hint) r.pista = d;
      // a language without a diagnosis: only the hint that is sure
      else if (!D && dv && !it.trap) r.pista = dv.pista(given, accept, articulos());
    }
    return r;
  }

  // What the learner reads, as text (tools/audit/corrige.js): the hint, and the correction.
  function mensaje(it, given, r) {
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

  var api = { juzga: juzga, mensaje: mensaje, registro: registro, articulos: articulos, copia: copia };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Juez = api;
})(typeof window !== "undefined" ? window : globalThis);
