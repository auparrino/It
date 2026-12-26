/*
 * La biblioteca (4.0): todo lo que trae el curso, en un solo lugar y con un
 * buscador.  «dativo», «subjuntivo», «Matteotti»: la lección, la lectura, el
 * duelo, la escucha o la palabra, y de ahí se abre.
 *
 *   Buscador.indice(pack, course)      las entradas (sin DOM: se prueba en node)
 *   Buscador.buscar(indice, q, tipo)   las que tienen todas las palabras, la
 *                                      que mejor cae primero
 *   Buscador.render() / wire()         la pantalla de la pestaña
 *
 * Una entrada: { k: tipo, t: título, d: detalle, w: semana, go: [misión, arg] }.
 * go es lo mismo que abre su botón en la semana (goMission de app.js): el
 * buscador no abre nada por su cuenta.  Lo de una semana que todavía no se
 * abrió se ve, cerrado y con su semana.
 */
(function (root) {
  "use strict";

  var H = null, IDX = null, q = "", tipo = "", tope = 30;
  // tipo → [nombre, ícono]
  var TIPOS = [["leccion", "Lecciones", "leccion"], ["leer", "Lecturas", "leer"], ["escucha", "Escuchas", "escucha"],
               ["duelo", "Duelos", "duelo"], ["practica", "Práctica", "practica"], ["palabra", "Palabras", "palabras"]];
  var ICO = {}; TIPOS.forEach(function (t) { ICO[t[0]] = t[2]; });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function limpio(s) { return String(s == null ? "" : s).replace(/\*+/g, "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); }
  // Without accents and in lower case: «dativo» finds «Dativo», «ερχομαι» finds «έρχομαι».
  function norma(s) { return limpio(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/ς/g, "σ"); }

  // The questions of a reading are in Spanish: who and what it is about.
  function preguntas(e) { return (e.questions || []).map(function (q) { return q[0]; }).join(" "); }

  function indice(P, course) {
    var out = [];
    var add = function (k, t, d, w, go, mas, texto) {
      t = limpio(t); d = limpio(d);
      if (t) out.push({ k: k, t: t, d: d, w: w || 1, go: go, a: norma(t), b: norma(d + " " + (mas || "")), c: texto || "" });
    };
    ((course && course.weeks) || []).forEach(function (w) {
      ((w.lesson && w.lesson.blocks) || []).forEach(function (b, i) { add("leccion", b.h || w.title, w.title, w.week, ["bloque", String(i)], b.r + " " + (b.p || []).join(" ") + " " + (b.warn || "") + " " + w.focus); });
      (w.vocab || []).forEach(function (v) { add("palabra", v[0], v[1], w.week, ["palabra", v[0]], v[2]); });
    });
    var L = P.Letture, ser = {};
    if (L) {
      L.SERIES.forEach(function (s) { ser[s.id] = s.name; });
      L.EPISODI.forEach(function (e) { add("leer", e.title, ser[e.series] + (e.grammar ? " · " + e.grammar : ""), e.week, ["ep", e.id], (e.area || "") + " " + (e.tema || "") + " " + preguntas(e), e.text); });
    }
    if (P.Puntate) P.Puntate.eps().forEach(function (e) { add("leer", e.title, e.story.title + " · episodio " + e.n, e.week, ["puntata", e.id], e.story.titleEs + " " + e.story.blurb + " " + (e.idea ? e.idea.who + " " + e.idea.title : ""), e.text); });
    if (P.Reale) (P.Reale.DATA || []).forEach(function (t, i) { add("leer", t.title, "Un texto de verdad", 4 * (i + 1), ["reale", t.id], t.es || t.about || ""); });
    if (P.RADIO_DATA) (P.RADIO_DATA.EPISODI || []).forEach(function (e) { add("escucha", e.title, e.genre, e.week, ["radio", String(e.week)], e.es); });
    if (P.TRAMO_DATA) (P.TRAMO_DATA.SETTIMANE || []).forEach(function (s) {
      if (s.ascolto) add("escucha", s.ascolto.title, s.ascolto.genre, s.week, ["tr-asc", String(s.week)]);
      if (s.breve) add("escucha", s.breve.title, s.breve.genre, s.week, ["tr-brv", String(s.week)]);
    });
    if (P.Suoni && P.Suoni.dgFor) for (var n = 1; n <= 52; n++) { var g = P.Suoni.dgFor(n); if (g) add("escucha", g.title, "Dictogloss", n, ["dictogloss", null], g.text); }
    if (P.Enredos) P.Enredos.DATA.forEach(function (e) { add("duelo", "Enredo: " + e.v.join(" · "), e.es.join(", ") + ": los que se parecen", e.week, ["enredo", e.id], "confundo confundir verbos parecidos " + e.items.map(function (x) { return x[2]; }).join(" ")); });
    if (P.Duelli) P.Duelli.DUELLI.forEach(function (d) { add("duelo", d.title, d.sub, d.week, ["duello", d.id]); });
    if (P.Prep) P.Prep.LISTA.forEach(function (d) { add("leccion", d.p + " · " + d.es, "Preposición", d.week, ["prep", d.p], "preposicion contraccion " + d.idea + " " + (d.junta || []).map(function (j) { return j[1]; }).join(" ")); });
    if (P.Crase && P.Crase.DATA.q.length) add("leccion", "La crase en dos toques", "à o a", P.Crase.DATA.week, ["crase", ""], "crase a + a acento grave ás as");
    if (P.Verbos) P.Verbos.DATA.verbos.forEach(function (x) { add("leccion", x.v + " · " + x.es, "Verbo", x.week, ["verbo", x.v], "verbo conjugacion " + x.clave + " " + Object.keys(x.f).map(function (t) { return x.f[t].join(" "); }).join(" ")); });
    if (P.Enigmas) P.Enigmas.DATA.forEach(function (c) { add("leer", c.title + " · " + c.es, "Un enigma: " + P.Enigmas.NOMBRE[c.tipo], c.week, ["enigma", c.id], c.intro + " " + c.q); });
    if (P.Expediente) P.Expediente.DATA.forEach(function (c) { add("leer", c.title + " · " + c.es, "Un caso para resolver", c.week, ["expediente", c.id], c.intro + " " + c.q); });
    if (P.Taller) P.Taller.PIEZA.forEach(function (x) { add("practica", "Una pieza por vez: " + x.t, x.es, x.week, ["pieza", x.id], x.ops.join(" ")); });
    if (P.Taller) P.Taller.CRECE.forEach(function (x) { add("practica", "La frase que crece: " + x.t, "La misma oración, vuelta por vuelta", x.week, ["crece", x.id], x.es + " " + x.de); });
    if (P.Finos) {
      P.Finos.CADENAS.forEach(function (x) { add("practica", "De caso en caso: " + x.t, "La misma palabra en todas sus formas", x.week, ["cadena", x.id], x.es + " " + x.f.join(" ")); });
      if (P.Finos.OIDO.length) add("practica", "El oído: ¿qué dijo?", "Un sonido cambia el sentido", P.Finos.OIDO[0].week, ["oido", ""], "oido escuchar sonido acento");
      if (P.Finos.CALCOS.length) add("practica", "Suena bien, ¿pero se dice?", "Lo que el castellano hace decir", P.Finos.CALCOS[0].week, ["calcos", ""], "calco error castellano traduccion literal");
    }
    if (P.Sentido) P.Sentido.DATA.forEach(function (x) { add("duelo", x.a + " / " + x.b, "La misma frase, otro sentido", x.week, ["sentido", ""], x.tema + " " + x.why); });
    if (P.Lab) {
      (P.Lab.RULES || []).forEach(function (r, i) { add("practica", r.h, "Del español", +r.week || Math.min(10, 2 + i), ["ponte", r.id], r.body); });
      (P.Lab.CAPIRE || []).forEach(function (c) { add("practica", c.h, "Entender la gramática", c.week, ["capire", c.id], c.body); });
    }
    if (P.Drills && P.Drills.scenesOfWeek) for (n = 1; n <= 52; n++) P.Drills.scenesOfWeek(n).forEach(function (sc) { add("practica", sc.name, "Frases de conversación", n, ["scene", sc.id], sc.blurb); });
    if (P.Trabajo && P.Trabajo.scenes) P.Trabajo.scenes().forEach(function (sc) { add("practica", sc.title || sc.name, "Para el trabajo", sc.week, ["trabajo", sc.id], sc.es || ""); });
    return out;
  }

  // Where a word is in a text: 3 whole, 2 the beginning of a word, 1 inside one, 0 nowhere.
  function lugar(t, w) {
    var best = 0, letra = /[a-z0-9\u00df-\u00ff\u0370-\u03ff]/;
    for (var at = t.indexOf(w); at >= 0 && best < 3; at = t.indexOf(w, at + 1)) {
      var open = !at || !letra.test(t[at - 1]), shut = at + w.length >= t.length || !letra.test(t[at + w.length]);
      best = Math.max(best, open && shut ? 3 : open ? 2 : 1);
    }
    return best;
  }
  // The infinitive of a form of a verb, for the languages with a conjugator.
  function lemaDe(t) {
    var D = root.Diagnosi, w = String(t || "").trim().toLowerCase();
    try { var v = D && D.verbForms && D.verbForms(w); return v && v.length && v[0].lemma !== w ? norma(v[0].lemma) : ""; } catch (e) { return ""; }
  }
  function buscar(I, texto, k) {
    var ws = norma(texto).split(/\s+/).filter(Boolean);
    if (!ws.length && !k) return [];
    var hits = [], lema = ws.length === 1 ? lemaDe(texto) : "";
    I.forEach(function (e, i) {
      if (k && e.k !== k) return;
      var s = 0;
      for (var j = 0; j < ws.length; j++) {
        // a whole word before the beginning of one, and that before a piece («mar»: el mar, not María)
        var p = lugar(e.a, ws[j]), q2;
        // «vado» → andare; «hacer» → fazer, before «parar de hacer»
        if (lema && e.k === "palabra" && e.a === lema) s += 13;
        else if (e.k === "palabra" && p < 3 && String(e.b).split(/\s*[\/,;(]\s*/)[0] === ws[j]) s += 12;
        else if (p === 3) s += e.a.length === ws[j].length ? 14 : e.a.indexOf(ws[j]) === 0 ? 11 : 9;
        else if ((q2 = lugar(e.b, ws[j])) === 3) s += e.k === "palabra" ? 8 : 4;
        else if (p === 2) s += 5;
        else if (p === 1) s += ws[j].length >= 4 ? 2 : 0.4;
        else if (q2) s += q2 === 2 ? 1.5 : ws[j].length >= 4 ? 0.5 : 0.2;
        // a name inside a text (Matteotti): the last to come
        else if (ws[j].length >= 4 && e.c) { if (!e.cn) e.cn = norma(e.c); if (e.cn.indexOf(ws[j]) < 0) return; s += 0.2; }
        else return;
      }
      // «dem» is a word one looks for as a rule before as a dictionary entry
      hits.push([s + (e.k === "leccion" ? 0.4 : 0), i, e]);
    });
    // what only names it in its text, only when nothing is about it
    if (hits.filter(function (h) { return h[0] >= 3; }).length >= 5) hits = hits.filter(function (h) { return h[0] >= 1; });
    return hits.sort(function (a, b) { return b[0] - a[0] || a[2].w - b[2].w || a[1] - b[1]; }).map(function (h) { return h[2]; });
  }

  /* -------------------------------------------------------------- pantalla */

  function idx() { return IDX || (IDX = indice(root, H.course())); }
  function svg(k, n) { return root.Iconos ? root.Iconos.svg(k, n) : ""; }

  function row(e, week) {
    var open = e.w <= week;
    return '<button class="fila"' + (open ? ' data-bs="' + idx().indexOf(e) + '"' : " disabled") + ">" + svg(open ? ICO[e.k] : "cerrado", 24) +
      "<span><b" + (e.k === "leccion" || e.k === "duelo" || e.k === "practica" ? "" : ' lang="' + esc(H.tts()) + '"') + ">" + esc(e.t) + "</b><small>" + esc(e.d) + "</small></span>" +
      "<i>" + (open ? "sem. " + e.w : "semana " + e.w) + "</i></button>";
  }
  function results() {
    var week = H.state().unlocked || 1, l = buscar(idx(), q, tipo);
    if (!q.trim() && !tipo) return "";
    if (!l.length) return '<p class="muted">No encontré «' + esc(q) + "». Probá con otra palabra, en español o en " + esc(H.ui().langEs) + '.</p><button class="btn ghost" id="bsword">Buscarla en el diccionario</button>';
    return '<p class="muted small">' + l.length + (l.length === 1 ? " resultado" : " resultados") + "</p>" +
      '<div class="filas">' + l.slice(0, tope).map(function (e) { return row(e, week); }).join("") + "</div>" +
      (l.length > tope ? '<button class="btn ghost" id="bsmas">Ver más</button>' : "");
  }
  function shelves() {
    var n = {}, ui = H.ui();
    idx().forEach(function (e) { n[e.k] = (n[e.k] || 0) + 1; });
    var all = ui.allTabs || [], name = function (id, d) { var t = all.filter(function (x) { return x[0] === id; })[0]; return t ? t[2] : d; };
    var sh = function (attr, ico, t, d) { return '<button class="estante" ' + attr + ">" + svg(ico, 30) + "<b>" + esc(t) + "</b><span>" + esc(d) + "</span></button>"; };
    return '<div class="estantes">' +
      sh('data-goto="leggi"', "leer", name("leggi", ui.read), (n.leer || 0) + " lecturas, las historias, las escuchas y los libros") +
      sh('data-goto="frasi"', "practica", name("frasi", ui.train), "Práctica de todas las semanas: palabras, duelos, escribir, el oído") +
      (root.Prep && root.Prep.LISTA.length ? sh('data-bsprep="1"', "piezas", "Preposiciones", "Una ficha por cada una: para qué se usa, cuándo y con qué") : "") +
      (root.Verbos && root.Verbos.DATA.verbos.length ? sh('data-bsverb="1"', "llave", "Verbos", "Una ficha por verbo: sus formas y qué tiene de particular") : "") +
      (root.Enredos && root.Enredos.DATA.length ? sh('data-enr=""', "duelo", "Enredos", "Lo que se confunde, separado: " + root.Enredos.DATA[0].v.join(", ") + (root.Contrastes && root.Contrastes.DATA.length ? "; con o sin preposición" : "")) : "") +
      (root.Expediente && root.Expediente.DATA.length ? sh('data-bscaso="1"', "leer", "El expediente", "Casos para resolver con papeles: la pista está en cómo está dicho") : "") +
      sh('data-goto="consultar"', "buscar", "Consultar", "El diccionario, la gramática y cómo se usa una palabra") +
      sh('data-tab="percorso"', "camino", ui.path, "El curso entero, semana por semana") + "</div>";
  }
  function render() {
    return "<h1>" + esc((H.ui().tabs.filter(function (t) { return t[0] === "biblio"; })[0] || [0, 0, "Biblioteca"])[2]) + "</h1>" +
      '<label class="busca">' + svg("buscar", 24) + '<input id="bsq" type="search" value="' + esc(q) + '" placeholder="' + esc(H.ui().searchEx || "un tema, una palabra, una lectura…") + '" aria-label="Buscar en todo el curso" autocomplete="off" enterkeyhint="search"></label>' +
      '<div class="chips" role="group" aria-label="Qué buscar">' + TIPOS.filter(function (t) { return idx().some(function (e) { return e.k === t[0]; }); }).map(function (t) {
        return '<button class="tab' + (tipo === t[0] ? " on" : "") + '" data-bst="' + t[0] + '" aria-pressed="' + (tipo === t[0]) + '">' + t[1] + "</button>";
      }).join("") + "</div>" +
      '<div id="bsr" aria-live="polite">' + results() + "</div>" + (q.trim() || tipo ? "" : shelves());
  }

  function open(e) {
    if (e.go[0] === "palabra") return H.word(e.go[1]);
    if (e.go[0] === "verbo") return H.verbo(e.go[1]);
    H.go(e.go[0], e.go[1], e.w);
  }
  function wireRows() {
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-bs]", function (b) { b.onclick = function () { open(idx()[+b.getAttribute("data-bs")]); }; });
    var m = document.getElementById("bsmas"), w = document.getElementById("bsword");
    if (m) m.onclick = function () { tope += 60; document.getElementById("bsr").innerHTML = results(); wireRows(); };
    if (w) w.onclick = function () { H.word(q.trim()); };
  }
  function wire(screen) {
    if (screen !== "biblio") return;
    var inp = document.getElementById("bsq");
    inp.oninput = function () {
      var had = !!(q.trim() || tipo);
      q = inp.value; tope = 30;
      if (had !== !!(q.trim() || tipo)) {        // the shelves come and go
        var at = inp.selectionStart;
        H.render();
        inp = document.getElementById("bsq");
        inp.focus();
        try { inp.setSelectionRange(at, at); } catch (e) { /* type=search in an old browser */ }
        return;
      }
      document.getElementById("bsr").innerHTML = results();
      wireRows();
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-bst]"), function (b) {
      b.onclick = function () { tipo = tipo === b.getAttribute("data-bst") ? "" : b.getAttribute("data-bst"); tope = 30; H.render(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-bsprep]"), function (b) { b.onclick = function () { H.go("prep", null, H.state().unlocked || 1); }; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-bsverb]"), function (b) { b.onclick = function () { H.verbo(null); }; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-bscaso]"), function (b) { b.onclick = function () { H.casos(); }; });
    wireRows();
  }

  var api = { reset: function () { q = ""; tipo = ""; }, indice: indice, buscar: buscar, norma: norma, render: render, wire: wire, TIPOS: TIPOS, attach: function (h) { H = h; IDX = null; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Buscador = api;
})(typeof window !== "undefined" ? window : globalThis);
