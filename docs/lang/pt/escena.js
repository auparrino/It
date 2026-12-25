/*
 * El mundo de la app en este idioma (docs/js/camino.js lo usa):
 * Portugués: Río.  Arriba, el Pão de Açúcar, la playa y las palmeras; el camino es
 * el calçadão de Copacabana, y cada paso, una sombrilla vista desde arriba.
 *
 *   ESCENA.hero(K, N)        el paisaje, de día o de noche (N)
 *   ESCENA.etapas[e](K, N)   lo que suma cada etapa del curso (trece semanas)
 *   ESCENA.nodo(K, k, st)    un paso: st «ya» (hecho), «ac» (el que toca) o ""
 *   ESCENA.via(K, V, N)      el camino por una curva V (K.curva)
 *
 * K trae lo que comparten los cuatro (camino.js: kit).
 */
(function (root) {
  "use strict";
  root.ESCENA = {
    borde: "M0 0H430V342H0z",
    desde: 0.5,
    franja: 208,
    vista: [200, 176, 150],
    /* Lo que suma cada etapa: 1 el paisaje solo, 2 las pipas, 3 los ipês en flor, 4 el réveillon */
    etapas: [
      null,
      function (K, N) {   // pipas (barriletes) sobre la playa
        var pipa = function (x, y, a, b, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><path d="M0 17q8 10 0 20t0 20" fill="none" stroke="' + (N ? "#9fb4bb" : "#51636a") + '" stroke-width="1.3"/>' + K.p("M0-18L12 0 0 17-12 0z", a) + K.p("M0-18L12 0H-12z", b) + K.p("M-4 32l4 3 4-3v6l-4-3-4 3zM-4 48l4 3 4-3v6l-4-3-4 3z", a) + "</g>"; };
        return pipa(158, 200, "#f05a28", "#ffd23f", 18) + pipa(222, 196, "#0a8f8a", "#fff3d6", -14) + pipa(388, 150, "#7b3f9e", "#f2a6c8", 26);
      },
      function (K, N) {   // la rama de ipê amarillo y sus flores en la arena
        var r = K.azar(515), o = K.p("M438 132q-48 6-86 34 34-16 88-22z", N ? "#3a2f28" : "#6b4a33") + K.p("M392 146q-22 18-28 34l3 1q10-18 30-30z", N ? "#3a2f28" : "#6b4a33"), am = N ? ["#c9a227", "#a8861c"] : ["#ffc91f", "#f2a900"];
        for (var i = 0; i < 26; i++) { var x = 352 + r() * 84, y = 128 + r() * 46 + (430 - x) * 0.12; o += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (r() * 360).toFixed(0) + ')">' + K.rueda(4.6, 5, function (a, u, v) { return K.C(u.toFixed(1), v.toFixed(1), 4.2, am[i % 2]); }) + K.C(0, 0, 2, N ? "#7a4a12" : "#c4661f") + "</g>"; }
        for (i = 0; i < 15; i++) o += K.C((150 + r() * 270).toFixed(0), (298 + r() * 14).toFixed(0), 2.4, am[i % 2]);
        return o;
      },
      function (K, N) {   // fuegos artificiales de fin de año
        var f = function (x, y, R, c, n) { return '<g transform="translate(' + x + " " + y + ')" stroke="' + c + '" stroke-width="2" stroke-linecap="round" opacity="' + (N ? 0.95 : 0.85) + '">' + K.rueda(1, n, function (a, u, v) { return '<path d="M' + (u * R * 0.35).toFixed(1) + " " + (v * R * 0.35).toFixed(1) + "L" + (u * R).toFixed(1) + " " + (v * R).toFixed(1) + '"/>' + K.C((u * R * 1.22).toFixed(1), (v * R * 1.22).toFixed(1), 1.7, c, 'stroke="none"'); }) + "</g>"; };
        return f(150, 204, 21, N ? "#ffd23f" : "#f05a28", 14) + f(214, 194, 15, N ? "#ff8a5c" : "#0a8f8a", 11) + f(386, 158, 23, N ? "#8fe3d6" : "#c23a78", 13) + f(250, 222, 10, N ? "#f2a6c8" : "#7b3f9e", 9);
      }
    ],
    hero: function (K, N) {
      var R = K.R,
        p = K.p,
        C = K.C,
        sky = K.sky,
        rnd = K.azar(3477),
        c = function (d, n) {
          return N ? n : d;
        },
        luz = "#ffd37a",
        i,
        o = "";
      var stars = function () {
          return N ? K.estrellas(rnd) : "";
        },
        vent = function (day) {
          return N ? (rnd() > 0.35 ? luz : "#22344d") : day;
        };
      o +=
        sky(
          N
            ? [
                [0, "#06182a"],
                [0.55, "#0d3550"],
                [1, "#26567a"]
              ]
            : [
                [0, "#8fdbe9"],
                [0.45, "#cdeff0"],
                [0.72, "#fdf1dc"],
                [1, "#ffd9a8"]
              ]
        ) + stars();
      o += N ? C(330, 120, 15, "#f7f3df") : C(306, 212, 24, "#ffc53a") + C(306, 212, 38, "#ffc53a", 'opacity=".28"');
      o += p("M0 262V232c22-8 34-26 56-26 20 0 28 20 48 22 26 2 34-14 58-12 20 2 30 18 54 22l220 4v20z", c("#7fb7b4", "#123a50"), 'opacity=".75"');
      o +=
        p("M196 268c6-10 14-20 28-20 14 0 20-6 28-6s10 4 18 8c4-40 22-70 44-70 24 0 36 34 44 60 14 4 30 8 40 28z", c("#1f7f6b", "#0d3a3c")) +
        p("M270 250c4-40 22-70 44-70 8 0 14 4 20 10-22 8-30 40-32 78h-36z", c("#2f9a7c", "#134a49"), 'opacity=".75"');
      o +=
        p("M236 241Q276 214 312 180", "none", 'stroke="' + c("#0b4a52", "#9ec3c8") + '" stroke-width="1.200"') +
        R(268, 214, 10, 7, c("#ee5a33", luz), 'rx="2"');
      o +=
        R(0, 264, 430, 34, c("#0a8088", "#0a3f52")) +
        p("M0 264h430v9q-20 5-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-30 0z", c("#1fb5b0", "#0f5568"), 'opacity=".7"');
      for (i = 0; i < 9; i++) o += R(rnd() * 400, 268 + rnd() * 24, 18 + rnd() * 30, 1.8, "#fff", 'opacity="' + c(0.55, 0.2) + '" rx="1"');
      o +=
        '<g transform="translate(150 272)">' +
        p("M-13 0h26l-5 6H-9z", c("#fffaf0", "#9fb4bb")) +
        p("M0-26V-2H-11z", c("#ffc53a", "#b99845")) +
        p("M2-22V-2H10z", c("#fffaf0", "#9fb4bb")) +
        "</g>";
      o +=
        p("M0 294q60-8 120 0t120 0 120 0 70 0v30H0z", c("#fffaf0", "#3f6673"), 'opacity=".9"') +
        p("M0 298q60-8 120 0t120 0 120 0 70 0v44H0z", c("#f6dfb2", "#4a5a5e"));
      var som = function (x, y, a, s) {
        return (
          '<g transform="translate(' +
          x +
          " " +
          y +
          ") scale(" +
          (s || 1) +
          ')">' +
          R(-1, 0, 2, 24, c("#8b6b45", "#2c3f46")) +
          p("M-22 3C-18-14 18-14 22 3z", a) +
          p("M-8 3C-7-8-3-11 0-11S7-8 8 3z", "#fffaf0", 'opacity="' + c(1, 0.6) + '"') +
          C(0, -11, 1.8, a) +
          "</g>"
        );
      };
      o +=
        som(206, 292, c("#ee5a33", "#a3452f")) +
        som(262, 298, c("#0a8088", "#1c6d78"), 1.1) +
        som(326, 293, c("#ffc53a", "#b08a3a")) +
        som(386, 299, c("#1a8a4f", "#22643f"), 1.1);
      var palma = function (x, y, h, k) {
        var q = p(
            "M" + x + " " + y + "q" + k * 8 + " " + -h / 2 + " " + k * 20 + " " + -h,
            "none",
            'stroke="' + c("#8a6a45", "#22343a") + '" stroke-width="6" stroke-linecap="round"'
          ),
          tx = x + k * 20,
          ty = y - h;
        [-168, -140, -108, -72, -40, -12, 20, 160].forEach(function (a) {
          var r = (a * Math.PI) / 180,
            l = 46,
            ex = Math.cos(r) * l,
            ey = Math.sin(r) * l * 0.72 + 16;
          q += p(
            "M" +
              tx +
              " " +
              ty +
              "Q" +
              (tx + Math.cos(r) * l * 0.6) +
              " " +
              (ty + Math.sin(r) * l * 0.9 - 6) +
              " " +
              (tx + ex) +
              " " +
              (ty + ey) +
              "Q" +
              (tx + Math.cos(r) * l * 0.5) +
              " " +
              (ty + Math.sin(r) * l * 0.5 + 4) +
              " " +
              tx +
              " " +
              ty,
            c("#1a8a4f", "#0f4a35")
          );
        });
        return q + C(tx - 3, ty + 5, 4, c("#6b4a2c", "#1c2a2c")) + C(tx + 5, ty + 5, 4, c("#7d5936", "#1c2a2c"));
      };
      o += palma(24, 326, 120, 1) + palma(70, 330, 84, 0.7);
      /* el calçadão */
      o += R(0, 318, 430, 24, c("#fbf7ee", "#cfd8d4"));
      for (var r = 0; r < 2; r++) {
        var a = "M0 " + (324 + r * 10);
        for (i = 0; i <= 43; i++) a += "L" + i * 10 + " " + (324 + r * 10 + Math.sin(((i * 10) / 60) * 6.283) * 3.5).toFixed(1);
        for (i = 43; i >= 0; i--) a += "L" + i * 10 + " " + (329.5 + r * 10 + Math.sin(((i * 10) / 60) * 6.283) * 3.5).toFixed(1);
        o += p(a + "z", c("#1b1f22", "#13232b"));
      }
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : k === "jefe" ? 84 : 66,
        h = s / 2,
        o = "",
        ci,
        isz = s * 0.42,
        P = K.rueda,
        i;
      var c1 = st === "ya" ? "#0a8088" : st === "ac" || k === "jefe" ? "#ee5a33" : "#8cc9cc",
        n = 16;
      o = '<circle r="' + h + '" cy="4" cx="3" fill="#06323a" opacity=".28"/>';
      for (i = 0; i < n; i++) {
        var a = (i / n) * 2 * Math.PI,
          b = ((i + 1) / n) * 2 * Math.PI,
          m = (a + b) / 2;
        o +=
          '<path d="M0 0L' +
          Math.cos(a) * h +
          " " +
          Math.sin(a) * h +
          "Q" +
          Math.cos(m) * (h * 0.96) +
          " " +
          Math.sin(m) * (h * 0.96) +
          " " +
          Math.cos(b) * h +
          " " +
          Math.sin(b) * h +
          'z" fill="' +
          (i % 2 ? c1 : "#fffaf0") +
          '"/>';
      }
      o += '<circle r="' + h * 0.6 + '" fill="' + (st === "ac" ? "#ffc53a" : st === "ya" ? "#0a8088" : "#fffaf0") + '"/>';
      ci = st === "ya" ? "#fff" : st === "ac" ? "#3a2600" : k === "jefe" ? "#a3340f" : "#075a61";
      isz = s * 0.4;
      return { s: s, svg: o, color: ci, ico: isz, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at,
        st = V.trazo,
        J = V.linea,
        len = V.len,
        hw = V.hw,
        o = "",
        i,
        s;
      o += st(N ? "#8d9a99" : "#d9c8a6", hw * 2 + 5) + st(N ? "#cfd8d4" : "#fbf7ee", hw * 2);
      var A = [],
        B = [],
        w = function (s, f) {
          return Math.sin((s / 62) * 2 * Math.PI + f) * 8;
        };
      for (var r = 0; r < 2; r++) {
        A = [];
        B = [];
        for (s = 0; s <= len; s += 3) {
          A.push(at(s, (r ? 9 : -9) - 5 + w(s, 0)));
          B.push(at(s, (r ? 9 : -9) + 4.5 + w(s, 0)));
        }
        o += '<path d="M' + J(A) + "L" + J(B.reverse()) + 'z" fill="' + (N ? "#13232b" : "#1b1f22") + '"/>';
      }
      o += st(N ? "#8d9a99" : "#d8cdb6", 1.5, 'opacity="0"');
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
