import axios from "axios";
import jscookie from "js-cookie";

// Avec le proxy Vite, toutes les requêtes vers /api seront redirigées vers http://localhost:3000
const api = axios.create({
  baseURL: "/api", 
});

api.interceptors.request.use((config) => {
  const token = jscookie.get("token");
  if (token) {
    config.headers.Authorization = `${token}`;
  }
  return config;
});

export default api;
