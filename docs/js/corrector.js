/*
 * El corrector de textos de los idiomas que no tienen conjugador propio (el
 * alemán y el griego; el italiano y el portugués traen el suyo entero en su
 * scrivi.js).  Lo que es de la lengua lo pone su paquete:
 *
 *   Corrector.crear({
 *     TASKS,                 las tareas de la semana: { t, min, use: [[rasgo, cuántos, etiqueta]], model }
 *     AI_TYPES,              los tipos de error que la IA puede asignar
 *     lengua: "alemán",      cómo se llama, para las consignas a la IA
 *     lt: "de-DE",           el código de LanguageTool
 *     letras: "a-zäöüß",     las letras de una palabra (minúsculas)
 *     rasgos: { id: /re/g }, lo que una tarea puede pedir, contado en el texto
 *     reglas: function (ctx) las reglas propias: ctx = { text, toks, week, lex, marca }
 *     llm })                 IA.llm
 *   → { TASKS, toks, check, lint, markup, learnCourse, known, ltCheck, fromLT,
 *       aiCheck, fromAI, judge, hints }   lo que app.js usa de Scrivi
 *
 * Una regla marca solo lo que está mal seguro: mejor que se le escape algo a
 * que marque algo que estaba bien (LanguageTool y la IA ven el resto).  Los
 * modelos de cada tarea y las lecturas del curso pasan sin una sola marca:
 * tools/lib/test_corrector.js.
 */
