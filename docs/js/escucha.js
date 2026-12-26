/*
 * Escuchar sin escribir: la escucha de la semana (la que era el dictogloss).
 * El alumno no quiso ni escribir todo lo que oye ni resumirlo: es mucho, y la
 * corrección de un texto libre se equivoca.  Acá se contesta tocando, cada
 * lugar tiene una sola respuesta y al fallar se ve qué decía y por qué importa.
 *
 *   1. «El texto cambió»: suena el texto, y el que está escrito tiene seis
 *      palabras que no son las que se oyen.  Se tocan.  Cada cambio deja una
 *      oración que está bien: sin escuchar no se encuentra.
 *   2. «¿Cómo lo dijo?»: seis oraciones del mismo texto con un hueco: se
 *      escucha la oración y se elige entre tres formas que se parecen.
 *
 * Los datos (docs/lang/<código>/escucha_data.js), por semana, sobre el texto de
 * dictogloss_data.js:
 *   root.ESCUCHA_DATA = { 10: {
 *     cambios: [["lavoro", "museo", "Lo ve en el trabajo, *lavoro*."], …],   // [lo que se oye, lo que está escrito, qué cambia]
 *     piezas: [["lo conosco bene", ["la conosco bene", "por qué no"], ["gli conosco bene", "por qué no"]], …] } }
 * Los controla tools/lib/test_escucha.js.
 */
