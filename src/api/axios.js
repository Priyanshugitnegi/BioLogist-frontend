
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.biologistinfo.com",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const publicEndpoints = [
      "/api/auth/login/",
      "/api/auth/register/",
      "/api/auth/refresh/",
      "/api/enquiry/",
      "/api/categories/",
      "/api/products/",
      "/api/team/",
    ];

    const requestPath = new URL(
      config.url,
      config.baseURL
    ).pathname;

    const isPublicEndpoint = publicEndpoints.some(
      (endpoint) => requestPath.startsWith(endpoint)
    );

    if (isPublicEndpoint) {
      delete config.headers.Authorization;
    } else {
      const token =
        localStorage.getItem("access") ||
        sessionStorage.getItem("access");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
