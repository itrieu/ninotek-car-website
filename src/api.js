import axios from "axios";

// Đổi VITE_API_URL trong file .env khi có backend thật (xem website/README.md)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const client = axios.create({ baseURL: API_URL, timeout: 15000 });

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("ninotek_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default client;