(function (root) {
  "use strict";

  var LT_URL = "https://api.languagetool.org/v2/check";
  var LT_KIND = {
    GRAMMAR: ["gramatica", "Gramática", false], TYPOS: ["ortografia", "Ortografía", false],
    CONFUSED_WORDS: ["lexico", "Palabra", false], PUNCTUATION: ["puntuacion", "Puntuación", true],
    CASING: ["mayuscula", "Mayúsculas", false], STYLE: ["estilo", "Estilo", true], REDUNDANCY: ["estilo", "Estilo", true],
    SEMANTICS: ["lexico", "Sentido", true], TYPOGRAPHY: ["estilo", "Tipografía", true], COLLOCATIONS: ["lexico", "Combinación", true]
  };

  function crear(cfg) {
    var L = cfg.letras, TASKS = cfg.TASKS || {}, AI = cfg.AI_TYPES || {}, LEX = { forma: {}, baja: {}, n: 0 };
    var RX = "[" + L + L.toUpperCase().replace(/A-Z/g, "") + "A-Z\\u00c0-\\u00d6]+";
    if (cfg.palabra) RX = cfg.palabra;
    var LETRA = new RegExp(cfg.palabra ? "[\\u0370-\\u03ff\\u1f00-\\u1fffa-z0-9]" : "[" + L + "0-9]", "i");

    // the tokens of the text: words {o, w, at, len, start, cap} and punctuation {p, at}
    function toks(text) {
      var out = [], re = new RegExp(RX + "|\\d+|[.!?,;:·\\u037e]", "g"), m, start = true, src = String(text || "").replace(/[’‘`´]/g, "'");
      while ((m = re.exec(src))) {
        var o = m[0];
        if (/^[.!?,;:·\u037e]$/.test(o)) { out.push({ p: o, at: m.index }); if (/[.!?:;\u037e]/.test(o)) start = true; continue; }
        // a new line begins a sentence too (a greeting, a list)
        var prev = out[out.length - 1], hueco = prev ? src.slice(prev.at + (prev.len || 1), m.index) : "";
        if (/\n/.test(hueco)) start = true;
        out.push({ o: o, w: o.toLowerCase(), at: m.index, len: o.length, start: start, cita: /[«„“"»”(–—]/.test(hueco), cap: o.charAt(0) !== o.charAt(0).toLowerCase() });
        start = false;
      }
      return out;
    }

    /* The words the course has shown, as they are written: LEX.forma[word in
       lower case] = { how it was written: times }. */
    function learn(text) {
      toks(text).forEach(function (t) {
        if (!t.w || /^\d/.test(t.o)) return;
        var f = LEX.forma[t.w] || (LEX.forma[t.w] = {});
        if (!t.start && !t.cita) f[t.o] = (f[t.o] || 0) + 1; else if (!t.cap) f[t.o] = (f[t.o] || 0) + 1; else f._ini = (f._ini || 0) + 1;
        var k = cfg.llano ? cfg.llano(t.w) : t.w;
        if (k !== t.w) { (LEX.baja[k] = LEX.baja[k] || {})[t.w] = 1; }
        LEX.n++;
      });
    }
    var hecho = false;
    function learnCourse(d) {
      if (hecho || !d) return;
      hecho = true;
      (d.items || []).forEach(function (i) { [i.type === "fixerr" ? "" : i.stem, i.answer].concat(i.accept || []).forEach(function (s) { if (s && !/[¿¡]/.test(s) && !(i.type === "translate" && s === i.stem)) learn(String(s).replace(/\([^)]*\)/g, " ").replace(/\*/g, "")); }); });
      (d.readings || []).forEach(function (e) { learn(String(e.text || "").replace(/\*/g, "")); });
      (d.weeks || []).forEach(function (w) {
        (w.vocab || []).concat(w.mas || [], w.leer || []).forEach(function (v) { learn(". " + v[0]); learn(v[2] || ""); });
        ((w.lesson || {}).blocks || []).forEach(function (b) { (b.ex || []).forEach(function (e) { learn(String(e[0]).replace(/\*/g, "")); }); });
      });
      (d.extra || []).forEach(function (t) { learn(t); });
      if (cfg.aprende) cfg.aprende(d, LEX);
    }
    function known(w) { return !!LEX.forma[String(w).toLowerCase()]; }

    /* ------------------------------------------------------- la revisión */

    function features(text) {
      var f = { words: toks(text).filter(function (t) { return t.w && !/^\d/.test(t.o); }).length };
      Object.keys(cfg.rasgos || {}).forEach(function (k) {
        var r = cfg.rasgos[k];
        f[k] = typeof r === "function" ? r(text, toks(text), LEX) : (String(text).match(r) || []).length;
      });
      return f;
    }
    function lint(text, week) {
      var tk = toks(text), out = [], taken = {};
      // marca(i, n, cat, good, why, soft): the tokens i…i+n-1 are wrong; good, what goes there (or null)
      var marca = function (i, n, cat, good, why, soft) {
        for (var j = 0; j < n; j++) if (taken[i + j]) return;
        for (j = 0; j < n; j++) taken[i + j] = 1;
        var a = tk[i], z = tk[i + n - 1], bad = String(text).slice(a.at, z.at + (z.len || 1));
        out.push({ i: i, n: n, cat: cat, soft: !!soft, bad: bad, good: good == null ? null : good, why: why,
                   level: soft ? "poco_natural" : "wrong",
                   msg: (good != null ? "*" + bad + "* → *" + good + "*. " : "*" + bad + "*: ") + why });
      };
      if (cfg.reglas) cfg.reglas({ text: String(text || ""), toks: tk, week: week || 52, lex: LEX, known: known, marca: marca });
      return out.sort(function (x, y) { return x.i - y.i; });
    }
    function check(text, week) {
      var task = TASKS[week] || { min: 20, use: [] }, f = features(text);
      var reqs = [{ label: task.min + " palabras", n: f.words || 0, need: task.min }].concat((task.use || []).map(function (u) {
        return { id: u[0], label: u[2], n: f[u[0]] || 0, need: u[1] };
      }));
      reqs.forEach(function (r) { r.ok = r.n >= r.need; });
      var findings = lint(text, week);
      return { words: f.words || 0, features: f, reqs: reqs, findings: findings,
               hard: findings.filter(function (x) { return !x.soft; }).length, ok: reqs.every(function (r) { return r.ok; }) };
    }
    function markup(text, findings, esc) {
      esc = esc || function (s) { return s; };
      var tk = toks(text), marks = {}, src = String(text || "").replace(/[’‘`´]/g, "'"), html = "", last = 0;
      findings.forEach(function (f, k) { for (var j = 0; j < f.n; j++) if (tk[f.i + j]) marks[f.i + j] = { k: k, soft: f.soft }; });
      tk.forEach(function (t, i) {
        if (!marks[i]) return;
        var len = t.len || 1;
        html += esc(src.slice(last, t.at)) + '<mark class="' + (marks[i].soft ? "soft" : "bad") + '">' + esc(src.substr(t.at, len)) + "<sup>" + (marks[i].k + 1) + "</sup></mark>";
        last = t.at + len;
      });
      return html + esc(src.slice(last));
    }

    /* ----------------------------------------------------- LanguageTool */

    function ltCheck(text, done) {
      if (typeof fetch !== "function") return done(new Error("sin fetch"));
      var ctl = typeof AbortController === "function" ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
      var body = "text=" + encodeURIComponent(String(text).slice(0, 18000)) + "&language=" + cfg.lt + "&motherTongue=es";
      fetch(LT_URL, { method: "POST", body: body, signal: ctl ? ctl.signal : undefined, headers: { "Content-Type": "application/x-www-form-urlencoded" } })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (j) { clearTimeout(timer); done(null, (j && j.matches) || []); })
        .catch(function (e) { clearTimeout(timer); done(e); });
    }
    // The tokens a stretch of the text covers: {i, n} or null.
    function tramo(tk, at, len) {
      var first = -1, n = 0;
      tk.forEach(function (t, i) { if (t.w && t.at < at + len && t.at + t.len > at) { if (first < 0) first = i; n = i - first + 1; } });
      return first < 0 ? null : { i: first, n: n };
    }
    function fromLT(text, matches, local) {
      var tk = toks(text), taken = {}, out = [];
      (local || []).forEach(function (f) { for (var j = 0; j < f.n; j++) taken[f.i + j] = 1; });
      (matches || []).forEach(function (m) {
        var cat = (m.rule && m.rule.category && m.rule.category.id) || "";
        if (/WHITESPACE|DOUBLE_PUNCT|UNPAIRED/.test((m.rule && m.rule.id) || "")) return;
        var kind = LT_KIND[cat] || ["lt", "Revisar", true], p = tramo(tk, m.offset, m.length), j;
        if (!p) return;
        for (j = 0; j < p.n; j++) if (taken[p.i + j]) return;
        if (cat === "TYPOS" && known(tk[p.i].w)) return;                          // a word of the course
        for (j = 0; j < p.n; j++) taken[p.i + j] = 1;
        var rep = (m.replacements || []).slice(0, 2).map(function (r) { return "*" + r.value + "*"; }).join(" o ");
        // what LanguageTool says comes in the language of the text: the correction speaks for itself
        out.push({ i: p.i, n: p.n, cat: kind[0], soft: kind[2], lt: true, good: ((m.replacements || [])[0] || {}).value || null,
                   bad: String(text).substr(m.offset, m.length),
                   msg: kind[1] + " (LanguageTool): *" + String(text).substr(m.offset, m.length) + "*" + (rep ? " → " + rep : "") + ". " + String(m.shortMessage || m.message || "").replace(/\s+/g, " ").trim() });
      });
      return out;
    }

    /* --------------------------------------------------------------- IA */

    function nivel(week) { return week <= 13 ? "A2" : week <= 26 ? "B1" : week <= 39 ? "B2" : "C1"; }
    function llm(prompt, keys, done, opts) {
      if (!root.IA) return done(new Error("sin cliente de IA"));
      return root.IA.llm(prompt, keys, done, opts);
    }
    function ctxBlock(ctx) {
      if (!ctx) return "";
      var E = root.Errores, t = typeof ctx === "string" ? ctx : E && E.promptCtx ? E.promptCtx(ctx) : "";
      return t ? "\n\n" + t : "";
    }
    function aiPrompt(text, week, task, ctx) {
      return "Sos profesor de " + cfg.lengua + ", nativo, para un hispanohablante rioplatense que está en la semana " + week + " de 52 de un curso hasta C1 (nivel actual aproximado: " + nivel(week) + ").\n" +
        "Consigna del ejercicio: «" + (task ? task.t : "texto libre") + "»." +
        (task && task.use && task.use.length ? " Estructuras que tenía que usar: " + task.use.map(function (u) { return u[2]; }).join("; ") + "." : "") + "\n\n" +
        "Corregí su texto con mucho cuidado, oración por oración. Marcá TODOS los errores (" + (cfg.mira || "gramática, léxico, ortografía, orden") + "). " +
        "Lo que es correcto pero un nativo no diría así, marcalo como \"estilo\". No marques como error algo correcto solo porque se podría decir mejor, y no cambies el contenido: corrección MÍNIMA.\n" +
        "Cada error lleva un \"tipo\" de esta lista: " + Object.keys(AI).map(function (k) { return k + " (" + AI[k] + ")"; }).join(", ") + ".\n" +
        "Respondé SOLO con JSON: {\"errores\":[{\"mal\":\"fragmento EXACTO copiado del texto, lo más corto posible\",\"bien\":\"la corrección de ese fragmento\",\"tipo\":\"uno de la lista\"," +
        "\"explicacion\":\"una o dos oraciones en castellano rioplatense: qué regla es y por qué, con el dato que le sirve para no repetirlo\"}]," +
        "\"corregido\":\"el texto completo corregido\",\"consigna\":\"una oración: si cumplió la consigna y usó bien las estructuras pedidas\"," +
        "\"comentario\":\"dos o tres oraciones de devolución en castellano: qué hizo bien y qué tiene que practicar\"}\n" +
        "Los errores van en el orden del texto, cada uno una sola vez y nunca uno adentro de otro. Antes de responder, revisá que cada explicación sea cierta." + ctxBlock(ctx) + "\n\nTexto:\n" + text;
    }
    function reviewPrompt(text, week, task, data, ev, ctx) {
      ev = ev || {};
      return "Sos un segundo profesor de " + cfg.lengua + ", nativo, que revisa la corrección que un colega hizo del texto de un alumno hispanohablante (semana " + week + " de 52; consigna: «" + (task ? task.t : "texto libre") + "»).\n\n" +
        "Texto del alumno:\n" + text + "\n\nCorrección del colega (JSON):\n" + JSON.stringify(data) + "\n" +
        ((ev.local || []).length ? "\nMarcas del corrector de reglas de la app (el alumno ya las ve: no las repitas; si alguna NO es un error, incluila con \"contradice\": true y explicá por qué):\n" + ev.local.slice(0, 12).join("\n") + "\n" : "") +
        ((ev.lt || []).length ? "\nLanguageTool (verificá cada punto: puede equivocarse):\n" + ev.lt.slice(0, 12).join("\n") + "\n" : "") +
        "\nDevolvé la versión buena: sacá los que no sean errores, agregá los que faltan, \"mal\" copiado EXACTO y corto, corrección mínima, explicaciones ciertas en castellano rioplatense, el \"tipo\" de esta lista: " +
        Object.keys(AI).join(", ") + ". \"corregido\" lleva todos los arreglos y nada más.\nRespondé SOLO con el JSON revisado, con el mismo formato." + ctxBlock(ctx);
    }
    function aiCheck(text, week, keys, done, onStage, opts) {
      var task = TASKS[week];
      opts = opts || {};
      llm(aiPrompt(text, week, task, opts.ctx), keys, function (err, data, meta) {
        if (err) return done(err);
        if (onStage) onStage("review", meta);
        var go = function (evidence) {
          llm(reviewPrompt(text, week, task, data, evidence, opts.ctx), keys, function (err2, data2, meta2) {
            var good = !err2 && data2 && Array.isArray(data2.errores);
            done(null, good ? data2 : data, { first: meta, review: good ? meta2 : null, evidence: !!evidence });
          });
        };
        if (typeof opts.evidence === "function") opts.evidence(go); else go(opts.evidence || null);
      });
    }
    function wordAt(hay, needle, from) {
      var at = hay.indexOf(needle, from);
      while (at >= 0) {
        var b = at > 0 ? hay.charAt(at - 1) : "", a = hay.charAt(at + needle.length);
        if ((!b || !LETRA.test(b) || !LETRA.test(needle.charAt(0))) && (!a || !LETRA.test(a) || !LETRA.test(needle.charAt(needle.length - 1)))) return at;
        at = hay.indexOf(needle, at + 1);
      }
      return -1;
    }
    function fromAI(text, data, local) {
      var src = String(text).replace(/[’‘`´]/g, "'"), low = src.toLowerCase(), tk = toks(text), mine = {}, taken = {}, from = 0, out = [];
      (local || []).forEach(function (f) { if (!f.lt && !f.ai) for (var j = 0; j < f.n; j++) mine[f.i + j] = f; });
      ((data && data.errores) || []).forEach(function (e) {
        var bad = String(e.mal || "").replace(/[’‘`´]/g, "'").trim(), good = String(e.bien == null ? "" : e.bien).trim(), contra = e.contradice === true;
        if (!bad || (!contra && good === bad)) return;
        var at = wordAt(low, bad.toLowerCase(), from);
        if (at < 0) at = wordAt(low, bad.toLowerCase(), 0);
        var tipo = String(e.tipo || "").trim().toLowerCase(), soft = tipo === "estilo", why = String(e.explicacion || "").trim();
        var f = { cat: AI[tipo] ? tipo : "ia", soft: soft, ai: true, bad: bad, good: e.bien == null ? null : good, why: why, level: soft ? "poco_natural" : "wrong",
                  msg: (e.bien != null && !contra ? "*" + bad + "* → *" + (good || "(se borra)") + "*. " : "") + (soft ? "(Más natural) " : "") + why };
        var p = at < 0 ? null : tramo(tk, at, bad.length), j;
        if (!p) { f.i = -1; f.n = 0; f.unplaced = true; out.push(f); return; }
        from = at + bad.length; f.i = p.i; f.n = p.n;
        for (j = 0; j < p.n; j++) if (taken[p.i + j]) return;
        var lf = mine[p.i];
        if (lf) {
          if (!contra && (lf.good == null || String(lf.good).toLowerCase() === good.toLowerCase())) return;
          f.conflict = true; f.soft = true;
          f.msg = (contra ? "🤖 La IA no lo ve como error: " : "🤖 La IA propone otra corrección: *" + (good || "(se borra)") + "*. ") + why;
        }
        for (j = 0; j < p.n; j++) taken[p.i + j] = 1;
        out.push(f);
      });
      return out.sort(function (x, y) { return (x.i < 0 ? 1e9 : x.i) - (y.i < 0 ? 1e9 : y.i); });
    }
    function ficha(x) {
      return "Consigna: " + (x.prompt || "") + "\nEnunciado: " + (x.stem || "") + (x.options && x.options.length ? "\nOpciones: " + x.options.join(" | ") : "") +
        "\nRespuesta esperada: " + (x.answer || "") + (x.accept && x.accept.length > 1 ? "\nOtras que la app acepta: " + x.accept.join(" | ") : "") +
        "\nRespuesta del alumno: " + (x.given || "(vacía)") + (x.diff ? "\nDiferencia exacta (un hecho): " + x.diff : "") + (x.note ? "\nNota del ejercicio (revisada): " + x.note : "") +
        (x.feedback ? "\nLo que ya le dijo la app: " + x.feedback : "") + ctxBlock(x.ctx);
    }
    function judge(x, keys, done) {
      llm("Sos profesor de " + cfg.lengua + " para un hispanohablante rioplatense. Un alumno respondió un ejercicio y su respuesta no está entre las previstas. Decidí dos cosas: si es correcta en la lengua estándar y si dice lo mismo que la esperada.\n" + ficha(x) +
        "\nNo le des la razón por cortesía: si hay un error de gramática o de ortografía, o cambia el sentido, es false. Ante la duda, false.\n" +
        "Respondé SOLO con JSON: {\"correcta\": true o false, \"mismo_sentido\": true o false, \"explicacion\": \"una o dos oraciones en castellano rioplatense, con las formas entre *asteriscos*\"}", keys, done, { max: 300 });
    }
    function hints(x, keys, done) {
      llm("Sos profesor de " + cfg.lengua + " para un hispanohablante rioplatense. Primero una pista, después la regla como pregunta y al final la explicación.\n" + ficha(x) +
        "\nTodo en castellano rioplatense (vos), con las formas entre *asteriscos* y sin comillas dobles. Hablá SOLO del error real; si la nota dice la regla, usala tal cual.\n" +
        "Respondé SOLO con JSON: {\"pista1\": \"dónde está el problema, sin la respuesta\", \"pista2\": \"una pregunta que apunte a la regla\", \"explicacion\": \"2 o 3 oraciones con la regla y la forma correcta\", \"tambien_correcta\": true o false, \"app_equivocada\": true o false}", keys, done);
    }

    // The grade of a task of the tramo, with the four criteria of a C1 writing exam
    var RUBRICA = [["contenido", "Consigna"], ["coherencia", "Coherencia"], ["lexico", "Léxico"], ["gramatica", "Gramática"]];
    function esame(task, text, keys, done) {
      llm("Sos examinador del examen de " + cfg.lengua + " C1 (producción escrita). Calificá este texto de un hispanohablante.\nConsigna: «" + task.t + "» (" + (task.words || "") + " palabras).\n" +
        "Puntaje de 0 a 5 en cada criterio: contenido (cumple todos los puntos y el género), coherencia (orden, párrafos, conectores), lexico (variedad, precisión y registro), gramatica (corrección y variedad de estructuras). " +
        "3 es un B2 sólido; 4, un C1; 5, un C1 muy bueno. No regales puntos.\n" +
        "Respondé SOLO con JSON: {\"punteggi\":{\"contenido\":0,\"coherencia\":0,\"lexico\":0,\"gramatica\":0},\"errori\":[[\"fragmento mal\",\"corrección\"]],\"commento\":\"tres oraciones en castellano rioplatense: lo mejor, lo que baja la nota y qué practicar\"}\n\nTexto:\n" + text, keys, done);
    }

    return { RUBRICA: RUBRICA, esame: esame, TASKS: TASKS, toks: toks, features: features, lint: lint, check: check, markup: markup, learn: learn, learnCourse: learnCourse, known: known,
             weeks: function () { return Object.keys(TASKS).map(Number); }, ltCheck: ltCheck, fromLT: fromLT,
             aiCheck: aiCheck, fromAI: fromAI, aiPrompt: aiPrompt, reviewPrompt: reviewPrompt, judge: judge, hints: hints, _lex: LEX };
  }

  var api = { crear: crear };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Corrector = api;
})(typeof window !== "undefined" ? window : globalThis);
