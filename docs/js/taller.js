/*
 * «Taller»: ocho ejercicios que piden lo que más cuesta en cada idioma, con
 * otra tarea que elegir una palabra o llenar un hueco.  Los datos son de cada
 * paquete (docs/lang/<código>/taller_data.js, uno por renglón).
 *
 *   ¿Dónde va?         la oración sin una palabra: se toca el lugar donde
 *                      entra.  Alemán, el verbo de la subordinada, el prefijo
 *                      que se separa, «nicht»; italiano, lo, ne, ci; portugués,
 *                      me, te, se; griego, μου, το, δεν.  El orden es lo que un
 *                      hueco regala: ahí el lugar ya está dado.
 *   ¿Dónde cae la fuerza?  la palabra en sílabas: se toca la que suena más
 *                      fuerte.  En griego, sin su acento escrito.
 *   La frase que crece una oración simple, y tres o cuatro vueltas: cada una
 *                      le agrega o le cambia algo, y se escribe entera.
 *   Una pieza por vez  la misma cosa, de situación en situación: qué cambia en
 *                      cada una, y cuándo no va nada (*compro del pane*, *non
 *                      compro pane*, *un chilo di pane*).  Un hueco suelto
 *                      pregunta la forma; éste, cuándo hace falta.
 *
 *   Contestá           te preguntan y contestás corto, como se contesta ahí:
 *                      *Você gosta? — Gosto.*, *Hast du keine Zeit? — Doch.*,
 *                      *Hai le chiavi? — Sì, ce le ho.*
 *
 *   Desarmala          una palabra larga: dónde empieza la última, que es la
 *                      que dice qué cosa es y pone el artículo (alemán).
 *   Las mayúsculas     la frase en minúsculas: se toca la que es una cosa (alemán).
 *   El cartel          lo que se lee en la calle, en mayúsculas.
 *
 *   Taller.semana(week, cards)   una ronda de lugar, fuerza y piezas sueltas
 *   Taller.escaleras(week)       las frases que crecen de esa semana
 *   Taller.sube(id)              los pasos de una, en orden
 *   Taller.piezas(week)          las de «una pieza por vez» de esa semana
 *   Taller.pasa(id)              las situaciones de una, en orden
 *   Taller.contesta(week, cards) una ronda de contestar
 *   Taller.reviewItem(id)        uno solo, para el repaso
 *
 * Un renglón de «lugar»: [semana, bloque, "Ich denke, dass er heute {kommt}.",
 * castellano, por qué].  «{}» suelto marca otro lugar que también vale.
 * De «fuerza»: [semana, bloque, "te·*le*·fo·no", castellano, por qué].
 * De «corte»: [semana, bloque, "Kran·ken|haus", qué es, por qué]: «|», donde empieza la última.
 * De «mayus»: [semana, bloque, "Das *essen* ist gut.", castellano, por qué]: una sola, y nunca la primera.
 * De «cartel»: [semana, bloque, "ΕΞΟΔΟΣ", qué dice, [qué no dice, …], por qué].
 * (bloque null: ninguna lección habla de esa palabra, y no se manda a ninguna)
 * De «contesta»: [semana, bloque, la pregunta, qué contestar, "respuesta ~ otra", castellano, por qué].
 * De «crece»: { id, week, b, t, de, es, pasos: [[qué hacer, respuesta ~ otra, castellano, por qué]] }.
 * De «pieza»: { id, week, b, t, es, ops: [las formas, y "(nada)" si puede no ir],
 * dice: { forma: qué habrías dicho con ella }, oir: 1 si las formas suenan igual, pasos: [[frase con ___, la que va, castellano, por qué]] }.
 */
