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
 *
 * Lo que cambia de un idioma a otro (el paisaje, de qué está hecho el
 * camino, la forma de cada paso) es de su paquete: docs/lang/<código>/escena.js.
 */
(function (root) {
  "use strict";

  /* Los pasos, en orden, y qué misiones junta cada uno. */
  var PASOS = [
    ["leccion", ["lez", "prep"]],
    ["palabras", ["vocab", "vocab2", "scene"]],
    ["practica", ["play", "b-forme", "b-gap", "b-tr", "b-ident", "b-err", "ponte", "falsi", "capire", "debil", "esc-ordenar", "esc-var", "verbos", "calcos", "cadena"]],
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
    ["jefe", ["play2", "boss"]]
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

  /* o: { kick: html (the line above), title, night, extra: html } */
  function hero(o) {
    var Es = root.ESCENA, t = String(o.title || ""), n = t.length;
    return '<section class="hero' + (o.low ? " low" : "") + '">' +
      (Es ? '<svg viewBox="0 0 430 342" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><clipPath id="borde"><path d="' + Es.borde + '"/></clipPath></defs><g clip-path="url(#borde)">' + Es.hero(kit, o.night) + "</g></svg>" : "") +
      '<div class="tit">' + (o.kick || "") + '<h1 class="' + (n > 44 ? "xs" : n > 26 ? "sm" : "") + '">' + esc(t) + "</h1></div></section>";
  }

  var api = { PASOS: PASOS, paso: paso, pasos: pasos, toca: toca, curva: curva, sendero: sendero, hero: hero, nodo: nodo, kit: kit };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Camino = api;
})(typeof window !== "undefined" ? window : globalThis);
