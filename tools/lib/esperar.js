/* Espera a que el servidor local de las pruebas de navegador conteste (hasta
   20 s).  Con un tiempo fijo, en una máquina lenta la prueba empezaba antes. */
"use strict";
const http = require("http");
module.exports = (port) => new Promise((ok, mal) => {
  const t0 = Date.now();
  (function uno() {
    const otra = () => { if (Date.now() - t0 > 20000) mal(new Error("el servidor local no contesta en " + port)); else setTimeout(uno, 100); };
    http.get({ host: "localhost", port: port, path: "/" }, (r) => { r.resume(); ok(); }).on("error", otra);
  })();
});
