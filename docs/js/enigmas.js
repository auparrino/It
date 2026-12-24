/*
 * Enigmas: cuatro maneras de averiguar algo leyendo, además del expediente
 * (docs/lang/<código>/enigmas_data.js → window.ENIGMAS_DATA).
 *
 *   quien       una foto con gente sin nombre: se ubica a cada uno
 *   fechas      papeles sin fecha: se pone cada uno en su día
 *   interprete  alguien traduce lo que dice un papel, y a veces miente
 *   camino      indicaciones por escrito y un lugar al que llegar
 *
 * En ninguno hay una pregunta por papel: preguntar «¿de quién es la sartén?»
 * ya dice dónde está la trampa.  Quien lee mal llega a algo que no coincide con
 * otro papel, y se da cuenta solo (Loschky y Bley-Vroman 1993: la respuesta
 * tiene que venir de lo que pasa, no de un cartel).  En los tableros lo bien
 * puesto se confirma de a tres, para que probar no sirva (Lucas Pope, sobre
 * «Return of the Obra Dinn»).  La investigación, en auditorias/2026-12-enigmas.md.
 *
 *   state.enigmas = { "en-01": { p: {pieza: lugar}, f: [piezas fijas], v: vueltas, i: por dónde va, n: [lo elegido], d: desvíos, at, ok } }
 *
 *   Enigmas.now(state, week) · card() · list() · render(id) · wire(screen, id)
 */