(function (root) {
  "use strict";
  var D = root.ESCUCHA_DATA || {}, H = null, S = null;

  function texto(week) { return root.Suoni && root.Suoni.dgFor ? root.Suoni.dgFor(week) : null; }
  function hay(week) { return !!(D[week] && texto(week)); }
  // The sentences, as they are heard one by one («Marco? Sì, lo conosco…» are two).
  // One of one or two words goes with the next one.
  function oraciones(t) {
    var out = [], junta = "";
    String(t).split(/(?<=[.!?;…][»”"]?)\s+/).forEach(function (s) {
      if (!/\p{L}/u.test(s)) return;
      junta += (junta ? " " : "") + s;
      if (junta.split(/\s+/).length >= 3) { out.push(junta); junta = ""; }
    });
    if (junta) { if (out.length) out[out.length - 1] += " " + junta; else out.push(junta); }
    return out;
  }
  function letra(c) { return !!c && /[\p{L}\p{N}]/u.test(c); }
  // Where a piece is in the text, as whole words.
  function donde(t, x) {
    for (var i = t.indexOf(x); i >= 0; i = t.indexOf(x, i + 1)) if (!letra(t[i - 1]) && !letra(t[i + x.length])) return i;
    return -1;
  }
  /* The text of the first part: [{ t: what is written, c: index of its change or
     null, s: which sentence, sp: text between words }]. */
  function partes(week) {
    var t = texto(week).text, C = D[week].cambios.map(function (c, k) { return { k: k, at: donde(t, c[0]), len: c[0].length, w: c[1] }; }).sort(function (a, b) { return a.at - b.at; });
    var out = [], pos = 0, os = oraciones(t), fin = 0, lim = os.map(function (o) { var a = t.replace(/\s/g, " ").indexOf(o, fin); fin = a + o.length; return fin; });
    var cual = function (at) { for (var i = 0; i < lim.length; i++) if (at < lim[i]) return i; return lim.length - 1; };
    var suelto = function (a, b) { t.slice(a, b).split(/([\p{L}\p{N}'’-]+)/u).forEach(function (x, i) { if (x) out.push({ t: x, w: i % 2 === 1, c: null, s: cual(a) }); a += x.length; }); };
    C.forEach(function (c) { if (c.at < pos) return; suelto(pos, c.at); out.push({ t: c.w, w: true, c: c.k, s: cual(c.at) }); pos = c.at + c.len; });
    suelto(pos, t.length);
    return out;
  }
  // The sentence of a piece, with its gap.
  function hueco(week, k) {
    var p = D[week].piezas[k][0], o = oraciones(texto(week).text).filter(function (s) { return donde(s, p) >= 0; })[0] || "", i = donde(o, p);
    return { dice: o, antes: o.slice(0, i), despues: o.slice(i + p.length) };
  }
  function total(week) { return D[week] ? D[week].cambios.length + D[week].piezas.length : 0; }

  function mezcla(l, rnd) { return l.map(function (x) { return [(rnd || Math.random)(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  function start(week) {
    S = { week: week, paso: 1, oyo: 0, m: {}, listo: false, k: 0, r: [],
      o: D[week].piezas.map(function (p) { return mezcla([p[0], p[1][0], p[2][0]]); }) };
  }
  /* What was touched: found, missed and touched for nothing (each of these takes one off). */
  function cuenta() {
    var P = partes(S.week), ok = 0, demas = 0;
    P.forEach(function (x, i) { if (!S.m[i]) return; if (x.c != null) ok++; else demas++; });
    return { ok: ok, demas: demas, n: D[S.week].cambios.length, pts: Math.max(0, ok - demas) };
  }

  function esc(s) { return H.esc(s); }
  function lg() { return ' lang="' + esc(H.tts()) + '"'; }
  function cabeza(t) {
    return '<button class="btn ghost" id="esback">← ' + esc(H.back()) + "</button><h1>🎧 <span" + lg() + ">" + esc(t.title) + "</span></h1>";
  }
  // After the first part: they name words that are being looked for.
  function glosas(t) {
    var g = t.gloss || {}, k = Object.keys(g);
    return k.length ? '<details class="trgloss"><summary>Expresiones del audio que conviene saber</summary><ul>' + k.map(function (w) { return "<li><b" + lg() + ">" + esc(w) + "</b> — " + esc(g[w]) + "</li>"; }).join("") + "</ul></details>" : "";
  }
  function ia(id, prompt, stem, opts, answer, given, note) {
    return root.Explicame ? root.Explicame.boton({ id: id, prompt: prompt, stem: stem, options: opts, answer: answer, given: given, note: note }) : "";
  }

  function render(week) {
    if (!hay(week)) return '<button class="btn ghost" id="esback">← a la semana</button><p>Esta semana no tiene escucha.</p>';
    if (!S || S.week !== week) start(week);
    var t = texto(week);
    return S.paso === 1 ? uno(t) : S.paso === 2 ? dos(t) : fin(t);
  }

  function uno(t) {
    var C = D[S.week].cambios, P = partes(S.week), q = cuenta(), n = Object.keys(S.m).length, os = -1, html = "";
    P.forEach(function (x, i) {
      if (x.s !== os) { html += (os >= 0 ? "</p>" : "") + '<p class="es-o"><button class="chip es-say" data-esay="' + x.s + '" aria-label="Escuchar esta oración">🔊</button> '; os = x.s; }
      if (!x.w) { html += esc(x.t); return; }
      if (!S.listo) { html += '<button class="es-w' + (S.m[i] ? " on" : "") + '" data-esw="' + i + '" aria-pressed="' + !!S.m[i] + '">' + esc(x.t) + "</button>"; return; }
      html += x.c != null ? '<span class="es-c ' + (S.m[i] ? "si" : "no") + '"><s>' + esc(x.t) + "</s> <b>" + esc(C[x.c][0]) + "</b></span>" : S.m[i] ? '<span class="es-c demas">' + esc(x.t) + "</span>" : esc(x.t);
    });
    html = '<div class="es-t"' + lg() + ">" + html + "</p></div>";
    var head = cabeza(t) + '<p class="lead">Parte 1 de 2 · El texto cambió</p>';
    if (!S.listo) return head + '<div class="card"><p>' + esc(t.es) + "</p><p>Escuchá y seguí el texto: <b>" + C.length + " palabras no son las que se oyen</b>. Tocalas.</p>" +
      '<div class="center"><button class="bigplay" id="esplay" aria-label="Escuchar todo">🔊</button><p class="muted small">Entero, las veces que quieras. O de a una oración, con el 🔊 chico.</p></div>' + html +
      '<div class="es-pie"><p class="es-n" aria-live="polite">Marcaste ' + n + " de " + C.length + '</p><button class="btn wide" id="esver"' + (n ? "" : " disabled") + ">Ver cuáles eran</button></div></div>";
    // what each one said, and why it matters
    return head + '<div class="card"><div class="scorebig"><b>' + q.ok + " de " + q.n + "</b><span>encontradas" + (q.demas ? " · " + q.demas + (q.demas === 1 ? " tocada de más" : " tocadas de más") : "") + "</span></div>" + html +
      '<ul class="fallos es-f">' + P.map(function (x, i) {
        if (x.c == null) return S.m[i] ? "<li><b" + lg() + ">" + esc(x.t) + "</b> <small>Ésta sí es la que se oye.</small></li>" : "";
        var c = C[x.c];
        return "<li>" + (S.m[i] ? "✓ " : "") + "<s" + lg() + ">" + esc(c[1]) + "</s> → <b" + lg() + ">" + esc(c[0]) + "</b> <small>" + H.mk(c[2]) + "</small>" +
          (S.m[i] ? "" : ia("es:" + S.week + ":" + x.c, "Escuchar: qué palabra se oye en lugar de la escrita", oraciones(t.text)[x.s], [c[0], c[1]], c[0], c[1] + " (no notó que se oía otra palabra)", c[2])) + "</li>";
      }).join("") + "</ul>" + glosas(t) + '<button class="btn wide" id="essig">Seguir: ¿cómo lo dijo? →</button></div>';
  }

  function dos(t) {
    var L = D[S.week].piezas, k = S.k, p = L[k], h = hueco(S.week, k), pick = S.r[k], mal = pick != null && pick !== p[0];
    return cabeza(t) + '<p class="lead">Parte 2 de 2 · ¿Cómo lo dijo?</p><div class="card"><p class="muted small">' + (k + 1) + " de " + L.length + "</p>" +
      '<div class="center"><button class="bigplay" id="esone" aria-label="Escuchar la oración">🔊</button></div>' +
      '<p class="stem"' + lg() + ">" + esc(h.antes) + (pick == null ? '<span class="gap">&nbsp;</span>' : "<b>" + esc(p[0]) + "</b>") + esc(h.despues) + "</p>" +
      '<div class="options">' + S.o[k].map(function (o, i) {
        var c = pick == null ? "" : o === p[0] ? " right" : o === pick ? " wrong" : "";
        return '<button class="opt' + c + '" data-eso="' + i + '"' + (pick == null ? "" : " disabled") + lg() + ">" + esc(o) + "</button>";
      }).join("") + "</div>" +
      (pick == null ? "" : '<div class="fb ' + (mal ? "no" : "si") + '" aria-live="polite">' +
        (mal ? "<p>Pusiste <s" + lg() + ">" + esc(pick) + "</s>. Dijo <b" + lg() + ">" + esc(p[0]) + "</b>.</p><p>" + H.mk(p[1][0] === pick ? p[1][1] : p[2][1]) + "</p>" +
            ia("es2:" + S.week + ":" + k, "Escuchar: ¿qué dijo?", h.antes + "___" + h.despues, S.o[k], p[0], pick, p[1][0] === pick ? p[1][1] : p[2][1]) : "<p>✓ Eso dijo.</p>") +
        '<button class="btn wide" id="esnext">' + (k + 1 < L.length ? "Seguir →" : "Terminar →") + "</button></div>") + "</div>";
  }

  function bien() { return S.r.filter(function (x, k) { return x === D[S.week].piezas[k][0]; }).length; }
  function fin(t) {
    var q = cuenta(), b = bien();
    return cabeza(t) + '<div class="card"><div class="scorebig"><b>' + (q.pts + b) + " de " + total(S.week) + "</b><span>" + q.ok + " de " + q.n + " cambios" + (q.demas ? ", menos " + q.demas + " de más" : "") + " · " + b + " de " + D[S.week].piezas.length + " formas</span></div>" +
      "<h3>El texto</h3><p class=\"model\"" + lg() + ">" + esc(t.text) + '</p><button class="tab" id="esplay">🔊 Escucharlo otra vez, con el texto</button>' + glosas(t) + H.sigue(S.week) + "</div>";
  }

  function wire(screen, week) {
    if (screen !== "dictogloss" || !hay(week)) { var b0 = document.getElementById("esback"); if (b0) b0.onclick = function () { S = null; H.leave(); }; return; }
    var t = texto(week), id = function (x) { return document.getElementById(x); }, on = function (x, f) { var e = id(x); if (e) e.onclick = f; };
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    var otra = function (arriba) { var y = root.scrollY; H.render(); root.scrollTo(0, arriba ? 0 : y); };
    on("esback", function () { S = null; H.calla(); H.leave(); });
    on("esplay", function () { S.oyo++; H.speak(oraciones(t.text)); });
    all("[data-esay]", function (b) { b.onclick = function () { S.oyo++; H.speak([oraciones(t.text)[+b.getAttribute("data-esay")]]); }; });
    all("[data-esw]", function (b) {
      b.onclick = function () {
        var i = b.getAttribute("data-esw"), n; if (S.m[i]) delete S.m[i]; else S.m[i] = 1;
        b.classList.toggle("on", !!S.m[i]); b.setAttribute("aria-pressed", String(!!S.m[i])); n = Object.keys(S.m).length;
        document.querySelector(".es-n").textContent = "Marcaste " + n + " de " + D[week].cambios.length; id("esver").disabled = !n;
      };
    });
    on("esver", function () { S.listo = true; H.calla(); H.fx(cuenta().pts >= 4); otra(true); });
    on("essig", function () { S.paso = 2; H.calla(); otra(true); H.speak([hueco(week, 0).dice]); });
    on("esone", function () { H.speak([hueco(week, S.k).dice]); });
    all("[data-eso]", function (b) { b.onclick = function () { if (S.r[S.k] != null) return; S.r[S.k] = S.o[S.k][+b.getAttribute("data-eso")]; H.fx(S.r[S.k] === D[week].piezas[S.k][0]); otra(); }; });
    on("esnext", function () {
      if (S.k + 1 < D[week].piezas.length) { S.k++; otra(true); H.speak([hueco(week, S.k).dice]); return; }
      S.paso = 3; H.done(week, cuenta().pts + bien(), total(week)); otra(true);
    });
  }

  var api = { DATA: D, hay: hay, texto: texto, oraciones: oraciones, donde: donde, partes: partes, hueco: hueco, total: total, render: render, wire: wire, deja: function () { S = null; }, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Escucha = api;
})(typeof window !== "undefined" ? window : globalThis);
