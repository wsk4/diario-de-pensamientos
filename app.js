// ============================================================
// MODULO DE AUDIO - reproduce "Can't Help Falling in Love"
// en bucle. El navegador bloquea el autoplay, por eso se
// inicia tras hacer clic en "Entrar" o en el boton de musica.
// ============================================================
const audio = document.getElementById("audio-fondo");
const btnMusica = document.getElementById("btn-musica");
const btnEntrar = document.getElementById("entrar");
const intro = document.getElementById("intro");
const contenido = document.getElementById("contenido");

let iniciado = false;

function iniciarMusica() {
  audio.loop = true;
  audio.play().catch(() => {
    // Si el navegador lo bloquea, el usuario podra darle play
    // desde el boton de musica despues de interactuar.
  });
  btnMusica.classList.remove("pausada");
  btnMusica.setAttribute("aria-label", "Pausar música de fondo");
}

btnMusica.addEventListener("click", () => {
  if (!iniciado) {
    iniciarMusica();
    iniciado = true;
    intro.classList.add("hidden");
    contenido.classList.remove("hidden");
    return;
  }
  if (audio.paused) {
    audio.play();
    btnMusica.classList.remove("pausada");
    btnMusica.setAttribute("aria-label", "Pausar música de fondo");
  } else {
    audio.pause();
    btnMusica.classList.add("pausada");
    btnMusica.setAttribute("aria-label", "Reproducir música de fondo");
  }
});

btnEntrar.addEventListener("click", () => {
  iniciarMusica();
  iniciado = true;
  intro.classList.add("hidden");
  contenido.classList.remove("hidden");
});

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
    caja.tabIndex = 0;
    caja.setAttribute("role", "button");
    caja.setAttribute("aria-expanded", "false");
    caja.title = "Toca para abrir o cerrar";
    caja.innerHTML =
      '<div class="meta">' +
      entrada.fecha +
      (entrada.hora ? " · " + entrada.hora : "") +
      '</div>' +
      '<div class="pista">Toca para leer ♡</div>' +
      '<div class="texto">' +
      entrada.texto +
      "</div>";

    const alternar = function () {
      const abierta = caja.classList.toggle("abierta");
      caja.setAttribute("aria-expanded", abierta ? "true" : "false");
      if (abierta) {
        // Centrar la carta abierta para lectura cómoda (incluye iPhone).
        caja.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    };

    caja.addEventListener("click", alternar);
    caja.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        alternar();
      }
    });

    contenedor.appendChild(caja);
  });
})();
