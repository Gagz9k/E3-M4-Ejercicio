// 1) Selección de elementos
const imagenPrincipal = document.querySelector("#imagen-principal");
const thumbnails = document.querySelectorAll(".thumbnail");
const contenedorPrincipal = document.querySelector("#imagen-principal-container");

// 2) Añadir event listeners a los thumbnails
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    // 3) Lógica del evento: tomar src y alt del thumbnail clickeado
    const nuevaSrc = thumbnail.dataset.full;
    const nuevoAlt = thumbnail.alt;

    // Actualizar imagen principal
    imagenPrincipal.src = nuevaSrc;
    imagenPrincipal.alt = nuevoAlt;

    // 4) Crear / reemplazar pie de foto
    const pieAnterior = document.querySelector("#pie-de-foto");
    if (pieAnterior) pieAnterior.remove();

    const pieDeFoto = document.createElement("p");
    pieDeFoto.id = "pie-de-foto";
    pieDeFoto.textContent = nuevoAlt;

    contenedorPrincipal.appendChild(pieDeFoto);
  });
});