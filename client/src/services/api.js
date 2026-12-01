import axios from "axios";

// One shared Axios instance. Every API call in the app will use this.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;