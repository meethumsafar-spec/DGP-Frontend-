// import axios from "axios";

// const apiOrigin = (
//     import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"
// ).replace(/\/+$/, "");

// const api = axios.create({
//     baseURL: `${apiOrigin}/api/v1`,
//     headers: {
//         "Content-Type": "application/json",
//     },
//     timeout: 15000,
// });

// export default api;






// import axios from 'axios';

// const apiOrigin = (
//   import.meta.env.VITE_API_BASE_URL || 'http://localhost:4001'
// ).replace(/\/+$/, '');

// const api = axios.create({
//   baseURL: `${apiOrigin}/api/v1`,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 30000,
// });

// export default api;







import axios from "axios";

const api = axios.create({
  // Keep local development on the Vite origin; vite.config.js proxies /api to
  // the local Express server. Production uses its configured backend origin.
  baseURL: import.meta.env.DEV
    ? "/api/v1"
    : import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, "")}/api/v1`
    : "/api/v1",
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
  timeout: 20000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Surface a consistent message shape for the payment UI.
    if (!error.response) {
      error.response = {
        data: { error: "Network error. Please check your connection and try again." },
      };
    }
    return Promise.reject(error);
  }
);

export default api;
