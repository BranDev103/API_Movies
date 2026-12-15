const favoritesContainer = document.getElementById("favorites-container");

function loadFavorites() {
  const favorites = getFavorites();

  favoritesContainer.innerHTML = "";

  if (favorites.length === 0) {
    favoritesContainer.innerHTML = `
            <p>Aún no tienes series favoritas.</p>
        `;

    return;
  }

  favorites.forEach((show) => {
    const card = document.createElement("article");

    card.classList.add("show-card");

    card.innerHTML = `

            <img
                src="${show.image}"
                alt="${show.name}"
                class="show-card__image"
            >

            <div class="show-card__info">

                <h3 class="show-card__title">
                    ${show.name}
                </h3>

                <p class="show-card__rating">
                    ⭐ ${show.rating}
                </p>

                <button class="favorite-button">
                    ❤️ Quitar de favoritos
                </button>

            </div>

        `;

    card
      .querySelector(".favorite-button")
      .addEventListener("click", (event) => {
        // Evitar que el evento llegue a la tarjeta
        event.stopPropagation();

        // Eliminar de favoritos
        toggleFavorite(show);

        // Actualizar la lista
        loadFavorites();
      });

    card.addEventListener("click", () => {
      window.location.href = `details.html?id=${show.id}`;
    });

    card.style.cursor = "pointer";

    favoritesContainer.appendChild(card);
  });
}

loadFavorites();
