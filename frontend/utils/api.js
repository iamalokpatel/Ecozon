import axios from "axios";

const api = axios.create({
  baseURL: "https://ecozon.onrender.com/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// http://localhost:5000

export default api;
