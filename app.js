// ============================================================
// MODULO DE VISTA - genera los cajones solos a partir de
// confesiones.js. No necesitas tocar el HTML.
// ============================================================
(function () {
  const contenedor = document.getElementById("confesiones");

  if (!contenedor) return;

  confesiones.forEach(function (entrada) {
    const caja = document.createElement("article");
    caja.className = "confesion";
    caja.innerHTML =
      '<div class="meta">' +
      entrada.fecha +
      (entrada.hora ? " · " + entrada.hora : "") +
      "</div>" +
      '<p class="texto">' +
      entrada.texto +
      "</p>";
    contenedor.appendChild(caja);
  });
})();