(function (root) {
  "use strict";
  var D = root.TALLER_DATA || {}, LG = root.LANG || {};
  var L = (D.lugar || []).map(function (x, k) { return { id: "lug:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], es: x[3], why: x[4], t: "lugar" }; });
  var F = (D.fuerza || []).map(function (x, k) { return { id: "fza:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], es: x[3], why: x[4], t: "fuerza" }; });
  var K = (D.contesta || []).map(function (x, k) { return { id: "rsp:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], q: x[3], a: x[4], es: x[5], why: x[6], t: "contesta" }; });
  var W = (D.corte || []).map(function (x, k) { return { id: "crt:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], es: x[3], why: x[4], t: "corte" }; });
  var M = (D.mayus || []).map(function (x, k) { return { id: "may:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], es: x[3], why: x[4], t: "mayus" }; });
  var R = (D.cartel || []).map(function (x, k) { return { id: "crl:" + LG.code + "-" + k, week: x[0], b: x[1], s: x[2], es: x[3], mal: x[4], why: x[5], t: "cartel" }; });
  var C = D.crece || [], P = D.pieza || [], PS = [];
  P.forEach(function (x) { x.pasos.forEach(function (_, k) { PS.push({ id: "pieza:" + x.id + ":" + k, week: x.week, b: x.b, t: "pieza", x: x, k: k }); }); });

  function mezcla(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function junta(toks) { return toks.join(" ").replace(/ ([.,;:!?·])/g, "$1"); }

  /* The sentence in pieces: words and commas apart, so that «before the comma»
     and «after the comma» are two places, as they are two clauses. */
  function partes(s) {
    var pieza = /\{([^}]+)\}/.exec(s)[1], buenos = [], toks = [];
    s.replace(/\{([^}]+)\}/, " \u0001 ").replace(/\{\}/g, " \u0002 ").replace(/([.,;:!?·])(?=\s|$)/g, " $1 ").split(/\s+/).filter(Boolean).forEach(function (t) {
      if (t === "\u0001") buenos.unshift(toks.length); else if (t === "\u0002") buenos.push(toks.length); else toks.push(t);
    });
    return { pieza: pieza, toks: toks, buenos: buenos };
  }
  function lugarItem(x) {
    var p = partes(x.s), fin = /^[.!?;·]$/.test(p.toks[p.toks.length - 1]) ? p.toks.length - 1 : p.toks.length, slots = [], vistas = {}, ops = [];
    for (var k = 0; k <= fin; k++) {
      var s = junta(p.toks.slice(0, k).concat([p.pieza], p.toks.slice(k)));
      slots.push(s);
      if (!vistas[s]) { vistas[s] = 1; ops.push(s); }
    }
    var ok = p.buenos.map(function (k) { return slots[k]; });
    return { id: x.id, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.week + "." + x.b, prompt: "¿Dónde va «" + p.pieza + "»? Tocá el lugar.", stem: junta(p.toks), es: x.es,
             lugar: { pieza: p.pieza, toks: p.toks, slots: slots }, options: ops, mixed: 1, answer: ok[0], accept: ok, note: x.why, say: ok[0] };
  }

  var VOC = "αεηιουω", CON = "άέήίόύώ";
  function sinTilde(s) { return s.replace(/[άέήίόύώ]/g, function (c) { return VOC.charAt(CON.indexOf(c)); }).replace(/ΐ/g, "ϊ").replace(/ΰ/g, "ϋ"); }
  function conTilde(s) {
    // αι, ει, οι, ου, αυ, ευ: the accent is written on the second letter
    for (var i = s.length - 1; i >= 0; i--) { var v = VOC.indexOf(s.charAt(i)); if (v >= 0) return s.slice(0, i) + CON.charAt(v) + s.slice(i + 1); }
    return s;
  }
  function fuerzaItem(x) {
    var el = LG.code === "el", sil = x.s.replace(/\*/g, "").split("·"), b = x.s.split("·").map(function (s) { return /\*/.test(s); }).indexOf(true);
    if (el) sil = sil.map(sinTilde);
    var ops = sil.map(function (_, k) { return (k + 1) + ".ª sílaba: " + sil.map(function (s, j) { return j !== k ? s : el ? conTilde(s) : s.toUpperCase(); }).join(""); });
    return { id: x.id, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.week + "." + x.b, stemEs: true,
             prompt: "¿Dónde cae la fuerza? Tocá la sílaba que suena más fuerte.", stem: sil.join(""), es: x.es,
             fuerza: { sil: sil, ops: ops }, options: ops, mixed: 1, answer: ops[b], accept: [ops[b]], note: x.why, say: x.s.replace(/[·*]/g, "") };
  }
  // The options always in the same order: what moves is the sentence.
  function piezaItem(x, k) {
    var p = x.pasos[k], dicho = p[0].replace(/\s*\([^)]*\)/g, "").replace(/_{3,}/, /^\(/.test(p[1]) ? "" : p[1]).replace(/' /g, "'").replace(/\s+/g, " ").replace(/ ([.,;:!?])/g, "$1").trim();
    return { id: "pieza:" + x.id + ":" + k, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.week + "." + x.b, pieza: { t: x.t, k: k, n: x.pasos.length },
             prompt: x.q || "¿Qué va acá? Puede ser que no vaya nada.", stem: p[0], es: p[2], options: x.ops.slice(), mixed: 1, answer: p[1], accept: [p[1]], note: p[3], dice: x.dice || null, oir: !!x.oir, say: dicho };
  }
  function contestaItem(x) {
    var a = gemelas(x.a.split("~").map(function (s) { return s.trim(); }));
    return { id: x.id, src: "taller", type: "typed", topic: "taller", week: x.week, bl: x.week + "." + x.b, contesta: { q: x.q }, prompt: "Te preguntan. Contestá corto.", stem: x.s, es: x.es,
             answer: a[0], accept: a, note: x.why, say: a[0] };
  }
  // The long word: the places between its syllables.  What it means is said after.
  function corteItem(x) {
    var toks = x.s.split(/[·|]/), slots = [""], ops = [], n = 0, ok = "";
    (x.s.match(/[·|]/g) || []).forEach(function (c, k) {
      var o = toks.slice(0, k + 1).join("") + " | " + toks.slice(k + 1).join("");
      slots.push(o); ops.push(o); if (c === "|") { ok = o; n++; }
    });
    return { id: x.id, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.b == null ? "" : x.week + "." + x.b, prompt: "Desarmala: ¿dónde empieza la última palabra? Es la que dice qué cosa es.", stem: toks.join(""), es: "",
             corte: { toks: toks, slots: slots, n: n }, options: ops, mixed: 1, answer: ok, accept: [ok], note: "Es **" + x.es + "**. " + x.why, say: toks.join("") };
  }
  // Capitals: the first word is one already and cannot be touched.  The options
  // are the words themselves (the engine does not tell «essen» from «Essen»).
  function mayusItem(x) {
    var ws = x.s.split(" "), ok = "", limpia = function (w) { w = w.replace(/[*.,:;?!]/g, ""); return w.charAt(0).toUpperCase() + w.slice(1); };
    var pal = ws.map(function (w, k) { var o = k ? limpia(w) : ""; if (/\*/.test(w)) ok = o; return { w: w.replace(/\*/g, ""), o: o }; });
    var ops = pal.map(function (p) { return p.o; }).filter(Boolean);
    return { id: x.id, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.b == null ? "" : x.week + "." + x.b, stemEs: true, prompt: "Falta una mayúscula. Tocá la palabra que la lleva.", stem: x.s.replace(/\*/g, ""), es: x.es,
             mayus: pal, options: ops, mixed: 1, answer: ok, accept: [ok], note: x.why, say: x.s.replace(/\*/g, "") };
  }
  function cartelItem(x) {
    return { id: x.id, src: "taller", type: "choice", topic: "taller", week: x.week, bl: x.b == null ? "" : x.week + "." + x.b, prompt: "Ves este cartel. ¿Qué dice?", stem: x.s, cartel: 1, options: [x.es].concat(x.mal), answer: x.es, accept: [x.es], note: x.why, say: x.s.toLowerCase() };
  }
  function item(x) { return x.t === "mayus" ? mayusItem(x) : x.t === "corte" ? corteItem(x) : x.t === "cartel" ? cartelItem(x) : x.t === "contesta" ? contestaItem(x) : x.t === "lugar" ? lugarItem(x) : x.t === "pieza" ? piezaItem(x.x, x.k) : fuerzaItem(x); }

  /* Due first, then the week's and those of the three before, then what was
     never seen, and last what is firm.  A third of stress, a third of pieces
     (two at most of the same thing) and the rest of places. */
  function semana(week, cards, rnd, n) {
    var now = Date.now(), r = rnd || Math.random;
    cards = cards || {};
    var l = L.concat(F, PS, W, R, M).filter(function (x) { return x.week <= (week || 1); }).map(function (x) {
      var c = cards[x.id];
      return { x: x, s: (c ? (c.due <= now ? 0 : 6) : x.week === week ? 0.5 : x.week >= week - 3 ? 1.5 : 3) + r() };
    }).sort(function (a, b) { return a.s - b.s; }).map(function (e) { return e.x; });
    n = n || 10;
    var de = {}, f = l.filter(function (x) { return x.t === "fuerza"; }), g = l.filter(function (x) { return x.t === "lugar"; });
    var p = l.filter(function (x) { if (x.t === "fuerza" || x.t === "lugar") return false; var q = x.x ? x.x.id : x.t; return (de[q] = (de[q] || 0) + 1) <= 2; });
    var out = p.slice(0, Math.round(n / 3)).concat(f.slice(0, Math.round(n / 3)));
    out = out.concat(g.slice(0, n - out.length));
    // short of places: more of the others
    l.forEach(function (x) { if (out.length < n && out.indexOf(x) < 0 && x.t !== "pieza") out.push(x); });
    return mezcla(out, rnd).slice(0, n).map(item);
  }
  function contesta(week, cards, rnd, n) {
    var now = Date.now(), r = rnd || Math.random;
    cards = cards || {};
    return K.filter(function (x) { return x.week <= (week || 1); }).map(function (x) {
      var c = cards[x.id];
      return { x: x, s: (c ? (c.due <= now ? 0 : 6) : x.week === week ? 0.5 : x.week >= week - 3 ? 1.5 : 3) + r() };
    }).sort(function (a, b) { return a.s - b.s; }).slice(0, n || 8).map(function (e) { return item(e.x); });
  }
  function hay(week) { return L.concat(F, PS, W, R, M).filter(function (x) { return x.week <= (week || 1); }).length; }
  function propios(week) { return L.concat(F, PS, W, R, M).filter(function (x) { return x.week === week; }).length; }

  function escaleras(week) { return C.filter(function (x) { return x.week === week; }); }
  // Everything of a week, for «seguir con este bloque» (bloques.js); not the sentences that grow, which go in order.
  function deSemana(week) { return L.concat(F, K, W, R, M, PS).filter(function (x) { return x.week === week; }).map(item); }
  function piezas(week) { return P.filter(function (x) { return x.week === week; }); }
  function piezaDe(id) { return P.filter(function (x) { return x.id === id; })[0] || null; }
  function pasa(id) { var x = piezaDe(id); return x ? x.pasos.map(function (_, k) { return piezaItem(x, k); }) : []; }
  function byId(id) { return C.filter(function (x) { return x.id === id; })[0] || null; }
  // What can be said or written two ways, and both are right.
  function gemelas(l) {
    // «Wenn …, dann …»: the «dann» is as good with it as without
    if (LG.code === "de") l.slice().forEach(function (s) { if (/^(Wenn|Hätte|Wäre) [^,]+, /.test(s) && !/, dann /.test(s)) l.push(s.replace(", ", ", dann ")); });
    if (LG.code !== "el") return l;
    [["δεν", "δε"], ["Δεν", "Δε"], ["χθες", "χτες"], ["Χθες", "Χτες"], ["ότι", "πως"]].forEach(function (g) {
      l.slice().forEach(function (s) { var t = s.split(" ").map(function (w, k, ws) {
        // «δεν» keeps its ν before a vowel and before κ, π, τ, ξ, ψ and b, d, g
        if (/^[Δδ]εν$/.test(g[0]) && /^(?:[αεηιοωυάέήίόύώκπτξψ]|μπ|ντ|γκ)/i.test(ws[k + 1] || "")) return w;
        return w.replace(/[;,.]/g, "") === g[0] ? w.replace(g[0], g[1]) : w;
      }).join(" "); if (l.indexOf(t) < 0) l.push(t); });
    });
    return l;
  }
  function paso(x, k) {
    var p = x.pasos[k], a = gemelas(p[1].split("~").map(function (s) { return s.trim(); })), antes = k ? x.pasos[k - 1][1].split("~")[0].trim() : x.de;
    return { id: "crece:" + x.id + ":" + k, src: "taller", type: "typed", topic: "taller", week: x.week, bl: x.week + "." + x.b, crece: { k: k, n: x.pasos.length },
             prompt: p[0], stem: antes, es: p[2], answer: a[0], accept: a, note: p[3], say: a[0] };
  }
  function sube(id) { var x = byId(id); return x ? x.pasos.map(function (_, k) { return paso(x, k); }) : []; }
  function reviewItem(id) {
    var p = String(id).split(":");
    if (p[0] === "crece") { var x = byId(p[1]); return x && x.pasos[+p[2]] ? paso(x, +p[2]) : null; }
    if (p[0] === "pieza") { var q = piezaDe(p[1]); return q && q.pasos[+p[2]] ? piezaItem(q, +p[2]) : null; }
    var y = L.concat(F, K, W, R, M).filter(function (z) { return z.id === id; })[0];
    return y ? item(y) : null;
  }

  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* What is touched: the places between the words, or the syllables.  Each
     button carries the option it stands for (data-op). */
  function html(it) {
    var lang = esc(LG.tts || ""), es = it.es ? '<p class="tl-es">' + esc(it.es) + "</p>" : "";
    if (it.mayus) {
      return (it.es ? '<p class="stem-es">' + esc(it.es) + "</p>" : "") + '<div class="tl-l" lang="' + lang + '">' + it.mayus.map(function (p) {
        return p.o ? '<button class="tl-m" data-op="' + esc(p.o) + '">' + esc(p.w) + "</button>" : '<span class="tl-w">' + esc(p.w) + "</span>";
      }).join(" ") + "</div>";
    }
    if (it.corte) {
      return '<div class="tl-l tl-c" lang="' + lang + '">' + it.corte.toks.map(function (t, k) {
        return (k ? '<button class="tl-s" data-op="' + esc(it.corte.slots[k]) + '" aria-label="cortar antes de ' + esc(t) + '"><i></i></button>' : "") + '<span class="tl-w">' + esc(t) + "</span>";
      }).join("") + "</div>";
    }
    if (it.lugar) {
      var p = it.lugar, out = "";
      p.toks.forEach(function (t, k) {
        var pun = /^[.,;:!?·]$/.test(t);
        if (k < p.slots.length) out += '<button class="tl-s" data-op="' + esc(p.slots[k]) + '" aria-label="' + (k ? "después de " + esc(p.toks[k - 1]) : "al principio") + '"><i></i></button>';
        out += '<span class="tl-w' + (pun ? " tl-p" : "") + '">' + esc(t) + "</span>";
      });
      if (p.slots.length > p.toks.length) out += '<button class="tl-s" data-op="' + esc(p.slots[p.toks.length]) + '" aria-label="al final"><i></i></button>';
      return es + '<div class="tl-pieza" lang="' + lang + '">' + esc(p.pieza) + '</div><div class="tl-l" lang="' + lang + '">' + out + "</div>";
    }
    return es + '<div class="tl-f" lang="' + lang + '">' + it.fuerza.sil.map(function (s, k) { return '<button class="tl-sil" data-op="' + esc(it.fuerza.ops[k]) + '">' + esc(s) + "</button>"; }).join("") + "</div>";
  }
  // The right place filled in, and the one that was touched.
  function marca(it, given, el) {
    [].forEach.call(el.querySelectorAll("[data-op]"), function (b) {
      var o = b.getAttribute("data-op"), bien = it.accept.indexOf(o) >= 0;
      b.disabled = true;
      if (o === it.answer || bien && o === given) b.classList.add("bien"); else if (o === given) b.classList.add("mal");
      if (it.mayus && o === it.answer) b.textContent = o + b.textContent.slice(o.length);
      if (it.corte && (o === it.answer || o === given)) b.innerHTML = "<b>|</b>";
      if (it.lugar && (o === it.answer && it.accept.indexOf(given) < 0 || o === given)) b.innerHTML = "<b>" + esc(it.lugar.pieza) + "</b>";
    });
  }

  var api = { LUGAR: L, FUERZA: F, CRECE: C, PIEZA: P, CONTESTA: K, CORTE: W, CARTEL: R, MAYUS: M, contesta: contesta, deSemana: deSemana, semana: semana, hay: hay, propios: propios, piezas: piezas, pasa: pasa, piezaDe: piezaDe, escaleras: escaleras, byId: byId, sube: sube, reviewItem: reviewItem, item: item, partes: partes, html: html, marca: marca };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Taller = api;
})(typeof window !== "undefined" ? window : globalThis);
