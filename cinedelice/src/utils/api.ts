import axios from "axios";

const urlApi = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: `${urlApi}`,
})

export default api;

// interceptors sur les requetes et response (qui permettent notamment d'ajouter le token à toutes les requêtes si stocké en localStorage)>>