(function (root) {
  "use strict";
  var D = root.ENIGMAS_DATA || [], H = null, S = null;        // S: { id, at, … } what is on the screen
  var NOMBRE = { quien: "¿Quién es quién?", fechas: "Cartas sin fecha", interprete: "El intérprete", camino: "El camino" };

  function byId(id) { return D.filter(function (c) { return c.id === id; })[0] || null; }
  function rec(state, id) { return ((state && state.enigmas) || {})[id] || null; }
  function now(state, week) {
    var l = D.filter(function (c) { return c.week <= (week || 1) && !(rec(state, c.id) || {}).at; }), half = l.filter(function (c) { return rec(state, c.id); })[0];
    return half ? { c: half, st: "open" } : l.length ? { c: l[l.length - 1], st: "new" } : null;
  }
  function save(id) {
    var st = H.state();
    if (!st.enigmas || typeof st.enigmas !== "object" || Array.isArray(st.enigmas)) st.enigmas = {};
    return st.enigmas[id] || (st.enigmas[id] = { p: {}, f: [], v: 0, i: 0, n: [], d: 0 });
  }

  /* ------------------------------------------------------------- comunes */
  function esc(s) { return H.esc(s); }
  function mk(s) { return H.mk(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }
  // A text of the language, its words with a gloss tappable (the renderer of the readings).
  function texto(c, k, d) { return H.renderText({ pista: 1, id: c.id + ":" + k, text: d.text, gloss: root.Expediente.glosas(d), week: c.week, hunt: { targets: [] }, questions: [] }); }
  function papel(c, k, d, abajo) {
    return '<div class="ex-papel en-papel">' + (d.tipo ? '<p class="ex-tipo">' + esc(d.tipo) + "</p>" : "") + texto(c, k, d) +
      '<button class="say" data-say="' + esc(d.text) + '" aria-label="Escuchar">🔊</button>' + (abajo || "") + "</div>";
  }
  function head(c, sub) {
    return '<button class="btn ghost" id="enback">← ' + esc(H.back()) + '</button><p class="muted small pu-kick">' + esc(c.emoji) + " " + lang(c.title) + (sub ? " · " + sub : "") + "</p>";
  }
  function nota(t) { return t ? '<div class="note ex-no" id="ennota">' + t + "</div>" : ""; }

  function card() {
    var n = H && now(H.state(), Math.min(H.state().unlocked || 1, 52)); if (!n) return "";
    return '<div class="card weekcard ex-card"><span class="muted">' + esc(n.c.emoji) + " " + NOMBRE[n.c.tipo] + "</span><b>" + lang(n.c.title) + '</b><span class="muted">' + esc(n.c.q) +
      '</span><span class="row" style="margin-top:10px"><button class="btn" data-en="' + n.c.id + '">' + (n.st === "open" ? "Seguir" : "Abrirlo") + "</button></span></div>";
  }
  function list() {
    var st = H.state(), wk = Math.min(st.unlocked || 1, 52);
    return '<div class="eps">' + D.map(function (c) {
      var r = rec(st, c.id) || {}, ok = c.week <= wk;
      return '<button class="ep' + (r.at ? " done" : "") + '" data-en="' + c.id + '"' + (ok ? "" : " disabled") + '><span class="e">' + (ok ? c.emoji : "🔒") + "</span><span><b>" + lang(c.title) + '</b><span class="muted">' +
        NOMBRE[c.tipo] + " · " + (r.at ? "✓ resuelto" : esc(c.q)) + (ok ? "" : " · semana " + c.week) + "</span></span></button>";
    }).join("") + "</div>";
  }
  function intro(c) {
    return head(c, NOMBRE[c.tipo]) + "<h1>" + lang(c.title) + '</h1><p class="lead">' + esc(c.es) + '</p><div class="card"><p>' + mk(c.intro) + '</p><p class="ex-q">' + esc(c.q) + "</p></div>" +
      '<p class="muted small">' + esc(COMO[c.tipo]) + '</p><button class="btn wide" id="engo">Empezar →</button>';
  }
  var COMO = {
    quien: "Tocá un nombre y después su lugar. Nadie te dice cuál está mal: lo bien puesto se confirma de a tres.",
    fechas: "Cada papel va en el día en que se escribió. Nadie te dice cuál está mal: lo bien puesto se confirma de a tres.",
    interprete: "Tenés el papel delante. Dejá pasar lo que está bien traducido y frená lo que no. Al final se ve si tenías razón.",
    camino: "El papel con las indicaciones queda siempre abajo. Si algo de lo que ves no coincide con él, volvé al cruce."
  };
  function fin(c, r) {
    return head(c, "resuelto") + "<h1>" + esc(c.fin.t) + '</h1><div class="card ex-sol"><p>' + mk(c.fin.p) + "</p></div>" +
      (c.fin.foto ? '<figure class="en-foto"><img src="' + esc(c.fin.foto[0]) + '" alt="' + esc(c.fin.foto[1]) + '" onerror="this.parentNode.hidden=true"><figcaption class="muted small">' + esc(c.fin.foto[1]) + "</figcaption></figure>" : "") +
      "<h3>Dónde estaba la trampa</h3>" + (c.tipo === "camino" ? '<p class="muted small">' + (r.d ? "Llegaste con " + r.d + (r.d === 1 ? " desvío." : " desvíos.") : "Llegaste sin un solo desvío.") + "</p>" : c.tipo === "interprete" ? '<p class="muted small">Leíste bien ' + c.frases.filter(function (f, k) { return bien(f, (r.n0 || r.n)[k]); }).length + " de " + c.frases.length + " frases de entrada.</p>" : "") +
      '<ul class="fallos">' + c.trampas.map(function (t) { return '<li><b lang="' + esc(H.tts()) + '">' + esc(t[0]) + "</b><small>" + mk(t[1]) + "</small></li>"; }).join("") + "</ul>" +
      '<div class="card pu-idea"><p class="muted small">Lo que hay de cierto</p><p>' + mk(c.real) + '</p><p class="muted small">' + c.src.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>"; }).join(" · ") + "</p></div>" +
      '<div class="row centerrow"><button class="btn" id="enhome">Listo</button><button class="tab" id="enagain">Empezar de nuevo</button></div>';
  }

  /* ------------------------------------------------------ los dos tableros
     piezas: { id, n, sub }; lugares: { id, n, fila | dia }; sol: { pieza: lugar }.
     En «fechas» las piezas son los papeles y en un día entran varios. */
  function piezas(c) { return c.tipo === "fechas" ? c.docs.map(function (d, k) { return d.sin ? { id: "p" + k, n: d.tipo, k: k } : null; }).filter(Boolean) : c.piezas; }
  function enLugar(r, l) { return Object.keys(r.p).filter(function (x) { return r.p[x] === l; }); }
  function todo(c, r) { return piezas(c).every(function (x) { return r.f.indexOf(x.id) >= 0; }); }
  // Three right ones not yet fixed (or the last ones left) are fixed; → how many
  function confirma(c, r) {
    var ok = piezas(c).filter(function (x) { return r.p[x.id] === c.sol[x.id]; }), nuevas = ok.filter(function (x) { return r.f.indexOf(x.id) < 0; }), faltan = piezas(c).length - r.f.length;
    if (nuevas.length < Math.min(3, faltan)) return 0;
    nuevas = nuevas.slice(0, faltan <= 3 ? faltan : 3);
    nuevas.forEach(function (x) { r.f.push(x.id); });
    return nuevas.length;
  }
  function silueta() { return '<svg viewBox="0 0 40 46" aria-hidden="true"><circle cx="20" cy="13" r="9"/><path d="M3 46c0-13 7-20 17-20s17 7 17 20z"/></svg>'; }
  function foto(c, r) {
    var nom = {}; c.piezas.forEach(function (x) { nom[x.id] = x; });
    return '<div class="en-tab en-fot">' + c.filas.map(function (f, i) {
      return '<div class="en-fila f' + i + '"><small class="muted">' + esc(f.n) + "</small><div>" + f.l.map(function (l) {
        var q = enLugar(r, l)[0], fijo = q && r.f.indexOf(q) >= 0;
        return '<button class="en-lug' + (q ? " con" : "") + (fijo ? " fijo" : "") + '" data-enl="' + l + '" aria-label="Lugar ' + l + (q ? ": " + esc(nom[q].n) : ", vacío") + '">' + silueta() + "<span>" + (q ? esc(nom[q].c || nom[q].n) : "?") + "</span></button>";
      }).join("") + "</div></div>";
    }).join("") + "</div>";
  }
  function calendario(c, r) {
    var K = c.cal, celdas = [], i;
    for (i = 0; i < K.desde; i++) celdas.push("<i></i>");
    for (i = 1; i <= K.dias; i++) {
      var q = enLugar(r, String(i)), hecho = (K.marca || {})[i];
      celdas.push('<button class="en-dia' + (q.length ? " con" : "") + (hecho ? " marca" : "") + '" data-enl="' + i + '"><b>' + i + "</b>" + (hecho ? "<small>" + esc(hecho) + "</small>" : "") + q.map(function (x) {
        return '<em class="' + (r.f.indexOf(x) >= 0 ? "fijo" : "") + '">' + esc(c.docs[+x.slice(1)].l) + "</em>"; }).join("") + "</button>");
    }
    return '<div class="en-tab en-cal"><p class="muted small" lang="' + esc(H.tts()) + '">' + esc(K.t) + '</p><div class="en-sem">' + K.sem.map(function (x) { return '<small lang="' + esc(H.tts()) + '">' + esc(x) + "</small>"; }).join("") + celdas.join("") + "</div></div>";
  }
  function tablero(c, r) {
    var F = c.tipo === "fechas", lista = todo(c, r), libres = F ? [] : c.piezas.filter(function (x) { return r.f.indexOf(x.id) < 0; });
    var arriba = '<div class="en-fijo">' + (F ? calendario(c, r) : foto(c, r)) +
      (lista ? '<div class="card ex-lee"><b>' + esc(c.final.q) + '</b><p class="muted small">Tocá ' + (F ? "el día en el calendario." : "su lugar en la foto.") + "</p></div>"
        : F ? (S.pz ? '<p class="en-guia">¿Qué día se escribió <b>' + esc(c.docs[+S.pz.slice(1)].l) + " · " + esc(c.docs[+S.pz.slice(1)].tipo) + "</b>? Tocalo en el calendario.</p>" : "")
        : '<div class="en-pz">' + libres.map(function (x) { return '<button class="tab' + (S.pz === x.id ? " on" : "") + (r.p[x.id] ? " puesta" : "") + '" data-enp="' + x.id + '">' + esc(x.n) + "<small>" + esc(x.sub) + "</small></button>"; }).join("") + "</div>") +
      nota(S.no) + "</div>";
    return head(c, lista ? "la última pregunta" : r.f.length + " de " + piezas(c).length + " confirmados") + arriba +
      c.docs.map(function (d, k) {
        var id = "p" + k, l = r.p[id], fijo = r.f.indexOf(id) >= 0;
        return papel(c, k, F && d.l ? Object.assign({}, d, { tipo: d.l + " · " + d.tipo }) : d, F && d.sin ? '<p class="en-cuando">' + (fijo ? "✓ " + esc(c.cal.fecha(+l)) : '<button class="tab' + (S.pz === id ? " on" : "") + '" data-enp="' + id + '">' + (l ? esc(c.cal.fecha(+l)) + " · cambiar" : "Ponerle fecha") + "</button>") + "</p>" : "");
      }).join("");
  }
  function pone(c, r, l) {
    var F = c.tipo === "fechas", hay = enLugar(r, l);
    S.no = "";
    if (todo(c, r)) {
      if (l === c.final.a) return cerrar(c, r);
      r.v++; S.no = "<b>No.</b> " + mk((c.final.no || {})[l] || c.final.nada); H.fx(false); return;
    }
    if (!S.pz) {
      // a place already taken: its piece to the hand, to move it
      if (hay.length && r.f.indexOf(hay[0]) < 0) { S.pz = hay[0]; if (!F) delete r.p[hay[0]]; } else if (!hay.length) S.no = F ? "Primero elegí un papel, más abajo." : "Primero elegí un nombre.";
      return;
    }
    if (!F && hay.length) { if (r.f.indexOf(hay[0]) >= 0) return; delete r.p[hay[0]]; }
    r.p[S.pz] = l; S.pz = "";
    var n = confirma(c, r), puestas = piezas(c).every(function (x) { return r.p[x.id]; });
    H.tap();
    if (n) { H.fx(true); S.no = "<b>" + (n === 1 ? "El último está bien" : n === 2 ? "Los dos que faltaban están bien" : "Hay tres bien") + ".</b> Quedan en tinta."; }
    else if (puestas) { r.v++; S.no = "<b>Todavía no cierra.</b> Algo que pusiste no coincide con algún papel." + ' <button class="linkish" id="enpista">¿Cuál releo?</button>'; }
  }
  // The paper to read again: the one that decides the first piece misplaced.
  function pista(c, r) {
    var x = piezas(c).filter(function (p) { return r.p[p.id] && r.p[p.id] !== c.sol[p.id]; })[0], k = x && c.pistas[x.id];
    return k == null ? "" : "Volvé a leer, despacio, <b>" + esc(c.docs[k].tipo) + "</b>. Fijate quién hace cada cosa.";
  }

  /* -------------------------------------------------------- el intérprete
     n[k]: -1 lo dejó pasar · 0, 1… lo frenó y eligió esa lectura · 9 lo frenó y se arrepintió */
  function bien(f, v) { return f.miente ? v === f.a : v === -1 || v === 9; }
  function interprete(c, r) {
    if (S.at === "libreta") {
      var mal = c.frases.filter(function (f, k) { return !bien(f, r.n[k]); }).length;
      return head(c, "tu libreta") + '<div class="card"><p>' + mk(c.resumen) + "</p></div><h3>Lo que anotaste</h3>" +
        '<ol class="ex-libreta">' + c.frases.map(function (f, k) {
          var v = r.n[k], fr = v >= 0 && v < 9;
          return '<li><button class="ex-nota" data-enf="' + k + '"><small>' + lang(f.text) + "</small>" + (fr ? "🖐️ Dice otra cosa: " + esc(f.o[v]) : "Dejaste pasar: «" + esc(f.dice) + "»") + "</button></li>";
        }).join("") + "</ol>" + nota(S.no || (mal ? "<b>Algo no cierra.</b> " + (mal === 1 ? "Una frase no la leíste" : mal + " frases no las leíste") + " como dice el papel. Tocala para volver a ella, o arriesgate." : "")) +
        '<div class="card ex-lee"><b>' + esc(c.final.q) + '</b><div class="options">' + c.final.o.map(function (o, i) { return '<button class="opt" data-ena="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div></div>";
    }
    var k = S.at, f = c.frases[k];
    return head(c, "frase " + (k + 1) + " de " + c.frases.length) + papel(c, k, { tipo: c.voz, text: f.text, gloss: f.gloss }) +
      '<div class="card en-voz"><p class="muted small">' + esc(c.traduce) + "</p><p>«" + esc(f.dice) + "»</p></div>" +
      (S.freno ? '<div class="card ex-lee"><b>Entonces, ¿qué dice el papel?</b><div class="options">' + f.o.map(function (o, i) { return '<button class="opt" data-eno="' + i + '">' + esc(o) + "</button>"; }).join("") +
        '<button class="opt" data-eno="9">Me apuré: dice lo mismo que ' + esc(c.quien) + "</button></div></div>"
        : '<div class="row en-dos"><button class="btn ghost" id="enpasa">Dejar pasar</button><button class="btn" id="enfrena">🖐️ Frenar a ' + esc(c.quien) + "</button></div>");
  }

  /* ------------------------------------------------------------- el camino */
  function mapa(c, i, malo) {
    var n = c.cruces.length, xs = [22, 78, 34, 82, 30, 70, 40], pt = function (k) { return [xs[k % xs.length], 12 + k * (76 / n)]; }, d = "", k, p, q;
    for (k = 0; k <= n; k++) { p = pt(k); d += (k ? " Q" + ((q = pt(k - 1))[0] + p[0]) / 2 + " " + (q[1] + 1) + " " : "M") + p[0] + " " + p[1]; }
    return '<svg class="en-mapa" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="todo" d="' + d + '"/><path class="hecho" pathLength="100" stroke-dasharray="' + (i / n * 100) + ' 200" d="' + d + '"/></svg>' +
      c.cruces.map(function (x, j) { p = pt(j); return '<i class="en-punto' + (j < i ? " ya" : j === i ? malo ? " aca mal" : " aca" : "") + '" style="left:' + p[0] + "%;top:" + p[1] + '%">' + (j <= i ? x.e : "") + "</i>"; }).join("") +
      '<i class="en-punto meta" style="left:' + pt(n)[0] + "%;top:" + pt(n)[1] + '%">' + c.meta + "</i>";
  }
  function camino(c, r) {
    var i = S.at, x = c.cruces[i], o = S.op != null ? x.o[S.op] : null;
    return head(c, "cruce " + (i + 1) + " de " + c.cruces.length) + '<div class="en-croquis">' + mapa(c, i, o && !o.ok && S.dos) + "</div>" +
      '<div class="card en-escena"><p class="muted small">' + esc(x.t) + "</p>" + texto(c, "x" + i, x) + "</div>" +
      (o ? '<div class="card en-llega"><p class="muted small">' + esc(o.t) + "</p>" + texto(c, "o" + i + S.op, o) + (S.dos ? texto(c, "d" + i + S.op, o.dos) + '<p class="muted small">Volvés sobre tus pasos.</p>' : "") +
        '<div class="row en-dos"><button class="btn ghost" id="envuelve">Volver al cruce</button>' + (S.dos ? "" : '<button class="btn" id="ensigue">Seguir por acá</button>') + "</div></div>"
        : '<div class="card ex-lee"><b>¿Qué hacés?</b><div class="options">' + x.o.map(function (y, k) { return '<button class="opt" data-enc="' + k + '">' + esc(y.t) + "</button>"; }).join("") + "</div></div>") +
      papel(c, "papel", c.papel);
  }

  /* -------------------------------------------------------------- pantalla */
  function render(id) {
    var c = byId(id), r = c && rec(H.state(), id);
    if (!c) return "";
    if (!S || S.id !== id) S = { id: id, at: r && r.at ? "fin" : r && r.i != null && (r.i || Object.keys(r.p).length) ? (c.tipo === "interprete" && r.i >= c.frases.length ? "libreta" : r.i) : "intro" };
    if (S.at === "intro") return intro(c);
    if (S.at === "fin") return fin(c, r);
    return c.tipo === "interprete" ? interprete(c, r) : c.tipo === "camino" ? camino(c, r) : tablero(c, r);
  }
  function cerrar(c, r) {
    var first = !r.at;
    r.ok = first ? !r.v && !r.d : r.ok; r.at = r.at || Date.now();
    H.fx(true); if (first) H.gain(30);
    S = { id: c.id, at: "fin" };
  }
  function wire(screen, id) {
    var $ = function (s) { return document.querySelector(s); }, all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    var on = function (s, f) { var b = $(s); if (b) b.onclick = f; };
    all("[data-en]", function (b) { b.onclick = function () { S = null; H.open(b.dataset.en); }; });
    if (screen !== "enigma") return;
    var c = byId(id); if (!c || !S) return;
    var pinta = function (arriba) { H.persist(); H.render(); if (arriba) root.scrollTo(0, 0); else if (S.no && $("#ennota")) try { $("#ennota").scrollIntoView({ block: "nearest" }); } catch (e) { /* */ } };
    // the name in the hand stays in sight (the row starts again at its beginning)
    var mano = $(".en-pz .on"); if (mano) mano.parentNode.scrollLeft = mano.offsetLeft - mano.parentNode.clientWidth / 2 + mano.offsetWidth / 2;
    var out = function () { S = null; H.quiet(); H.leave(); };
    on("#enback", out); on("#enhome", out);
    on("#engo", function () { save(id); S.at = 0; pinta(1); });
    on("#enagain", function () { var o = save(id); H.state().enigmas[id] = { p: {}, f: [], v: 0, i: 0, n: [], d: 0, at: o.at, ok: o.ok }; S = { id: id, at: 0 }; pinta(1); });
    if (S.at === "intro" || S.at === "fin") return;
    var r = save(id);
    all("[data-enp]", function (b) { b.onclick = function () { S.pz = S.pz === b.dataset.enp ? "" : b.dataset.enp; S.no = ""; pinta(); }; });
    all("[data-enl]", function (b) { b.onclick = function () { pone(c, r, b.dataset.enl); pinta(S.at === "fin"); }; });
    on("#enpista", function () { S.no = pista(c, r); pinta(); });
    var sigue = function (v) {
      var k = S.at; r.n[k] = v; r.n0 = r.n0 || []; if (r.n0[k] == null) r.n0[k] = v; r.i = Math.max(r.i, k + 1);
      S = { id: id, at: S.vuelta || k + 1 >= c.frases.length ? "libreta" : k + 1 }; H.tap(); pinta(1);
    };
    on("#enpasa", function () { sigue(-1); });
    on("#enfrena", function () { S.freno = 1; pinta(); try { $("[data-eno]").scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* */ } });
    all("[data-eno]", function (b) { b.onclick = function () { sigue(+b.dataset.eno); }; });
    all("[data-enf]", function (b) { b.onclick = function () { S = { id: id, at: +b.dataset.enf, vuelta: 1 }; pinta(1); }; });
    all("[data-ena]", function (b) { b.onclick = function () {
      var v = +b.dataset.ena, mal = c.frases.filter(function (f, k) { return !bien(f, r.n[k]); }).length;
      if (v === c.final.a) { cerrar(c, r); return pinta(1); }
      r.v++; H.fx(false);
      S.no = "<b>No cierra.</b> " + mk(c.final.no[v]) + (mal ? " Hay " + (mal === 1 ? "una frase mal leída." : mal + " frases mal leídas.") : ""); pinta();
    }; });
    all("[data-enc]", function (b) { b.onclick = function () { S.op = +b.dataset.enc; S.dos = 0; H.tap(); pinta(); try { $(".en-llega").scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* */ } }; });
    on("#envuelve", function () { if (!c.cruces[S.at].o[S.op].ok && !S.dos) r.d++; S.op = null; S.dos = 0; pinta(); });
    on("#ensigue", function () {
      if (!c.cruces[S.at].o[S.op].ok) { r.d++; S.dos = 1; H.fx(false); return pinta(); }
      var k = S.at + 1; r.i = k;
      if (k >= c.cruces.length) cerrar(c, r); else { S = { id: id, at: k }; H.fx(true); }
      pinta(1);
    });
  }

  var api = { DATA: D, NOMBRE: NOMBRE, byId: byId, rec: rec, now: now, piezas: piezas, confirma: confirma, bien: bien, card: card, list: list, render: render, wire: wire, init: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Enigmas = api;
})(typeof window !== "undefined" ? window : globalThis);
