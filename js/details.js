// Elementos del DOM
const detailsContainer = document.getElementById('show-details');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

// Obtener ID desde la URL
const urlParams = new URLSearchParams(window.location.search);
const showId = urlParams.get('id');

// Obtener detalles de la serie
async function loadShowDetails() {

    if (!showId || !/^\d+$/.test(showId)) {
        loading.style.display = 'none';
        errorMessage.textContent = 'Identificador de serie inválido.';
        return;
    }

    try {

        loading.style.display = 'block';

        const show = await tvmazeApi.getShowDetails(showId);

        loading.style.display = 'none';

        const image = show.image
            ? show.image.original
            : 'https://placehold.co/300x450?text=Sin+imagen';

        const rating = show.rating.average
            ? show.rating.average
            : 'Sin calificación';

        const genres = show.genres.length
            ? show.genres.join(', ')
            : 'No especificados';

        const summary = show.summary
            ? show.summary
            : '<p>No hay descripción disponible.</p>';

        detailsContainer.innerHTML = `

            <div class="show-details__image-container">

                <img
                    src="${image}"
                    alt="${show.name}"
                    class="show-details__image"
                >

            </div>

            <div class="show-details__info">

                <h2>${show.name}</h2>

                <p class="show-details__rating">
                    ⭐ Calificación: ${rating}
                </p>

                <p>
                    <strong>Géneros:</strong> ${genres}
                </p>

                <p>
                    <strong>Idioma:</strong>
                    ${show.language || 'No especificado'}
                </p>

                <p>
                    <strong>Estado:</strong>
                    ${show.status || 'No especificado'}
                </p>

                <p>
                    <strong>Estreno:</strong>
                    ${show.premiered || 'No especificado'}
                </p>

                <p>
                    <strong>Canal:</strong>
                    ${show.network?.name || show.webChannel?.name || 'No especificado'}
                </p>

                <div class="show-details__summary">

                    <h3>Sinopsis</h3>

                    ${summary}

                </div>

                <a href="../index.html" class="back-button">
                    Volver al catálogo
                </a>

            </div>

        `;

    } catch (error) {

        loading.style.display = 'none';

        errorMessage.textContent =
            'No fue posible obtener los detalles de esta serie.';

        console.error(error);

    }

}

// Ejecutar función
loadShowDetails();