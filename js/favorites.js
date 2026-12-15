// Obtener favoritos almacenados
function getFavorites() {

    return JSON.parse(localStorage.getItem('favorites')) || [];

}

// Guardar favoritos
function saveFavorites(favorites) {

    localStorage.setItem('favorites', JSON.stringify(favorites));

}

// Agregar o quitar favoritos
function toggleFavorite(show) {

    let favorites = getFavorites();

    const exists = favorites.some(favorite => favorite.id === show.id);

    if (exists) {

        favorites = favorites.filter(
            favorite => favorite.id !== show.id
        );

    } else {

        favorites.push({
            id: show.id,
            name: show.name,
            image: show.image
                ? show.image.medium
                : 'https://placehold.co/210x295?text=Sin+imagen',
            rating: show.rating.average || 'Sin calificación',
            genres: show.genres
        });

    }

    saveFavorites(favorites);

    return !exists;

}

// Comprobar si una serie es favorita
function isFavorite(showId) {

    return getFavorites().some(
        favorite => favorite.id === Number(showId)
    );

}