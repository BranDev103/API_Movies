// Elementos del DOM
const showsContainer = document.getElementById("shows-container");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

// Función para mostrar las series
async function loadShows() {
  try {
    loading.style.display = "block";
    errorMessage.textContent = "";

    // Solicitud a la API
    const shows = await tvmazeApi.getShows();

    // Ocultar mensaje de carga
    loading.style.display = "none";

    // Limpiar contenedor
    showsContainer.innerHTML = "";

    // Crear tarjetas dinámicamente
    shows.forEach((show) => {
      const image = show.image
        ? show.image.medium
        : "https://placehold.co/210x295?text=Sin+imagen";

      const rating = show.rating.average
        ? show.rating.average
        : "Sin calificación";

      const card = document.createElement("article");

      card.classList.add("show-card");

      card.innerHTML = `

    <img
        src="${image}"
        alt="${show.name}"
        class="show-card__image"
    >

    <div class="show-card__info">

        <h3 class="show-card__title">
            ${show.name}
        </h3>

        <p class="show-card__rating">
            ⭐ ${rating}
        </p>

        <p class="show-card__genre">
            ${show.genres.slice(0, 2).join(" • ")}
        </p>

        <button class="favorite-button">
            ${isFavorite(show.id) ? "❤️ Quitar" : "🤍 Favorito"}
        </button>

    </div>

`;

      const favoriteButton = card.querySelector(".favorite-button");

      favoriteButton.addEventListener("click", (event) => {
        event.stopPropagation();

        const added = toggleFavorite(show);

        favoriteButton.textContent = added ? "❤️ Quitar" : "🤍 Favorito";
      });

      card.style.cursor = "pointer";

      card.addEventListener("click", () => {
        window.location.href = `pages/details.html?id=${show.id}`;
      });

      showsContainer.appendChild(card);
    });
  } catch (error) {
    loading.style.display = "none";

    errorMessage.textContent =
      "No fue posible cargar las series. Intenta nuevamente.";

    console.error(error);
  }
}

// Buscar series por nombre
async function searchShows() {
  const query = searchInput.value.trim();

  if (query === "") {
    loadShows();
    return;
  }

  try {
    loading.style.display = "block";
    errorMessage.textContent = "";
    showsContainer.innerHTML = "";

    // Consultar el endpoint de búsqueda
    const results = await tvmazeApi.searchShows(query);

    loading.style.display = "none";

    if (results.length === 0) {
      showsContainer.innerHTML = `
                <p>No se encontraron series con ese nombre.</p>
            `;

      return;
    }

    // Mostrar resultados
    results.forEach((result) => {
      const show = result.show;

      const image = show.image
        ? show.image.medium
        : "https://placehold.co/210x295?text=Sin+imagen";

      const rating = show.rating.average
        ? show.rating.average
        : "Sin calificación";

      const card = document.createElement("article");

      card.classList.add("show-card");

      card.innerHTML = `

    <img
        src="${image}"
        alt="${show.name}"
        class="show-card__image"
    >

    <div class="show-card__info">

        <h3 class="show-card__title">
            ${show.name}
        </h3>

        <p class="show-card__rating">
            ⭐ ${rating}
        </p>

        <p class="show-card__genre">
            ${show.genres.slice(0, 2).join(" • ")}
        </p>

        <button class="favorite-button">
            ${isFavorite(show.id) ? "❤️ Quitar" : "🤍 Favorito"}
        </button>

    </div>

`;

      const favoriteButton = card.querySelector(".favorite-button");

      favoriteButton.addEventListener("click", (event) => {
        event.stopPropagation();

        const added = toggleFavorite(show);

        favoriteButton.textContent = added ? "❤️ Quitar" : "🤍 Favorito";
      });
      card.style.cursor = "pointer";

      card.addEventListener("click", () => {
        window.location.href = `pages/details.html?id=${show.id}`;
      });
      showsContainer.appendChild(card);
    });
  } catch (error) {
    loading.style.display = "none";

    errorMessage.textContent = "Error al buscar series. Intenta nuevamente.";

    console.error(error);
  }
}

// Evento del botón de búsqueda
searchButton.addEventListener("click", searchShows);

// Buscar al presionar Enter
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchShows();
  }
});

// Ejecutar al cargar la página
loadShows();
