/*
 * El camino de la semana (4.0): las misiones que la semana ya trae
 * (weekPlan de app.js), juntas en pasos y en orden, con el que sigue siempre
 * a la vista.  Nada se saca: cada misión cae en un paso y solo en uno, y un
 * tipo nuevo que este módulo no conozca va a «practica».
 *
 *   Camino.pasos(plan, extra)    [{ key, items, req, done, n, next }]   (sin DOM)
 *   Camino.toca(pasos)           el índice del paso que sigue, o -1
 *   Camino.sendero(nodos, o)     el dibujo: el camino con sus pasos (html)
 *   Camino.hero(o)               el paisaje con el título de la semana (html)
 *   Camino.franja(o)             el mismo paisaje, en una tira: la portada de una lectura
 *   Camino.sello(o)              el paisaje en una estampilla, con el matasellos de la semana
 *
 * Desde la 5.0 el paisaje cambia con el curso y con el día: cada etapa de
 * trece semanas le suma lo suyo (ESCENA.etapas) y al amanecer y al caer la
 * tarde cambia la luz.
 *
 * Lo que cambia de un idioma a otro (el paisaje, de qué está hecho el
 * camino, la forma de cada paso) es de su paquete: docs/lang/<código>/escena.js.
 */
(function (root) {
  "use strict";

  /* Los pasos, en orden, y qué misiones junta cada uno. */
  var PASOS = [
    ["leccion", ["lez", "prep"]],
    ["palabras", ["vocab", "vocab2", "vocab3", "scene"]],
    ["practica", ["play", "mas", "b-forme", "b-gap", "b-tr", "b-ident", "b-err", "ponte", "falsi", "capire", "debil", "esc-ordenar", "esc-var", "verbos", "calcos", "cadena", "taller", "crece", "pieza", "contesta"]],
    ["caso", ["expediente"]],
    ["enigma", ["enigma"]],
    ["duelo", ["duello", "sentido", "crase"]],
    ["enredo", ["enredo"]],
    ["historia", ["puntata"]],
    ["leer", ["ep", "eligiendo", "repleer", "lib", "reale"]],
    ["escucha", ["oido", "suoni", "dictogloss", "tr-asc", "tr-brv", "radio"]],
    ["escribir", ["scrivi", "tr-scr", "trabajo", "parla", "tre"]],
    ["dilema", ["debate"]],
    ["repaso", ["estacion"]],
    ["jefe", ["play2", "boss", "tappa", "esame"]]
  ];
  var DE = {};
  PASOS.forEach(function (p) { p[1].forEach(function (k) { DE[k] = p[0]; }); });
  function paso(m) { return m.kind === "play" && /boss/.test(m.cls || "") ? "jefe" : DE[m.kind] || "practica"; }

  function pasos(plan, extra) {
    var by = {};
    (plan || []).concat(extra || []).forEach(function (m) { var k = paso(m); (by[k] = by[k] || []).push(m); });
    return PASOS.filter(function (p) { return by[p[0]]; }).map(function (p) {
      var it = by[p[0]], req = it.filter(function (m) { return !m.opt; }), open = it.filter(function (m) { return !m.done; });
      return {
        key: p[0], items: it, req: req.length,
        n: it.filter(function (m) { return m.done; }).length,
        // an optional step counts as done with one of its pieces
        done: req.length ? req.every(function (m) { return m.done; }) : it.some(function (m) { return m.done; }) && !it.some(function (m) { return m.abierto; }),
        next: req.filter(function (m) { return !m.done; })[0] || it.filter(function (m) { return m.abierto; })[0] || open[0] || it[0]
      };
    });
  }
  // The one to do now: the first with something required left.
  function toca(ps) {
    for (var i = 0; i < ps.length; i++) if (ps[i].req && !ps[i].done) return i;
    return -1;
  }

  /* -------------------------------------------------------------- el dibujo */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  // What the four landscapes share.
  var kit = {
    R: function (x, y, w, h, f, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (e || "") + "/>"; },
    p: function (d, f, e) { return '<path d="' + d + '" fill="' + f + '" ' + (e || "") + "/>"; },
    C: function (x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (e || "") + "/>"; },
    // the same numbers every time: a landscape does not change from one visit to the next
    azar: function (z) { return function () { z = (z * 16807) % 2147483647; return z / 2147483647; }; },
    sky: function (a) {
      return '<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">' + a.map(function (v) { return '<stop offset="' + v[0] + '" stop-color="' + v[1] + '"/>'; }).join("") +
        '</linearGradient></defs><rect width="430" height="342" fill="url(#cielo)"/>';
    },
    estrellas: function (rnd) {
      for (var q = "", i = 0; i < 46; i++) q += kit.C((rnd() * 430).toFixed(0), (14 + rnd() * 170).toFixed(0), (0.6 + rnd() * 1.1).toFixed(1), "#fff", 'opacity="' + (0.35 + rnd() * 0.6).toFixed(2) + '"');
      return q;
    },
    // seagulls, storks or parrots, far away
    pajaro: function (x, y, s, f) {
      return '<path d="M' + -8 * s + " " + -3 * s + "Q" + -3 * s + " " + -6 * s + " 0 0Q" + 3 * s + " " + -6 * s + " " + 8 * s + " " + -3 * s + '" transform="translate(' + x + " " + y + ')" fill="none" stroke="' + f + '" stroke-width="' + 1.8 * s + '" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    // a string with something hanging from it (lights, pennants), from a to b, sagging
    cuerda: function (a, b, cae, n, hilo, f) {
      var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + cae * 2], q = '<path d="M' + a.join(" ") + "Q" + m.join(" ") + " " + b.join(" ") + '" fill="none" stroke="' + hilo + '" stroke-width="1.4"/>';
      for (var i = 1; i < n; i++) {
        var t = i / n, u = 1 - t;
        q += '<g transform="translate(' + (u * u * a[0] + 2 * u * t * m[0] + t * t * b[0]).toFixed(1) + " " + (u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]).toFixed(1) + ')">' + f(i) + "</g>";
      }
      return q;
    },
    rueda: function (r, n, f) {
      for (var q = "", i = 0; i < n; i++) { var a = (i / n) * 2 * Math.PI; q += f(a, Math.cos(a) * r, Math.sin(a) * r, i); }
      return q;
    }
  };

  /* A curve through the steps, as points every couple of pixels: the paving
     of each language is laid along it (no DOM: it is also tested in node). */
  function curva(P, W, desde) {
    var pts = [], seg = [], d, sx = W * (desde == null ? 0.5 : desde), i, a, b, m, e;
    seg.push([[sx, -40], [sx, 34], [P[0][0], -6], P[0]]);
    for (i = 1; i < P.length; i++) {
      a = P[i - 1]; b = P[i]; m = (a[1] + b[1]) / 2; e = (b[1] - a[1]) * 0.2;
      seg.push([a, [a[0], m + e], [b[0], m - e], b]);
    }
    d = "M" + seg[0][0].join(" ") + seg.map(function (s) { return "C" + s[1].join(" ") + " " + s[2].join(" ") + " " + s[3].join(" "); }).join("");
    seg.forEach(function (s, k) {
      for (var j = k ? 1 : 0; j <= 90; j++) {
        var t = j / 90, u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
        pts.push([0, 1].map(function (x) { return c[0] * s[0][x] + c[1] * s[1][x] + c[2] * s[2][x] + c[3] * s[3][x]; }));
      }
    });
    var acc = [0];
    for (i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var len = acc[acc.length - 1], hint = 0;
    return {
      d: d, len: len, hw: 19,
      // the point at a distance along the path, moved «off» to its side
      at: function (s, off) {
        s = Math.max(0, Math.min(len, s));
        if (acc[hint] > s) hint = 0;
        while (hint < acc.length - 2 && acc[hint + 1] < s) hint++;
        var p0 = pts[hint], p1 = pts[hint + 1], l = acc[hint + 1] - acc[hint] || 1, t = (s - acc[hint]) / l;
        var x = p1[0] - p0[0], y = p1[1] - p0[1], h = Math.hypot(x, y) || 1;
        return [p0[0] + x * t - (y / h) * off, p0[1] + y * t + (x / h) * off];
      },
      linea: function (a) { return a.map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join("L"); },
      trazo: function (c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" ' + (x || "") + "/>"; }
    };
  }

  function nodo(k, st) {
    var Es = root.ESCENA, Ic = root.Iconos;
    if (!Es) return "";
    var n = Es.nodo(kit, k, st), h = n.s / 2, ico = Ic ? Ic.HAY[st === "ya" ? "ok" : k] || "" : "";
    return '<svg width="' + n.s + '" height="' + n.s + '" viewBox="' + -h + " " + -h + " " + n.s + " " + n.s + '" aria-hidden="true">' + n.svg +
      '<g style="color:' + n.color + '" transform="translate(' + -n.ico / 2 + " " + (-n.ico / 2 + n.dy) + ") scale(" + n.ico / 24 + ')">' +
      (/^\d+$/.test(k) && st !== "ya" ? '<text x="12" y="19" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">' + k + "</text>" : '<g class="ico">' + ico + "</g>") + "</g></svg>";
  }

  /* nodos: [{ key, st: "ya" | "ac" | "", title, sub, attr, btn, label, off }]
     attr: the attributes of its button; btn: the word on the button of the
     current one.  o: { w: width, night, tight } */
  function sendero(nodos, o) {
    var W = o.w || 390, G = o.tight ? 116 : 128, Es = root.ESCENA, Y;
    var ac = nodos.map(function (n) { return n.st; }).indexOf("ac");
    Y = ac === 0 ? 96 : 62;                   // the first one is bigger when it is the one to do
    var P = nodos.map(function (n, i) {
      if (i) Y += i === ac ? G + 48 : ac >= 0 && i === ac + 1 ? G + 84 : G;
      return [i % 2 ? W - 78 : 78, Y];
    });
    if (!P.length) return "";
    var H = Y + (nodos[nodos.length - 1].st === "ac" ? 110 : 74), V = curva(P, W, Es && Es.desde);
    var html = '<div class="sendero" style="width:' + W + "px;height:" + H + 'px"><svg class="via" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' +
      V.trazo("#0b2744", V.hw * 2 + 10, 'opacity="' + (o.night ? 0.35 : 0.1) + '" transform="translate(0 5)"') + (Es ? Es.via(kit, V, o.night) : "") + "</svg><ol>";
    nodos.forEach(function (n, i) {
      var side = i % 2 ? "right" : "left";
      html += '<li class="paso ' + (n.st || "luego") + (i % 2 ? " der" : "") + (n.cls ? " " + n.cls : "") + '" style="top:' + P[i][1] + 'px">' +
        '<button class="dot" ' + (n.attr || "") + (n.off ? " disabled" : "") + ' style="' + side + ':78px" aria-label="' + esc(n.label || n.title) + '">' + nodo(n.key, n.st) + "</button>" +
        '<div class="eti" style="' + side + ":" + (n.st === "ac" ? 140 : 132) + 'px"><b>' + n.title + "</b>" + (n.sub ? "<span>" + n.sub + "</span>" : "") +
        (n.btn ? '<button class="btn ir" ' + (n.go || n.attr || "") + ">" + n.btn + "</button>" : "") + "</div></li>";
    });
    return html + "</ol></div>";
  }

  /* The light of the hour, only by day (at night the scene is another one):
     from five to eight, pink; from six to eight in the evening, golden. */
  function luz(h) { return h >= 5 && h < 8 ? "alba" : h >= 18 && h < 21 ? "tarde" : ""; }
  var LUZ = { alba: ["#e6def6", "#ffdbe4", "#ffcfd0", "#f3dbe0"], tarde: ["#cfc3ec", "#ffc9b4", "#ffb98a", "#f2c3a4"] };
  function etapa(week) { return Math.max(0, Math.min(3, Math.floor(((week || 1) - 1) / 13))); }
  function paisaje(o) {
    var Es = root.ESCENA, N = o.night, e = etapa(o.week), h = o.hora == null ? new Date().getHours() : o.hora, l = N ? "" : luz(h);
    return Es.hero(kit, N) + (Es.etapas && Es.etapas[e] ? '<g class="etapa e' + e + '">' + Es.etapas[e](kit, N) + "</g>" : "") +
      (l ? '<defs><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1">' + LUZ[l].map(function (c, i) { return '<stop offset="' + [0, 0.5, 0.72, 1][i] + '" stop-color="' + c + '"/>'; }).join("") + '</linearGradient></defs><rect class="luz" width="430" height="342" fill="url(#luz)"/>' : "");
  }

  // The top of a long reading: a strip of the landscape (o: { night, week })
  function franja(o) {
    var Es = root.ESCENA;
    if (!Es) return "";
    return '<svg class="franja" viewBox="0 ' + (Es.franja || 190) + ' 430 116" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + paisaje(o) + "</svg>";
  }
  // The stamp of the sheet one writes on
  function sello(o) {
    var Es = root.ESCENA, q = "", i, v = Es && Es.vista || [210, 180, 150];
    if (!Es) return "";
    for (i = 0; i < 8; i++) q += kit.C(4 + i * 11.7, 0, 3, "#000") + kit.C(4 + i * 11.7, 104, 3, "#000");
    for (i = 0; i < 9; i++) q += kit.C(0, 6 + i * 11.5, 3, "#000") + kit.C(90, 6 + i * 11.5, 3, "#000");
    return '<svg class="sello" viewBox="-26 -4 124 114" aria-hidden="true"><defs><mask id="dientes"><rect x="0" y="0" width="90" height="104" fill="#fff"/>' + q + "</mask></defs>" +
      '<g transform="rotate(3 45 52)"><g mask="url(#dientes)"><rect width="90" height="104" fill="#efe4cb"/><rect x="5" y="5" width="80" height="94" fill="#fffdf6"/><svg x="8" y="8" width="74" height="74" viewBox="' + v[0] + " " + v[1] + " " + v[2] + " " + v[2] + '">' + paisaje({ night: false, week: o.week, hora: 12 }) + "</svg>" +
      '<text x="45" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d2b3f">' + esc(o.pais || "") + "</text></g></g>" +
      '<g class="matasellos" fill="none" stroke="#1d2b3f" stroke-width="1.6" opacity=".62"><circle cx="4" cy="66" r="25"/><circle cx="4" cy="66" r="17"/>' +
      '<path d="M29 58q12-5 24 0t24 0M30 66q12-5 24 0t24 0M29 74q12-5 24 0t24 0"/></g><text x="4" y="64" text-anchor="middle" font-size="7" font-weight="700" fill="#1d2b3f" opacity=".75">' + esc(o.arriba || "") + '</text><text x="4" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2b3f" opacity=".75">' + (o.week || "") + "</text></svg>";
  }

  /* o: { kick: html (the line above), title, night, week, extra: html } */
  function hero(o) {
    var Es = root.ESCENA, t = String(o.title || ""), n = t.length;
    return '<section class="hero' + (o.low ? " low" : "") + '">' +
      (Es ? '<svg viewBox="0 0 430 342" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><clipPath id="borde"><path d="' + Es.borde + '"/></clipPath></defs><g clip-path="url(#borde)">' + paisaje(o) + "</g></svg>" : "") +
      '<div class="tit">' + (o.kick || "") + '<h1 class="' + (n > 44 ? "xs" : n > 26 ? "sm" : "") + '">' + esc(t) + "</h1></div></section>";
  }

  var api = { PASOS: PASOS, paso: paso, pasos: pasos, toca: toca, curva: curva, sendero: sendero, hero: hero, franja: franja, sello: sello, etapa: etapa, luz: luz, nodo: nodo, kit: kit };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Camino = api;
})(typeof window !== "undefined" ? window : globalThis);
