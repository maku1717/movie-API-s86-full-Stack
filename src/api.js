// api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Interceptor: runs BEFORE every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

// correct prompt from this code
// “Write an axios instance file named api.js that must match this structure exactly:
// Import axios
// Create api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL })
// Add a request interceptor that:
// • reads the token from localStorage using localStorage.getItem("token")
// • if token exists, sets config.headers.Authorization = \Bearer ${token}``
// • always returns config
// Export the api instance as default
