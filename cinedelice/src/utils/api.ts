import axios from "axios";

const urlApi = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: `${urlApi}`,
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if(token) {
        config.headers.Authorization = `${token}`;
    }

    return config;
});

export default api;
