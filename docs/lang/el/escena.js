/*
 * El mundo de la app en este idioma (docs/js/camino.js lo usa):
 * Griego: las islas.  Arriba, las casas de cal, las cúpulas y la buganvilla; el
 * camino es el empedrado encalado, y cada paso, una puerta azul.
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
    desde: 0.7,
    franja: 206,
    vista: [226, 178, 150],
    /* Lo que suma cada etapa: 1 primavera (el paisaje solo), 2 verano, 3 otoño, 4 el barquito de Navidad */
    etapas: [
      null,
      function (K, N) {   // el ferry de la mañana y las golondrinas
        var v = N ? "#ffd37a" : "#7fb2dc", o = '<g transform="translate(146 258)">' + K.p("M-44 0H48L40 13H-38z", N ? "#24416e" : "#1a5fb0") + K.R(-36, -11, 72, 11, N ? "#a9b6cf" : "#fff") + K.R(-26, -20, 52, 9, N ? "#8f9fbe" : "#eef4fa") + K.R(4, -31, 11, 11, N ? "#8c3b2c" : "#d8492f") + K.R(4, -28, 11, 3, "#fff");
        for (var i = 0; i < 9; i++) o += K.R(-32 + i * 7.5, -8, 4, 4, v);
        o += "</g>" + K.p("M84 273q24-6 48 0t56 0v4q-28 5-56 0t-48 0z", "#fff", 'opacity="' + (N ? 0.25 : 0.7) + '"');
        return o + K.pajaro(140, 188, 0.9, N ? "#8fa3c4" : "#24344d") + K.pajaro(166, 200, 0.7, N ? "#8fa3c4" : "#24344d") + K.pajaro(186, 184, 0.6, N ? "#8fa3c4" : "#24344d");
      },
      function (K, N) {   // otoño: la rama de olivo y los faroles de pesca
        var o = K.p("M-6 150q58 2 104 34-50-22-104-26z", N ? "#3f3a2c" : "#7a6a45"), h = N ? ["#4a5f46", "#5d7358"] : ["#6f8f4e", "#93ad72"];
        for (var i = 0; i < 13; i++) { var x = 4 + i * 7.4, y = 153 + i * i * 0.19; o += '<ellipse rx="9" ry="3" transform="translate(' + x.toFixed(1) + " " + (y + (i % 2 ? 7 : -7)).toFixed(1) + ") rotate(" + (i % 2 ? 58 : -34) + ')" fill="' + h[i % 2] + '"/>'; if (i % 3 === 1) o += '<ellipse cx="' + (x + 3).toFixed(1) + '" cy="' + (y + 13).toFixed(1) + '" rx="3.6" ry="5" fill="' + (N ? "#3a2f4a" : "#4b3a63") + '"/>'; }
        [[134, 270], [40, 306], [196, 300]].forEach(function (q) { o += '<g transform="translate(' + q.join(" ") + ')">' + K.p("M-14 0Q0 5 15-1L10 8H-9z", N ? "#7a8fb5" : "#fff") + K.p("M-12 4H12L10 8H-9z", "#1a5fb0") + K.C(11, -7, 2.8, "#ffd37a") + K.C(11, -7, 8, "#ffd37a", 'opacity="' + (N ? 0.35 : 0.25) + '"') + K.R(10.4, -5, 1.2, 6, "#4a3423") + "</g>"; });
        return o;
      },
      function (K, N) {   // el karavaki: el barquito con luces de la Navidad griega
        var g = ["#ffd37a", "#ff9068", "#fff3d0"], l = function (i) { var c = g[i % 3]; return K.C(0, 0, 2.7, c, N ? "" : 'stroke="#b57a1c" stroke-width=".6"') + (N ? K.C(0, 0, 7, c, 'opacity=".3"') : ""); };
        var o = '<g transform="translate(138 286) scale(1.15)">' + K.p("M-34-4Q0 6 38-7L28 12H-25z", N ? "#2c4f86" : "#1a5fb0") + K.R(-1, -50, 2.4, 46, "#6b4a2e") + K.cuerda([-33, -5], [0, -50], 1, 8, "#6b5a48", l) + K.cuerda([0, -50], [37, -8], 1, 8, "#6b5a48", l) + K.cuerda([-33, -3], [37, -6], 4, 11, "none", l) + K.p("M0-60l2.6 6.4 6.8.4-5.300 4.300 1.800 6.700L0-46l-5.900 3.800 1.800-6.700-5.300-4.300 6.800-.4z", N ? "#ffe39a" : "#f0a92a") + "</g>";
        return o + K.cuerda([-6, 178], [262, 190], 14, 15, N ? "#93a5c6" : "#6b7f99", l);
      }
    ],
    hero: function (K, N) {
      var R = K.R,
        p = K.p,
        C = K.C,
        sky = K.sky,
        rnd = K.azar(3136),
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
                [0, "#0a1c33"],
                [0.6, "#163a63"],
                [1, "#3b6a96"]
              ]
            : [
                [0, "#8fcbea"],
                [0.5, "#c5e6f5"],
                [1, "#eef8fc"]
              ]
        ) + stars();
      o += N ? C(94, 196, 14, "#fdf1cf") : C(96, 190, 20, "#fff6d6") + C(96, 190, 34, "#ffe9a0", 'opacity=".4"');
      o +=
        p("M0 250l30-16 34 4 30-14 40 12 36 4 40 14z", c("#7fa8c8", "#234a72"), 'opacity=".75"') +
        R(0, 248, 430, 94, c("#1f7fc0", "#0f3b68")) +
        R(0, 248, 430, 26, c("#4aa6d8", "#17507f"), 'opacity=".55"');
      for (i = 0; i < 13; i++)
        o += R(rnd() * 230, 254 + i * 6, 14 + rnd() * 34, 1.8, c("#fff", i < 6 ? luz : "#8fb6dc"), 'opacity="' + c(0.6, 0.38) + '" rx="1"');
      o +=
        '<g transform="translate(74 286)">' +
        p("M-20 0Q0 6 22-3L15 9H-13z", c("#fff", "#a9bfd6")) +
        p("M-19 1Q0 7 21-2l-1 3Q0 10-18 4z", c("#c2352b", "#8e3b3c")) +
        R(-1, -28, 2, 30, c("#6b4a2c", "#2b3a4d")) +
        p("M2-26Q18-14 14-3H2z", c("#fbfcfd", "#a9bfd6")) +
        "</g>";
      o +=
        p("M430 172C398 180 366 196 338 214 300 228 262 252 226 288L200 342H430z", c("#b98f6d", "#3a3a4c")) +
        p("M430 172C398 180 366 196 338 214 320 222 300 232 282 246c40 4 90-6 148-4z", c("#cda584", "#46455a"));
      var bl = c("#fff", "#8fa6c2"),
        sb = c("#d6e6f2", "#6b84a3"),
        cb = c("#1560a8", "#2b66a6"),
        casa = function (x, y, w, h) {
          var q = R(x, y, w, h, bl) + R(x, y, w * 0.3, h, sb);
          if (rnd() > 0.4) q += R(x + w * 0.36, y - 3.5, w * 0.64, 4, bl);
          var n = Math.max(1, Math.floor(w / 17));
          for (var a = 0; a < n; a++) {
            var wx = x + w * 0.36 + a * 14;
            if (wx + 7 < x + w) q += R(wx, y + 8, 6.5, 8, vent("#1560a8"), 'rx="1"');
          }
          return q;
        };
      [
        [366, 196, 30, 34],
        [398, 190, 36, 40],
        [330, 214, 32, 34],
        [364, 222, 38, 34],
        [404, 226, 30, 36],
        [296, 236, 34, 32],
        [270, 258, 34, 32],
        [334, 246, 40, 38],
        [378, 254, 30, 36],
        [410, 258, 30, 40],
        [240, 282, 36, 40],
        [280, 284, 34, 44],
        [318, 280, 34, 46],
        [356, 286, 36, 46],
        [396, 292, 40, 50],
        [212, 308, 38, 34],
        [254, 312, 30, 34],
        [290, 320, 44, 26],
        [340, 322, 40, 24]
      ].forEach(function (h) {
        o += casa.apply(null, h);
      });
      var cup = function (x, y, r) {
        return (
          R(x - r - 2, y, 2 * r + 4, r * 1.15, bl) +
          R(x - r - 2, y, (2 * r + 4) * 0.3, r * 1.15, sb) +
          R(x - r * 0.86, y - 5, r * 1.72, 6, bl) +
          p("M" + (x - r * 0.86) + " " + (y - 5) + "a" + r * 0.86 + " " + r * 0.9 + " 0 0 1 " + r * 1.72 + " 0z", cb) +
          p(
            "M" + (x - r * 0.5) + " " + (y - 9) + "q2-" + r * 0.42 + " " + r * 0.34 + "-" + r * 0.5,
            "none",
            'stroke="#fff" stroke-opacity=".5" stroke-width="2.200" stroke-linecap="round"'
          ) +
          R(x - 1, y - 5 - r * 0.9 - 12, 2, 12, c("#fff", "#e8eef6")) +
          R(x - 4, y - 5 - r * 0.9 - 9, 8, 2, c("#fff", "#e8eef6")) +
          p("M" + (x - 4) + " " + (y + r * 1.15) + "v-9a4 4 0 0 1 8 0v9z", N ? luz : cb)
        );
      };
      o += cup(322, 240, 25) + cup(388, 212, 17) + cup(258, 288, 18);
      /* campanario */
      o +=
        R(352, 196, 20, 50, bl) +
        R(352, 196, 6, 50, sb) +
        p("M352 196q10-15 20 0z", bl) +
        p("M357.500 214v-7a4.500 4.500 0 0 1 9 0v7z", c("#8fcbea", "#234a72")) +
        C(362, 210, 2.4, c("#c99a2e", luz)) +
        R(361, 177, 2, 12, bl) +
        R(358, 180, 8, 2, bl);
      /* molino */
      o +=
        '<g transform="translate(416 160)">' +
        p("M-11 34L-8 0H8L11 34z", bl) +
        p("M-10 0L0-13 10 0z", c("#a8845c", "#4f4a55")) +
        '<g stroke="' +
        c("#6b4a2c", "#c3cfde") +
        '" stroke-width="1.300">';
      for (i = 0; i < 8; i++) {
        var a = (i * Math.PI) / 4 + 0.2;
        o += '<path d="M0 2L' + Math.cos(a) * 20 + " " + (2 + Math.sin(a) * 20) + '"/>';
      }
      o += "</g></g>";
      /* la buganvilla */
      var fl = function (x, y, r, k, s) {
        return (
          '<g transform="translate(' +
          x +
          " " +
          y +
          ") rotate(" +
          r +
          ") scale(" +
          s +
          ')" fill="' +
          (k ? c("#b81d6e", "#a2316f") : c("#dd4c97", "#c25490")) +
          '">' +
          [0, 120, 240]
            .map(function (z) {
              return '<path d="M0 0C-9-5-8-16 0-19 8-16 9-5 0 0z" transform="rotate(' + z + ')"/>';
            })
            .join("") +
          '<circle r="2.200" fill="#ffe9a8"/></g>'
        );
      };
      o += p("M436 60C410 62 396 84 372 86M424 62c-6 20-4 34-14 48", "none", 'stroke="' + c("#556f1c", "#3b4d2a") + '" stroke-width="3.500"');
      [
        [398, 96, 20],
        [384, 78, 200],
        [420, 84, 100],
        [412, 104, 300],
        [360, 92, 170]
      ].forEach(function (h) {
        o +=
          '<g transform="translate(' +
          h[0] +
          " " +
          h[1] +
          ") rotate(" +
          h[2] +
          ')">' +
          p("M0 0C6-8 16-8 22 0 16 7 6 7 0 0z", c("#6f8a2c", "#3f5630")) +
          "</g>";
      });
      [
        [428, 64, 10],
        [414, 70, 60],
        [400, 78, 20],
        [386, 84, 90],
        [372, 88, 40],
        [420, 86, 0],
        [408, 94, 70],
        [416, 106, 30],
        [404, 112, 80],
        [392, 96, 10],
        [430, 82, 40],
        [430, 100, 15]
      ].forEach(function (f, j) {
        o += fl(f[0], f[1], f[2], j % 2, 0.82 + rnd() * 0.25);
      });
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
      var w = st === "ac" ? 35 : k === "jefe" ? 33 : 26,
        t = -h,
        bt = h * 0.86,
        ar = function (e) {
          return "M" + (-w + e) + " " + bt + "V" + (t + w) + "A" + (w - e) + " " + (w - e) + " 0 0 1 " + (w - e) + " " + (t + w) + "V" + bt + "z";
        },
        on = st === "ya",
        cf = on ? "#1560a8" : st === "ac" ? "#1560a8" : "#f7fbfe";
      o =
        '<path d="' +
        ar(-6) +
        '" transform="translate(0 4)" fill="#0b2744" opacity=".2"/><path d="' +
        ar(-6) +
        '" fill="#fff" stroke="#c9d9e8" stroke-width="1.500"/><path d="' +
        ar(0) +
        '" fill="' +
        cf +
        '" stroke="#1560a8" stroke-width="2.500"/>' +
        (on || st === "ac" ? '<path d="M0 ' + t + "V" + bt + '" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>' : "") +
        '<rect x="' +
        (-w - 11) +
        '" y="' +
        bt +
        '" width="' +
        (2 * w + 22) +
        '" height="7" rx="2" fill="#fff" stroke="#c9d9e8" stroke-width="1.500"/>';
      if (st === "ac") {
        var fl = function (x, y, r, c) {
          return (
            '<g transform="translate(' +
            x +
            " " +
            y +
            ") rotate(" +
            r +
            ')" fill="' +
            c +
            '"><path d="M0 0C-7-4-6-12 0-14 6-12 7-4 0 0z"/><path d="M0 0C-7-4-6-12 0-14 6-12 7-4 0 0z" transform="rotate(120)"/><path d="M0 0C-7-4-6-12 0-14 6-12 7-4 0 0z" transform="rotate(240)"/><circle r="2" fill="#ffe9a8"/></g>'
          );
        };
        o +=
          '<path d="M-44 34C-52-2-46-40-8-54 14-60 34-50 42-34" fill="none" stroke="#556f1c" stroke-width="3"/>' +
          [
            [-45, 22, 10, 1],
            [-50, 0, 60, 0],
            [-46, -20, 20, 1],
            [-34, -38, 80, 0],
            [-16, -52, 30, 1],
            [4, -56, 70, 0],
            [23, -50, 10, 1],
            [38, -38, 50, 0]
          ]
            .map(function (f) {
              return fl(f[0], f[1], f[2], f[3] ? "#b81d6e" : "#dd4c97");
            })
            .join("");
      }
      ci = on || st === "ac" ? "#fff" : "#1560a8";
      isz = st === "ac" ? 36 : s * 0.38;
      return { s: s, svg: o, color: ci, ico: isz, dy: 2 };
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
      o += st(N ? "#1d3b5c" : "#7fa9cf", hw * 2 + 5);
      var rnd = (function (z) {
        return function () {
          z = (z * 16807) % 2147483647;
          return z / 2147483647;
        };
      })(7);
      for (s = 2; s < len - 8; s += 15) {
        var cu = [-hw + 1],
          n = rnd() > 0.5 ? 3 : 2;
        for (i = 1; i < n; i++) cu.push(-hw + 1 + ((2 * hw - 2) * i) / n + (rnd() - 0.5) * 8);
        cu.push(hw - 1);
        for (i = 0; i < n; i++) {
          var x0 = cu[i] + 1.3,
            x1 = cu[i + 1] - 1.3,
            j = function () {
              return (rnd() - 0.5) * 3;
            };
          o +=
            '<path d="M' +
            J([at(s + j(), x0), at(s + j(), x1), at(s + 12 + j(), x1), at(s + 12 + j(), x0)]) +
            'z" fill="' +
            (N ? ["#7f9bb8", "#8ba6c1", "#7590ae"] : ["#fff", "#eaf3fa", "#f6fafd"])[Math.floor(rnd() * 3)] +
            '" stroke="' +
            (N ? "#7f9bb8" : "#fff") +
            '" stroke-width="2.500" stroke-linejoin="round"/>';
        }
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
