/*
 * El mundo de la app en este idioma (docs/js/camino.js lo usa):
 * Alemán: Baviera y Múnich.  Arriba, la Frauenkirche, los Alpes y el Maibaum; el
 * camino es la cinta celeste y blanca del Maibaum, cada paso un rombo, y el que
 * toca, un corazón de Lebkuchen.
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
    desde: 0.5,
    franja: 200,
    vista: [140, 150, 170],
    /* Lo que suma cada etapa: 1 primavera (el paisaje solo), 2 verano, 3 otoño, 4 Adviento */
    etapas: [
      null,
      function (K, N) {   // un globo y las cigüeñas
        var g = '<g transform="translate(62 200) scale(.9)">' + K.C(0, 0, 24, N ? "#8c2f2a" : "#d8392f") + K.p("M-9-22Q-17 0-8 23H8Q17 0 9-22Q0-26-9-22z", N ? "#c4a24a" : "#f7c948") + K.p("M-3-24Q-7 0-3 24H3Q7 0 3-24z", N ? "#8c2f2a" : "#d8392f") + K.p("M-15 18L-5 34H5L15 18Q0 28-15 18z", N ? "#6f2622" : "#b32c24") + K.R(-5, 37, 10, 8, "#7a5230", 'rx="1.5"') + '<path d="M-5 33V37M5 33V37" stroke="#5a3b22" stroke-width="1"/></g>';
        return g + '<g transform="translate(262 150) scale(.42)" opacity=".92">' + K.C(0, 0, 24, N ? "#2c4f86" : "#2f6db5") + K.p("M-7-23Q-13 0-7 23H7Q13 0 7-23Q0-26-7-23z", N ? "#b8c4d8" : "#fff") + K.R(-5, 34, 10, 8, "#7a5230") + "</g>" + K.pajaro(140, 192, 0.9, N ? "#8fa3c4" : "#fff") + K.pajaro(210, 196, 0.7, N ? "#8fa3c4" : "#fff");
      },
      function (K, N) {   // otoño: copas doradas, barriletes y hojas en el prado
        var r = K.azar(909), o = "", c = N ? ["#8a5a24", "#7a3f22", "#94702c"] : ["#e8922a", "#c9542a", "#f0b93a"], i;
        [[14, 262, 15], [40, 256, 12], [318, 262, 13], [420, 258, 16]].forEach(function (q, k) { o += K.R(q[0] - 1.6, q[1], 3.2, 24, N ? "#33261c" : "#6b4a2e") + K.C(q[0], q[1] - 3, q[2], c[k % 3]) + K.C(q[0] + q[2] * 0.5, q[1] + 4, q[2] * 0.66, c[(k + 2) % 3]); });
        for (i = 0; i < 34; i++) o += K.p("M0-3Q4 0 0 4Q-4 0 0-3z", c[i % 3], 'transform="translate(' + (r() * 430).toFixed(0) + " " + (302 + r() * 24).toFixed(0) + ") rotate(" + (r() * 360).toFixed(0) + ')"');
        return o + '<g transform="translate(84 196) rotate(20)"><path d="M0 16q9 9 0 20t2 24" fill="none" stroke="' + (N ? "#8fa3c4" : "#5b6b80") + '" stroke-width="1.3"/>' + K.p("M0-20L13-3 0 16-13-3z", N ? "#8c2f2a" : "#d8392f") + K.p("M0-20L13-3H-13z", N ? "#c4a24a" : "#f7c948") + "</g>";
      },
      function (K, N) {   // Adviento: nieve en el prado, luces y la estrella
        var r = K.azar(2412), o = K.p("M0 300q110-22 215-8t215-6V342H0z", N ? "#8fa3c4" : "#f4f8fd") + K.p("M0 318q120-16 230-4t200-6V342H0z", N ? "#a9bad6" : "#fff"), i;
        o += K.cuerda([-6, 236], [160, 226], 10, 13, N ? "#93a5c6" : "#4a5a4c", function () { return K.C(0, 3, 2.7, "#ffd37a", N ? "" : 'stroke="#b57a1c" stroke-width=".7"') + (N ? K.C(0, 3, 7, "#ffd37a", 'opacity=".3"') : ""); });
        o += '<g transform="translate(230 186)">' + K.rueda(1, 8, function (a, u, v) { var s = 17, w = 4.6; return K.p("M" + (u * s).toFixed(1) + " " + (v * s).toFixed(1) + "L" + (-v * w).toFixed(1) + " " + (u * w).toFixed(1) + "L" + (v * w).toFixed(1) + " " + (-u * w).toFixed(1) + "z", N ? "#ffe39a" : "#f0a92a"); }) + K.C(0, 0, 4.4, N ? "#fff3d0" : "#ffd96b") + (N ? K.C(0, 0, 26, "#ffd37a", 'opacity=".2"') : "") + "</g>";
        for (i = 0; i < 60; i++) o += K.C((r() * 430).toFixed(0), (150 + r() * 184).toFixed(0), (1 + r() * 1.4).toFixed(1), "#fff", 'opacity="' + (0.6 + r() * 0.4).toFixed(2) + '"');
        return o;
      }
    ],
    hero: function (K, N) {
      var R = K.R,
        p = K.p,
        C = K.C,
        sky = K.sky,
        rnd = K.azar(3105),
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
                [0, "#0b1830"],
                [0.6, "#1a3156"],
                [1, "#3a527e"]
              ]
            : [
                [0, "#7fbdec"],
                [0.5, "#c4e0f5"],
                [0.8, "#eef6fc"],
                [1, "#fff"]
              ]
        ) + stars();
      if (N) o += C(330, 112, 15, "#f7f3df");
      else
        [
          [300, 100, 1],
          [70, 196, 0.7],
          [392, 164, 0.62]
        ].forEach(function (n) {
          o +=
            '<g transform="translate(' +
            n[0] +
            " " +
            n[1] +
            ") scale(" +
            n[2] +
            ')" fill="#fff" opacity=".95"><ellipse cx="0" cy="10" rx="44" ry="11"/><circle cx="-14" cy="2" r="14"/><circle cx="8" cy="-5" r="18"/><circle cx="26" cy="5" r="11"/></g>';
        });
      o += p("M0 276V232l24-18 20 12 34-40 26 26 18-12 34-30 30 32 22-14 30 24 30-38 38 34 26-20 34 26 34-22 30 24v60z", c("#7ea9cf", "#2b4a77"));
      [
        [78, 186, 17],
        [156, 170, 20],
        [268, 186, 17],
        [332, 200, 12],
        [396, 202, 12]
      ].forEach(function (v) {
        var x = v[0],
          y = v[1],
          s = v[2];
        o += p("M" + x + " " + y + "l" + s + " " + s * 0.95 + "-6-1-5 6-6-7-5 6-6-5-5 3-" + (s - 12 > 0 ? s - 9 : 4) + "-1z", c("#fff", "#c4d6ec"));
      });
      o +=
        p("M0 282v-24q50-22 104-10t110-4 108 2 108-6v42z", c("#5f9a5a", "#1e4434")) +
        p("M0 298v-18q70-18 150-6t150-4 130 2v26z", c("#7db56b", "#28563f"));
      for (i = 0; i < 20; i++) {
        var x = 4 + i * 23 + rnd() * 8;
        if (x > 120 && x < 322) continue;
        var y = 268 + rnd() * 10,
          h = 16 + rnd() * 10;
        o += p("M" + x + " " + (y - h) + "l7 " + h + "h-14z", c("#2c6b38", "#173a2c"));
      }
      /* la Frauenkirche */
      var lad = c("#b5583f", "#5c3b42"),
        ld2 = c("#97442f", "#48303a"),
        cu = c("#5fa58f", "#3f7a72");
      o += p("M172 246l14-20h76l14 20z", c("#a8452f", "#4d3038")) + R(176, 246, 96, 50, lad) + R(176, 246, 96, 4, ld2);
      for (i = 0; i < 6; i++) o += p("M" + (184 + i * 15) + " 286v-22a3.500 3.500 0 0 1 7 0v22z", N ? luz : "#5b2b22");
      [150, 266].forEach(function (x) {
        o += R(x, 196, 30, 100, lad) + R(x, 196, 8, 100, ld2) + R(x - 2, 212, 34, 3, ld2) + R(x - 2, 240, 34, 3, ld2) + R(x - 2, 268, 34, 3, ld2);
        [218, 246, 274].forEach(function (y) {
          o += p("M" + (x + 9) + " " + (y + 16) + "v-9a3 3 0 0 1 6 0v9zM" + (x + 18) + " " + (y + 16) + "v-9a3 3 0 0 1 6 0v9z", N ? luz : "#5b2b22");
        });
        o +=
          C(x + 15, 204, 5, c("#fffaf0", luz)) +
          p("M" + (x + 15) + " 204v-3.500M" + (x + 15) + " 204h2.500", "none", 'stroke="#48280f" stroke-width="1.200"') +
          p("M" + (x + 2) + " 196C" + (x - 5) + " 186 " + (x + 3) + " 172 " + (x + 15) + " 172S" + (x + 35) + " 186 " + (x + 28) + " 196z", cu) +
          p("M" + (x + 11) + " 173c-3-6 0-9 4-12 4 3 7 6 4 12z", cu) +
          R(x + 14.3, 152, 1.6, 10, c("#e9a91d", luz)) +
          C(x + 15, 152, 2.2, c("#e9a91d", luz)) +
          p("M" + (x + 6) + " 190c0-8 3-12 6-14", "none", 'stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"');
      });
      /* casas del pueblo */
      [
        [14, 270, 38, "#fffaf0", "#9c5a34"],
        [56, 276, 34, "#f6d998", "#8a4a2c"],
        [92, 272, 40, "#fffaf0", "#7d4526"],
        [306, 274, 36, "#f1c7a0", "#8a4a2c"]
      ].forEach(function (h, j) {
        var x = h[0],
          y = h[1],
          w = h[2];
        o +=
          R(x, y, w, 30, c(h[3], "#4b5870")) +
          p("M" + (x - 6) + " " + (y + 2) + "L" + (x + w / 2) + " " + (y - 17) + " " + (x + w + 6) + " " + (y + 2) + "z", c(h[4], "#33303f"));
        for (var a = 0; a < Math.floor(w / 12); a++) {
          o += R(x + 5 + a * 12, y + 8, 6, 7, vent("#2f6d9e")) + R(x + 3 + a * 12, y + 16, 10, 2.5, c("#c42b2b", "#7a3440"));
        }
      });
      /* el Maibaum */
      o += '<g transform="translate(384 0)">' + R(-4, 132, 8, 176, "#fff");
      for (i = 0; i < 14; i++) o += p("M-4 " + (140 + i * 12) + "l8-6v6l-8 6z", "#1b6fb3");
      o +=
        '<ellipse cx="0" cy="166" rx="21" ry="7" fill="none" stroke="' +
        c("#2c6b38", "#2a5a3a") +
        '" stroke-width="6"/>' +
        p("M-20 168l-4 14M20 168l4 14M0 173v14", "none", 'stroke="#1b6fb3" stroke-width="3"') +
        p("M0 132l-5-10 5-8 5 8z", c("#e9a91d", luz));
      [
        [-1, 196, "#c42b2b"],
        [1, 196, "#e9a91d"],
        [-1, 222, "#2c6b38"],
        [1, 222, "#1b6fb3"],
        [-1, 248, "#e9a91d"],
        [1, 248, "#c42b2b"]
      ].forEach(function (b) {
        o +=
          R(b[0] > 0 ? 4 : -28, b[1], 24, 3, c("#6e4224", "#4a3428")) +
          p("M" + (b[0] * 16 - 8) + " " + (b[1] - 15) + "h16v9q0 5-8 7-8-2-8-7z", b[2], 'stroke="#fff" stroke-width="1.200"');
      });
      o += "</g>";
      o += p("M0 342V304q60-12 130-4t150-2 150 0v44z", c("#93c47c", "#2f6246"));
      for (i = 0; i < 16; i++) o += C(10 + rnd() * 410, 310 + rnd() * 20, 1.7, ["#fff", "#e9a91d", "#e05a5a"][i % 3], 'opacity="' + c(1, 0.5) + '"');
      /* las guirnaldas de rombos */
      o += "<g>" + p("M-6 176Q30 190 62 172", "none", 'stroke="none"') + "</g>";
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
      if (st === "ac") {
        o =
          '<g transform="scale(1.080)"><path id="hz" d="M0 42C-34 20-50 2-46-18-42-38-14-42 0-22 14-42 42-38 46-18 50 2 34 20 0 42z" transform="translate(0 4)" fill="#2a1406" opacity=".3"/><path d="M0 42C-34 20-50 2-46-18-42-38-14-42 0-22 14-42 42-38 46-18 50 2 34 20 0 42z" fill="#8a5326"/><path d="M0 35C-28 17-43 2-40-16-36-32-13-35 0-15 13-35 36-32 40-16 43 2 28 17 0 35z" fill="none" stroke="#fff" stroke-width="3.500" stroke-dasharray=".1 6" stroke-linecap="round"/><g fill="#e05a5a"><circle cx="-29" cy="-14" r="4"/><circle cx="29" cy="-14" r="4"/></g><g fill="#fff"><circle cx="-29" cy="-14" r="1.500"/><circle cx="29" cy="-14" r="1.500"/></g></g>';
        ci = "#fff";
        isz = 34;
      } else {
        var w = h * 1.18,
          v = h * 1.04,
          rr = function (e, f, x) {
            return (
              '<path d="M0 ' +
              (-v + e) +
              "L" +
              (w - e * 1.1) +
              " 0 0 " +
              (v - e) +
              " " +
              (-w + e * 1.1) +
              ' 0z" stroke-linejoin="round" ' +
              x +
              ' fill="' +
              f +
              '"/>'
            );
          };
        o =
          '<g transform="translate(0 4)" opacity=".25">' +
          rr(0, "#0b2744", 'stroke="#0b2744" stroke-width="7"') +
          "</g>" +
          rr(
            0,
            st === "ya" ? "#1b6fb3" : k === "jefe" ? "#e9a91d" : "#fff",
            'stroke="' + (k === "jefe" ? "#8c6000" : "#1b6fb3") + '" stroke-width="7"'
          ) +
          rr(5, "none", 'stroke="' + (st === "ya" ? "#bfdcf3" : k === "jefe" ? "#fff2cf" : "#bfdcf3") + '" stroke-width="2"');
        ci = st === "ya" ? "#fff" : k === "jefe" ? "#48280f" : "#1b6fb3";
        isz = s * 0.4;
      }
      return { s: s, svg: o, color: ci, ico: isz, dy: st === "ac" ? 2 : 0 };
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
      o += st(N ? "#0d3a63" : "#134e80", hw * 2 - 2) + st(N ? "#d8e8f6" : "#fff", hw * 2 - 7);
      for (s = -20; s < len; s += 30) {
        var a = [],
          b = [];
        for (var u = -15.5; u <= 15.5; u += 3.1) {
          a.push(at(s + (u + 15.5) * 0.8, u));
          b.push(at(s + (u + 15.5) * 0.8 + 15, u));
        }
        o += '<path d="M' + J(a) + "L" + J(b.reverse()) + 'z" fill="' + (N ? "#3a86c4" : "#4fa0de") + '"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
