const API_URL = 'https://api.tvmaze.com';

const tvmazeApi = {

    // Obtener listado de series
    getShows: async function () {
        try {
            const response = await axios.get(`${API_URL}/shows?page=0`);
            return response.data;
        } catch (error) {
            console.error('Error al obtener las series:', error);
            throw error;
        }
    },

    // Buscar series por nombre
    searchShows: async function (query) {
        try {
            const response = await axios.get(
                `${API_URL}/search/shows?q=${encodeURIComponent(query)}`
            );
            return response.data;
        } catch (error) {
            console.error('Error al buscar series:', error);
            throw error;
        }
    },

    // Obtener información de una serie específica
    getShowDetails: async function (id) {
        try {
            const response = await axios.get(`${API_URL}/shows/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error al obtener los detalles:', error);
            throw error;
        }
    }
};