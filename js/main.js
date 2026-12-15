// Elementos del DOM
const showsContainer = document.getElementById('shows-container');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

// Función para mostrar las series
async function loadShows() {

    try {

        loading.style.display = 'block';
        errorMessage.textContent = '';

        // Solicitud a la API
        const shows = await tvmazeApi.getShows();

        // Ocultar mensaje de carga
        loading.style.display = 'none';

        // Limpiar contenedor
        showsContainer.innerHTML = '';

        // Crear tarjetas dinámicamente
        shows.forEach(show => {

            const image = show.image
                ? show.image.medium
                : 'https://placehold.co/210x295?text=Sin+imagen';

            const rating = show.rating.average
                ? show.rating.average
                : 'Sin calificación';

            const card = document.createElement('article');

            card.classList.add('show-card');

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
                        ${show.genres.slice(0, 2).join(' • ')}
                    </p>

                </div>
            `;

            showsContainer.appendChild(card);

        });

    } catch (error) {

        loading.style.display = 'none';

        errorMessage.textContent =
            'No fue posible cargar las series. Intenta nuevamente.';

        console.error(error);

    }

}

// Ejecutar al cargar la página
loadShows();