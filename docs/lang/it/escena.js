/*
 * El mundo de la app en este idioma (docs/js/camino.js lo usa):
 * Italiano: la Costiera Amalfitana.  Arriba, Positano sobre el mar y la rama de
 * limones; el camino es una escalera con azulejos, y cada paso, un plato de
 * mayólica.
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
    borde: "M0 0H430V322q-90 22-215 12T0 328z",
    desde: 0.66,
    franja: 196,
    vista: [226, 172, 150],
    /* Lo que suma cada etapa: 1 primavera (el paisaje solo), 2 verano, 3 otoño, 4 la festa */
    etapas: [
      null,
      function (K, N) {   // más velas en la bahía y gaviotas
        var b = function (x, y, s, v) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + K.p("M-15 2H17L12 10H-10z", N ? "#a44a2c" : "#c4461f") + K.p("M1-30V0H-14z", N ? "#c9d3e6" : "#fffdf9") + K.p("M4-24V0H15z", v) + "</g>"; };
        return b(150, 259, 0.55, "#1d4f9c") + b(30, 262, 0.5, "#c4461f") + b(118, 296, 0.95, "#1f7f45") + K.pajaro(96, 192, 0.9, N ? "#8fa3c4" : "#fff") + K.pajaro(124, 184, 0.7, N ? "#8fa3c4" : "#fff") + K.pajaro(152, 196, 0.6, N ? "#8fa3c4" : "#fff");
      },
      function (K, N) {   // los estorninos de octubre y las barcas con farol
        for (var r = K.azar(77), o = "", i = 0; i < 70; i++) { var t = i / 70 * 6.28, d = 12 + r() * 30; o += K.C((150 + Math.cos(t) * d * 2.1 + Math.sin(t * 2) * 16).toFixed(1), (196 + Math.sin(t) * d * 0.5).toFixed(1), (0.9 + r() * 0.8).toFixed(1), N ? "#8fa3c4" : "#3b4a63", 'opacity=".8"'); }
        [[38, 290], [130, 276], [168, 308]].forEach(function (q) { o += '<g transform="translate(' + q.join(" ") + ')">' + K.p("M-13 0H14L9 8H-8z", N ? "#7d3b24" : "#8a4a2b") + K.R(-1, -13, 1.6, 13, "#4a3423") + K.C(0, -14, 3, "#ffd37a") + K.C(0, -14, 8, "#ffd37a", 'opacity="' + (N ? 0.35 : 0.22) + '"') + "</g>"; });
        return o;
      },
      function (K, N) {   // la festa: las luces de una orilla a la otra
        var col = ["#f7c600", "#fff3d0", "#ef6a4a", "#8fd0a5"], f = function (i) { var c = col[i % 4]; return K.C(0, 5, 3.4, c, N ? "" : 'stroke="#a8743a" stroke-width=".7"') + (N ? K.C(0, 5, 8, c, 'opacity=".28"') : ""); };
        return K.cuerda([-6, 178], [288, 184], 18, 15, N ? "#93a5c6" : "#6b5a48", f) + K.cuerda([-6, 204], [250, 218], 15, 13, N ? "#93a5c6" : "#6b5a48", f);
      }
    ],
    hero: function (K, N) {
      var R = K.R,
        p = K.p,
        C = K.C,
        sky = K.sky,
        rnd = K.azar(3260),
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
                [0, "#0b1a35"],
                [0.6, "#1d3560"],
                [1, "#3d4a78"]
              ]
            : [
                [0, "#9fcdec"],
                [0.38, "#e4e3df"],
                [0.68, "#fbd3b4"],
                [1, "#f8b98f"]
              ]
        ) + stars();
      o += N ? C(92, 196, 15, "#fdf1cf") : C(92, 226, 20, "#fff3d0") + C(92, 226, 34, "#fff3d0", 'opacity=".35"');
      o += p("M0 243l22-13 26 5 18-14 30 9 26-7 34 14 30 6v20H0z", c("#8fb0cf", "#25406d"), 'opacity=".8"');
      o += R(0, 246, 430, 96, c("#2f7fc4", "#12305c")) + R(0, 246, 430, 30, c("#4d97d3", "#193c6e"), 'opacity=".6"');
      for (i = 0; i < 13; i++)
        o += R(20 + rnd() * 190, 252 + i * 6, 14 + rnd() * 34, 1.8, c("#fff", i < 6 ? luz : "#7fa0d0"), 'opacity="' + c(0.5, 0.4) + '" rx="1"');
      o +=
        '<g transform="translate(66 268)">' +
        p("M-15 2H17L12 10H-10z", c("#c4461f", "#a44a2c")) +
        p("M1-30V0H-14z", c("#fffdf9", "#c9d3e6")) +
        p("M4-24V0H15z", c("#f7c600", "#c8a63a")) +
        R(1, -31, 2, 33, c("#6b4a2c", "#3a3040")) +
        "</g>";
      o +=
        p("M430 118C392 128 372 142 348 164 318 178 300 200 276 222 250 238 236 262 206 290L190 342H430z", c("#7d9a5a", "#22402f")) +
        p("M430 160C400 168 380 178 352 200 320 214 306 232 282 252 262 268 246 284 226 312L216 342H430z", c("#5f8646", "#1a3427"));
      var cs = c(
        ["#fbe3c0", "#f3b48a", "#fffaf0", "#f6cf7a", "#ee9a80", "#fbeedd", "#e9b9b0"],
        ["#5b5a6e", "#6d5560", "#6c7288", "#6a5f55", "#74535a", "#5d6580", "#5e5268"]
      );
      var casa = function (x, y, w, h, k) {
        var f = cs[k % 7],
          q = R(x, y, w, h, f) + R(x, y, w * 0.22, h, c("#000", "#000"), 'opacity=".08"');
        q +=
          k % 3 === 0
            ? p("M" + (x - 2) + " " + y + "l" + (w / 2 + 2) + "-9 " + (w / 2 + 2) + " 9z", c("#c4461f", "#7c3a2a"))
            : k % 3 === 1
              ? R(x - 1.5, y - 3, w + 3, 4, c("#d9825c", "#6e4038"))
              : p("M" + x + " " + y + "q" + w / 2 + "-13 " + w + " 0z", f);
        for (var a = 0; a < Math.floor(w / 11); a++)
          for (var b = 0; b < Math.floor(h / 14); b++) {
            var wx = x + 5 + a * 11,
              wy = y + 5 + b * 14;
            q += p("M" + wx + " " + (wy + 8) + "v-5a2.500 2.500 0 0 1 5 0v5z", vent(["#1d4f9c", "#1f7f45", "#6b4a2c"][k % 3]));
          }
        return q;
      };
      var filas = [
          [352, 176, [24, 20, 26]],
          [318, 198, [26, 22, 28, 30]],
          [300, 220, [24, 30, 24, 34]],
          [268, 242, [30, 26, 32, 24, 40]],
          [246, 266, [28, 34, 26, 36, 30, 34]],
          [226, 292, [34, 28, 38, 30, 36, 40]]
        ],
        k = 2;
      filas.forEach(function (f, r) {
        var x = f[0];
        f[2].forEach(function (w) {
          var h = 21 + Math.floor(rnd() * 3) * 5 + r * 2;
          o += casa(x, f[1] - h + 22 + ((rnd() * 6) | 0), w, h + 12, k++);
          x += w + 1 + rnd() * 3;
        });
      });
      /* la cúpula de mayólica */
      o +=
        R(322, 232, 44, 42, c("#fff6e2", "#7b8099")) +
        R(318, 229, 52, 5, c("#e9c98e", "#5d6078")) +
        p("M324 229c0-26 12-36 20-36s20 10 20 36z", c("#1f7f45", "#2c6d52"));
      for (i = 0; i < 4; i++)
        o += p(
          "M" + (327.5 + i * 3) + " " + (222 - i * 7) + "Q344 " + (226 - i * 7) + " " + (360.5 - i * 3) + " " + (222 - i * 7),
          "none",
          'stroke="' + c("#f7c600", "#d1ab46") + '" stroke-width="2.600" stroke-dasharray="4 3"'
        );
      o +=
        R(341, 183, 6, 11, c("#fff6e2", "#7b8099")) +
        p("M340 184q4-9 8 0z", c("#1f7f45", "#2c6d52")) +
        R(343.3, 168, 1.5, 10, c("#8a6700", "#d1ab46")) +
        R(341, 171, 6, 1.5, c("#8a6700", "#d1ab46")) +
        p("M337 274v-16a7 7 0 0 1 14 0v16z", c("#6b4a2c", luz));
      /* la rama de limones */
      var hoja = function (x, y, r, s) {
          return (
            '<g transform="translate(' +
            x +
            " " +
            y +
            ") rotate(" +
            r +
            ") scale(" +
            (s || 1) +
            ')">' +
            p("M0 0C8-11 24-13 36 0 24 11 8 10 0 0z", c("#1f7f45", "#1d5a3b")) +
            p("M2 0H32", "none", 'stroke="' + c("#62b482", "#2f7a55") + '" stroke-width="1.300"') +
            "</g>"
          );
        },
        lim = function (x, y, r) {
          return (
            '<g transform="translate(' +
            x +
            " " +
            y +
            ") rotate(" +
            r +
            ')">' +
            p("M0-21c4 0 5 3 9 5 9 5 11 21 2 29-4 4-6 3-8 8-1 3-5 3-6 0-2-5-4-4-8-8-9-8-7-24 2-29 4-2 5-5 9-5z", c("#f7c600", "#d9b23a")) +
            p("M-7-9c-4 5-4 12-1 17", "none", 'stroke="#fff" stroke-opacity="' + c(0.75, 0.3) + '" stroke-width="2.600" stroke-linecap="round"') +
            "</g>"
          );
        };
      o +=
        '<g transform="translate(0 42)">' +
        p("M438 28C404 30 384 44 360 40", "none", 'stroke="' + c("#6b4a2c", "#3f3338") + '" stroke-width="4"') +
        hoja(412, 32, -155) +
        hoja(396, 38, 150, 0.9) +
        hoja(384, 42, 60, 0.9) +
        hoja(366, 40, 170, 0.9) +
        hoja(418, 30, 70) +
        lim(404, 64, 8) +
        lim(374, 66, -12) +
        hoja(428, 30, 120, 0.8) +
        "</g>";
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
      var on = st === "ya";
      o =
        '<circle r="' +
        (h + 1.5) +
        '" cy="3.500" fill="#0a2a55" opacity=".25"/><circle r="' +
        h +
        '" fill="' +
        (st === "ac" ? "#fffaf0" : on ? "#1d4f9c" : "var(--smalto,#fffaf0)") +
        '" stroke="#1d4f9c" stroke-width="3"/>' +
        P(h - 7, st === "ac" ? 16 : 12, function (a, x, y, i) {
          return i % 2
            ? '<circle cx="' + x + '" cy="' + y + '" r="' + (st === "ac" ? 3.4 : 2.2) + '" fill="#f7c600"/>'
            : '<ellipse cx="' +
                x +
                '" cy="' +
                y +
                '" rx="' +
                (st === "ac" ? 5.5 : 3.6) +
                '" ry="2" transform="rotate(' +
                (a * 57.3 + 90) +
                " " +
                x +
                " " +
                y +
                ')" fill="' +
                (on ? "#cfe0f5" : st === "ac" ? "#1f7f45" : "#7fa0cf") +
                '"/>';
        }) +
        '<circle r="' +
        (h - 14) +
        '" fill="' +
        (st === "ac" ? "#f7c600" : on ? "#1d4f9c" : "#fffaf0") +
        '" stroke="' +
        (on ? "#cfe0f5" : "#1d4f9c") +
        '" stroke-width="1.500"/>';
      ci = on ? "#fff" : st === "ac" ? "#172437" : "#1d4f9c";
      isz = st === "ac" ? 38 : s * 0.38;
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
      o += st(N ? "#4a4338" : "#d9c4a0", hw * 2 + 6) + st(N ? "#6b604f" : "#f6ead6", hw * 2);
      var k;
      for (s = 0, k = 0; s < len; s += 17, k++) {
        o += '<path d="M' + J([at(s, -hw), at(s, hw), at(s + 6.5, hw), at(s + 6.5, -hw)]) + 'z" fill="' + (N ? "#234f94" : "#1d4f9c") + '"/>';
        for (var u = -15; u <= 15; u += 7.5) {
          var q = at(s + 3.25, u);
          o += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.900" fill="' + ((k + Math.round(u / 7.5)) % 2 ? "#f7c600" : "#fffaf0") + '"/>';
        }
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
